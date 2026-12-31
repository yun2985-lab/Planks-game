// The ground of the whole world outside of the field, written down once on a net of 12.5 cm: how high it lies above the middle of the sea, and the rim (0 in the middle of an island, 1 where the water begins). Land that somebody pours into the sea is added to it. This is for looking at: the laws only count places (world.js).
import { SPOT, ISLES, DUEL, AWAY, BACK, rimOf, landOf, ownRim, ownLand, inField, sst, vn } from './world.js';
import { Z0, Z1, HALF, WIDE, LONG } from './grid.js';
export { BACK };
/** The island that is looked at from near by, with all that goes on there: its number, where its castle stands, half its width, half its depth. It is always the one that is nearest to the eye (see aim) */
export const ISLE = { s: 1, x: SPOT[1].x, z: SPOT[1].z, rx: SPOT[1].rx, rz: SPOT[1].rz, k: 1 };
export const LW = 1024, LH = 1024, LX = -64, LZ = -62, LD = 0.125, SEA = -2.1, HEIGHT = new Float32Array(LW * LH).fill(SEA), RIM = new Float32Array(LW * LH).fill(13);
const col = x => Math.max(0, Math.min(LW - 1, Math.floor((x - LX) / LD))), row = z => Math.max(0, Math.min(LH - 1, Math.floor((z - LZ) / LD))), cl = (x, a, b) => x < a ? a : x > b ? b : x;
/** how high the edge of the field lies (the beach in it is another one in every game): along its left, its right and its back side */
const SIDE_ = Math.round((Z1 - Z0) / LD) + 4, WEST = new Float32Array(SIDE_).fill(0.3), EAST = new Float32Array(SIDE_).fill(0.3), ACROSS = Math.round(2 * HALF / LD) + 4, REAR = new Float32Array(ACROSS).fill(0.42), line = (A, u) => { u = cl(u, 0, A.length - 1.001); const i = Math.floor(u); return A[i] * (1 - u + i) + A[i + 1] * (u - i); };
const FRONT = new Float32Array(ACROSS).fill(-0.4), edge = (x, z) => z > Z1 ? line(REAR, (x + HALF) / LD) : z < -8 && x > -HALF && x < HALF ? line(FRONT, (x + HALF) / LD) : line(x < 0 ? WEST : EAST, (z + 8) / LD);
let duel_ = false; /** islands that are not there just now */
export const hidden = s => duel_ ? AWAY.includes(s) : s === DUEL;
/** what nature has made of the point x, z: [height, rim]. Where two islands come near each other the higher ground counts */
const natural = (x, z) => { let r = ownRim(x, z), h = r > 1.9 ? SEA : Math.max(SEA, ownLand(x, z) + edge(x, z)); if (r > 1.9) r = 13; return others(x, z, h, r); }, others = (x, z, h = SEA, r = 13) => { for (let k = 1; k <= DUEL; k++) { if (hidden(k)) continue; const o = SPOT[k], a = x - o.x, c = z - o.z; if (a > 14 || a < -14 || c > 14 || c < -14 || !done.has(k)) continue; const v = rimOf(k, x, z); if (v > 2.1) continue; h = Math.max(h, landOf(k, x, z, v)); r = Math.min(r, v); } return [h, r]; };
const box = (x0, x1, z0, z1, f) => { const i0 = col(x0), i1 = col(x1), j0 = row(z0), j1 = row(z1); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(j * LW + i, LX + (i + 0.5) * LD, LZ + (j + 0.5) * LD); return [i0, i1, j0, j1]; };
/** which parts have been written since the picture was made: [from column, to column, from row, to row] */
export const news = []; const done = new Set(), /** the own island without the field's edge: how high, how far from its middle; what lay there before: another island */ REL = { h: null, r: null, o: null, q: null };
/** writes down island s (0: the own one) as it is by nature */
export function form(s) {
	if (done.has(s)) return; done.add(s); const o = SPOT[s], w = Math.max(12, o.rx * 2.4); news.push(box(o.x - w, o.x + w, o.z - w, o.z + w, (n, x, z) => { if (inField(x, z)) return; const r = rimOf(s, x, z); if (r > 2.1) return; HEIGHT[n] = Math.max(HEIGHT[n], landOf(s, x, z, r)); RIM[n] = Math.min(RIM[n], r); }));
}
/** the own island is written anew round about the beach of a new game. e(x, z): how high the beach lies there by nature */
export function own(e) {
	const IN = HALF - 0.03, far = 15.2 + WIDE;
	for (let j = 0; j < SIDE_; j++) { WEST[j] = e(-IN, cl(-8 + j * LD, -7.97, Z1 - 0.03)); EAST[j] = e(IN, cl(-8 + j * LD, -7.97, Z1 - 0.03)); } for (let i = 0; i < ACROSS; i++) { REAR[i] = e(cl(-HALF + i * LD, -IN, IN), Z1 - 0.03); FRONT[i] = e(cl(-HALF + i * LD, -IN, IN), -7.97); }
	if (!REL.h || REL.d !== duel_) { REL.d = duel_; const h = [], r = [], o = [], q = []; box(-far, far, -20, 14 + LONG, (n, x, z) => { /* towards the sea in front the rim comes nearer little by little: a step would be seen in the water */ const v = inField(x, z) ? 0 : Math.max(ownRim(x, z), 1.01 * sst(1.6, -1.3, z)); r.push(v); h.push(v > 1.9 ? 0 : ownLand(x, z)); const [H0, R0] = others(x, z); o.push(H0); q.push(R0); }); REL.h = Float32Array.from(h); REL.r = Float32Array.from(r); REL.o = Float32Array.from(o); REL.q = Float32Array.from(q); }
	let k = 0; news.push(box(-far, far, -20, 14 + LONG, (n, x, z) => { const i = k++, r = REL.r[i]; if (r > 1.9) return; HEIGHT[n] = inField(x, z) ? e(x, z) : Math.max(REL.o[i], REL.h[i] + edge(x, z)); RIM[n] = Math.min(REL.q[i], r); }));
}
for (let s = 1; s < 7; s++) form(s); own((x, z) => z > 3 + LONG ? 0.46 : 0.3);
/** the islands that are farther away, one with every call; false: all are there */
export const more = () => { for (let s = 7; s <= ISLES; s++) if (!done.has(s)) { form(s); return true; } return false; }, /** how many are there */ formed = () => done.size;
/** the height there: between the points of the net */
export const heights = (x, z) => { const u = cl((x - LX) / LD - 0.5, 0, LW - 1.001), v = cl((z - LZ) / LD - 0.5, 0, LH - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * LW + i, H = HEIGHT; return (H[k] * (1 - a) + H[k + 1] * a) * (1 - b) + (H[k + LW] * (1 - a) + H[k + LW + 1] * a) * b; }, rims = (x, z) => RIM[row(z) * LW + col(x)];
/** in a duel the sea behind the own beach looks different */
export function arena(on) { if (duel_ === on) return; duel_ = on; done.add(DUEL); news.push(box(-22, 22, Z1, 31 + LONG, (n, x, z) => { if (!inField(x, z)) [HEIGHT[n], RIM[n]] = natural(x, z); })); }
/** where the eye looks: this island is the one with all its life from now on. true: it is another one */
export const aim = s => { if (ISLE.s === s || !SPOT[s]) return false; const o = SPOT[s]; Object.assign(ISLE, { s, x: o.x, z: o.z, rx: o.rx, rz: o.rz }); return true; };

// ---------- land that is won, place by place. top: how high it is to stand; f: how much of it is there already (0 to 1)
export const RND = 1.95, TOP = 0.34; /** sand that runs out flat into the water, uneven at the edge like every shore: how much lower than its top it lies at d metres from the middle line */
const rough = (x, z) => (vn(x * 1.7 + 3, z * 1.7) - 0.5) * 0.22 + (vn(x * 0.55 + 7, z * 0.55 + 1) - 0.5) * 0.30, heap = (d, k) => { const e = d - 0.52 + k; return e <= 0 ? 0 : 0.10 * sst(0, 0.18, e) + 1.35 * e * e + 0.16 * e; };
/** L: [{ x, z, f, top }] all heaps near there; writes down anew what lies round about x, z. Two that lie side by side are one piece of land */
export function pour(x0, z0, L) {
	const N = [], M = []; for (const q of L) if (Math.abs(q.x - x0) < RND * 2 + 0.2 && Math.abs(q.z - z0) < RND * 2 + 0.2) N.push(q); for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], b = N[j], u = b.x - a.x, w = b.z - a.z, l = u * u + w * w; if (l < 1.05) M.push({ a, b, u, w, l, x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, p: Math.abs(u) / 2 + RND, o: Math.abs(w) / 2 + RND }); }
	let row_ = NaN, A = N, B = M, best = -9, k1 = 0, k2 = 0, h = 0; const lay = (d2, top, f) => { if (d2 > RND * RND || !(f > 0)) return; const d = Math.sqrt(d2), flat = top - heap(d, k1) + k2, v = h >= flat ? h + (Math.min(h, top + 0.10) - h) * sst(0.62, 0.40, d) * f : h + (flat - h) * f; if (v > best) best = v; };
	news.push(box(x0 - RND, x0 + RND, z0 - RND, z0 + RND, (n, x, z) => {
		if (inField(x, z)) return; const [h_, r] = natural(x, z); h = h_; best = -9; k1 = rough(x, z); k2 = (vn(x * 1.3, z * 1.3 + 5) - 0.5) * 0.05; if (z !== row_) { row_ = z; A = N.filter(q => Math.abs(z - q.z) < RND); B = M.filter(q => Math.abs(z - q.z) < q.o); }
		for (const q of A) { const e = x - q.x; if (e < RND && e > -RND) lay(e * e + (z - q.z) * (z - q.z), q.top, q.f); } for (const q of B) { const v = x - q.x; if (v > q.p || v < -q.p) continue; const { a, b, u, w, l } = q, e = x - a.x, o = z - a.z, t = (e * u + o * w) / l; if (t <= 0 || t >= 1) continue; const X = e - u * t, Z = o - w * t; lay(X * X + Z * Z, a.top + (b.top - a.top) * t, Math.min(a.f, b.f)); }
		if (best < -8) { HEIGHT[n] = h; RIM[n] = r; return; } HEIGHT[n] = best; RIM[n] = Math.min(r, best > 0.05 ? 0.80 + 0.2 * sst(0.26, 0.05, best) : 1.0 + 1.15 * sst(0.05, -1.6, best)); }));
}
let up_ = false; /** in a duel: land that has been won on the island over there. f(x, z), seen from the middle of its castle: how high it lies, below -5: none */
export function raise(f) { if (!f && !up_) return; up_ = !!f; const o = ISLE; news.push(box(o.x - 4.8, o.x + 4.8, o.z - 7.5, o.z + 1.5, (n, x, z) => { if (inField(x, z)) return; [HEIGHT[n], RIM[n]] = natural(x, z); const y = f ? f(x - o.x, z - o.z) : -9; if (y > HEIGHT[n]) { HEIGHT[n] = y; RIM[n] = Math.min(RIM[n], 0.9); } })); }
/** how high the sea stands at x, z when it stands at t before the castle (see ground.js) */
export const seaAt = (x, z, t) => { const a = Math.max(0, Math.abs(x) - HALF), b = Math.max(0, z - Z1, -8 - z); return t + (-0.04 + (t + 0.04) * 0.4 - t) * sst(5, 15, Math.sqrt(a * a + b * b)); };
