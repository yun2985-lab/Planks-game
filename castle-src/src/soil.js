// Land that is won from the sea: sand is poured in, the beach grows, walls and houses can stand on it, boats have to land farther out.
import { NX, NZ, D, W, X0, Z0, Z1, WIDE, HALF, CX, CZ, cl, ci, cj, at, noise } from './grid.js';
import { SHOP } from './game.js';
import { FIRST, PLOTS, OLD } from './city.js';
import { SHORE, LOAF } from './war.js';
export const /** how far the sand spreads from the line that is drawn (metres) */ REACH = 0.92, /** it reaches farther towards the land, so that no ditch stays between */ BACK_ = 1.5, /** how much lower than in the middle new ground lies at its rim */ FALL = 0.52,  /** how fast it rises, metres a second */ RISE = 0.36, /** how far out, how near to the castle, how far to the side the middle of a line may lie */ SOUTH = -4.6, NORTH = 1.2, SIDE = 3.75 + WIDE; const /** the edge of the water is looked for in so many places across: one for every half metre */ COAST = NX / 8;
const rim = d => { const e = Math.max(0, d - 0.20) * 1.25; return FALL * e * (2 - e); };
export const soil = {
	/** how high land can be heaped up everywhere: a little above the highest tide, rising towards the castle */
	ground() { const g = this.s.go, S = this.seed % 9973, L = this.high + 0.09; this.dry = this.high + 0.042; for (let j = 0; j < NZ + 2; j++) for (let i = 0; i < W; i++) { const x = X0 + (i - 0.5) * D, z = Z0 + (j - 0.5) * D, a = Math.abs(x); g[j * W + i] = Math.min(L + 0.012 * (z + 4.5), 0.30) + (noise(x * 0.8 + 7, z * 0.8 + 40, S + 11) - 0.5) * 0.030 - 1.2 * Math.max(0, a - 3.95 - WIDE) - 1.5 * Math.max(0, -4.95 - z) - 0.12 * Math.max(0, z - 1.25); } this.acre0 = 0; this.survey(); this.acre0 = this.acres / D / D; this.acres = 0; },
	/** where the middle of a stroke may go */
	field(x, z) { return [cl(x, -SIDE, SIDE), cl(z, SOUTH, NORTH)]; },
	/** how much sand it takes to make land along L: as much as is missing there. 0: there is land already */
	worth(L) {
		const s = this.s, g = s.go, b = s.b0, R = REACH * 0.96; let x0 = 9, x1 = -9, z0 = 9, z1 = -9, v = 0; const P = [L[0]]; for (let i = 0; i + 1 < L.length; i++) { const [ax, az] = L[i], u = L[i + 1][0] - ax, w = L[i + 1][1] - az, n = Math.max(1, Math.ceil(Math.sqrt(u * u + w * w) / 0.16)); for (let k = 1; k <= n; k++) P.push([ax + u * k / n, az + w * k / n]); } for (const [x, z] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
		for (let z = z0 - R + 0.06; z < z1 + R * BACK_; z += 0.125) for (let x = x0 - R + 0.06; x < x1 + R; x += 0.125) { if (x < 0.05 - HALF || x > HALF - 0.05 || z < -5.4 || z > Z1 - 0.1) continue; const n = at(x, z); if (g[n] <= b[n]) continue; let d = 9; for (let i = 0; i < P.length; i++) { const u = x - P[i][0]; let w = z - P[i][1]; if (w > 0) w /= BACK_; const e = u * u + w * w; if (e < d) d = e; } d /= R * R; if (d < 1) { const a = g[n] - rim(d) - b[n]; if (a > 0) v += a; } }
		v *= 0.015625; return v < 0.025 ? 0 : Math.max(1, Math.ceil(v / LOAF));
	},
	/** one moment of pouring at the place q for p */
	pour(q, p, dt) {
		const s = this.s, x = q.x, z = q.z, R = REACH * (0.90 + 0.20 * noise(x * 0.9 + 4, z * 0.9 + 9, this.seed % 997)), near = (q, r) => (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z) < r * r * (q.z > z ? 2.2 : 1);
		/* what lives in the sea swims away; where there is no more room it goes home */ for (const q of this.items) if (!q.gone && SHOP[q.i].sea && near(q, R + 0.40)) { q.z -= 1.1 * dt; if (q.z < -5.1) { q.gone = this.n - 200; const o = this.p[q.p]; if (o) o.shells = Math.min(this.full(o), o.shells + SHOP[q.i].c); this.say({ k: 'swam', it: q, p: q.p }); } }
		const I = this.items.filter(q => !q.gone && !SHOP[q.i].free && near(q, R + 0.05)), H = this.parts.filter(q => q.plot !== undefined && q.hp > 0 && (CX + q.x - x) * (CX + q.x - x) + (CZ + q.z - z) * (CZ + q.z - z) < R * R * 2.3), yi = I.map(q => s.b0[at(q.x, q.z)]), yh = H.map(q => s.b0[at(CX + q.x, CZ + q.z)]);
		const a = s.x.fill(ci(x), cj(z), R / D, RISE * dt * (1 + 0.25 * (p.has.wide ?? 0)), FALL, BACK_); if (!(a > 0)) return 0; let ch = false; I.forEach((q, i) => { const v = s.b0[at(q.x, q.z)] - yi[i]; if (v > 0) { q.y += v; ch = true; } }); H.forEach((q, i) => { const v = s.b0[at(CX + q.x, CZ + q.z)] - yh[i]; if (v > 0) { q.base += v; ch = true; } }); if (ch) this.redo(); this.fresh = true; return a;
	},
	/** after the land has changed: how much there is, which plots can be built on, where the water begins now */
	survey() {
		const b = this.s.b0, dry = this.dry, C = this.coast ??= new Array(COAST).fill(SHORE); let n = 0; for (let j = 44; j < 124; j++) for (let i = 1; i <= NX; i++) if (b[j * W + i] > dry) n++; this.acres = Math.max(0, n - this.acre0) * D * D; this.open = PLOTS.map(([x, z], i) => { if (i < OLD) return true; for (const [u, v] of [[0, 0], [0.30, 0], [-0.30, 0], [0, 0.30], [0, -0.30]]) if (b[at(CX + x + u, CZ + z + v)] < dry) return false; return true; });
		for (let k = 0; k < COAST; k++) { let z = 0; for (let j = 44; j < 124; j++) if (b[j * W + k * 8 + 4] > 0.02 && b[j * W + k * 8 + 6] > 0.02) { z = Z0 + (j - 0.5) * D; break; } C[k] = Math.min(SHORE, z - 0.30); }
	},
	/** where boats land and crabs come out of the water at x */
	strand(x) { const u = cl((x - X0) * 2 - 0.5, 0, COAST - 1), k = Math.min(COAST - 2, Math.floor(u)), f = u - k; return this.coast[k] * (1 - f) + this.coast[k + 1] * f; },
	/** how far out people walk at x */
	brink(x) { return Math.min(-2.6, this.strand(x) + 0.15); }
};
void NZ;
