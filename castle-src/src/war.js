// The islands over there. When nobody else keeps one, what happens on it is reckoned here: its castle stands behind a wall, is mended, and sends over what the sea can carry.
import { CX, CZ, cl } from './grid.js';
import { MANY } from './geography.js';
import { SPOT, ISLES } from './world.js';
import { produce } from './outposts.js';
export { MANY };
/** who somebody is whom no player keeps; the colours of the first, the second, the third island over there */
export const RIVAL = 8, BANDS = [8, 10, 11], /** how far out crabs come from the water */ SHORE = -2.35, /** how much sand the heap holds, how much of it one cubic metre of land takes */ HOARD = 60, LOAF = 0.080, /** where the heap of sand lies that comes out of the ditches */ HEAP = [CX - 0.36, CZ - 1.04];
/** the houses over there: what they are, where they stand; with less than this of the wall left there is a way in */
export const HOMES = [{ b: 0, x: -1.50, z: -0.30 }, { b: 4, x: 1.50, z: -0.30 }, { b: 8, x: -1.62, z: 0.68 }, { b: 1, x: 1.62, z: 0.68 }], OPEN = 0.3;
const /** how fast those over there mend their castle */ MEND = 0.0014, /** how hard each of those who are sent digs at the wall over there, how hard at the castle: crab, big crab, king, ghost crab, hermit, lobster, gull, jellyfish */ BITES = [[1, 1], [1.4, 1.4], [9, 9], [0.8, 0.8], [1.4, 1.8], [4.5, 2], [0.4, 2.6], [1, 1]], /** what they send, one after the other */ MOVES = ['gang', 'surf', 'surf', 'trio', 'gang', 'surf', 'rain', 'trio'], len = (x, z) => Math.sqrt(x * x + z * z) + 1e-9;
/** an island over there, seen from the middle of its castle, the sea at -z like here. no: its number, f: its colour, s: how strong it is, wall: how much of the wall before the gate stands, H: its houses, C: crabs that were sent there, wet: for how long it rains there, hit: when a wave has struck, k: how often it has attacked, next: when it does so again */
const island = (g, no, s) => ({ no, f: BANDS[(no - 1) % 3], t0: g.t, wall: 1, H: HOMES.map(q => ({ ...q })), hp: 1, next: no > 1 ? g.t + 34 : Math.max(g.t + 30, (g.W[g.course.raid]?.hit ?? 0) + 6), k: no > 1 ? Math.min(4, no) : 0, won: 0, s, C: [], wet: 0, hit: -999 });

