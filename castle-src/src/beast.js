// What comes out of the sky and out of the sea when a castle has stood for a quarter of an hour: a saucer, a giant jellyfish, a giant octopus. Each does harm in its own way, each is beaten in its own way. The same sums as in game.js: every phone sees the same.
import { CX, CZ, W, X0, Z0, D, NX, NZ, at, ci, cj, cl, COS, round, smooth } from './grid.js';
import { away } from './game.js';
import { RAID } from './war.js';
/** from when on they come, seconds of the game: a quarter of an hour of the clock */
export const LATE = 630;
/** n: name, w: how it is beaten, hp: how much it bears, stay: how long it stays at most */
export const BEAST = { ufo: { n: 'UFO', w: '톡톡 눌러 떨어뜨려요', hp: 34, stay: 62 }, jelly: { n: '대형 해파리', w: '물이 빠졌을 때 눌러요', hp: 40, stay: 80 }, kraken: { n: '대왕 문어', w: '내려친 다리를 눌러요', hp: 30, stay: 85 } }, KINDS_ = ['ufo', 'jelly', 'kraken'];
/** how far the saucer's light reaches on the ground; how far a shock runs through the water; how long it can be seen coming; how long an arm is held high before it strikes, how long it lies there then */
export const BEAM = 0.46, SHOCK = 2.3, GLOW = 1.7, AIM_ = 1.9, LIES = 3.4, ARM = 7.3;
const sq = (x, z) => x * x + z * z, len = (x, z) => Math.sqrt(x * x + z * z) + 1e-9;
export const beast = {
	/** with every third step */
	prowl(dt, t) {
		if (this.done) return; if (t > this.nextB) { const n = this.manyB++, k = n < 3 ? KINDS_[n] : KINDS_[Math.floor(this.r() * 3)]; this.nextB = t + Math.max(30, 84 - 6 * n); if (this.beasts.length < (n > 5 ? 2 : 1)) this.hatch(k, n); else this.nextB = t + 12; }
		for (let i = this.beasts.length; i--;) { const b = this.beasts[i]; b.t += dt; b.age += dt; ACT[b.k](this, b, dt); if (b.gone) this.beasts.splice(i, 1); }
	},
	/** one of them comes; n: how many there have been before */
	hatch(k, n = 0) { const r = this.r, hp = Math.round(BEAST[k].hp * (0.55 + 0.45 * this.people) * (0.85 + 0.15 * this.level) * (1 + 0.16 * n)), b = { id: this.no++, k, hp, max: hp, st: 0, t: 0, age: 0, n, hurt: -999, x: 0, z: 0, tx: 0, tz: 0 }; if (k === 'ufo') { b.x = r() < 0.5 ? -6 : 6; b.z = 5.5; this.aim_(b); } else if (k === 'jelly') { b.x = (r() - 0.5) * 3.4; b.z = -6.2; b.zap = 5; b.dry = 0; } else { /* it rises from the strait behind the castle and reaches over it */ b.x = (r() < 0.5 ? -1 : 1) * (0.5 + 0.8 * r()); b.z = 7.9; b.arms = Array.from({ length: Math.min(6, 4 + (n >> 1)) }, (_, i) => ({ i, st: 0, t: 1.2 + 1.3 * i, x: 0, z: 0, hp: 3, ls: 0 })); } this.beasts.push(b); this.say({ k: 'beast', b }); return b; },
	/** a place worth harming: a building, a part of the castle, or the highest wall. from: within reach of there */
	prey_(x, z, R) { const r = this.r, L = [], ok = (X, Z) => sq(X - x, Z - z) < R * R; for (const p of this.parts) if (p.hp > 0 && ok(CX + p.x, CZ + p.z)) L.push([CX + p.x, CZ + p.z, p.w ? 1.0 : 1.3]); for (let i = 0; i < 3 && this.blocks.length; i++) { const b = this.blocks[Math.floor(r() * this.blocks.length)]; if (ok(b.x, b.z)) L.push([b.x, b.z, 0.9]); } let b = -1, o = null; for (const q of L) { const v = q[2] * r(); if (v > b) { b = v; o = q; } } return o; },
	aim_(b) { const o = this.prey_(CX, CZ, 5) ?? [CX, CZ - 1.4]; b.tx = cl(o[0], -3.8, 3.8); b.tz = cl(o[1], -2.6, 3.4); },
	/** a hole is torn where something heavy strikes or sucks: walls go, blocks fly off */
	tear(x, z, R, deep) { const s = this.s; round(x, z, R, (n, d) => { if (s.o[n] > s.b[n]) return; const q = (1 - d * d) * (1 - d * d), y = Math.min(deep * q * 1.2, Math.max(0, s.b[n] - s.b0[n] + 0.12)); s.b[n] -= y; s.k[n] *= 1 - 0.5 * q; s.r[n] = 1; }); for (let i = this.blocks.length; i--;) { const b = this.blocks[i]; if (sq(b.x - x, b.z - z) < R * R * 0.45) { this.blocks.splice(i, 1); this.gap(b); } } },
	/** what stands there is hurt: v parts of the castle, w buildings; true: something was */
	maul(x, z, R, v, w, why) { let hit = false; for (const p of this.parts) if (p.hp > 0 && away(p, x - CX, z - CZ) < R) { this.bite(p, (p.w ? v / Math.max(0.6, 10 * p.w) : w) * this.soft, why); hit = true; } return hit; },
	/** p touches there. i: the arm of an octopus or nothing */
	slap(p, x, z) { if (this.n - p.tapped < 15) return; const v = 1 + 0.5 * (p.has.hunt ?? 0); let b = 1.3, o = null, a = null; for (const q of this.beasts) { if (q.st > 7) continue; if (q.k === 'kraken') { for (const e of q.arms) if (e.st === 3) { const d = Math.min(sq(e.x - x, e.z - z), sq((e.x * 2 + q.x) / 3 - x, (e.z * 2 + q.z) / 3 - z)); if (d < b) { b = d; o = q; a = e; } } if (!a && sq(q.x - x, q.z - z) < 1.2) { o = q; } } else { const d = sq(q.x - x, q.z - z) * (q.k === 'ufo' ? 0.6 : 0.8); if (d < b) { b = d; o = q; a = null; } } } if (!o) return; p.tapped = this.n; this.wound(o, v, p, a); },
	/** v off its strength; p: whose doing, a: one arm of it */
	wound(b, v, p, a) {
		if (b.st > 7 || this.done) return; b.hurt = this.n; const x = a ? a.x : b.x, z = a ? a.z : b.z; if (b.k === 'jelly') v *= b.st === 2 ? 2.2 : 0.45; if (b.k === 'kraken') { if (a) { a.hp -= v; a.hurt = this.n; if (a.hp <= 0) { a.st = 4; a.t = 0; v = b.max / 6; this.say({ k: 'ouch', b, a, x, z }); } else v = 0; } else v *= 0.25; } b.hp -= v; if (p?.on) p.score += Math.round(6 * v); this.say({ k: 'slap', b, a, x, z, v, p: p?.id ?? -1 }); if (b.hp > 0) return;
		b.hp = 0; b.st = 8; b.t = 0; for (const q of this.p) if (q.on) { this.pay(q, 10); this.gain(q, 40); q.score += 200; this.prize(q); } this.say({ k: 'felled', b });
	},
	/** the nearest one that a gun can reach: a saucer, an arm that lies there */
	foul(q, R) { for (const b of this.beasts) { if (b.st > 7) continue; if (b.k === 'ufo' && b.st > 0 && sq(b.x - q.x, b.z - q.z) < (R + 1.0) * (R + 1.0)) return { b, a: null, x: b.x, z: b.z }; if (b.k === 'kraken') for (const a of b.arms) if (a.st === 3 && sq(a.x - q.x, a.z - q.z) < R * R) return { b, a, x: a.x, z: a.z }; } return null; }
};
/** how it is over: it flees, or it has been beaten */
const ends = (g, b, dt, x, z) => { void dt; if (b.st === 9) { if (b.t > 3.2) b.gone = 1; return true; } if (b.st === 8) { if (b.t > 3.0 && !b.paid) { b.paid = 1; for (let i = 0; i < 5; i++) g.shells.push({ id: g.no++, x: cl(x + (g.r() - 0.5) * 1.8, -4.1, 4.1), z: cl(z + (g.r() - 0.5) * 1.4, -2.4, 3.6), v: g.r() < 0.4 ? 4 : 2, a: g.r(), t: g.t }); } if (b.t > 4.2) b.gone = 1; return true; } if (b.age > BEAST[b.k].stay) { b.st = 9; b.t = 0; g.say({ k: 'flees', b }); return true; } return false; };
const ACT = {
	/** st 0 it comes, 1 it flies to its goal, 2 its light sucks everything up, 8 it falls, 9 it flies away */
	ufo(g, b, dt) {
		if (b.st === 8) { const v = 1.2 * dt; b.x += (b.fx - b.x) * v; b.z += (b.fz - b.z) * v; if (b.t > 1.5 && !b.hit) { b.hit = 1; g.tear(b.x, b.z, 0.7, 0.35); g.say({ k: 'crash', b, x: b.x, z: b.z }); } } else { b.fx = b.x + (b.x < 0 ? -0.8 : 0.8); b.fz = Math.max(-2.2, b.z - 1.2); } if (ends(g, b, dt, b.x, b.z)) { if (b.st === 9) { b.x += (b.x < 0 ? -1 : 1) * (0.5 + 2.6 * b.t) * dt; b.z += 2.2 * b.t * dt; } return; }
		if (b.st < 2) { const dx = b.tx - b.x, dz = b.tz - b.z, d = len(dx, dz), v = Math.min(d, (b.st ? 0.35 + Math.min(1.1, d) : 2.6) * dt); b.x += dx / d * v; b.z += dz / d * v; if (d < 0.05 || !b.st && d < 0.6) { if (!b.st) { b.st = 1; b.t = 0; return; } b.st = 2; b.t = 0; b.got = 0; g.say({ k: 'beam', b, x: b.x, z: b.z }); } return; }
		/* the light: a second goes by before it pulls */ if (b.t < 0.7) return; const s = g.s, x = b.x, z = b.z; s.x.dig(ci(x), cj(z), BEAM * 16, 0.20 * dt, 0.62); g.maul(x, z, BEAM * 0.6, 0.030 * dt, 0.085 * dt, 'ufo'); for (let i = g.blocks.length; i--;) { const q = g.blocks[i]; if (sq(q.x - x, q.z - z) < BEAM * BEAM * 0.8 && g.rise(q.x, q.z) < 0.24) { g.blocks.splice(i, 1); g.gap(q); g.say({ k: 'upward', b, x: q.x, z: q.z, w: 0 }); } }
		const R = BEAM * BEAM * 1.1; for (const f of g.folk) if (f.st < 3 && sq(f.x - x, f.z - z) < R) { f.st = 4; f.t = 0; f.up = b.id; g.say({ k: 'upward', b, x: f.x, z: f.z, w: 1, p: f.p }); } for (let i = g.men.length; i--;) { const m = g.men[i]; if (sq(m.x - x, m.z - z) < R) { g.men.splice(i, 1); g.say({ k: 'upward', b, x: m.x, z: m.z, w: 2, p: m.p }); } } for (const c of g.crabs) if (c.st < 3 && c.k !== 2 && sq(c.x - x, c.z - z) < R) { g.say({ k: 'upward', b, x: c.x, z: c.z, w: c.k === RAID ? 3 : 4, f: c.foe }); g.beat(c, 99, null); }
		if (b.t > 4.6) { b.st = 1; b.t = 0; g.aim_(b); }
	},
	/** st 1 it swims, 2 it lies on the dry sand; zap: seconds until its next shock */
	jelly(g, b, dt) {
		const s = g.s, n = at(cl(b.x, -4.3, 4.3), cl(b.z, -7.8, 3.6)), h = s.h[n]; if (ends(g, b, dt, b.x, b.z)) { if (b.st === 9) b.z -= 0.9 * dt; return; } if (b.st === 0) { b.z += 0.75 * dt; if (b.t > 2.6) { b.st = 1; b.t = 0; } return; }
		if (b.st === 1) {
			/* water carries it, and it swims for the castle as long as there is enough of it */ const dx = CX - b.x, dz = CZ - 1.9 - b.z, d = len(dx, dz), v = h > 0.09 ? 0.26 : 0; b.x = cl(b.x + (dx / d * v * (0.6 + 0.5 * Math.max(0, COS[Math.floor(b.age * 5) & 15])) + 0.42 * s.u[n]) * dt, -4.0, 4.0); b.z = cl(b.z + (dz / d * v + 0.42 * Math.max(-0.5, s.v[n])) * dt, -6.4, CZ - 1.5);
			b.dry = h < 0.055 ? b.dry + dt : Math.max(0, b.dry - 2 * dt); if (b.dry > 0.9) { b.st = 2; b.t = 0; b.zap = 6; g.say({ k: 'stranded', b, x: b.x, z: b.z }); return; }
			b.zap -= dt; if (b.zap < GLOW && !b.lit) { b.lit = 1; g.say({ k: 'glows', b, x: b.x, z: b.z }); } if (b.zap > 0) return; b.zap = 6.4; b.lit = 0; g.say({ k: 'zap', b, x: b.x, z: b.z }); const wet = (x, z) => s.h[at(x, z)] > 0.025, R = SHOCK * SHOCK;
			for (const f of g.folk) if (f.st < 3 && sq(f.x - b.x, f.z - b.z) < R && wet(f.x, f.z)) { f.st = 4; f.t = 0; g.say({ k: 'melt', x: f.x, z: f.z, p: f.p }); } for (let i = g.men.length; i--;) { const m = g.men[i]; if (sq(m.x - b.x, m.z - b.z) < R && wet(m.x, m.z)) { m.hp -= 3; m.hurt = g.n; if (m.hp <= 0) { g.men.splice(i, 1); g.say({ k: 'fallen', x: m.x, z: m.z, p: m.p }); } } } for (const c of g.crabs) if (c.st < 3 && sq(c.x - b.x, c.z - b.z) < R && wet(c.x, c.z)) g.beat(c, 3, null);
			/* walls that stand in the water lose their hold and slide */ for (const q of g.blocks) if (sq(q.x - b.x, q.z - b.z) < R && (wet(q.x + 0.2, q.z - 0.2) || wet(q.x - 0.2, q.z - 0.2) || wet(q.x, q.z - 0.3))) { q.firm = 0; g.s.x.dig(ci(q.x), cj(q.z), 3.6, 0.085, 0.2); s.k[at(q.x, q.z)] *= 0.4; } g.held = true;
			for (const p of g.parts) { if (!(p.hp > 0) || sq(CX + p.x - b.x, CZ + p.z - b.z) > R * 1.3) continue; let w = 0; for (const c of p.ring) if (s.h[c] > 0.012) w++; if (w > 2) g.bite(p, (p.w ? 0.055 : 0.22) * g.soft, 'jelly'); } return;
		}
		/* on dry sand it cannot do anything, and it dries up */ g.wound(b, 0.28 * dt, null); b.hurt = b.hurt === g.n ? -999 : b.hurt; if (h > 0.10) { b.st = 1; b.t = 0; b.dry = 0; g.say({ k: 'floats', b, x: b.x, z: b.z }); }
	},
	/** its arms. st 0 under water, 1 held high above its goal, 2 it falls, 3 it lies there, 4 it is drawn back */
	kraken(g, b, dt) {
		if (b.st === 0) { if (b.t > 2.4) { b.st = 1; b.t = 0; } } const over = ends(g, b, dt, b.x * 0.5, 3.2); for (const a of b.arms) {
			a.t += dt; if (over && a.st > 0 && a.st < 4) { a.st = 4; a.t = 0; } if (over) continue; if (a.st === 0) { a.ls -= dt; if (b.st < 1 || a.t < a.w0) continue; const o = g.prey_(b.x, b.z, ARM); if (!o || b.arms.some(q => q !== a && q.st > 0 && q.st < 4 && sq(q.x - o[0], q.z - o[1]) < 0.7)) { a.w0 = a.t + 0.6; continue; } a.st = 1; a.t = 0; a.x = o[0]; a.z = o[1]; a.hp = 3; g.say({ k: 'raised', b, a, x: a.x, z: a.z }); }
			else if (a.st === 1) { if (a.t > AIM_) { a.st = 2; a.t = 0; } } else if (a.st === 2) { if (a.t > 0.24) { a.st = 3; a.t = 0; g.tear(a.x, a.z, 0.62, 0.55); g.maul(a.x, a.z, 0.30, 0.085, 0.42, 'kraken'); const R = 0.30; for (const f of g.folk) if (f.st < 3 && sq(f.x - a.x, f.z - a.z) < R) { f.st = 4; f.t = 0; g.say({ k: 'melt', x: f.x, z: f.z, p: f.p }); } for (let i = g.men.length; i--;) { const m = g.men[i]; if (sq(m.x - a.x, m.z - a.z) < R) { m.hp -= 4; m.hurt = g.n; if (m.hp <= 0) { g.men.splice(i, 1); g.say({ k: 'fallen', x: m.x, z: m.z, p: m.p }); } } } for (const c of g.crabs) if (c.st < 3 && sq(c.x - a.x, c.z - a.z) < R) g.beat(c, 6, null); g.say({ k: 'slam', b, a, x: a.x, z: a.z }); } }
			else if (a.st === 3) { /* soldiers who are near stab it */ for (const m of g.men) if (sq(m.x - a.x, m.z - a.z) < 0.5 && m.cd <= 0) { m.cd = 1; g.wound(b, 0.7, g.p[m.p], a); if (a.st !== 3) break; } if (a.st === 3 && a.t > LIES) { a.st = 4; a.t = 0; } } else if (a.t > 1.0) { a.w0 = a.hp <= 0 ? 7 + 3 * g.r() : 1.6 + 3.2 * g.r() / (1 + 0.1 * b.n); a.st = 0; a.t = 0; } }
	}
};
void W; void X0; void Z0; void D; void NX; void NZ; void smooth;
