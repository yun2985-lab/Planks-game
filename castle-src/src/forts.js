// The towers: what each can do, what two of them become together, how they aim and shoot. Four are for sale, each of one element: water, stone, light, lightning. The same on the same makes it stronger; another one on it makes something new.
import { STEP, CX, CZ, cl, at } from './grid.js';
import { CRAB, STEEP, ROCKS, RUN } from './march.js';
import { SHOP, KIND_OF } from './game.js';
import { hourOf } from './hour.js';
import { ARMS, LV, HIGHER, REFUND, brew } from './arms.js';
export * from './arms.js';
const sq = (a, b, x, z) => (a - x) * (a - x) + (b - z) * (b - z);
export const forts = {
	/** the tower that stands at x, z */
	fort(x, z, r = 0.30) { let b = r * r, B = null; for (const q of this.items) { if (q.gone || !ARMS[q.k]) continue; const d = sq(q.x, q.z, x, z); if (d < b) { b = d; B = q; } } return B; },
	/** how far it reaches from where it stands: from the top of a wall it is farther, for a sling most of all */
	range(q) { const A = ARMS[q.k], own = this.p[q.p]; return (A.R + 0.09 * (q.lv - 1)) * (q.hi ? q.k === 'sling' || q.k === 'magma' ? 1.20 : 1.10 : 1) * (q.br === 1 ? { jet: 1.35, rail: 1.45, storm: 1.35 }[q.k] ?? 1 : 1) * (q.hi && own?.has.high ? 1.08 : 1) * (1 + 0.08 * (own?.has.far ?? 0) + (this.bond(5) > 2 ? 0.08 : 0)) * (1 + 0.04 * Math.min(4, this.town('light'))); },
	/** by day a lens burns hotter than by night, by more than half */
	get sun() { const p = hourOf(this.t, this.W[9].hit); return p > 2 ? 0.70 + 0.45 * cl((p - 2) * 2.6, 0, 1) : 1.15 - 0.45 * cl((p - 0.62) / 0.24, 0, 1); },
	/** how hard it hits; from the top of a wall harder */
	power(q) { const own = this.p[q.p], e = ARMS[q.k].el; return LV[q.lv - 1] * (q.hi ? HIGHER : 1) * (q.br === 1 ? { jet: 1.3, mud: 1.25, storm: 1.25, coil: 1.2, sling: 1.35 }[q.k] ?? 1 : q.br === 2 && q.k === 'rail' ? 1.3 : 1) * (1 + 0.12 * (own?.has.sharp ?? 0)) * (this.bond(5) > 2 ? 1.25 : 1) * (this.any('glass') ? 1.30 : 1) * (1 + 0.06 * Math.min(4, this.town('forge'))) * (own?.has.brick ? 1 + 0.02 * own.has.brick * this.homes : 1) * (e.includes('l') ? own?.has.noon ? 1.25 : q.k === 'lens' ? this.sun : 0.5 + 0.5 * this.sun : 1) * (e.includes('s') && own?.has.heavy || e.includes('w') && own?.has.gush ? 1.25 : 1) * (e.includes('e') && own?.has.chain ? 1.15 : 1); },
	/** how fast it shoots */
	pace(q) { const own = this.p[q.p]; return (q.bo ?? 1) * (q.zap > this.n ? 2 : 1) * (this.rush > this.n ? 1.30 : 1) * (1 + 0.18 * (own?.has.swift ?? 0)) * (this.bond(5) > 1 ? 1.15 : 1) * (q.nb ? 1 + 0.10 * (own?.has.near ?? 0) : 1) * (q.k === 'jet' && q.wet ? 1.3 : 1) * (q.br === 2 ? { jet: 2, sling: 2, storm: 1.7 }[q.k] ?? 1 : 1); },
	/** now and then: where its foot stands now, whether a wheel turns beside it */
	tend(q) { const s = this.s, n = at(q.x, q.z), y = s.b[n]; if (Math.abs(y - q.y) > 0.015) { q.y = y; this.moved = true; } q.hi = y - s.b0[n] > STEEP ? 1 : 0; q.wet = s.h[n] > 0.03 ? 1 : 0; q.bo = 1; for (const m of this.items) if (m.k === 'mill' && !m.gone && sq(m.x, m.z, q.x, q.z) < 1.1 && Math.abs(m.w ?? 0) > 0.12) { q.bo = 1.3 + 0.10 * this.any('oil'); break; } q.nb = this.items.some(o => o !== q && ARMS[o.k] && !o.gone && sq(o.x, o.z, q.x, q.z) < 0.60) ? 1 : 0; },
	/** all enemies that q can reach just now */
	reach_(q, R, air) { const L = []; for (const c of this.crabs) { if (c.st > 3) continue; const K = CRAB[c.k]; if (K.fly && !air) continue; const e = R + 0.07 * K.s; if (sq(c.x, c.z, q.x, q.z) < e * e) L.push(c); } return L; },
	/** how near to the castle c is */
	near_(c) { return CRAB[c.k].fly || CRAB[c.k].high || CRAB[c.k].brk ? Math.sqrt(sq(c.x, c.z, CX, CZ - 1)) : this.left(c.x, c.z); },
	/** with every third step */
	arms(dt, t) {
		if (this.done) return; const n = this.n, S = this.shots, P = this.pools;
		for (let i = S.length; i--;) if (t >= S[i].t + S[i].T) this.burst(S.splice(i, 1)[0], t);
		for (let i = P.length; i--;) { const o = P[i]; if (t > o.e || o.k === 'fire' && this.s.h[at(o.x, o.z)] > 0.04) { P.splice(i, 1); continue; } const own = this.p[o.p]; this.src_ = o.d ? this.items.find(q => q.id === o.q) : null; for (const c of this.crabs) { if (c.st > 3) continue; const K = CRAB[c.k]; if (K.fly || K.high || sq(c.x, c.z, o.x, o.z) > o.R * o.R) continue; if (o.k === 'mud') { c.slow = n + 9; c.sv = c.k === 2 ? 0.7 : o.sv; c.wet = n + 200; if (o.d) this.beat(c, o.d * dt, own?.on ? own : null, 1, 'w'); } else { c.burn = n + 70; c.bd = Math.max(o.d, c.burn > n ? c.bd : 0); c.bp = o.p; c.bq = o.q; } } }
		for (const q of this.items) {
			const A = ARMS[q.k]; if (!A || q.gone || n - q.n < 45) continue; if ((n + q.id * 3) % 45 < 3 || q.bo === undefined) this.tend(q); q.cd -= dt; if (A.cd && q.cd > 0) continue; if (this.s.h[at(q.x, q.z)] > 0.30) { q.st = 0; continue; } const own = this.p[q.p]?.on ? this.p[q.p] : this.p.find(p => p.on) ?? null, R = this.range(q), L = this.reach_(q, R, A.air), dm = A.d * this.power(q), pace = this.pace(q);
			this.src_ = q; if (!A.cd) this.shine(q, A, L, dm * pace, dt, own); else this.fire_(q, A, L, dm, R, own, pace, t);
		}
		this.src_ = null;
		if (this.moved) { this.moved = false; this.redo(); }
	},
	/** lens, prism, laser: light that stays on somebody and gets hotter */
	shine(q, A, L, dm, dt, own) {
		const n = this.n, many = q.k === 'prism' && q.br === 1 ? 7 : q.k === 'lens' && q.br === 1 ? 2 : A.many, was = q.T ??= [], T = []; for (const id of was) { const c = L.find(c => c.id === id); if (c && T.length < many) T.push(c); } if (T.length < many && L.length > T.length) { const M = L.filter(c => !T.includes(c)); if (q.k === 'prism') M.sort((a, b) => this.near_(a) - this.near_(b) || a.id - b.id); else M.sort((a, b) => b.hp - a.hp || a.id - b.id); for (const c of M) { if (T.length >= many) break; T.push(c); } }
		if (T[0]?.id !== was[0]) q.ht = q.k === 'laser' ? (q.ht ?? 0) * (q.br === 2 ? 0.75 : 0.35) : 0; q.T = T.map(c => c.id); if (!T.length) { const f = this.foul(q, A.R); if (f) { q.st = 2; q.tx = f.x; q.tz = f.z; q.up = f.b.k === 'ufo' ? 1 : 0; q.ht = Math.min(1, (q.ht ?? 0) + dt / A.heat); this.wound(f.b, dm * dt * 0.10, own, f.a); q.n1 = n; } else { q.st = 0; q.ht = Math.max(0, (q.ht ?? 0) - dt); } return; }
		q.st = 1; q.n1 = n; q.tx = T[0].x; q.tz = T[0].z; const top = q.br === 2 && q.k !== 'prism' ? q.k === 'lens' ? 2.8 : 2.0 : 1; q.ht = Math.min(top, (q.ht ?? 0) + dt / A.heat * (top > 2.5 ? 1.7 : 1)); const v = dm * (1 + (A.ramp - 1) * q.ht) * dt;
		for (const c of T) { this.beat(c, v, own, 1, 'l'); if (q.k === 'lens' && c.st < 4) { c.burn = Math.max(c.burn, n + 30); c.bd = Math.max(c.bd, dm * 0.25); c.bp = q.p; c.bq = q.id; } if (q.k === 'prism' && q.br === 2) { c.slow = n + 12; c.sv = 0.6; } }
		if (q.k === 'laser' && q.br === 1) { const d = Math.sqrt(sq(q.tx, q.tz, q.x, q.z)) + 1e-6, u = (q.tx - q.x) / d, w = (q.tz - q.z) / d; for (const c of L) if (c !== T[0]) { const a = (c.x - q.x) * u + (c.z - q.z) * w, b = (c.x - q.x) * w - (c.z - q.z) * u; if (a > 0 && b * b < 0.032) this.beat(c, v, own, 1, 'l'); } }
	},
	/** the others: one shot after the other */
	fire_(q, A, L, dm, R, own, pace, t) {
		const n = this.n, B = q.br, min = A.min ? A.min * A.min : 0; if (min) L = L.filter(c => sq(c.x, c.z, q.x, q.z) > min); if (!L.length) { const f = this.foul(q, A.R); if (f && (A.air || f.b.k !== 'ufo')) { q.cd = A.cd / pace; q.n1 = n; q.tx = f.x; q.tz = f.z; q.up = f.b.k === 'ufo' ? 1 : 0; this.wound(f.b, dm * 0.10, own, f.a); this.say({ k: 'shot', it: q, x: f.x, z: f.z, L: [[f.x, f.z]], up: q.up }); } else q.cd = 0.1; return; } q.up = 0;
		const first = () => { let b = 1e9, c = L[0]; for (const e of L) { const v = this.near_(e) - (A.el.includes('e') && e.wet > n ? 1.5 : 0) + (CRAB[e.k].high && A.el.includes('e') ? 99 : 0); if (v < b) { b = v; c = e; } } return c; };
		if (q.k === 'jet') { const c = first(), K = CRAB[c.k], d = Math.sqrt(sq(c.x, c.z, q.x, q.z)) + 1e-6, v = A.push * (B === 1 ? 2 : 1) * (own?.has.gush ? 2 : 1) * (0.8 + 0.2 * q.lv) / K.kg; q.cd = A.cd / pace; q.n1 = n; q.tx = c.x; q.tz = c.z; c.wet = Math.max(c.wet, n + 300); c.burn = 0; this.drive(c, (c.x - q.x) / d * v, (c.z - q.z) / d * v); this.beat(c, dm, own, 1, 'w'); return; }
		if (q.k === 'coil') { const c = first(), H = []; q.cd = A.cd / pace; q.n1 = n; const hit = (e, v) => { H.push([e.x, e.z]); this.beat(e, v * (B === 2 ? 1.6 : 1), own, 0, 'e'); if (B === 2) this.daze(e, 24); }; if (q.wet) { /* it stands in water: the shock runs through all that is wet */ let k = 0; for (const e of this.crabs) if (e.st < 4 && e.wet > n && sq(e.x, e.z, q.x, q.z) < R * R * 1.5 && k++ < 14) hit(e, dm * 0.6); if (k) { q.tx = c.x; q.tz = c.z; this.say({ k: 'shot', it: q, x: c.x, z: c.z, L: H, sea: 1 }); return; } } let a = c, v = dm; const done = new Set(), max = A.jump + (B === 1 ? 4 : 0) + (own?.has.chain ?? 0) * 2 + (q.lv > 2 ? 1 : 0); q.tx = c.x; q.tz = c.z; for (let i = 0; i <= max && a; i++) { done.add(a.id); hit(a, v); v *= B === 1 ? 1 : 0.82; let b = B === 1 ? 1.2 : 0.80, o = null; for (const e of this.crabs) { if (e.st > 3 || done.has(e.id) || CRAB[e.k].high) continue; const d = sq(e.x, e.z, a.x, a.z); if (d < b) { b = d; o = e; } } a = o; } this.say({ k: 'shot', it: q, x: c.x, z: c.z, L: H }); return; }
		if (q.k === 'storm') { for (const c of L) c.wet = Math.max(c.wet, n + 150); const c = L[Math.floor(this.r() * L.length)]; q.cd = A.cd / pace; q.n1 = n; q.tx = c.x; q.tz = c.z; for (const e of this.crabs) if (e.st < 4 && sq(e.x, e.z, c.x, c.z) < A.sp * A.sp * (B === 1 ? 2.2 : 1)) this.beat(e, dm * (CRAB[e.k].high ? 0.001 : 0.5), own, 0, 'e'); this.say({ k: 'shot', it: q, x: c.x, z: c.z, L: [[c.x, c.z]] }); return; }
		if (q.k === 'rail') { let c = L[0]; for (const e of L) if (e.hp > c.hp) c = e; const d = Math.sqrt(sq(c.x, c.z, q.x, q.z)) + 1e-6, u = (c.x - q.x) / d, w = (c.z - q.z) / d, l = R * 1.08; q.cd = A.cd / pace; q.n1 = n; q.tx = c.x; q.tz = c.z; const H = []; for (const e of this.crabs) { if (e.st > 3 || CRAB[e.k].fly) continue; const a = (e.x - q.x) * u + (e.z - q.z) * w, b = (e.x - q.x) * w - (e.z - q.z) * u, m = A.line + 0.06 * CRAB[e.k].s; if (a > 0 && a < l && b * b < m * m) H.push([a, e]); } H.sort((a, b) => a[0] - b[0] || a[1].id - b[1].id); /* it loses some of its swing with everybody it goes through */ let v = dm; for (const [, e] of H) { this.beat(e, v, own, 0, 's'); v *= B === 1 ? 1 : 0.7; if (B === 2 && e.st < 4) this.drive(e, 0, -(CRAB[e.k].high ? 0.12 : 0.80) / CRAB[e.k].kg); } this.say({ k: 'shot', it: q, x: q.x + u * l, z: q.z + w * l, L: [[q.x + u * l, q.z + w * l]] }); return; }
		/* what is thrown goes where most of them will be when it comes down */ const sp = A.sp * (B === 1 && q.k !== 'magma' ? 1.4 : 1) * (own?.has.heavy ? 1.15 : 1); let c = L[0], b = -1; for (const e of L) { let v = e.k === 2 ? 2 : 1; for (const o of L) if (o !== e && sq(o.x, o.z, e.x, e.z) < sp * sp) v += 1; v -= 0.02 * this.near_(e); if (v > b) { b = v; c = e; } }
		const d = Math.sqrt(sq(c.x, c.z, q.x, q.z)), T = 0.42 + 0.24 * d, v = c.st === 1 ? CRAB[c.k].v * (c.run ? RUN : 1) * (c.slow > n ? c.sv : 1) * 0.85 * T : 0; q.cd = A.cd / pace; q.n1 = n; q.tx = c.x + c.c * v; q.tz = c.z + c.d * v; S_(this, { id: this.no++, k: q.k, q: q.id, p: own?.id ?? -1, x0: q.x, z0: q.z, y0: q.y, x: q.tx, z: q.tz, t, T, d: dm * (B === 2 && q.k === 'magma' ? 1.8 : 1), sp, lv: q.lv, br: B ?? 0 }); this.say({ k: 'shot', it: q, x: q.tx, z: q.tz, L: [] });
	},
	/** something that was thrown comes down */
	burst(o, t) {
		const A = ARMS[o.k], own = o.p >= 0 && this.p[o.p]?.on ? this.p[o.p] : null, n = this.n; this.src_ = this.items.find(q => q.id === o.q); for (const c of this.crabs) { if (c.st > 3 || CRAB[c.k].fly) continue; const e = o.sp + 0.06 * CRAB[c.k].s, d = sq(c.x, c.z, o.x, o.z); if (d > e * e) continue; this.beat(c, o.d * (1 - 0.45 * Math.sqrt(d) / e), own, 0, 's'); if (o.k === 'sling' && o.br === 1) this.daze(c, 40); if (o.k === 'mud') c.wet = n + 240; } this.src_ = null;
		if (A.pool) this.pools.push({ id: this.no++, q: o.q, k: A.pool, x: o.x, z: o.z, R: A.pr * (o.k === 'mud' && o.br === 1 ? 1.6 : 1) * (0.94 + 0.06 * o.lv), t, e: t + A.pt * (o.k === 'magma' && o.br === 1 ? 2 : 1), sv: (A.sv ?? 1) * (o.k === 'mud' && o.br === 1 ? 0.8 : 1), d: A.pool === 'fire' ? A.pd * LV[o.lv - 1] : o.br === 2 ? 5 * LV[o.lv - 1] : 0, p: o.p }); if (this.pools.length > 30) this.pools.shift(); this.say({ k: 'splat', w: o.k, x: o.x, z: o.z, o });
	},
	/** what p pays to put a tower of kind i on q: it grows, or becomes something new */
	fee(p, q, i) { return brew(q, SHOP[i].k) === q.k ? this.cost(p, q.i, q) : p.has.fuse ? 0 : this.cost(p, i); },
	/** p sets a tower at x, z, or puts it on one that stands there. true: something came of it */
	raise(p, i, x, z, pay) {
		const S = SHOP[i], Q = this.fort(x, z); if (!Q) return false; const k = brew(Q, S.k), grow = k === Q.k, c = k ? this.fee(p, Q, i) : 0; if (!k || grow && Q.lv > 2 || c > p.shells) return true; pay(c); Q.c += c; Q.n2 = this.n; if (grow) { Q.lv++; this.say({ k: 'grow', it: Q, p: p.id }); return true; } const was = Q.k; Q.k = k; Q.i = KIND_OF[k]; Q.br = 0; Q.T = []; Q.ht = 0; Q.cd = 0.5; Q.st = 0; this.say({ k: 'brew', it: Q, p: p.id, a: was, b: S.k }); return true;
	},
	/** what a finger does with a tower that stands. i: 5 it is sold, 6, 7 one of its two branches, 8 it grows */
	tune(p, x, z, i) {
		const Q = this.fort(x, z, 0.42); if (!Q || this.done || !this.vs && this.people > 1 && i === 5 && Q.p !== p.id) return; if (i === 5) { const v = this.worth_(Q); Q.gone = this.n; Q.cells = []; p.shells = Math.min(this.full(p), p.shells + v); this.redo(); this.say({ k: 'sold', it: Q, p: p.id, v }); } else if (i === 8) { if (Q.lv > 2) return; const c = this.cost(p, Q.i, Q); if (c > p.shells) { this.say({ k: 'poor', p: p.id }); return; } p.shells -= c; p.buys++; p.score += 12 * c; this.gain(p, 0.8 * c); Q.c += c; Q.lv++; Q.n2 = this.n; this.say({ k: 'grow', it: Q, p: p.id }); } else if (Q.lv > 2 && !Q.br) { Q.br = i - 5; Q.n2 = this.n; Q.T = []; this.say({ k: 'branch', it: Q, p: p.id }); }
	},
	/** what one gets for it */
	worth_(q) { return Math.max(1, Math.floor(q.c * REFUND)); },
	/** the rocks at the two sides stand in the water's way; the cells they cover */
	crags() { if (this.crag) return this.crag; const L = this.crag = [], b = this.s.b0; for (const [x, z, r] of ROCKS) for (let a = -r; a <= r; a += 0.0625) for (let c = -r; c <= r; c += 0.0625) { const d = (a * a + c * c) / (r * r); if (d < 0.9) { const n = at(x + a, z + c); L.push([n, b[n] + 0.10 + r * 0.95 * Math.sqrt(1 - d)]); } } return L; }
};
const S_ = (g, o) => { g.shots.push(o); if (g.shots.length > 40) g.shots.shift(); };
void STEP;
