// The desert's shape: a tile of real-looking dunes, 512 m wide, that repeats. Here for the machine that reckons and for the one that draws.
import * as THREE from 'three';
export const PER = 512, MAP = 1024, VER = '?v=1', cl = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let H = null; const M = MAP - 1;
export async function loadDunes(dir) {
	const b = new Uint8Array(await new Response((await fetch(dir + 'dunes.bin' + VER)).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = 512, N = n * n, s = new Float32Array(N), row = new Int32Array(n);
	for (let j = 0, k = 0; j < n; j++) { let left = 0, corner = 0; for (let i = 0; i < n; i++, k++) { let d = b[k] | b[N + k] << 8; if (d > 32767) d -= 65536; const up = row[i], v = d + left + up - corner; corner = up; left = v; row[i] = v; s[k] = v / 200; } }
	// twice as fine, softly (a B-spline: no edges between the metres)
	const w = [[1 / 6, 4 / 6, 1 / 6, 0], [1 / 48, 23 / 48, 23 / 48, 1 / 48]], q = new Float32Array(n * MAP); for (let j = 0; j < n; j++) for (let i = 0; i < MAP; i++) { const c = i >> 1, W = w[i & 1]; let v = 0; for (let k = 0; k < 4; k++) v += W[k] * s[j * n + ((c + k - 1) & 511)]; q[j * MAP + i] = v; }
	H = new Float32Array(MAP * MAP); for (let j = 0; j < MAP; j++) { const c = j >> 1, W = w[j & 1], r = [0, 1, 2, 3].map(k => ((c + k - 1) & 511) * MAP); for (let i = 0; i < MAP; i++) H[j * MAP + i] = W[0] * q[r[0] + i] + W[1] * q[r[1] + i] + W[2] * q[r[2] + i] + W[3] * q[r[3] + i]; }
	const t = new THREE.DataTexture(H, MAP, MAP, THREE.RedFormat, THREE.FloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}
/** Height of the dunes at x, z */
export function dune(x, z) { const u = (x + PER / 2) * 2 - 0.5, v = (z + PER / 2) * 2 - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, i0 = i & M, i1 = (i + 1) & M, j0 = (j & M) * MAP, j1 = ((j + 1) & M) * MAP; return (H[j0 + i0] * (1 - a) + H[j0 + i1] * a) * (1 - b) + (H[j1 + i0] * (1 - a) + H[j1 + i1] * a) * b; }
