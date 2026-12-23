// The brick walls in front of the goal: they build up row by row and fly apart when they break.
import * as THREE from 'three';
import { Kit, G, S, FLOOR } from './kit.js';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ROWS = 6, H = 0.56;
const hash = i => { const v = Math.sin(i * 91.7 + 13.1) * 43758.5; return v - Math.floor(v); };
export function makeWallView(scene) {
	const clay = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.82, clearcoat: 0.12, clearcoatRoughness: 0.6 }), brick = new Kit(scene, 420, [[G.box(1.86, H - 0.05, 1.5, 0, 0, 0, 0, 0.07), clay]]), c = new THREE.Color(), fly = [];
	const tint = i => c.setRGB(0.27 + hash(i) * 0.13, 0.058 + hash(i + 3) * 0.035, 0.03 + hash(i + 7) * 0.02);
	const each = (w, f) => { const a = Math.atan2(w.dx, w.dy); let n = 0; for (let r = 0; r < ROWS; r++) { const half = r % 2; for (let k = 0; k < (half ? 5 : 4); k++) { const u = half ? -3.8 + k * 1.9 : -2.85 + k * 1.9, end = half && (k === 0 || k === 4); f(n++, r, u + (end ? (k ? -0.47 : 0.47) : 0), end ? 0.5 : 1, a); } } };
	return {
		clear() { fly.length = 0; },
		burst(w, hit) { each(w, (i, r, u, l, a) => { const R = () => Math.random() - 0.5, p = hit === 'ball' ? 9 : 15; fly.push({ x: w.x * S - w.dy * u, y: -w.y * S - w.dx * u, z: FLOOR + (r + 0.5) * H, l, vx: w.dx * p * (0.5 + Math.random()) + R() * 9, vy: -w.dy * p * (0.5 + Math.random()) + R() * 9, vz: 3 + Math.random() * 11, a, rx: 0, ry: 0, wa: R() * 12, wx: R() * 14, wy: R() * 14, t: 0, life: 2.6 + Math.random() * 1.6, i: i + w.id * 40 }); }); if (fly.length > 160) fly.splice(0, fly.length - 160); },
		draw(walls, t, dt, fx) {
			brick.begin(); const put = (x, y, z, l, s, a, rx, ry, i) => { const n = brick.add(x, y, z, l * s, s, s, a, rx, ry); if (n >= 0) brick.color(n, tint(i)); };
			for (const w of walls) { const sh = Math.max(0, 1 - (w.t - (w.bump ?? -9)) / 0.35); each(w, (i, r, u, l, a) => { const g = clamp((w.t - r * 0.09 - hash(i) * 0.06) / 0.3, 0, 1), e = 1 - (1 - g) * (1 - g); if (g <= 0) return; const j = (w.hits ?? 0) * 0.05 + sh * 0.12, z = FLOOR + (r + 0.5) * H + (1 - e) * 9, q = u + (hash(i + 20) - 0.5) * j; put(w.x * S - w.dy * q + w.dx * (hash(i + 31) - 0.4) * j, -w.y * S - w.dx * q - w.dy * (hash(i + 31) - 0.4) * j, z, l, 1, a + Math.PI / 2 - Math.PI / 2, Math.PI / 2, 0, i + w.id * 40); }); if (w.t < 0.9) for (let i = 0; i < 10; i++) { const u = (i / 9 - 0.5) * 8, k = w.t / 0.9; fx.add(0, w.x * S - w.dy * u, -w.y * S - w.dx * u, FLOOR + 0.3 + k, 1.2 + k * 1.5, 0.9, 0.7, 0.5, 0.35 * (1 - k)); } }
			for (let i = fly.length - 1; i >= 0; i--) { const o = fly[i]; if ((o.t += dt) > o.life) { fly.splice(i, 1); continue; } o.vz -= 40 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const f = FLOOR + 0.3; if (o.z < f) { o.z = f; o.vz = o.vz < -2.5 ? o.vz * -0.3 : 0; const k = Math.exp(-dt * 6); o.vx *= k; o.vy *= k; o.wa *= k; o.wx *= k * 0.9; o.wy *= k * 0.9; } o.a += o.wa * dt; o.rx += o.wx * dt; o.ry += o.wy * dt; put(o.x, o.y, o.z, o.l, clamp((o.life - o.t) / 0.5, 0.001, 1), o.a, Math.PI / 2 + o.rx, o.ry, o.i); }
			brick.end();
		},
	};
}
