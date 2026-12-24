# Downhill test page (`downhill.html`)

A race down an open mountainside, from the summit through the clouds to a gate by the lake. Everything is computed; there are no outside pictures or sounds.

| Step | File |
| --- | --- |
| Mountain with rain erosion, 1536 x 5200 m | `gen/terrain.c` -> `raw/height.f32`, `raw/course.f32` |
| Sun, shade and open sky on the ground | `gen/bake.c` (`raw/height.f32 raw/light.rgba -16 14`) |
| Skies: sea of clouds from above, valley from below | `gen/pano.c` (`raw/pa3.f32 0 3072 1605 -34 60`, `raw/pb3.f32 1 3072 1605 -34 60`) |
| Spruces, rock / snow / grass detail | `gen/tree.c`, `gen/detail.c` |
| Raw results -> `assets/` | `gen/pack.py height light detail trees pano:above:pa3.f32:3072:1605:.14 pano:below:pb3.f32:3072:1605:.18` |
| Page | `build.sh` (three r188, esbuild) -> `out/` |

C files: `gcc -O3 -march=native -ffast-math -fopenmp x.c -lm`.
`node sim.test.mjs 60` runs 60 races without a picture and reports marbles that did not finish. `downhill.html?test=1` stops the clock and offers `window.T` for stepping.

## Riding together

`src/net.js` (rooms, one sure and one quick line, shared clock) and `src/room.js` (the room screens) know nothing about the mountain and are meant for the next games too.
`src/multi.js` is the part for this race: every phone steers its own marble without delay, the host also steers the computer's, and `Race.hear` puts the others right.
Rooms here have 4 digits, rooms of the space track 5: a number typed in the wrong game leads to the right one.

`node net.test.mjs 4 60 0.02 3`: four people, 60 ms one way, 2 % lost, 3 races, without pictures.
`python3 mp.py 3` and `python3 mp2.py`: real pages linked over WebRTC (needs a local PeerServer on port 9000 and the site on port 8772).

## Coming back from behind

`src/items.js`: rows of boxes (the further behind, the stronger the present: snowball, rocket, whirlwind, shield, one more boost) and the wind shadow of the marble in front. Whoever steers a marble decides whether it was hit and tells the others.
`src/gifts.js`: what all that looks like.
`gen/line.mjs in.bin out.bin`: lays the racing line (flags, rings, boxes, forest) where marbles really run.
`node trace.mjs drama 60 steers|nobody`: how often the lead changes and what the place at half way still says about the end.
