const fs=require('fs'),assert=require('assert')
const script=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(script)
const {model,stl,specs,threeMF}=new Function(script.split('// Browser controls')[0]+';return {model,stl,specs,threeMF}')()
const defaults=Object.fromEntries(specs.filter(a=>a.length>1).map(a=>[a[0],a[2]]))
function check(options,write=false){
 const m=model({...defaults,...options})
 const id='holder'
 const data=Buffer.from(stl(m[id])),edges=new Map(),vertices=new Set()
 let volume=0,maxR=0,top=0
 for(let i=0;i<data.readUInt32LE(80);i++){
 const p=Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>data.readFloatLE(96+50*i+12*j+4*k)))
 p.forEach((a,j)=>{vertices.add(a.toString());maxR=Math.max(maxR,Math.hypot(a[0],a[1]));top=Math.max(top,a[2]);const b=p[(j+1)%3],key=a+'|'+b;assert(!edges.has(key));edges.set(key,1)})
 const [[a,b,c],[d,e,f],[g,h,l]]=p
 volume+=(a*(e*l-f*h)+b*(f*g-d*l)+c*(d*h-e*g))/6
 }
 for(const k of edges.keys())assert(edges.has(k.split('|').reverse().join('|')))
 assert(volume>0);assert.equal(vertices.size-edges.size/2+m[id].length,2)
 assert(Math.abs(maxR-m.R)<0.001)
 assert(Math.abs(top-m.T)<0.001)
 const ends=m.holder.flat().filter(([x,y,z])=>x>0 && Math.abs(z-(m.T-0.45))<0.001 && Math.abs(Math.hypot(x,y)-m.P)<0.001)
 assert(Math.abs(Math.min(...ends.map(p=>Math.abs(p[1])))*2-m.slot)<0.001)
 const zip=threeMF(m[id],id)
 assert(zip.size>1000)
 if(write)zip.arrayBuffer().then(data=>fs.writeFileSync('Kit001-'+id+'.3mf',Buffer.from(data)))
 console.log(id,2*maxR,top,volume)
 if(write)fs.writeFileSync('Kit001-'+id+'.stl',data)
}
check({},process.argv.includes('--export'))
check({puck:61,diam:75,slot:9})
check({puck:40,diam:46,play:1,depth:1.2,deck:1.6,slot:4})
check({puck:90,diam:130,depth:8,height:18,slot:22})
assert.throws(()=>model({...defaults,diam:60}))
assert.throws(()=>model({...defaults,height:3,depth:4}))
assert.deepEqual(model(defaults).holder,model({...defaults,height:18}).holder)
