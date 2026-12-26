# 지렁이 땅따먹기 — how it is made

Up to eight riders on giant worms win land in a desert for three minutes, while the evening turns to night. `worm.html` + `worm/` are the built page; here are the sources.

- `src/land.js` who owns which piece of sand (a grid of 512 × 512 cells of 0.8 m; whole numbers only, so every phone gets the same), closing a loop, giving land away
- `src/worms.js` the laws: moving, rushing, diving, open lines, cutting, bumping, grains of light, falling stars; what one phone settles for all (`judge`, `act`) and what the phones tell each other (`tell`, `hear`)
- `src/pilot.js` the computer's worms
- `src/dunes.js`, `src/sand.js` the desert: a repeating tile of dunes, a net that is finer near the eye, ripples, broken sand, lands with shining borders, the sky
- `src/maps.js` maps from above kept by the graphics chip: sand with furrows, how high every shadow reaches, the light of everything that glows, distance to the next border
- `src/body.js`, `src/worm3d.js`, `src/rider.js` the worms and their riders; `src/glow.js` everything made of light; `src/dust.js` clouds of sand
- `src/air.js` sun, moon and haze through the evening; `src/lens.js` the camera: shafts of sun and glowing haze, motion blur, bloom, tone
- `src/stage.js` puts the picture together; `src/main.js` hands, eye, signs, pages; `src/sound.js` all sound; `src/tags.js` names
- `src/multi.js`, `src/room.js`, `src/net.js` playing together: rooms with three digits, phone to phone (PeerJS)
- `gen/` makes the pictures and shapes in `worm/`: `dunes.c`, `dunes256.c`, `land.py` (wind-blown dunes), `ripple.py`, `hide.py` (the worms' armour), `rider.py` (the rider). The clouds (`puff.webp`) come from the rally's `gen`.

Build: `build.sh` (needs `three` and `peerjs` from npm and `esbuild`). Tests: `sim.test.mjs` whole games of the computers, `human.mjs` how people of different skill fare, `net.test.mjs` several phones over bad lines in one program, `mp.py`, `mp8.py` really linked pages, `touch.py` fingers and keys, `real.py` a whole game with its own clock, `hear.py` loudness, `cost.py` drawing work.
