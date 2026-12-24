// The mountain as numbers: height anywhere, slope, the natural line down. x: sideways, s: metres down the course. World: X = x, Y = height, Z = -s.
export const NX = 384, NZ = 1700, CELL = 4, X0 = -768, S0 = -1760, CLOUD0 = 765, CLOUD1 = 922, FINISH = 4470;
export const VER = '?v=2'; // part of every file name asked for, so that a new version is never mixed with an old one
/** Where a place (x, s) lies in the picture of light and slope (light.webp). */
export const LUV = `vec2(${1 - X0}.,${1 - S0}.))/vec2(${NX * CELL}.,${NZ * CELL}.)`;
export let H = null, base = null, mid = null, half = null;
export const loadLand = async url => decode(new Uint8Array(await new Response((await (await fetch(url)).blob()).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()));
export function decode(buf) {
	const f = new Float32Array(buf.buffer, 0, NZ * 3); base = f.slice(0, NZ); mid = f.slice(NZ, NZ * 2); half = f.slice(NZ * 2);
	const o = NZ * 12, n = NX * NZ, q = new Int32Array(n); H = new Float32Array(n);
	for (let j = 0, i = 0; j < NZ; j++) for (let k = 0; k < NX; k++, i++) { const z = (buf[o + i] << 8) | buf[o + n + i], d = (z >> 1) ^ -(z & 1), a = k ? q[i - 1] : 0, b = j ? q[i - NX] : 0, c = k && j ? q[i - NX - 1] : 0; q[i] = (d + a + b - c) & 65535; H[i] = q[i] * 0.025 - 1200 + base[j]; }
}
const wx = new Float64Array(4), wy = new Float64Array(4), dx = new Float64Array(4), dy = new Float64Array(4);
const bs = (f, w, d) => { const g = 1 - f, f2 = f * f; w[0] = g * g * g / 6; w[1] = (3 * f2 * f - 6 * f2 + 4) / 6; w[2] = (-3 * f2 * f + 3 * f2 + 3 * f + 1) / 6; w[3] = f2 * f / 6; d[0] = -g * g / 2; d[1] = (9 * f2 - 12 * f) / 6; d[2] = (-9 * f2 + 6 * f + 3) / 6; d[3] = f2 / 2; };
const cl = (x, a, b) => x < a ? a : x > b ? b : x;
/** Height, and its slope: out = [h, dh/dx, dh/ds]. The same smooth surface as in the picture. */
export function ground(x, s, out) {
	const u = (x - X0) / CELL, v = (s - S0) / CELL, i = Math.floor(u), j = Math.floor(v); bs(u - i, wx, dx); bs(v - j, wy, dy); let h = 0, hx = 0, hs = 0;
	for (let b = 0; b < 4; b++) { const J = cl(j + b - 1, 0, NZ - 1) * NX; let r = 0, q = 0; for (let a = 0; a < 4; a++) { const y = H[J + cl(i + a - 1, 0, NX - 1)]; r += y * wx[a]; q += y * dx[a]; } h += r * wy[b]; hx += q * wy[b]; hs += r * dy[b]; }
	out[0] = h; out[1] = hx / CELL; out[2] = hs / CELL; return h;
}
const tmp = [0, 0, 0]; export const height = (x, s) => ground(x, s, tmp);
const line = (A, s) => { const v = cl((s - S0) / CELL, 0, NZ - 1.001), j = Math.floor(v); return A[j] + (A[j + 1] - A[j]) * (v - j); };
export const centre = s => line(mid, s), width = s => line(half, s), level = s => line(base, s);
