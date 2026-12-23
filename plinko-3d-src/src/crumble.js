// Marbles that break: past a damage threshold real pieces come off, one after another, and stay on the course for a while.
import * as THREE from 'three';
import { Kit, FLOOR } from './kit.js';
import * as D from './dmath.js';

export const PIECES = 18, MAX_LOST = 13, THRESHOLD = 0.13; // THRESHOLD: share of the outline already chipped away (0.26 is the most the rules allow)
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const SITES = [[0.02, -0.03, 0]]; for (let i = 0; i < PIECES - 1; i++) { const y = 1 - (i + 0.5) / (PIECES - 1) * 2, a = i * 2.39996 + rnd() * 0.5, r = Math.sqrt(1 - y * y), q = 0.62 + rnd() * 0.16; SITES.push([D.cos(a) * r * q, y * q + (rnd() - 0.5) * 0.12, D.sin(a) * r * q]); }

/** Cut a unit sphere into convex pieces (one per site). aC = piece centre + number, aI = 1 on the broken faces. */
export function fracture(detail = 11) {
	const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, tris = []; for (let i = 0; i < p.count; i += 3) tris.push([0, 1, 2].map(k => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]));
	const all = { pos: [], nor: [], c: [], i: [] }, pieces = [];
	for (let s = 0; s < PIECES; s++) {
		let polys = tris.map(v => ({ v, n: null })); const S = SITES[s];
		for (let o = 0; o < PIECES; o++) if (o !== s) {
			const O = SITES[o], n = [O[0] - S[0], O[1] - S[1], O[2] - S[2]], L = Math.hypot(...n); n.forEach((_, k) => n[k] /= L); const d = n[0] * (O[0] + S[0]) / 2 + n[1] * (O[1] + S[1]) / 2 + n[2] * (O[2] + S[2]) / 2, cut = [], next = [];
			for (const P of polys) { const out = [], h = P.v.map(q => q[0] * n[0] + q[1] * n[1] + q[2] * n[2] - d); if (h.every(x => x <= 0)) { next.push(P); continue; } if (h.every(x => x > 0)) continue; for (let i = 0; i < P.v.length; i++) { const j = (i + 1) % P.v.length; if (h[i] <= 0) out.push(P.v[i]); if (h[i] <= 0 !== h[j] <= 0) { const t = h[i] / (h[i] - h[j]), q = [0, 1, 2].map(k => P.v[i][k] + (P.v[j][k] - P.v[i][k]) * t); out.push(q); cut.push(q); } } if (out.length > 2) next.push({ v: out, n: P.n }); }
			if (cut.length > 2) { const c = [0, 1, 2].map(k => cut.reduce((a, q) => a + q[k], 0) / cut.length), u = new THREE.Vector3(...n), a = new THREE.Vector3(Math.abs(n[0]) < 0.8 ? 1 : 0, Math.abs(n[0]) < 0.8 ? 0 : 1, 0).cross(u).normalize(), b = u.clone().cross(a), an = q => { const w = new THREE.Vector3(q[0] - c[0], q[1] - c[1], q[2] - c[2]); return Math.atan2(w.dot(b), w.dot(a)); };
				cut.sort((x, y) => an(x) - an(y)); const ring = cut.filter((q, i) => { const w = cut[(i + 1) % cut.length]; return Math.hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2]) > 1e-5; }); if (ring.length > 2) next.push({ v: ring, n }); }
			polys = next;
		}
		const c = [0, 0, 0]; let m = 0; for (const P of polys) for (const q of P.v) { c[0] += q[0]; c[1] += q[1]; c[2] += q[2]; m++; } c.forEach((_, k) => c[k] /= m || 1);
		const one = { pos: [], nor: [], i: [] }; for (const P of polys) for (let i = 1; i < P.v.length - 1; i++) for (const q of [P.v[0], P.v[i], P.v[i + 1]]) { const L = Math.hypot(...q), n = P.n ?? q.map(x => x / L); all.pos.push(...q); all.nor.push(...n); all.c.push(...c, s); all.i.push(P.n ? 1 : 0); one.pos.push(q[0] - c[0], q[1] - c[1], q[2] - c[2]); one.nor.push(...n); one.i.push(P.n ? 1 : 0); }
		const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(one.pos, 3)); h.setAttribute('normal', new THREE.Float32BufferAttribute(one.nor, 3)); h.setAttribute('aI', new THREE.Float32BufferAttribute(one.i, 1)); pieces.push({ g: h, c, size: Math.cbrt(1 / PIECES) });
	}
	const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(all.pos, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(all.nor, 3)); G.setAttribute('aC', new THREE.Float32BufferAttribute(all.c, 4)); G.setAttribute('aI', new THREE.Float32BufferAttribute(all.i, 1));
	return { G, pieces };
}

