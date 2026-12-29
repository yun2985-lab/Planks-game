// Waves that run over the strait to the other island. Where no other player keeps it, what they do there is reckoned here.
import { cl } from './grid.js';
import { OPEN } from './war.js';
import { bond } from './cards.js';
/** how much higher the waves are that p sends */
export const force = p => 1 + 0.20 * (p?.has.power ?? 0) + 0.10 * (p?.has.gust ?? 0) + [0, 0.10, 0.10, 0.25][p ? bond(p, 1) : 0];
/** how long a wave is on its way from this shore to the other one, seconds of the game */
export const FERRY = 2.6;
/** how high a wave is that is worth its price; it grows with the day like the sea's own waves */
export const might = t => 0.195 + 0.145 * Math.min(1.3, Math.max(0, t - 20) / 225);
/** how much of the castle over there a wave takes: at least, and for every metre of its height */
const FORCE = { sea: [0.006, 0.10], back: [0.018, 0.16], spit: [0.008, 0.12], surf: [0.026, 0.20], trio: [0.012, 0.12] };
/** what can be sent there when nobody else plays */
const SOLO = ['surf', 'trio', 'gang', 'rain'];
export const surge = {
	/** can k be used just now? */
	reach(k) { return !!this.isle(0) && SOLO.includes(k); },
	/** a wave sets out. w: 'sea' it has run past here, 'back' the castle has thrown it back, 'spit' the whale, 'surf' and 'trio' somebody has sent it; H: how high; p: who; late: in how many seconds; to: the number of the island */
	launch(w, H, p = -1, late = 0, to = 0) { const R = this.isle(to); if (!R) return; const t0 = this.t + late; this.tides.push({ id: this.no++, to: R.no, w, H, p, t0, T: t0 + FERRY, x: (this.r() - 0.5) * 2.2 }); },
	/** whom those who are here have in mind: the one whom the first of them has chosen */
	mark_() { const p = this.p.find(p => p.on); return this.isle(p?.aim ?? 0)?.no ?? 0; },
	/** what p has bought goes over; to: to which island */
	shoot(p, k, to = 0) { const m = might(this.t) * force(p), R = this.isle(to || (p.aim ?? 0)); if (!R) return; p.aim = R.no; if (k === 'surf') this.launch(k, m * 1.16, p.id, 0.6, R.no); else if (k === 'trio') for (let i = 0; i < 3; i++) this.launch(k, m * 0.74, p.id, 0.6 + 1.9 * i, R.no); else if (k === 'rain') { R.wet = 14; } else for (let i = 0, n = 4 + 2 * (p.has.tamer ?? 0); i < n; i++) R.C.push({ id: this.no++, p: p.id, x: (i - (n - 1) / 2) * 0.55 * 4 / n, z: -3.5 - 0.15 * (i % 2), hp: 3, st: 1, t: 0, c: 0, d: 1, cd: 0.3 * i }); this.say({ k: 'send', w: k, p: p.id, R }); },
	/** the castle has kept a wave out altogether: it is thrown back over the strait, the higher the more there are in a row */
	bounce(w) { if (this.vs || this.done || !this.isle(0)) return; this.row++; const p = this.p.find(p => p.on), all = this.any('tide'), H = w.H * (0.88 + 0.10 * Math.min(4, this.row - 1)) * (all ? 1.25 : 1) * force(p), n = 1 + this.any('double') + (this.bond(1) > 1 ? 1 : 0); for (const R of all ? this.rivals.filter(R => R.hp > 0).map(R => R.no) : [this.mark_()]) for (let i = 0; i < n; i++) this.launch('back', H * (i ? 0.75 : 1), -1, 0.4 + 1.7 * i, R); },
	/** the whale spouts */
	spurt(q) { if (this.vs || this.t - this.spat < 16) return; this.spat = this.t; this.launch('spit', might(this.t) * (0.46 + 0.10 * q.lv), q.p, 0.5, this.p[q.p]?.aim ?? 0); },
	/** with every third step */
	ferry(t) {
		if (this.vs) return; /* what the sea sends to this beach runs on to the others */ for (let i = Math.max(0, this.wave - 2); i < this.W.length && this.W[i].hit < t; i++) { const w = this.W[i]; if (!w.over && t > w.hit + 1.0) { w.over = true; if (!this.done && t < w.hit + 4) for (const R of this.rivals) if (R.hp > 0) this.launch('sea', w.H, -1, 0, R.no); } }
		/* when an island falls all that is on its way there goes as well: a copy is walked through */ for (const q of [...this.tides].reverse()) { const i = this.tides.indexOf(q); if (i < 0) continue; if (!q.on && t >= q.t0) { q.on = 1; this.say({ k: 'swell', q }); } if (t >= q.T) { this.tides.splice(i, 1); this.wash(q); } }
	},
	/** it strikes over there */
	wash(q) {
		const R = this.rivals.find(o => o.no === q.to), H = q.H, own = this.p[q.p]; if (!R || R.hp <= 0 || this.done) return; const m = Math.max(1, this.people), [a, b] = FORCE[q.w] ?? FORCE.sea, hard = (1 + 0.10 * (m - 1)) * (0.92 + 0.08 * R.s), v = (a + b * H) * (R.wet > 0 ? 1.5 : 1) * (R.wall > OPEN ? 0.8 : 1.25) / hard; R.hp = Math.max(0, R.hp - v); R.hit = this.n; this.breach(R, (0.03 + 0.55 * H) * (R.wet > 0 ? 1.5 : 1) * (q.w === 'sea' ? 0.6 : 1) * (this.any('siege') || this.bond(1) > 2 ? 2 : 1) / hard);
		for (const o of R.G) if (o.z < -1.15) { o.hp -= 0.6 + 7 * H; o.hurt = this.n; o.z = Math.min(-0.95, o.z + 0.35); } for (const o of R.A) if (o.z < -1.35) { o.hp -= 0.4 + 3 * H; o.hurt = this.n; o.z += 0.25; } for (const o of R.S) if (o.hp > 0) o.hp -= 0.12 + 1.1 * H; for (const o of R.T) if (o.hp > 0) o.hp -= 0.06 + 0.6 * H; for (const o of R.C) o.z = Math.min(-1.2, o.z + 0.2);
		if (own?.on) { this.gain(own, 60 * v); own.score += Math.round(500 * v); } this.say({ k: 'washed', q, v, hp: R.hp, R }); if (R.hp <= 0) this.fall_(R);
	},
	/** nothing is left of the castle over there: the island is ours, and after a while somebody stronger comes */
	fall_(R) { R.hp = 0; R.won = this.t; R.C = []; this.lands++; this.hold(R.slot ?? R.no); this.comes = Math.min(this.comes, this.t + 38); this.amnesty(R.f); for (const p of this.p) if (p.on) { this.pay(p, 6); this.gain(p, 24); p.score += 300; this.prize(p); } for (const c of this.crabs) if (c.k === 3 && c.st < 3 && c.foe === R.f) this.beat(c, 99, null); /* soldiers of ours who are there come home */ const mine = new Map(); for (const o of R.A) mine.set(o.p, (mine.get(o.p) ?? 0) + 1); for (const [p, n] of mine) if (this.p[p]?.on) this.homeward(p, n, 0,R.no); R.A = []; this.ships = this.ships.filter(q => q.w !== 1 || q.on || q.f !== R.f); this.tides = this.tides.filter(q => q.to !== R.no); this.say({ k: 'conquered', R }); }
};
void cl;
