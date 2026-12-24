# Snow rally (`rally.html`)

Eight rally cars on a winding, ploughed snow road through a winter forest at sundown, 6 km at about 290 km/h, with the booster up to 380. Everything is computed; there are no outside pictures, models or sounds. Up to eight people race together.

| Step | File |
| --- | --- |
| Line of the road, its height, the crests to fly over, two avalanche galleries; where arches and people stand | `gen/path.mjs` -> `raw/path.f32`, `raw/sheds.f32`, `src/plan.js` |
| Hills with rain erosion, forest with openings along the sun, light and shade of the land (2 m) | `gen/land.c raw` -> `raw/height.f32`, `raw/map.u8`, `raw/trees.bin` |
| Heights as a smooth surface on a 4 m grid | `gen/grid.py` -> `raw/grid.f32` |
| Snowy spruces: colour, direction, shade | `gen/tree.c raw/tK.rgba seed snow` for K = 0..5 (seeds 31 + 7 K, snow 1.1 1.3 .95 1.2 1.05 1.35) |
| Low sun on the road through every single tree and between the posts of the galleries, open sky above it, in road space | `gen/road.c raw` -> `raw/road.u8`, `raw/open.u8` |
| Evening sky all around with peaks and clouds | `gen/sky.c raw/sky.f32 4096 820 -8 64` |
| The car, the wheel, the inside, the gloves as distance functions | `gen/car.h`; triangles `gen/carmesh.c raw`, fewer of them `gen/simplify.mjs`, directions and soft shade `gen/carfinish.c raw` |
| Puffs of powder snow lit from six sides | `gen/puff.c raw/puff.rgba` |
| Raw results -> `assets/` | `gen/pack.py stage light trees detail sky car cabin puff` |
| Page | `build.sh` (three r188, esbuild) -> `out/` |

C files: `gcc -O3 -march=native -ffast-math -fopenmp x.c -lm`. `detail` uses the snow picture made by `downhill-src/gen/detail.c`; `gen/carview.c` and `gen/handview.c` are quick looks at the shapes.

## In the page

`src/stage.js` the road and the land as numbers (road space: u along, d to the right) · `src/race.js` driving, computer drivers, collisions · `src/tricks.js` what a slide earns and how it ends · `src/school.js` the book of tricks and the lessons · `src/world.js` land, road, trees · `src/car.js`, `src/paint.js`, `src/cabin.js` cars, their paint, the driver's place · `src/dust.js` powder, flakes, snow on the glass · `src/tracks.js` the grooves of all wheels · `src/film.js` the eye: behind, bonnet, driver, and the film cameras of the start page and the replay · `src/gallery.js` the two galleries and the light of their lamps (also on road and cars) · `src/props.js` poles, arches that push, arrows, banners, pennants, people · `src/lens.js` motion blur, glow, tone.

A place over the road sees the sun if the ground does where its ray would land; so one map of light on the road also lights cars, powder and people.

## Speed

The laws of driving are those of an ordinary rally car; time runs 1.7 times quicker for the cars (`FAST` in `src/race.js`; `b.v * FAST` is the speed on the road). The feeling of speed comes from: a low, close eye whose view widens with speed and that the car runs away from under boost (`film.drive`), poles every 9 m close to the lane, worn patches and ridges on the road that change along it (`world.js`), blur of the whole picture after the movement of every point (`lens.js`), streaking flakes near the eye (`dust.js`), wind that beats in the time of what flies past and the echo of the galleries (`sound.js`). Light in the galleries is evened out by half so that the picture does not flash more than in the forest.

## Sliding

The button turns a car into a sliding one (`b.dr`: 1 nose to the right, -1 to the left). A sliding car turns quicker, its tyres pull it round at a much wider angle, and it rolls on for a while after the button is let go. `src/tricks.js` watches wheel and button on the race's clock and tells the tricks apart:

- the end of a good slide makes a short push ready (blue button, 1.5 s, two at most); pushes in a row grow, a push together with a booster is the strongest
- pressed again while sliding: a second, deeper slide · let go and tapped against the slide, or thrown over with the button held: the slide is cut at once and pays into the gauge · a tap before the long slide, a slide right after a cut, or over to the other side: the gauge fills quicker · the wheel tapped on while the car rolls: it keeps sliding · a booster while sliding fills quicker · shallow slides lose hardly any speed
- off the line at the green light, landing after a jump, 0.8 s in the wake of a car, three quick taps on the free glass, a turn on the spot after a bump

The gauge fills by angle, speed and time, a little quicker for those behind. `HELP` in `src/race.js` is what the car does for a person: it follows part of the bend, comes back along the road, shies away from the banks. `TURN`, `WIDE`, `GAIN` say how far it turns, gripping and sliding. Every computer car aims at its own distance from the people (`aim`), so that there is company in front and behind.

## Together

`src/net.js` and `src/room.js` are the same as in the downhill game. Rooms have 6 digits (downhill 4, space track 5); a number typed in the wrong game leads to the right one. Every phone drives its own car without delay, the host also drives the computer's, `Race.hear` puts the others right.

## Tests

`node sim.test.mjs 5` races of the computer alone · `node human.mjs` drivers of different skill, with and without the tricks, against the computer (`keep0=3` tries another value of `HELP`) · `node feel.mjs` how far the car turns when the wheel is thrown over · `python3 touch.py` fingers and gestures · `python3 lesson.py` a robot does all lessons · `node net.test.mjs 4 60 0.02 3` four people, 60 ms one way, 2 % lost, 3 races · `python3 mp.py 3` real pages linked over WebRTC (local PeerServer on port 9000, the page on port 8773) · `python3 mp8.py 8 null` eight pages without pictures (`src/mini.js` built as `out/rally/mini.js`, `out/mini.html` = the page with it) · `python3 hear.py` loudness · `rally.html?test=1` stops the clock and offers `window.T`.
