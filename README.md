# OrbitPress
**A pocket-size vector print studio.** Tune a curve, layer the ink and export a crisp SVG without an account or a server.

## Start
Download the ZIP from Code, extract it and open index.html. Choose Dahlia, Halo or Tide. Drag phase slowly to change how the rings overlap. Shuffle explores the parameter space and Undo restores the previous design.

## Reproduce a print
Append `#9-4-42-135-0` to the page URL to reopen Dahlia. The five integers specify lobes, twist, layers, phase in degrees and palette index. Copy recipe shares only those values, never a local file path.

## Geometry
For each ring, sample 480 angles. Modulate its radius with a cosine wave and rotate it according to its depth. A second harmonic offsets the centre of the curve. The preview and downloaded file use the same SVG paths. Everything runs in the browser.

## Verify
Run `node tests.cjs` with Node 20+. Checks include deterministic rendering, path count, point bounds, all three palettes and invalid phase handling.

Built by Yash Choubey with Codex assistance.

