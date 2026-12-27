// How long does a wall last that nobody mends? node wear.test.mjs [level] : height left after every wave, for walls at different places
import { readFileSync } from 'fs'; import { Game, loadSea, KIND_OF, at } from './src/game.js';
const sea = await loadSea(readFileSync(process.env.WASM ?? 'assets/sea.wasm')), level = +process.argv[2] || 1;
const wall = z => [[1.7, z + 0.75], [1.65, z + 0.3], [1.2, z], [0.6, z - 0.12], [0, z - 0.15], [-0.6, z - 0.12], [-1.2, z], [-1.65, z + 0.3], [-1.7, z + 0.75]];
const line = (g, t, L) => L.forEach((q, i) => g.act({ k: 'l', p: 0, t, f: i === 0 ? 0 : i === L.length - 1 ? 2 : 1, x: q[0] * 100, z: q[1] * 100 }));
const T0 = (process.env.SET ?? "").split(",").filter(Boolean).map(q => q.split(":").map(Number)), run = (name, z, more = () => { }, seed = 5) => {
	const g = new Game({ sea, seed, humans: 1, level }), L = wall(z), P = []; for (let i = 0; i + 1 < L.length; i++) for (let k = 0; k < 6; k++) P.push([L[i][0] + (L[i + 1][0] - L[i][0]) * k / 6, L[i][1] + (L[i + 1][1] - L[i][1]) * k / 6]);
	const H = () => { let s = 0; for (const [x, z] of P) { let y = 0; for (let e = -4; e <= 4; e++) y = Math.max(y, g.s.b[at(x, z + e * 0.0625)] - g.s.b0[at(x, z + e * 0.0625)]); s += y; } return s / P.length; };
	line(g, 0, L); for (const [i, v] of T0) g.s.x.set(i, v); g.spawn.length = 0; while (g.t < 12) g.step(); more(g, L); while (g.t < g.W[0].t - 0.2) g.step(); const h0 = H(), n0 = g.blocks.length, O = []; for (let i = 0; i < 10; i++) { const to = i < 9 ? g.W[i + 1].t : g.end; while (g.t < to && !g.done) { g.step(); g.events.length = 0; } O.push((H() / h0 * 100).toFixed(0).padStart(3) + '/' + String(g.blocks.length).padStart(2)); if (g.done) break; } console.log(name.padEnd(30), 'at first', h0.toFixed(2), 'm', n0, 'blocks |', O.join(' '), '| castle', (g.hp * 100).toFixed(0)); };
console.log('height left in % / blocks left after wave 1..10'); for (const z of [-0.75, -0.35, 0.1]) run('wall at ' + z, z); run('patted, at -0.35', -0.35, (g, L) => line(g, 2, L));
if (process.argv[3] && !["stud", "sun"].includes(process.argv[3])) for (const k of process.argv[3].split(',')) run('with ' + k, -0.35, (g, L) => { for (const [x, z] of [[-1.2, -0.35], [0, -0.5], [1.2, -0.35]]) { g.p[0].shells = 60; g.act({ k: 'i', p: 0, i: KIND_OF[k], x: x * 100, z: z * 100, a: 0 }); } });
if (process.argv[3] === 'stud') run('with pebbles', -0.35, (g, L) => { g.p[0].shells = 60; line(g, 3, L); });
if (process.argv[3] === 'sun') run('with sunshine', -0.35, (g, L) => { g.p[0].shells = 60; g.act({ k: 'i', p: 0, i: KIND_OF.sun, x: 0, z: 0, a: 0 }); });
