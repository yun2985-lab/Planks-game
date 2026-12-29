// The ways over the water and over the land, to look at: where boats sail between the islands, where people walk on the land that has been won. The laws only know how long each way takes.
import { SPOT, NEAR6, place, tileAt, nature, steps, way } from './world.js';
const inner = (x, z) => x > -5.2 && x < 5.2 && z > -3.2 && z < 5;
/** is the place q, r open water? won(q, r): somebody has poured land there */
const wet = (q, r, won) => { const [x, z] = place(q, r); return !inner(x, z) && nature(q, r).l === 0 && !won?.(q, r) && x > -62 && x < 62 && z > -60 && z < 64; };
/** the points of a way, rounded off */
const round = (L, a, b) => { let P = L.map(t => place(...t)); if (a) P[0] = a; if (b) P[P.length - 1] = b; for (let k = 0; k < 3; k++) P = P.map((p, i) => i && i < P.length - 1 ? [(P[i - 1][0] + 2 * p[0] + P[i + 1][0]) / 4, (P[i - 1][1] + 2 * p[1] + P[i + 1][1]) / 4] : p); return P; };
/** the nearest open water to x, z */
const shore = (x, z, won) => { const [q, r] = tileAt(x, z); for (let k = 0; k < 9; k++) for (let a = -k; a <= k; a++) for (let b = -k; b <= k; b++) if (steps(a, b) === k && wet(q + a, r + b, won)) return [q + a, r + b]; return [q, r]; };
export function makeLanes() {
	const M = new Map(); let ver = -1;
	return { /** land has been won: some ways are another way now */ fresh(v) { if (v !== ver) { ver = v; M.clear(); } },
		/** over the water from A = [x, z] to B; a boat keeps away from the shores where it can */
		sail(id, A, B, won) { let P = M.get(id); if (P) return P; const L = way(shore(...A, won), shore(...B, won), (q, r) => { if (!wet(q, r, won)) return 0; let c = 1; for (const [u, v] of NEAR6) if (!wet(q + u, r + v, won)) { c = 2.2; break; } return c; }); P = L && L.length > 1 ? round([L[0], ...L, L.at(-1)], A, B) : [A, B]; M.set(id, P); return P; },
		/** over the land; dry(q, r): one can walk there */
		walk(id, A, B, dry) { let P = M.get(id); if (P) return P; const L = way(tileAt(...A), tileAt(...B), (q, r) => dry(q, r) ? 1 : 0); P = L && L.length > 1 ? round([L[0], ...L, L.at(-1)], A, B) : [A, B]; M.set(id, P); return P; } };
}
/** the place on way P at u (0 to 1): x, z and where it goes */
export const along = (P, u) => { const n = P.length - 1, c = (x, a, b) => x < a ? a : x > b ? b : x, i = Math.min(n - 1, Math.floor(c(u, 0, 1) * n)), t = c(u, 0, 1) * n - i, p = k => P[c(i + k, 0, n)], [a, b, e, d] = [p(-1), p(0), p(1), p(2)], h = j => 0.5 * (2 * b[j] + (e[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * e[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * e[j] + d[j]) * t * t * t), v = j => 0.5 * ((e[j] - a[j]) + 2 * (2 * a[j] - 5 * b[j] + 4 * e[j] - d[j]) * t + 3 * (3 * b[j] - a[j] - 3 * e[j] + d[j]) * t * t); return [h(0), h(1), v(0), v(1)]; };
void SPOT;