/** Rules: adds up the knocks a cracked marble takes and decides which piece comes off next. */
export function wearRules(sim, onBreak) {
	const chip = sim.chip_ball.bind(sim), dmg = sim.damage.bind(sim);
	const knock = (b, dir, w) => {
		if (b.landed || b.recorded || !(b.shape_damage >= THRESHOLD)) return; const k = b.crumb ??= { on: new Float32Array(PIECES).fill(1), lost: 0, wear: 0.75, cool: -1, rev: 1 }; k.wear += w;
		const need = 1 + k.lost * 0.10; if (k.wear < need || sim.state.elapsed < k.cool || k.lost >= MAX_LOST) return; k.wear = Math.min(k.wear - need, 0.6); k.cool = sim.state.elapsed + 0.45;
		// the piece nearest to the hit goes first (local frame: the marble turns by b.rot, screen y is down)
		const a = dir ? D.atan2(dir.y, dir.x) - b.rot : (sim.state.elapsed * 977.1 + b.id * 3.7) % 6.283, ux = D.cos(a), uy = -D.sin(a); let best = -1, m = -9; for (let i = 1; i < PIECES; i++) if (k.on[i] > 0) { const S = SITES[i], v = S[0] * ux + S[1] * uy + Math.abs(S[2]) * 0.25 + D.sin(i * 12.9 + b.id * 7.7) * 0.18; if (v > m) { m = v; best = i; } } if (best < 0) return;
		k.on[best] = 0; k.lost++; k.rev++; const S = SITES[best], flat = D.hypot(S[0], S[1]), c = D.atan2(-S[1], S[0]);
		onBreak(b, best); if (sim.balls.length > 24) return; // in a crowd lighter, lumpier marbles drag the race out: there it is looks only
		if (b.shape && flat > 0.3) { for (let i = 0; i < 32; i++) { let d = Math.abs(((i / 32 * 6.28318 - c) % 6.28318 + 9.42478) % 6.28318 - 3.14159); b.shape[i] = Math.max(0.64, b.shape[i] - 0.10 * flat * D.exp(-d * d / 0.09)); } b.shape_revision++; b.irregularity = sim.shape_irregularity(b.shape); }
		b.r = Math.max(4, b.r * 0.993); sim._sync_body(b);
	};
	sim.chip_ball = (b, n, i) => { const r = chip(b, n, i); if (i > 65) knock(b, n, 0.10 + 0.5 * Math.min(1, (i - 65) / 260)); return r; };
	sim.damage = (b, a = 1) => { dmg(b, a); knock(b, null, 0.10); };
}

/** Loose pieces and crumbs: thrown off, bounce, slide down the course, come to rest, then fade. */
export class Debris {
	constructor(scene, pieces, mat, crumbKit) { this.kits = pieces.map(p => new Kit(scene, 24, [[p.g, mat]])); this.p = pieces; this.crumb = crumbKit; this.list = []; }
	clear() { this.list.length = 0; }
	spawn(b, i, S, col) {
		const r = b.r * S, c = this.p[i].c, cs = Math.cos(-b.rot), sn = Math.sin(-b.rot), ox = c[0] * cs - c[1] * sn, oy = c[0] * sn + c[1] * cs, X = b.x * S, Y = -b.y * S, Z = FLOOR + r, vx = b.vx * S * 0.55, vy = -b.vy * S * 0.55, R = () => Math.random() - 0.5, add = o => { if (this.list.length > 260) this.list.shift(); this.list.push(o); };
		add({ k: i, x: X + ox * r, y: Y + oy * r, z: Z + c[2] * r, vx: vx + ox * 9 + R() * 4, vy: vy + oy * 9 + R() * 4, vz: 5 + c[2] * 6 + Math.random() * 5, s: r, h: r * 0.3, a: -b.rot, rx: 0, ry: 0, wa: R() * 14, wx: R() * 16, wy: R() * 16, t: 0, life: 7 + Math.random() * 4, col: col.clone(), zone: b.zone });
		for (let j = 0; j < 9; j++) { const q = 0.06 + Math.random() ** 2 * 0.15; add({ k: -1, x: X + ox * r * 1.1, y: Y + oy * r * 1.1, z: Z + c[2] * r, vx: vx + ox * 8 + R() * 14, vy: vy + oy * 8 + R() * 14, vz: 3 + Math.random() * 10, s: r * q, h: r * q * 0.5, a: R() * 6, rx: R() * 6, ry: 0, wa: R() * 30, wx: R() * 30, wy: R() * 30, t: 0, life: 2.5 + Math.random() * 4, col: col.clone(), zone: b.zone }); }
	}
	step(dt, sim, S) {
		for (const k of this.kits) k.begin(); dt = Math.min(dt, 0.05);
		this.list = this.list.filter(o => (o.t += dt) < o.life); for (const o of this.list) {
			o.vz -= 42 * dt; o.vy -= (o.rest ? 0 : 9) * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const fl = FLOOR + o.h; if (o.z < fl) { o.z = fl; if (o.vz < -2.5) { o.vz *= -0.34; o.wx *= 0.6; o.wy *= 0.6; } else o.vz = 0; const f = Math.exp(-dt * 5.5); o.vx *= f; o.vy *= f; o.wa *= f; o.wx *= f * 0.9; o.wy *= f * 0.9; if (Math.hypot(o.vx, o.vy) < 0.6 && o.vz === 0) o.rest = true; }
			if (o.zone === 'vertical' && -o.y / S < 1400) { const w = sim.funnel_bounds(-o.y / S), a = w.left * S + o.h, b = w.right * S - o.h; if (o.x < a) { o.x = a; o.vx = Math.abs(o.vx) * 0.5; } if (o.x > b) { o.x = b; o.vx = -Math.abs(o.vx) * 0.5; } } else if (o.zone === 'horizontal') { const w = sim.horizontal_bounds(o.x / S), a = -w.bot * S + o.h, b = -w.top * S - o.h; if (o.y < a) { o.y = a; o.vy = Math.abs(o.vy) * 0.4; } if (o.y > b) { o.y = b; o.vy = -Math.abs(o.vy) * 0.4; } }
			o.a += o.wa * dt; o.rx += o.wx * dt; o.ry += o.wy * dt; const e = Math.min(1, (o.life - o.t) / 0.6), K = o.k < 0 ? this.crumb : this.kits[o.k], i = K.add(o.x, o.y, o.z, o.s * e, undefined, undefined, o.a, o.rx, o.ry); if (i >= 0) K.color(i, o.col);
		}
		for (const k of this.kits) k.end();
	}
}
