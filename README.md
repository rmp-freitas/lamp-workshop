# Lamp Workshop

[Open the LED puck holder designer](https://rmp-freitas.github.io/lamp-workshop/)

Design a removable insert for the Bambu Lab LED Lamp Kit 001. The holder gives the puck a flat adhesive surface and an open cable notch. Decorative bases and shades are separate projects.

## Use the holder

1. Measure the puck and cable. The defaults assume a 59 mm puck, 0.6 mm clearance per side and a 10 mm notch at its narrowest point.
2. Check the preview and export the holder in STL or 3MF. The gold puck is a reference. Both downloads contain a single mesh in millimetres without printer settings.
3. Slice at 100% with the flat face on the bed. Dry-fit the puck and route the lead before applying the adhesive.
4. For a flush fit in a future base, start with a 68.6 mm circular seat, 5.5 mm deep, for the default 68 mm holder. Align the cable passage with the notch. The seat is a loose fit. Any retention belongs to the individual lamp design.

The physical fit has not been tested. Allow for adhesive thickness, cable clearance and printer tolerances.

## Development

Open index.html locally. No build step or external dependencies are required. Run node verify.cjs to check the meshes, or node verify.cjs --export to write the default holder files. Tested with Node.js 24.

Independent project, unaffiliated with Bambu Lab.
