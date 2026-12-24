// Where it begins: eight rails in an open gallery of the space station, pointing at the Earth.
import * as THREE from 'three';
import { Parts, solidMaterial } from './solids.js';
import { along } from './fall.js';
export function makeStation(scene, start) {
	const q = new Parts(), t = along(start.l), F = new THREE.Vector3(t[0], t[1], -t[2]).normalize(), X = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), Y = new THREE.Vector3().crossVectors(X, F), Z = F.clone().negate(); // here: x right, y up, and forwards is -z
	q.m.makeBasis(X, Y, Z).setPosition(start.x, start.y, -start.s);
	const white = { c: [0.62, 0.63, 0.64], rough: 0.5, kind: 4 }, grey = { c: [0.24, 0.25, 0.27], rough: 0.55, kind: 4, metal: 0.3 }, dark = { c: [0.05, 0.052, 0.058], rough: 0.6 }, steel = { c: [0.62, 0.62, 0.64], metal: 1, rough: 0.22 }, gold = { c: [0.86, 0.56, 0.20], kind: 2 }, cells = { kind: 1, c: [0.02, 0.02, 0.06] }, orange = { c: [0.72, 0.20, 0.03], rough: 0.55, kind: 4 }, lamp = (r, g, b) => ({ c: [r, g, b], kind: 6 }), A = 24, B = -124;
	// the eight rails: two polished tubes each, on sleepers
	for (let i = 0; i < 8; i++) { const x = (i - 3.5) * 3.3; for (const s of [-1, 1]) { q.rod([x + s * 0.66, -0.86, A], [x + s * 0.66, -0.86, B], 0.105, 0.105, { ...steel, thin: true }, 8, 24); } q.box(0.10, 0.10, A - B - 6, x, -1.62, (A + B) / 2, { ...lamp(0.6, 1.25, 1.75), thin: true, cut: 12 }); }
	for (let z = A - 2; z > B; z -= 6) { q.box(29, 0.34, 0.5, 0, -1.28, z, { ...grey, cut: 2.2 }); for (const x of [-14.6, 14.6]) q.box(0.5, 0.9, 0.9, x, -1.1, z, { ...orange, cut: 1 }); }
	for (const x of [-9.4, 9.4]) q.box(1.0, 1.5, A - B, x, -2.5, (A + B) / 2, { ...white, cut: 2.4 });
	// frames one flies through, with lamps on the inside
	const W = 19, lo = -5, hi = 12.5; let n = 0; for (let z = 2; z > B + 2; z -= 12, n++) { for (const s of [-1, 1]) { q.box(1.0, hi - lo + 1, 1.0, s * W, (hi + lo) / 2, z, { ...(n % 3 ? white : orange), cut: 2 }); q.box(0.16, hi - lo - 4, 0.34, s * (W - 0.6), (hi + lo) / 2, z, { ...lamp(1.5, 1.8, 2.1), thin: true, cut: 2 }); } q.box(W * 2, 1.0, 1.0, 0, hi, z, { ...(n % 3 ? white : orange), cut: 2 }); q.box(W * 2 - 6, 0.16, 0.34, 0, hi - 0.6, z, { ...lamp(1.5, 1.8, 2.1), thin: true, cut: 2 }); q.box(W * 2, 0.8, 0.8, 0, lo, z, { ...white, cut: 2.4 });
		if (z > B + 14) for (const s of [-1, 1]) { q.rod([s * W, lo, z], [s * W, hi, z - 12], 0.14, 0.14, { ...steel, thin: true }, 6); q.rod([s * W, hi, z], [s * W, lo, z - 12], 0.14, 0.14, { ...steel, thin: true }, 6); q.rod([0, hi, z], [s * W, hi, z - 12], 0.12, 0.12, { ...steel, thin: true }, 6); } }
	for (const s of [-1, 1]) for (const y of [lo, hi]) q.box(0.9, 0.9, A - B, s * W, y, (A + B) / 2, { ...white, cut: 3 });
	// pipes and boxes along the sides
	for (const s of [-1, 1]) { q.rod([s * (W + 1.1), -3.4, A], [s * (W + 1.1), -3.4, B + 10], 0.34, 0.34, { ...gold, thin: true }, 10, 14); q.rod([s * (W + 1.0), 10.8, A], [s * (W + 1.0), 10.8, B + 20], 0.22, 0.22, { ...steel, thin: true }, 8, 10); for (let k = 0; k < 7; k++) q.box(1.7, 2.4 + (k % 3) * 0.7, 3.4 + (k * 1.7) % 3, s * (W + 1.5), 0.6 + ((k * 2.3 + s) % 5), 10 - k * 18 - (s > 0 ? 6 : 0), { ...(k % 3 === 1 ? gold : white), cut: 1.4 }); }
	// living quarters above and below
	for (const [x, y, z, r, l] of [[-11, 20, -8, 3.4, 34], [9, 21.5, -20, 4.2, 46], [2, -13, -26, 4.6, 60]]) { q.rod([x, y, z + l / 2], [x, y, z - l / 2], r, r, white, 28, 14); for (const s of [-1, 1]) { q.rod([x, y, z + s * l / 2], [x, y, z + s * (l / 2 + r * 0.7)], r, r * 0.55, { ...grey }, 28, 2); q.rod([x, y, z + s * l * 0.3], [x, y, z + s * (l * 0.3 + 0.7)], r + 0.16, r + 0.16, { ...steel, rough: 0.35 }, 28); } for (let k = 0; k < 6; k++) q.box(0.34, 0.9, 0.9, x + r * 0.995, y + 0.4, z + l * (0.36 - k * 0.14), { ...lamp(2.6, 1.9, 1.1), thin: true }); q.rod([x, y > 0 ? y - r : y + r, z], [x * 0.8, y > 0 ? hi : lo, z], 1.0, 1.0, grey, 12); }
	// the wings: solar cells to both sides, cooling plates that shine white
	for (const s of [-1, 1]) for (const z of [-62, -106]) { q.rod([s * W, 4, z], [s * (W + 62), 4, z], 0.5, 0.42, { ...steel, rough: 0.4 }, 10, 12); for (const d of [-1, 1]) for (let k = 0; k < 4; k++) q.box(12.6, 0.12, 9.6, s * (W + 11 + k * 13.4), 4 + 0.02 * k, z + d * 5.6, { ...cells, cut: 3.3 }, [d * 0.05, 0, 0]); }
	for (const s of [-1, 1]) for (let k = 0; k < 3; k++) q.box(0.14, 11, 5.4, s * (W + 4.5 + k * 1.2), 17.5, -26 - k * 7, { c: [0.80, 0.81, 0.82], rough: 0.35, kind: 4, cut: 2.4 }, [0, 0, s * 0.10]);
	const mesh = new THREE.Mesh(q.geometry(10), solidMaterial(false)); mesh.frustumCulled = false; scene.add(mesh); return { mesh, frame: q.m.clone(), corners: q.P.length / 3 };
}
