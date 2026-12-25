# Downhill test page (`downhill.html`)

A race from a space station down to the Earth, onto a snowy summit and on to a gate by the lake, without a cut. The Earth is made from real pictures and heights (see `downhill/CREDITS.txt`); the mountain one rides on, the station, fire, clouds and sounds are computed.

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

## Breaking

`src/wear.js`: every knock (trees, stones, scrap, other marbles, hard landings, snowballs) breaks a marble a little more. One number per marble, `wear` 0..1, says it all; whoever steers the marble raises it and sends it along, and from the seed of the race every phone works out the same splinters and cracks.
A broken marble comes up again a little after a landing and a little askew (`askew`), and gets small pushes to the side while it rolls (`rattle`): at 0.6 about 0.7 m to the side after 1.2 s, 0.2 m off the snow. It does not get slower.
`BREAK` in `src/things.js` draws it: hollows like shells with ripples, short cracks around them, thin sheets of cracks inside the glass; the outline is cut too, and a hollow turned to the ground lets the marble down a little (`dip`). `src/shards.js`: the splinters that fly off.
`node wear.test.mjs 24 [whole]`: how far marbles are broken along the way, and what it does to the times (whole: nothing breaks, to compare).

## Coming back from behind

`src/items.js`: rows of boxes (the further behind, the stronger the present: snowball, rocket, whirlwind, shield, one more boost) and the wind shadow of the marble in front. Whoever steers a marble decides whether it was hit and tells the others.
`src/gifts.js`: what all that looks like.
`gen/line.mjs in.bin out.bin`: lays the racing line (flags, rings, boxes, forest) where marbles really run.
`node trace.mjs drama 60 steers|nobody`: how often the lead changes and what the place at half way still says about the end.

## From space to the summit

`src/fall.js` holds the way down as numbers. Two sizes at once: whatever is near the marbles lives in metres of the game (about 300 m/s), the Earth in true metres. `M` says how many true metres one metre of the game is worth: about 330 at the station, 1 for the last kilometres. Both ways point the same way everywhere, so the Earth moves as it would for somebody who really flies that fast, and nothing has to be swapped before the landing.
`src/planet.js`: the Earth as one sheet in rings around the landing place, every point about 1/480 of its distance; air and sky are computed on the graphics card. `src/world.js` draws the last kilometre in full detail and passes over into the rings. After the touchdown the view of the Earth gives way to the panorama of the mountain within 0.8 s.
`src/fire.js`: burning air, sparks, trails, the white cone at the speed of sound, lamps along the way, clouds to burst through. `src/station.js`, `src/junk.js`, `src/solids.js`: things built from simple parts with one material.
The landing place is 46.000 N 10.290 E in the Alps, heading 150 degrees; the game's height 0 is 400 m above the sea.

| Step | File (`earth/`) |
| --- | --- |
| Heights: Alps in 1 arc second, Europe coarse | `mosaic.py`, `europe.py` |
| Grids around the landing place, the ridge joined to the game's mountain | `grids.py`, `near.py`, `near.c`, `strip.py`, `merge.py` (all in order: `../gen/mountain.sh`) |
| Clouds from the real cloud picture, sea of clouds in the valleys | `clouds.py`, `world.h` |
| Sun, shade, snow, forest, water: light of every ground point | `bake.c` |
| Four grids -> one picture in rings, heights | `polar.py`, `packrings.py` (all in order: `all.sh`) |
| Panorama of the mountain from the same data | `view.c` |
| Single clouds | `heaps.c`, `heaps.py` |

`node sky.test.mjs 8`: races without pictures, how long the way down takes and who hits what.
