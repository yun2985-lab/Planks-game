// The land beyond the beach. Place by place the sea is filled up; when the land meets another island, that island is joined to it: whatever nobody lives on is ours from then on. On all of our land houses can be built.
import { CX, CZ } from './grid.js';
import { HOUSE, FROM } from './city.js';
import { HOMES } from './war.js';
import { OUTPOSTS } from './outposts.js';
import { SPOT, ISLES, NEAR6, place, tileAt, key, nature, islet, steps, inField, surf } from './world.js';
export const /** what it costs to fill up a place: in the deep sea, in shallow water (shells) */ PRICE = [3, 2], /** how long it takes (seconds of the game) */ TOIL = [2.6, 1.8], /** so many places can wait, so many rise at the same time */ MOST = 60, HANDS = 2, /** every so many seconds the islands on which nobody lived give something */ TURN_ = 10, /** the houses beyond the beach are counted from here on */ YARD = 100;
const len = (x, z) => Math.sqrt(x * x + z * z) + 1e-9;
export const realm = {
	chart() { this.land = []; this.digs = []; this.joined = []; this.holds = []; this.yard = []; this.luck = 0; this.chart_(); },
	/** what is looked up often is put together from what is written down */
	chart_() { this.lots = new Map(); for (const q of this.land) this.lots.set(key(q.q, q.r), q); this.homes_ = new Map(); for (const h of this.yard) this.homes_.set(key(h.u, h.v), h); this.landV = (this.landV ?? 0) + 1; },
	/** who keeps island s, or has kept it until it was ours */
	keeper(s) { return this.rivals.find(R => (R.slot ?? R.no) === s) ?? this.territories.find(R => (R.slot ?? R.no) === s) ?? null; },
	/** does nobody live there? */
	empty(s) { return !!SPOT[s]?.wild && !this.keeper(s); },
	/** the next island whose people wake up; 0: there is none left */
	sleeper() { for (let s = 1; s <= ISLES; s++) if (!SPOT[s].wild && !this.keeper(s)) return s; for (let s = 1; s <= ISLES; s++) if (!this.keeper(s) && !this.holds.includes(s)) return s; return 0; },
	/** how much longer the way to island s is than to the nearest ones */
	leg(s) { return 1 + 0.5 * ((SPOT[s]?.ring ?? 1) - 1); },
	owns(q, r) { const n = nature(q, r); return n.m ? n.s === 0 || this.holds.includes(n.s) : this.lots.has(key(q, r)); },
	/** can the place q, r be filled up? 0: no, else what it costs. plan: a set of places that are to be filled before it */
	fills(q, r, plan = null) {
		const n = nature(q, r), k = key(q, r); if (n.l === 2 || this.lots.has(k) || this.digs.some(d => d.q === q && d.r === r)) return 0; const [x, z] = place(q, r); if (inField(x, z) || surf(x, z) || x < -61 || x > 61 || z < -59 || z > 62) return 0;
		const ours = (a, b) => this.owns(a, b) || !!plan?.has(key(a, b)) || this.digs.some(d => d.q === a && d.r === b); for (const [u, v] of NEAR6) { const a = q + u, b = r + v; if (ours(a, b)) return PRICE[n.l]; /* over an islet that will come with it */ const m = nature(a, b); if (m.l === 2 && m.s > 0 && !m.m) for (const [x, y] of islet(a, b)) for (const [e, f] of NEAR6) if (ours(x + e, y + f)) return PRICE[n.l]; } return 0;
	},
	/** p wants land there */
	dig(p, q, r) {
		if (this.vs || this.done || !p.on || !Number.isInteger(q) || !Number.isInteger(r) || q > 90 || q < -90 || r > 90 || r < -90) return; const c = this.fills(q, r); if (!c || this.digs.length >= MOST) return; if (p.shells < c) { this.say({ k: 'poor', p: p.id }); return; }
		p.shells -= c; this.digs.push({ id: this.no++, q, r, p: p.id, c, f: 0, n: -99 }); this.landV++;
	},
	/** p thinks better of the last place that is not begun yet */
	undig(p) { for (let k = this.digs.length; k--;) { const d = this.digs[k]; if (d.p !== p.id || d.f > 0) continue; this.digs.splice(k, 1); p.shells = Math.min(this.full(p), p.shells + d.c); this.landV++; return true; } return false; },
	/** with every third step */
	reign(dt) {
		if (this.vs || this.done) return; const palms = this.digs.length ? this.gifts(1) : 0; for (let i = 0, k = 0; i < this.digs.length && k < HANDS; i++) { const d = this.digs[i]; if (!NEAR6.some(([u, v]) => this.owns(d.q + u, d.r + v))) continue; k++; const p = this.p[d.p]; d.n = this.n; d.f += dt / TOIL[nature(d.q, d.r).l] * (1 + 0.25 * (p.has.wide ?? 0)) * (1 + 0.5 * palms); if (d.f < 1) continue; this.digs.splice(i--, 1); this.won_(d.q, d.r, d.p); if (p.on) { p.score += 25; this.gain(p, 3); } this.say({ k: 'filled', q: d.q, r: d.r, p: d.p }); this.meets(d.q, d.r, p); }
		if (this.holds.length && (this.luck += dt) >= TURN_) { this.luck -= TURN_; const n = [0, 0, 0, 0]; for (const s of this.holds) if (this.empty(s)) n[SPOT[s].gift]++; for (const p of this.p) if (p.on) { if (n[0]) this.pay(p, n[0]); if (n[2]) this.gain(p, n[2]); } if (n[3]) for (const q of this.parts) if (q.w && q.hp > 0 && q.hp < 1) q.hp = Math.min(1, q.hp + 0.006 * n[3]); if (n[0]) this.say({ k: 'gifts', v: n[0] }); }
	},
	/** what the piece of land touches to which q, r belongs now: islets come with it, other islands are joined */
	meets(q, r, p) {
		const seen = new Set([key(q, r)]), L = [[q, r]], M = new Set(); for (let i = 0; i < L.length; i++) for (const [u, v] of NEAR6) { const a = L[i][0] + u, b = L[i][1] + v, k = key(a, b), n = nature(a, b); if (n.m) { M.add(n.s); continue; } if (seen.has(k)) continue; if (n.l === 2 && n.s > 0 && !this.lots.has(k)) { /* a little islet comes with it */ const T = islet(a, b); for (const [x, y] of T) this.won_(x, y, p.id); this.say({ k: 'islet', q: a, r: b, v: T.length, p: p.id }); } if (this.lots.has(k)) { seen.add(k); L.push([a, b]); } }
		const own = [...M].filter(s => s === 0 || this.holds.includes(s)); for (const s of [...M].sort((a, b) => a - b)) if (s > 0 && !this.joined.includes(s) && own.some(o => o !== s)) this.join(s, p);
	},
	won_(q, r, p) { const o = { q, r, p, n: this.n }; this.land.push(o); this.lots.set(key(q, r), o); this.landV++; },
	/** our land has reached island s */
	join(s, p) {
		this.joined.push(s); const R = this.keeper(s); if (!R && SPOT[s].wild) { this.hold(s); const g = SPOT[s].gift; for (const o of this.p) if (o.on) { this.pay(o, 6); this.gain(o, 14); } if (p?.on) { p.score += 200; } this.say({ k: 'joined', s, g, p: p?.id ?? -1 }); return; }
		if (R) { this.say({ k: 'linked', s, R }); return; } const N = this.settle(s); if (N) this.say({ k: 'linked', s, R: N, woke: 1 });
	},
	/** the places that have to be filled to join island s to our land, the cheapest way; null: there is none, []: it is joined already */
	bridge(s, most = 40) {
		if (this.joined.includes(s)) return []; const o = SPOT[s], D = new Map(), from = new Map(), Q = [[], [], [], []]; let left = 0; const add = (c, q, r, k, f) => { if ((D.get(k) ?? 999) <= c) return; D.set(k, c); if (f) from.set(k, f); else from.delete(k); (Q[c] ??= []).push([q, r]); left++; };
		for (let q = -90; q <= 90; q++) { const a = Math.max(-90, o.r - 40), b = Math.min(90, o.r + 40); if (Math.abs(q - o.q) > 40) continue; for (let r = a; r <= b; r++) if (steps(q - o.q, r - o.r) <= 26 && this.owns(q, r) && nature(q, r).s !== s) { const [x, z] = place(q, r); if (!inField(x, z)) add(0, q, r, key(q, r), null); } }
		for (let c = 0; c < Q.length && c < most * 3; c++) for (let i = 0; i < (Q[c]?.length ?? 0); i++) { const [q, r] = Q[c][i], k = key(q, r); left--; if (D.get(k) !== c) continue; const n = nature(q, r); if (n.m && n.s === s) { const L = []; let f = k, t = [q, r]; for (;;) { const p = from.get(f); if (!p) break; t = p; f = key(...p); if (from.has(f) && nature(...p).l < 2 && !this.lots.has(f)) L.push(p); } return L.reverse(); } for (const [u, v] of NEAR6) { const a = q + u, b = r + v, m = nature(a, b), e = key(a, b); if (this.owns(a, b) && !(m.m && m.s === s)) continue; if (m.l === 2) { if (m.m ? m.s === s : true) add(c, a, b, e, [q, r]); continue; } const [x, z] = place(a, b); if (inField(x, z) || surf(x, z) || x < -61 || x > 61 || z < -59 || z > 62) continue; add(c + (this.digs.some(d => d.q === a && d.r === b) ? 0 : PRICE[m.l]), a, b, e, [q, r]); } } void left; return null;
	},
	/** island s is ours with all its land */
	hold(s) { if (!(s > 0) || this.holds.includes(s)) return; this.holds.push(s); this.landV++; },
	/** how many of the islands that nobody lived on are of kind g */
	gifts(g) { let n = 0; for (const s of this.holds) if (SPOT[s].gift === g && this.empty(s)) n++; return n; },

	// ---------- houses beyond the beach
	/** why nothing can be built on q, r. 0: one can, 1: not our land, 2: the island's own castle stands there or something that belongs to it, 3: there is a house already */
	bare(q, r) { const [x, z] = place(q, r); if (inField(x, z) || !this.owns(q, r)) return 1; if (this.homes_.has(key(q, r))) return 3; const n = nature(q, r); if (n.m && n.s > 0 && this.keeper(n.s)) { const o = SPOT[n.s], X = x - o.x, Z = z - o.z; if (steps(q - o.q, r - o.r) < 2) return 2; for (const h of HOMES) if (len(h.x - X, h.z - Z) < 0.72) return 2; for (const h of OUTPOSTS) if (len(h.x - X, h.z - Z) < 0.72) return 2; } return 0; },
	/** does one side of it lie at the water? */
	coastal(q, r) { return NEAR6.some(([u, v]) => nature(q + u, r + v).l < 2 && !this.lots.has(key(q + u, r + v))); },
	/** can house i stand there, or grow there? */
	fits(i, q, r) { const S = HOUSE[i], h = this.homes_.get(key(q, r)); if (!S) return false; if (h) return h.b === i && h.lv < 3; return !this.bare(q, r) && this.tech(i) && !(S.late > this.era) && !(S.max && this.houses().filter(h => h.b === i).length >= S.max) && (!S.sea || this.coastal(q, r)); },
	/** p has it built */
	erect(p, i, q, r) {
		if (this.done || this.vs || !p.on || !Number.isInteger(q) || !Number.isInteger(r) || !this.fits(i, q, r)) return; const S = HOUSE[i], k = key(q, r), old = this.homes_.get(k), c = this.rent(p, i, old ?? null); if (p.shells < c) return; p.shells -= c; p.score += 14 * c; this.gain(p, c);
		if (old) { old.lv++; old.H = S.H * (1 + 0.10 * (old.lv - 1)); old.n2 = this.n; this.count(); this.say({ k: 'raise', q: old, p: p.id }); return; }
		const [x, z] = place(q, r), h = { k: 'house', u: q, v: r, x: x - CX, z: z - CZ, plot: YARD + this.yard.length, b: i, lv: 1, hp: 1, r: S.r, H: S.H, w: 0, p: p.id, n: this.n, n2: 0, acc: 0, line: [], prog: 0, own: -1, by: -1, take: 0 }; this.yard.push(h); this.homes_.set(k, h); this.landV++; this.count(); this.say({ k: 'erected', q: h, p: p.id }); this.ages(p);
	},
	/** the more houses, the greater the castle */
	ages(p) { const L = this.houses().length; while (this.era < 3 && L >= FROM[this.era + 1]) { this.era++; for (const w of this.parts) if (w.w && w.hp > 0) w.hp = Math.min(1, w.hp + 0.12); for (const o of this.p) if (o.on) { this.pay(o, 3); this.gain(o, 8); } this.redo(); this.say({ k: 'era', e: this.era, p: p.id }); } },
	/** how many houses stand beside that one */
	beside(h) { let k = 0; for (const [u, v] of NEAR6) if (this.homes_.has(key(h.u + u, h.v + v))) k++; return k; }
};