export const war = {
	/** at the beginning nobody is over there: the first enemy sleeps until one knows the sea; whoever wants him earlier wakes him */
	muster() { this.rivals = []; this.territories = []; this.foes = this.lands = 0; this.dues = 0; this.comes = this.vs ? 1e9 : this.W[this.course.foe].hit + 7; this.chart(); this.sites = []; this.sand = 12; },
	/** p wakes the people of an island */
	scout(p, slot) { if (!p.on || this.vs || this.done || !Number.isInteger(slot) || slot < 1 || slot > ISLES || SPOT[slot].wild || this.keeper(slot) || this.rivals.filter(r => r.hp > 0).length >= MANY) return; this.settle(slot); },
	/** one more enemy builds his castle over there, stronger than the one before */
	settle(slot = this.sleeper()) { if (!slot) { this.comes = 1e9; return null; } const no = ++this.foes, R = island(this, no, this.level + 0.55 * (no - 1)); R.slot = slot; this.rivals.push(R); this.comes = this.t + this.course.late * (this.people > 2 ? 0.73 : 1); if (no === 2 && this.people > 3) this.comes = Math.min(this.comes, this.t + 60); this.say({ k: 'rival', R }); return R; },
	/** the island with that number, if it is not ours yet; else the first one that is not */
	isle(no) { return this.rivals.find(R => R.no === no && R.hp > 0) ?? this.rivals.find(R => R.hp > 0) ?? null; },
	/** whom p has in mind: waves that the castle throws back run there */
	mind(p, a) { p.aim = a; },
	/** every third step */
	folks(dt, t) {
		this.widen(dt); this.reign(dt); if (this.vs || this.done) return; if (t > this.comes) { if (this.rivals.filter(R => R.hp > 0).length < MANY) this.settle(); else this.comes = t + 15; } for (const R of this.rivals) this.isle_(R, dt, t);
		/* an island that has fallen is ours: only what is built there still counts */ if (this.rivals.some(R => R.hp <= 0 && t > R.won + 22)) this.rivals = this.rivals.filter(R => { if (R.hp > 0 || t <= R.won + 22) return true; this.territories.push({ ...R, C: [], wet: 0 }); return false; });
		for (const r of this.rivals) if (r.hp <= 0) produce(this, r, dt); for (const r of this.territories) produce(this, r, dt);
		this.dues += dt / 8 * Math.min(4, this.lands); if (this.dues >= 1) { this.dues -= 1; for (const p of this.p) if (p.on) this.pay(p, 1); this.say({ k: 'tribute' }); }
	},

	// ---------- land is won with the sand that comes out of the ditches
	/** what p has drawn into the sea is to become land */
	stake(p, L) { const c = this.worth(L); if (!c || this.sites.length > 3) { this.say({ k: 'full', p: p.id }); return; } this.sites.push({ id: this.no++, p: p.id, L, c, x: L[0][0], z: L[0][1], i: 0, w: 0, got: 0, a0: this.acres, n: 0 }); this.say({ k: 'staked', p: p.id, c }); },
	/** sand runs from the heap to where the first line is; it spreads, and the place moves on along the line where there is enough */
	widen(dt) {
		const q = this.sites[0]; if (!q || this.done) return; const v = Math.min(this.sand, 2.4 * dt, Math.max(0, 1.2 - q.got)); this.sand -= v; q.got += v; q.dry = this.sand < 0.05 && q.got < 0.02;
		let k = 0; while (q.got > 0.001 && k++ < 3) { const own = this.p[q.p], a = this.pour(q, own, dt * 0.42); if (own.on) { own.score += a * 120; this.gain(own, a * 5); } q.got = Math.max(0, q.got - a / LOAF); q.n = this.n; if (a > 0.0009 * dt * 90 / 30) return; /* enough here */ if (!this.along_(q, 0.11)) { this.sites.shift(); q.done = 1; this.survey(); this.fresh = false; this.sand = Math.min(HOARD, this.sand + q.got); this.say({ k: 'ready', p: q.p, t: 4, x: q.x, z: q.z, h: this.acres - q.a0 }); return; } }
	},
	/** the place of a site moves on by v along its line; false: it is at the end */
	along_(q, v) { while (v > 0) { const b = q.L[q.i + 1]; if (!b) return false; const dx = b[0] - q.x, dz = b[1] - q.z, d = Math.sqrt(dx * dx + dz * dz); if (d <= v) { q.x = b[0]; q.z = b[1]; q.i++; v -= d; q.w += d; } else { q.x += dx / d * v; q.z += dz / d * v; q.w += v; v = 0; } } return true; },
	/** p thinks better of it: the last line that is not begun is given up, or the one that is */
	unstake(p) { for (let k = this.sites.length; k--;) if (this.sites[k].p === p.id) { const q = this.sites.splice(k, 1)[0]; this.sand = Math.min(HOARD, this.sand + q.got); this.survey(); return true; } return false; },

	// ---------- an island over there
	isle_(R, dt, t) {
		if (this.done || R.hp <= 0) return; const m = Math.max(1, this.people), hard = 0.90 + 0.10 * R.s;
		/* now and then something comes over from there: the more of them there are, the more seldom from each */ if (t > R.next) { const all = this.rivals.filter(o => o.hp > 0).length; if (this.busy(t)) R.next = t + 3; else { this.assault(R, t, m); R.k++; R.next = t + (this.course.gap - 1.2 * Math.min(12, R.k)) * (0.5 + 0.5 * all); } }
		/* it is mended: not while it rains or a wave runs in */ const soon = this.tides.some(q => q.to === R.no && q.T - t < 2.0); if (R.wet > 0) R.wet = Math.max(0, R.wet - dt); else if (!soon && this.n - R.hit > 180) { const v = dt * hard * (1 + 0.15 * (m - 1)); R.hp = Math.min(1, R.hp + v * MEND); R.wall = Math.min(1, R.wall + v * 0.0050); }
		/* crabs that somebody has sent: they dig at the wall, then at the castle */ for (let i = R.C.length; i--;) { const o = R.C[i]; o.t += dt; const X = o.x < 0 ? -0.55 : 0.55, Z = R.wall > OPEN ? -2.16 : -1.12, dx = X - o.x, dz = Z - o.z, d = len(dx, dz); o.c = dx / d; o.d = dz / d; if (d > 0.06) { const v = Math.min(d, 0.5 * dt); o.x += dx / d * v; o.z += dz / d * v; o.st = 1; } else { const [a, b] = BITES[o.k ?? 0] ?? BITES[0]; o.st = 2; if (R.wall > OPEN) this.breach(R, dt * 0.024 * a); else R.hp = Math.max(0.01, R.hp - dt * 0.0032 * b); } if (o.t > 15) { R.C.splice(i, 1); this.say({ k: 'far', w: 'crab', x: o.x, z: o.z, R }); } }
	},
	/** what R sends over: crabs, waves, rain, higher every time */
	assault(R, t, m) {
		const w = MOVES[(R.k + 3 * (R.no - 1)) % MOVES.length], [a, b] = this.course.band, k = Math.min(1.25, a + b * R.k) * (0.92 + 0.08 * R.s) * (1 + 0.04 * (m - 1)), H = this.might_(t) * k; let n = 1, T = 0;
		if (w === 'gang') { n = Math.min(12, Math.round((2 + 0.6 * R.k) * (0.6 + 0.4 * m))); const e = [0, 3, 0, 4, 6, 5][R.k % 6]; n = Math.max(1, Math.round(n * [1, 1, 1, 0.6, 0.6, 0.4][R.k % 6])); T = this.foe({ w: 'crabs', v: n, e, from: R.f, raw: { w: 'gang' } }); } else if (w === 'rain') T = this.foe({ w: 'rain', from: R.f, raw: { w } }); else { n = w === 'trio' ? 3 : 1; T = this.foe({ w: 'wave', v: H * (n > 1 ? 0.72 : 1), n, from: R.f, raw: { w } }); } this.say({ k: 'assault', w, n, R, T });
	},
	/** the wall over there loses v; when little is left of it there is a way in */
	breach(R, v) { if (R.wall <= OPEN) { R.wall = Math.max(0, R.wall - v); return; } R.wall -= v; if (R.wall <= OPEN) { R.wall = 0.02; this.say({ k: 'breached', R }); } }
};
void cl;
