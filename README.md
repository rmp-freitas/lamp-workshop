# Lamp Workshop

[Open the workshop](https://rmp-freitas.github.io/lamp-workshop/)

Design a tabletop lamp around a Bambu Lab LED Lamp Kit 001. Change the dimensions, inspect the assembly or its individual parts, and download STL or 3MF files. All geometry is generated in the browser. The workshop also works offline by opening `index.html`.

## Printing

1. Measure your puck and check the cable exit. The starting dimensions are 59 × 8 mm with a 2 mm locating recess. The LED is a visual reference. The adhesive and cable are omitted.
2. Set the rim and clearance. The default 90 mm rim and 0.35 mm gap per side give a 90.7 mm shade opening. Keep these values the same for interchangeable shades.
3. Choose a round, reeded, scalloped or faceted base. Pair it with an oval, trumpet, double wave or drum shade. A flute depth of zero produces smooth sides.
4. Choose **Friction fit** for six internal pads or **Lift off** for plain clearance. Export the base and fit ring separately. Open each at 100% in your slicer and check the fit before attaching the LED. The test ring replicates the bottom 8 mm of the shade. Use the same filament and settings for both.
5. Press the ring down by hand without forcing it. Start with 0.10 mm radial interference. If tight, reduce interference in 0.05 mm steps. If loose, increase it in 0.05 mm steps. Carry the lamp by the base. The friction fit is removable and is not a positive lock.
6. Adjust the shade height, curve, flutes and twist. Export the shade and inspect the sliced walls and overhangs before printing. Wall thickness is measured radially. The slope check is an estimate.

The 3MF files use the core mesh format in millimetres. Choose the printer, nozzle, filament and process in your slicer. Files contain one printable part each and no machine instructions. The designs have not been physically tested.

## Development

Edit `index.html` directly. No build step or external libraries are required. Run `node verify.cjs` with Node.js 22 or newer for mesh checks. Add `--export` to generate the default STL and 3MF files in the current directory.

This independent project is unaffiliated with Bambu Lab.
