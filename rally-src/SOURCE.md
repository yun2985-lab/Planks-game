# Snow rally (`rally.html`)

Eight rally cars on a winding, ploughed snow road through a winter forest at sundown, 3.5 km. Everything is computed; there are no outside pictures, models or sounds. Up to eight people race together.

| Step | File |
| --- | --- |
| Line of the road, its height, the crests to fly over | `gen/path.mjs` -> `raw/path.f32`, `raw/jumps.json` |
| Hills with rain erosion, forest with openings along the sun, light and shade of the land (2 m) | `gen/land.c raw` -> `raw/height.f32`, `raw/map.u8`, `raw/trees.bin` |
| Heights as a smooth surface on a 4 m grid | `gen/grid.py` -> `raw/grid.f32` |
| Snowy spruces: colour, direction, shade | `gen/tree.c raw/tK.rgba seed snow` for K = 0..5 (seeds 31 + 7 K, snow 1.1 1.3 .95 1.2 1.05 1.35) |
| Low sun on the road through every single tree, open sky above it, in road space | `gen/road.c raw` -> `raw/road.u8`, `raw/open.u8` |
| Evening sky all around with peaks and clouds | `gen/sky.c raw/sky.f32 4096 820 -8 64` |
| The car, the wheel, the inside, the gloves as distance functions | `gen/car.h`; triangles `gen/carmesh.c raw`, fewer of them `gen/simplify.mjs`, directions and soft shade `gen/carfinish.c raw` |
| Puffs of powder snow lit from six sides | `gen/puff.c raw/puff.rgba` |
| Raw results -> `assets/` | `gen/pack.py stage light trees detail sky car cabin puff` |
| Page | `build.sh` (three r188, esbuild) -> `out/` |

C files: `gcc -O3 -march=native -ffast-math -fopenmp x.c -lm`. `detail` uses the snow picture made by `downhill-src/gen/detail.c`; `gen/carview.c` and `gen/handview.c` are quick looks at the shapes.

## In the page

`src/stage.js` the road and the land as numbers (road space: u along, d to the right) · `src/race.js` driving, computer drivers, collisions · `src/world.js` land, road, trees · `src/car.js`, `src/paint.js`, `src/cabin.js` cars, their paint, the driver's place · `src/dust.js` powder, flakes, snow on the glass · `src/tracks.js` the grooves of all wheels · `src/film.js` the eye: behind, bonnet, driver, and the film cameras of the start page and the replay · `src/props.js` poles, arrows, banners, people · `src/lens.js` motion blur, glow, tone.

A place over the road sees the sun if the ground does where its ray would land; so one map of light on the road also lights cars, powder and people.

## Together

`src/net.js` and `src/room.js` are the same as in the downhill game. Rooms have 6 digits (downhill 4, space track 5); a number typed in the wrong game leads to the right one. Every phone drives its own car without delay, the host also drives the computer's, `Race.hear` puts the others right.

## Tests

`node sim.test.mjs 5` races of the computer alone · `node human.mjs` drivers of different skill against the computer · `node net.test.mjs 4 60 0.02 3` four people, 60 ms one way, 2 % lost, 3 races · `python3 mp.py 3` real pages linked over WebRTC (local PeerServer on port 9000, the page on port 8773) · `python3 hear.py` loudness · `rally.html?test=1` stops the clock and offers `window.T`.
