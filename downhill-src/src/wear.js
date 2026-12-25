// How a marble breaks: a little more with every knock. One number, wear (0 whole .. 1), says everything: which splinters are out, how deep, how long the cracks are.
// Whoever steers a marble raises its wear and tells the others; from the seed of the race every phone works out the same scars.
export const CHIPS = 14, CRACKS = 9, WHERE = [0, 1, 0, 2, 1, 3, 0, 4, 2, 3, 1, 5, 4, 2], HOLLOW = 1.35; // HOLLOW: how round the hollows are (radius)
const cl = (x, a, b) => x < a ? a : x > b ? b : x, sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rnd = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** The scars a marble will get, in its own coordinates (its number sits at +z and at -z). c: where, from: at what wear it comes, deep: how deep it gets in the end (the marble's radius is 1). */
export function scars(seed, id) {
	const r = rnd((seed | 0) * 31 + id * 977 + 5), L = [], K = [], P = [], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
	for (let n = 0; P.length < 6 && n < 4000; n++) { const z = (r() * 2 - 1) * 0.74, a = r() * 6.2832, q = Math.sqrt(1 - z * z), c = [Math.cos(a) * q, Math.sin(a) * q, z]; if (P.every(p => dot(p, c) < Math.cos(n < 2000 ? 1.0 : 0.7))) P.push(c); } // six places where it breaks; more splinters come off next to the first one there
	for (let i = 0; i < CHIPS; i++) { const k = WHERE[i], main = WHERE.indexOf(k) === i; let c = P[k]; if (!main) { const a = r() * 6.2832, t = 0.30 + 0.22 * r(), u = Math.hypot(c[0], c[1]), e = [-c[1] / u, c[0] / u, 0], f = [-c[2] * e[1], c[2] * e[0], u], s = Math.sin(t); c = c.map((x, q) => x * Math.cos(t) + (e[q] * Math.cos(a) + f[q] * Math.sin(a)) * s); } L.push({ c, from: 0.012 + 0.80 * i / CHIPS, deep: main ? 0.095 + 0.085 * r() : 0.05 + 0.075 * r() }); }
	for (let j = 0; j < CRACKS; j++) { const p = L[crackAt(j)], a = r() * 6.2832, c = p.c, u = Math.abs(c[2]) < 0.8 ? [-c[1], c[0], 0] : [0, -c[2], c[1]], l = Math.hypot(...u); for (let k = 0; k < 3; k++) u[k] /= l; const v = [c[1] * u[2] - c[2] * u[1], c[2] * u[0] - c[0] * u[2], c[0] * u[1] - c[1] * u[0]]; K.push({ m: u.map((x, k) => x * Math.cos(a) + v[k] * Math.sin(a)), from: p.from + 0.04 + 0.10 * r(), long: 0.6 + 0.9 * r() }); }
	return { chips: L, cracks: K };
}
/** At which splinter a crack begins. */
export const crackAt = j => Math.floor(j * 1.5);
/** How deep a splinter is out, how long a crack is, at this wear. */
export const depth = (p, w) => w < p.from ? 0 : p.deep * (0.42 + 0.58 * sst(p.from, p.from + 0.34, w)) * (1 + 0.28 * w);
export const length = (k, w) => k.long * sst(k.from, k.from + 0.40, w);
/** A hollow turned to the ground lets the marble down a little: how much. x, y, z: straight down in the marble's own coordinates. */
export function dip(scar, w, x, y, z) { let m = 0; for (const p of scar.chips) { const h = depth(p, w); if (!h) break; const c = p.c[0] * x + p.c[1] * y + p.c[2] * z, D = 1 - h + HOLLOW, e = (1 + D * D - HOLLOW * HOLLOW) / (2 * D); if (c > e) m = Math.max(m, 1 - Math.cos(Math.acos(e) - Math.acos(Math.min(1, c)))); } return m; }
/** The splinter that came off or grew most between two wears. */
export function newest(scar, was, w) { let k = 0, m = -1; scar.chips.forEach((p, i) => { const d = depth(p, w) - depth(p, was); if (d > m) { m = d; k = i; } }); return scar.chips[k]; }

// ---------- what breaks it. Only for a marble that is steered here
/** add: how much; n: from the marble's middle towards the place that was hit [x, y, s]. */
export function knock(G, b, add, n) {
	if (b.net || b.fin || b.shield > 0 || add <= 0) return; if (G.t - b.cut < 0.15) add *= 0.35; b.cut = G.t; const was = b.wear; b.wear = Math.min(1, was + add * (1 - 0.45 * was)); if (b.wear > was) G.say({ k: 'chip', b, was, n });
}
export const HIT = { land: h => h < 6 ? 0 : 0.0008 * Math.min(h, 45), marble: h => h < 3 ? 0 : 0.004 + 0.00055 * Math.min(h, 40), wood: h => 0.028 + 0.0012 * Math.min(h, 60), scrap: (h, soft) => soft ? 0.014 : 0.045 + 0.0015 * h, down: 0.055, snow: 0.018 };
// ---------- what it does to the ride: very little
/** A broken marble does not land clean: it comes up again a little, and a little askew. Returns how fast it comes up. */
export function askew(G, b, hard, rx, rs) {
	if (b.net || b.fin || b.wear < 0.02 || hard < 3) return 0; const k = Math.min(hard, 32) * b.wear, side = k * 0.09 * (G.rnd() * 2 - 1), up = k * (0.05 + 0.08 * G.rnd()); b.vx += rx * side; b.vs += rs * side; b.hop = up / 16; return up;
}
/** Rolling on its edges: small pushes to one side and the other. v: how fast it rolls. */
export function rattle(G, b, dt, v, rx, rs) { if (b.net || b.fin || b.wear < 0.05 || (b.rat -= dt) > 0) return; b.rat = 0.09 + 0.20 * G.rnd(); const k = 0.55 * b.wear * sst(8, 45, v) * (G.rnd() * 2 - 1); b.vx += rx * k; b.vs += rs * k; }
