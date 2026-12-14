const fs=require('fs'),assert=require('assert')
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(script)
const {model,stl,specs,threeMF}=new Function(script.split('// Browser controls')[0]+';return {model,stl,specs,threeMF}')()
const defaults=Object.fromEntries(specs.filter(a=>a.length>1).map(a=>[a[0],a[2]]))
function check(options,write=false){
 const m=model({...defaults,...options})
 for(const id of ['base','ring','shade']){
 const data=Buffer.from(stl(m[id])),edges=new Map(),vertices=new Set()
 let volume=0,maxR=0,top=0
 for(let i=0;i<data.readUInt32LE(80);i++){
 const p=Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>data.readFloatLE(96+50*i+12*j+4*k)))
 p.forEach((a,j)=>{vertices.add(a.toString());maxR=Math.max(maxR,Math.hypot(a[0],a[1]));top=Math.max(top,a[2]);const b=p[(j+1)%3],key=a+'|'+b;assert(!edges.has(key));edges.set(key,1)})
 const [[a,b,c],[d,e,f],[g,h,l]]=p
 volume+=(a*(e*l-f*h)+b*(f*g-d*l)+c*(d*h-e*g))/6
 }
 for(const k of edges.keys())assert(edges.has(k.split('|').reverse().join('|')))
 assert(volume>0);assert.equal(vertices.size-edges.size/2+m[id].length,id==='base'?2:0)
 if(id==='shade'){assert(maxR<=m.radius+0.0001);assert.equal(top,m.tall)}
 else assert(Math.abs(maxR-(id==='base'?m.R:m.B+m.wall))<0.001)
 const zip=threeMF(m[id],id)
 assert(zip.size>1000)
 if(write)zip.arrayBuffer().then(data=>fs.writeFileSync('Kit001-'+id+'.3mf',Buffer.from(data)))
 console.log(id,2*maxR,top,volume)
 if(write)fs.writeFileSync('Kit001-'+id+'.stl',data)
 }}
check({},process.argv.includes('--export'));check({puck:61,diam:120,slot:9,neck:100,twist:-40});check({diam:240,neck:226,wall:4,fit:1,rise:20,bulge:0,depth:0})
assert.throws(()=>model({...defaults,tall:50,bulge:45}))
assert.throws(()=>model({...defaults,puck:90}));assert.throws(()=>model({...defaults,diam:80}))
for(const [shape,foot,lock] of [['double','petal','grip'],['drum','facet','loose'],['flare','reed','grip']]){
 const options={shape,foot,lock,pad:0.15}
 check(options)
 const m=model({...defaults,...options})
 const collar=mesh=>new Set(mesh.flat().filter(p=>p[2]<=8).map(String))
 assert.deepEqual(collar(m.shade),collar(m.ring))
 const radii=m.ring.flat().filter(p=>p[2]===2).map(([x,y])=>Math.hypot(x,y))
 assert(Math.abs(Math.min(...radii)-(lock==='grip'?44.85:45.35))<0.0001)
}
assert.throws(()=>model({...defaults,pad:0.5}))
