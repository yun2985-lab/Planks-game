# 모래성 지키기 — how it is made

Up to eight people keep one great sand castle safe from ten waves in three minutes, while the tide rises and the afternoon turns to dusk. `castle.html` + `castle/` are the built page; here are the sources.

- `src/sea.c` → `castle/sea.wasm` the sea and the sand on a grid of 144 × 192 cells of 1/16 m: water that keeps its momentum, runs up the beach and is thrown back by walls; sand that gets wet, is carried off, settles and slides; foam; the shovel (`pile`, `dig`, `pat`). Built with `build-sea.sh` (clang for WebAssembly)
- `src/game.js` the laws: which waves come, tide, how the castle fares, sand and shells, stones, fences, towers, crabs, levels. Only + − × ÷ and roots, so the same orders give the same beach on every phone
- `src/helper.js` a computer's hand on a shovel (start page, helpers, tests)
- `src/maps.js` maps from above made anew for every picture: smooth sand, the water's face, how high every shadow reaches
- `src/ground.js` beach and sea as one skin (dry, damp and shining wet sand, clear water, light net on the ground, foam lace that drifts), the open sea with the waves that are still to come, the sky
- `src/things.js` the castle that melts, windows that light up, stones, fences, shells, crabs, shovels, buckets, gulls; `src/spray.js` drops, mist, crumbs of sand; `src/air.js` sun and sky; `src/lens.js` the camera; `src/tex.js` pictures and meshes
- `src/stage.js` puts the picture together; `src/main.js` fingers, eye, signs, pages; `src/sound.js` all sound; `src/tags.js` names
- `src/multi.js`, `src/room.js`, `src/net.js` playing together: rooms with two digits, phone to phone (PeerJS). Every phone reckons the same sea; the host puts what all hands do into one row and says how far time may run
- `gen/` makes the pictures and shapes in `castle/`: `castle.py`, `props.py` (shapes made of distances, `sdf.py`), `tramp.c` + `tramp.py` (sand with foot prints), `lace.c` + `lace.py` (foam, light under water, ripples). `puff.webp` comes from the rally's `gen`

Build: `build.sh` (needs `three` and `peerjs` from npm and `esbuild`). Tests: `sim.test.mjs`, `many.sh` whole games of helpers of different skill, `touch.py` fingers and keys, `mp.py`, `mp8.py` really linked pages, `real.py` a whole game with its own clock, `sizes.py` screens of all shapes, `hear.py` loudness, `cost.py`, `prof.py` drawing work.
