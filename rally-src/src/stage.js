// The stage as numbers: the line of the road, the height of the land, the trees, where the sun falls. World: x right, y up, -z ahead at the start.
// Road space: u = metres from the first row of the road, d = metres to the right of its middle.
import { LENGTH, START, FINISH, JUMPS, SHEDS, ARCHES, CROWD } from './plan.js';
export { LENGTH, START, FINISH, JUMPS, SHEDS, ARCHES, CROWD };
export const STEP = 2, NX = 384, NZ = 1536, CELL = 4, X0 = -768, Z0 = -3072, VER = '?v=3', COLS = 4, PART = LENGTH / COLS; // the light on the road lies in COLS pieces side by side
export let N = 0, P = null, H = null, TREES = null, LIGHT = null, LEN = 0;
export const cl = (x, a, b) => x < a ? a : x > b ? b : x, sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
export const unzip = async url => new Uint8Array(await new Response((await (await fetch(url)).blob()).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
export function decode(b) {
	let o = 0; const int = () => { const v = new DataView(b.buffer, b.byteOffset + o, 4).getInt32(0, true); o += 4; return v; }, planes = (n, k) => { const r = new Int32Array(n); for (let i = 0; i < n; i++) { let z = 0; for (let q = 0; q < k; q++) z = z * 256 + b[o + q * n + i]; r[i] = z % 2 ? -(z + 1) / 2 : z / 2; } o += n * k; return r; };
	N = int(); LEN = N * STEP; P = new Float64Array(N * 8); [512, 512, 1024, 16384, 262144, 16, 16, 64].forEach((m, c) => { const d = planes(N, 4); let v = 0, s = 0; for (let i = 0; i < N; i++) { v += d[i]; s += v; P[i * 8 + c] = s / m; } });
	const n = NX * NZ, d = planes(n, 2), q = new Int32Array(n); H = new Float32Array(n); for (let j = 0, i = 0; j < NZ; j++) for (let k = 0; k < NX; k++, i++) { q[i] = d[i] + (k ? q[i - 1] : 0) + (j ? q[i - NX] : 0) - (k && j ? q[i - NX - 1] : 0); H[i] = q[i] * 0.025; }
	const m = int(), x = planes(m, 2), z = planes(m, 2); TREES = new Float32Array(m * 5); let a = 0, c = 0; const g = [0, 0, 0]; for (let i = 0; i < m; i++) { a += x[i]; c += z[i]; const X = a / 5 + X0, Z = c / 5 + Z0; ground(X, Z, g); TREES.set([X, g[0], Z, b[o + i] / 5, b[o + m + i]], i * 5); }
}
export const setLight = a => { LIGHT = a; }; // 128 across, half a metre along
const wx = new Float64Array(4), wy = new Float64Array(4), dx = new Float64Array(4), dy = new Float64Array(4);
const bs = (f, w, d) => { const g = 1 - f, f2 = f * f; w[0] = g * g * g / 6; w[1] = (3 * f2 * f - 6 * f2 + 4) / 6; w[2] = (-3 * f2 * f + 3 * f2 + 3 * f + 1) / 6; w[3] = f2 * f / 6; d[0] = -g * g / 2; d[1] = (9 * f2 - 12 * f) / 6; d[2] = (-9 * f2 + 6 * f + 3) / 6; d[3] = f2 / 2; };
/** Height of the land and its slope along x and z. */
export function ground(x, z, out) {
	const u = (x - X0) / CELL, v = (z - Z0) / CELL, i = Math.floor(u), j = Math.floor(v); bs(u - i, wx, dx); bs(v - j, wy, dy); let h = 0, hx = 0, hz = 0;
	for (let b = 0; b < 4; b++) { const J = cl(j + b - 1, 0, NZ - 1) * NX; let r = 0, q = 0; for (let a = 0; a < 4; a++) { const y = H[J + cl(i + a - 1, 0, NX - 1)]; r += y * wx[a]; q += y * dx[a]; } h += r * wy[b]; hx += q * wy[b]; hz += r * dy[b]; }
	out[0] = h; out[1] = hx / CELL; out[2] = hz / CELL; return h;
}
const tmp = [0, 0, 0]; export const land = (x, z) => ground(x, z, tmp);
/** One number of the road at u: 0 x, 1 z, 2 y, 3 heading, 4 curvature (+ right), 5 6 clear to the left and right, 7 inside a gallery. */
export function row(u, c) { const v = u / STEP, k = cl(Math.floor(v), 0, N - 2), f = c < 2 || c === 3 ? v - k : cl(v - k, 0, 1); if (c < 2 && (f < 0 || f > 1)) { const e = f < 0 ? 0 : N - 1, h = P[e * 8 + 3]; return P[e * 8 + c] + (c ? -Math.cos(h) : Math.sin(h)) * (v - e) * STEP; } return P[k * 8 + c] + (P[k * 8 + 8 + c] - P[k * 8 + c]) * (c === 3 ? cl(f, 0, 1) : f); }
const hash = (i, k) => { let h = (Math.imul(i, 374761393) + Math.imul(k, 668265263) + 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h & 65535) / 65535; };
const vn = (x, k) => { const i = Math.floor(x), f = x - i; return mix(hash(i, k), hash(i + 1, k), f * f * (3 - 2 * f)); };
/** Half the width that is ploughed. */
export const half = u => 5 + 1.5 * Math.min(1, Math.abs(row(u, 4)) * 80);
/** What the plough and the snow add to the land: the lane, the banks, the deep snow behind them. */
export function cross(u, d) { const s = d > 0 ? 1 : 0, t = Math.abs(d); if (t >= 26) return 0; const n = 0.5 * vn(u / 21, s) + 0.27 * vn(u / 6.3, s + 2) + 0.23 * vn(u / 1.7, s + 4), w = half(u), c = w + 1.25 + 0.55 * n, sh = row(u, 7), am = (1 - 0.5 * sst(40, 70, row(u, s ? 6 : 5))) * (1 - 0.8 * sh), h = (0.42 + 0.62 * n) * am, y = t < c ? mix(-0.12 + 0.05 * t * t / (w * w), h, sst(w - 0.35, c, t)) : mix(h, 0.26 * (1 - 0.8 * sh), sst(c, c + 3.2, t)); return y * (1 - sst(18, 26, t)); }
/** A place on the road -> world. */
export function place(u, d, out) { const h = row(u, 3); out.x = row(u, 0) + Math.cos(h) * d; out.z = row(u, 1) + Math.sin(h) * d; out.y = land(out.x, out.z) + cross(u, d); return out; }
/** World -> road, near the last known u. out = [u, d, heading of the road]. */
export function find(x, z, u, out) { for (let i = 0; i < 4; i++) { const h = row(u, 3), fx = Math.sin(h), fz = -Math.cos(h), qx = x - row(u, 0), qz = z - row(u, 1), a = qx * fx + qz * fz, d = -qx * fz + qz * fx; out[1] = d; out[2] = h; const e = a / Math.max(0.3, 1 - row(u, 4) * d); u += cl(e, -30, 30); if (Math.abs(a) < 0.002) break; } out[0] = u; return out; }
/** Is there sun at this place of the road? 0..1 */
export function sunAt(u, d) { if (!LIGHT) return 1; const x = d / 6, s = (Math.log(x + Math.sqrt(x * x + 1)) / 2.2455 * 0.5 + 0.5) * 128 - 0.5, v = u * 2 - 0.5, i = cl(Math.floor(s), 0, 126), j = cl(Math.floor(v), 0, N * 4 - 2), f = cl(s - i, 0, 1), g = cl(v - j, 0, 1), k = j * 128 + i; return mix(mix(LIGHT[k], LIGHT[k + 1], f), mix(LIGHT[k + 128], LIGHT[k + 129], f), g) / 255; }
