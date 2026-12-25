// The way from the space station down to the mountain, as numbers. No pictures here.
//
// Two sizes at once. Everything near the marbles (rings, scrap, the marbles themselves) lives in the small world of the game: metres, some 300 a second.
// The Earth lives in the true world: four hundred kilometres to fall. M(l) says how many true metres one metre of the game is worth at this place of the way.
// It is about 250 at the start, shrinks steadily and is 1 for the last kilometres, so that both worlds are the same one before the marbles touch the snow.
// Both ways point the same way everywhere, therefore the Earth moves in the picture as it would if the marbles really flew that fast.
import { ground, height } from './land.js';
import { knock, HIT } from './wear.js';
const D = Math.PI / 180, cl = (x, a, b) => x < a ? a : x > b ? b : x, sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
export const RE = 6371000, SEA = 400; // radius of the Earth; the game's height 0 is so high above the sea
export const LEN = 16400, DL = 10, N = LEN / DL + 1; // metres of the game from the station to the landing
export const LAND = { x: -46, s: 312 };
/** l: metres (of the game) still to go to the landing. How steep, and how far to the side it points. */
const steep = l => mix(mix(mix(39.6, 46, sst(3200, 7000, l)), 37, sst(11600, 14600, l)), 31, sst(14800, 16100, l)) * D;
const side = l => (-7 * sst(900, 0, l) + 9 * Math.sin((l - 1700) * 2 * Math.PI / 3300) * sst(1700, 3300, l) * sst(15800, 14300, l)) * D;
const grow = l => sst(1500, 2700, l) / mix(mix(2150, 2450, sst(6000, 10000, l)), 3200, sst(11000, 15000, l));
/** Tables, one entry every DL metres of the way: [game x, y, s, true X, Y, Z, M, steep, side] */
export const T = Array.from({ length: 9 }, () => new Float64Array(N)); let ready = false, sTop = 0;
export function layPath() {
	if (ready) return T; ready = true; let x = LAND.x, y = height(LAND.x, LAND.s) + 1, s = LAND.s, X = x, Y = y, Z = -s, m = 1;
	for (let i = 0; i < N; i++) {
		const l = i * DL; T[0][i] = x; T[1][i] = y; T[2][i] = s; T[3][i] = X; T[4][i] = Y; T[5][i] = Z; T[6][i] = m; T[7][i] = steep(l); T[8][i] = side(l);
		for (let k = 0; k < 4; k++) { const q = l + (k + 0.5) * DL / 4, d = DL / 4, a = steep(q), b = side(q), c = Math.cos(a), dx = Math.sin(b) * c, dy = -Math.sin(a), ds = Math.cos(b) * c, M = m * Math.exp(grow(q) * d / 2); x -= dx * d; y -= dy * d; s -= ds * d; X -= dx * d * M; Y -= dy * d * M; Z += ds * d * M; m *= Math.exp(grow(q) * d); }
	}
	sTop = T[2][N - 1]; return T;
}
/** How far still to the landing, from the place s on the course (s falls steadily with l). */
export function toGo(s) { let a = 0, b = N - 1; if (s >= T[2][0]) return T[2][0] - s; if (s <= T[2][b]) return LEN + (T[2][b] - s); while (b - a > 1) { const k = (a + b) >> 1; if (T[2][k] > s) a = k; else b = k; } return (a + (T[2][a] - s) / (T[2][a] - T[2][b])) * DL; }
export const at = (k, l) => { const u = cl(l / DL, 0, N - 1.0001), i = Math.floor(u); return T[k][i] + (T[k][i + 1] - T[k][i]) * (u - i); };
/** Height above the sea of a true place, metres. */
export const above = (X, Y, Z) => Math.sqrt(X * X + (RE + Y) ** 2 + Z * Z) - RE + SEA;
/** The true place that belongs to a place of the game. out: X, Y, Z and how many true metres one metre of the game is worth there. */
export function truly(x, y, s, out = []) { if (s >= T[2][0]) { out[0] = x; out[1] = y; out[2] = -s; out[3] = 1; return out; } const l = toGo(s), m = at(6, l); out[0] = at(3, l) + (x - at(0, l)) * m; out[1] = at(4, l) + (y - at(1, l)) * m; out[2] = at(5, l) - (s - at(2, l)) * m; out[3] = m; return out; }

