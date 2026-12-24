// The stage as a line: straights and bends with soft transitions, its height with crests to fly over. -> raw/path.f32: rows of 8 numbers every 2 m
// x, z, y, heading, curvature (1/m, + right), clear left, clear right (how far the forest stands back), kind of place
import fs from 'node:fs';
const DS = 2, D = Math.PI / 180;
// length m, turn in degrees (+ right)
const plan = [[150, 0], [110, 35], [70, 0], [130, -62], [95, 0], [120, 78], [100, -50], [190, 0], [140, 40], [150, -112], [85, 0], [135, 152], [105, 0], [125, -142], [120, 46], [290, 0], [140, -36], [130, 72], [130, -74], [130, 72], [135, 0], [140, -92], [150, 100], [105, 0], [140, -60], [140, 48], [290, 0]];
let K = []; for (const [l, a] of plan) { const n = Math.round(l / DS); for (let i = 0; i < n; i++) K.push(a * D / l); }
const smooth = (a, r, times = 2) => { for (let t = 0; t < times; t++) a = a.map((_, i) => { let s = 0, n = 0; for (let k = -r; k <= r; k++) { s += a[Math.min(a.length - 1, Math.max(0, i + k))]; n++; } return s / n; }); return a; };
K = smooth(K, 7); const N = K.length, cl = (x, a, b) => Math.min(b, Math.max(a, x)), sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let x = 0, z = 0, h = 0; const X = [], Z = [], A = []; for (let i = 0; i < N; i++) { X.push(x); Z.push(z); A.push(h); h += K[i] * DS / 2; x += Math.sin(h) * DS; z -= Math.cos(h) * DS; h += K[i] * DS / 2; }
const mx = (Math.min(...X) + Math.max(...X)) / 2, mz = (Math.min(...Z) + Math.max(...Z)) / 2; for (let i = 0; i < N; i++) { X[i] -= mx; Z[i] -= mz; }
const L = N * DS, at = []; { let s = 0; for (const [l, a] of plan) { at.push([s, l, a]); s += l; } }
// height: rolling country, then crests. jump: place, rise, length of the ramp
const roll = [[0, 40], [260, 47], [520, 58], [830, 66], [1000, 55], [1250, 62], [1450, 48], [1700, 38], [1950, 30], [2150, 31], [2400, 44], [2650, 56], [2900, 47], [3150, 36], [3400, 30], [4000, 28]], key = (T, s) => { for (let i = 1; i < T.length; i++) if (s < T[i][0]) { const t = (s - T[i - 1][0]) / (T[i][0] - T[i - 1][0]), q = t * t * (3 - 2 * t); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * q; } return T.at(-1)[1]; };
const J = [[at[4][0] + 62, 1.5, 30], [at[7][0] + 104, 3.3, 40], [at[12][0] + 60, 1.4, 26], [at[15][0] + 92, 1.7, 30], [at[15][0] + 205, 2.2, 32], [at[20][0] + 78, 3.0, 38], [at[23][0] + 58, 1.6, 28], [at[26][0] + 110, 1.9, 32]];
let Y = Array.from({ length: N }, (_, i) => { const s = i * DS; let y = key(roll, s) + 1.0 * Math.sin(s / 41) + 0.55 * Math.sin(s / 17.3 + 1); return y; }); Y = smooth(Y, 6); Y = Y.map((y, i) => { const s = i * DS; for (const [p, up, l] of J) { const q = s - p; if (q > -l && q < 26) y += up * (q < 0 ? ((q + l) / l) ** 1.9 : 1 - sst(0, 24, q)); } return y; }); Y = smooth(Y, 1, 1);
const open = (s, a, b, m, e = 60) => m * sst(a - e, a + e, s) * sst(b + e, b - e, s), v0 = at[15][0], v1 = at[16][0] + 60, F = at[26][0];
const R = new Float32Array(N * 8); for (let i = 0; i < N; i++) { const s = i * DS, w = 12 + 2.5 * Math.sin(s / 83) + 2 * Math.sin(s / 37 + 1); R.set([X[i], Z[i], Y[i], A[i], K[i], w + open(s, v0 + 20, v1, 95) + open(s, -100, 120, 16) + open(s, F + 60, L + 100, 26), w + 1.5 * Math.sin(s / 61 + 2) + open(s, v0 + 20, v1, 130) + open(s, -100, 120, 12) + open(s, F + 60, L + 100, 30), 0], i * 8); }
fs.writeFileSync('raw/path.f32', Buffer.from(R.buffer)); fs.writeFileSync('raw/jumps.json', JSON.stringify({ L, jumps: J, plan: at }));
console.log('length', L, 'm, x', Math.min(...X).toFixed(0), Math.max(...X).toFixed(0), 'z', Math.min(...Z).toFixed(0), Math.max(...Z).toFixed(0), 'y', Math.min(...Y).toFixed(0), Math.max(...Y).toFixed(0)); console.log('jumps at', J.map(j => j[0]).join(' '));
let near = 1e9, where; for (let i = 0; i < N; i += 2) for (let j = i + 60; j < N; j += 2) { const d = Math.hypot(X[i] - X[j], Z[i] - Z[j]); if (d < near) { near = d; where = [i * DS, j * DS]; } } console.log('closest pass of two parts', near.toFixed(0), 'm at', where.join(), '| steepest', Math.max(...Y.map((y, i) => i ? Math.abs(y - Y[i - 1]) / DS : 0)).toFixed(2));
console.log('tightest radius', (1 / Math.max(...K.map(Math.abs))).toFixed(0), 'm');