// ---------- riding down the sky. The way is a wide tube; one steers sideways and up and down in it
const R = 1; /** how far from the middle one may go */ export const tube = l => { const out = sst(LEN - 130, LEN - 520, l); return [mix(24, mix(13.5, 34, out), sst(500, 1700, l)), 21 * sst(200, 1500, l) * out]; }; // on the rails of the station there is no up and down
/** The speed that belongs to a place of the way, m/s. */ export const cruise = l => mix(176, 300, sst(120, 2100, l));
/** What the meter shows: the true pace of things that come back from space, km/h for one m/s of the game. */
export const shown = l => 3.6 * mix(1, 26, sst(2600, 11800, l) ** 1.6);
const dir = [0, 0, 0]; export const along = (l, o = dir) => { const a = at(7, l), b = at(8, l), c = Math.cos(a); o[0] = Math.sin(b) * c; o[1] = -Math.sin(a); o[2] = Math.cos(b) * c; return o; };
const rnd = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** A place in the tube: l to go, x and y from its middle. */ const spot = (l, x, y, more) => ({ x: at(0, l) + x, y: at(1, l) + y, s: at(2, l), l, ox: x, oy: y, ...more });
/** Rings of the way down, first the highest. */
export function skyRings() { const L = [], r = rnd(41); for (let l = 15150, i = 0; l > 640; l -= 318 + 90 * r(), i++) { const [X, Y] = tube(l), a = i * 1.17 + 0.8 * r(), k = 0.45 + 0.5 * r(); L.push(spot(l, Math.sin(a) * X * k * 0.8, Math.cos(a * 0.83 + 1) * Y * k * 0.75, { r: 5.8 })); } return L; }
export function skyBoxes() { const L = []; [14300, 12050, 9850, 7600, 5350, 3150].forEach((l, row) => { for (const k of [-1, -1 / 3, 1 / 3, 1]) L.push(spot(l, k * 25, (row % 2 ? -1 : 1) * k * 7 + (row % 3 - 1) * 4, { row: row - 10, got: -9 })); }); return L; }
/** What is in the way: scrap of satellites, burning pieces lower down, balloons over the mountains. kind 0 panel, 1 tank, 2 satellite, 3 rock, 4 girder, 5 burning, 6 balloon */
export function skyJunk(rings, boxes) {
	const L = [], r = rnd(77), free = (q, m) => !rings.some(g => Math.abs(g.s - q.s) < 24 && Math.hypot(g.x - q.x, g.y - q.y) < g.r + m + 4) && !boxes.some(g => Math.abs(g.s - q.s) < 16 && Math.hypot(g.x - q.x, g.y - q.y) < m + 5);
	for (let l = 15500; l > 9300; l -= 46 + 60 * r()) { const [X, Y] = tube(l), kind = [0, 0, 1, 2, 3, 3, 4][r() * 7 | 0], size = [2.6, 2.1, 2.9, 2.4 + 2.2 * r(), 2.6][kind], out = r() < 0.42, a = r() * 6.283, k = out ? 1.25 + 0.9 * r() : Math.sqrt(r()) * 0.95, q = spot(l, Math.cos(a) * X * k, Math.sin(a) * Y * k * (out ? 1.35 : 1), { r: size, kind, a: r() * 6.283, w: 0.3 + 1.5 * r(), q: [r() - 0.5, r() - 0.5, r() - 0.5] }); if (free(q, size)) L.push(q); }
	for (let l = 9150; l > 5000; l -= 170 + 150 * r()) { const [X, Y] = tube(l), a = r() * 6.283, k = 0.25 + 0.85 * Math.sqrt(r()), q = spot(l, Math.cos(a) * X * k, Math.sin(a) * Y * k, { r: 1.5 + r(), kind: 5, a: r() * 6.283, w: 2 + 2 * r(), q: [r() - 0.5, r() - 0.5, r() - 0.5] }); if (free(q, 3)) L.push(q); }
	[[3560, -46, -6], [3080, 41, 9], [2620, -39, 12], [2230, 50, -14], [1840, -52, -4], [1480, 38, 14], [1130, -44, -16]].forEach(([l, x, y], i) => L.push(spot(l, x, y, { r: 11.5, kind: 6, a: i * 2.1, w: 0.05, q: [0, 1, 0], c: i })));
	return L.sort((a, b) => a.s - b.s);
}
/** One step of a marble in the sky. G: the race. Says true when it has touched the snow. */
const g3 = [0, 0, 0];
export function fly(G, b, dt) {
	const l = toGo(b.s), [tx, ty, ts] = along(l), px = at(0, l), py = at(1, l), [X, Y] = tube(l), calm = b.stun > 0 || b.whirl > 0 ? 0.3 : 1; let v = b.vs / ts, wx = b.vx - v * tx, wy = b.vy - v * ty; const ox = b.x - px, oy = b.y - py; b.ax = b.steer * 22; b.ground = false; b.air = 0;
	let ax = b.steer * 58 * calm, ay = b.lift * 44 * calm * Math.min(1, Y / 12); if (Math.abs(ox) > X) ax -= Math.sign(ox) * (Math.abs(ox) - X) * 6; if (Math.abs(oy) > Y) ay -= Math.sign(oy) * (Math.abs(oy) - Y) * 5; const e = 1 - Math.exp(-dt / 0.17); wx += (ax - wx) * e; wy += (ay - wy) * e;
	if (b.stun > 0) b.stun -= dt; if (b.whirl > 0) { b.whirl -= dt; wx += Math.cos(G.t * 9 + b.id) * 120 * dt; wy += Math.sin(G.t * 9 + b.id) * 120 * dt; }
	let V = cruise(l), more = 0; if (b.boost > 0) { b.boost -= dt; more = 78; } if (b.rocket > 0) { b.rocket -= dt; more = Math.max(more, 125); } if (b.kick > 0) b.kick -= dt; if (b.pull > 0 && !b.net) more += b.pull * 4.5; if (b.whirl > 0) V *= 0.6; else if (b.stun > 0) V *= 0.82;
	if (!b.human) { const d = G.pace - b.s; more += (d < 0 ? Math.max(-38, d / 6) : Math.min(16, d / 10)) + (b.skill - 1) * 190; } else if (G.humans > 1) more += cl((G.top - b.s - 20) / 6, 0, 26); // a friend who fell behind gets a little wind in the back
	const late = sst(250, 1900, l); v += cl((V + more * (0.35 + 0.65 * late) - v) * (v > V ? 0.75 : 1.15), -150, 150) * dt; if (v < 12) v = 12; b.vs = v * ts; b.vx = v * tx + wx; b.vy = v * ty + wy; const s0 = b.s; b.x += b.vx * dt; b.y += b.vy * dt; b.s += b.vs * dt; b.up[0] = 0; b.up[1] = 1; b.up[2] = 0; if (b.ghost > 0) b.ghost -= dt; b.near = null;
	for (let i = b.ji ?? 0; i < G.junk.length; i++) { const q = G.junk[i]; if (q.s < s0 - 14) { b.ji = i + 1; continue; } if (q.s > b.s + 14) break; const c = q.kind === 6 ? 6.5 : 0, dx = b.x - q.x, dy = b.y - q.y - c, ds = b.s - q.s, d2 = dx * dx + dy * dy + ds * ds, m = q.r + R; if (d2 < (m + 9) ** 2 && d2 > m * m) b.near = q; if (d2 >= m * m || b.ghost > 0 || b.rocket > 0) continue;
		const d = Math.sqrt(d2) + 0.01, hard = Math.min(45, Math.abs(b.vx * dx + b.vy * dy + b.vs * ds) / d * 0.16 + 9); b.ghost = 0.6; const k = q.kind === 6 ? 0.8 : 0.66, sx = (ox >= q.ox ? 1 : -1), sy = oy >= q.oy ? 1 : -1; b.vx = v * k * tx + sx * 46; b.vy = v * k * ty + sy * 26; b.vs = v * k * ts; if (G.t - b.hit > 0.25) { G.say({ k: 'crash', b, q, hard }); knock(G, b, HIT.scrap(hard, q.kind === 6), [-dx / d, -dy / d, -ds / d]); } b.hit = G.t; if (!G.quiet) q.hitT = G.t; }
	if (l < 420 && b.y - R <= ground(b.x, b.s, g3)) return true; return b.s > LAND.s + 40;
}
/** The computer's hand in the sky: rings, boxes, and around the scrap. Sets b.want and b.up_. */
export function skyPilot(G, b, dt) {
	if ((b.laneT -= dt) < 0) { b.laneT = 1.4 + G.rnd() * 2.4; b.lane = (G.rnd() * 2 - 1) * 0.6; b.lane2 = G.rnd() * 2 - 1; } const l = toGo(b.s), v = Math.max(60, b.vs), [X, Y] = tube(l), ox = b.x - at(0, l), oy = b.y - at(1, l), [tx, ty, ts] = along(l), wx = b.vx - b.vs / ts * tx, wy = b.vy - b.vs / ts * ty; let gx = b.lane * 1.4 * X, gy = (b.lane2 ?? 0) * 0.75 * Y;
	const ring = G.rings.find(q => q.s > b.s + v * 0.12 && q.s < b.s + v * 1.35 && q.l); if (ring && (b.id * 7 + G.rings.indexOf(ring)) % 5 < 3) { gx = ring.ox; gy = ring.oy; } else if (!b.item) { let q = null, m = 1e9; for (const e of G.boxes) { if (!e.l || e.s < b.s + v * 0.12) continue; if (e.s > b.s + v * 1.3 || (q && e.row !== q.row)) break; const o = Math.hypot(e.ox - ox, e.oy - oy); if (o < m) { m = o; q = e; } } if (q) { gx = q.ox; gy = q.oy; } }
	let kx = (gx - ox - wx * 0.22) / 13, ky = (gy - oy - wy * 0.22) / 11; for (let i = b.ji ?? 0; i < G.junk.length; i++) { const q = G.junk[i], ds = q.s - b.s; if (ds < 0) continue; if (ds > v * 0.8) break; const t = ds / v, dx = ox + wx * t - q.ox, dy = oy + wy * t - q.oy - (q.kind === 6 ? 6.5 : 0), d = Math.hypot(dx, dy), m = q.r + R + 2.2; if (d < m) { const k = (1 - d / m) * (1.5 - t) * 2.2; kx += (Math.abs(dx) < 0.3 ? (b.id % 2 ? 1 : -1) : dx / d) * k; ky += dy / (d + 0.1) * k; } }
	b.wantUp = cl(ky, -1, 1); return cl(kx, -1, 1);
}
