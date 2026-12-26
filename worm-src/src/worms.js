// Giant worms that win land: they go out, leave a line of light behind them, come home, and what lies inside is theirs. Whoever cuts an open line wins the other's land. No pictures here.
// Every phone steers its own worm and tells the others where it is. What changes the land goes through one phone (the host), so all of them see the same.
import { Land, RW, Q } from './land.js';
export { RW };
export const STEP = 1 / 60, SIZE = 14, TIME = 180, N = 8, R0 = 17; // R0: radius of the first piece of land
const V0 = 16, VS = 27, VD = 21, TURN = 1.62, TURNS = 1.22, CAP = 1024, M = CAP - 1; // m/s: at ease, rushing, under the sand; radians a second; the way is kept for the last 1024 metres
export const L0 = 42, LMAX = 135, ORBS = 240, WILD = 150, DIVE = 3.25, COOL = 9, STARS = [42, 84, 126, 156], STARR = 25; // stars fall at these times; who gets there first wins the land around, this many metres
const cl = (x, a, b) => x < a ? a : x > b ? b : x, wrap = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)), sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** How thick a worm of this length is. */
export const thick = len => 2.05 + 0.75 * Math.min(1, len / LMAX);
/** Height of the head above (below) its usual place while it dives: a short rise, down, along under the sand, a leap out of it. t: seconds since it began */
export const plunge = t => t <= 0 || t >= DIVE ? 0 : 1.3 * sst(0, 0.18, t) * sst(0.46, 0.20, t) - 6.2 * sst(0.20, 0.66, t) * sst(2.32, 1.88, t) + 6.0 * Math.max(0, Math.sin(Math.PI * cl((t - 2.12) / (DIVE - 2.12), 0, 1)));
export const under = dy => dy < -2.6, above = dy => dy > 2.6;

export class Game {
	/** o: { seed, n worms, me, humans, host } */
	constructor({ seed = 1, n = N, me = 0, humans = 1, host = true }) {
		const r = this.rnd = rng(seed); Object.assign(this, { seed, n, me, humans, host, t: -3, land: new Land(), events: [], out: [], done: false, quiet: false, sumAt: 5, delay: 0.12, late: [], star: null, starNo: 0 });
		const at = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [at[i], at[j]] = [at[j], at[i]]; } const a0 = r() * 6.2832;
		this.w = Array.from({ length: n }, (_, i) => { const a = a0 + at[i] * 6.2832 / N, x = Math.round(Math.sin(a) * 118 * Q) / Q, z = Math.round(-Math.cos(a) * 118 * Q) / Q; const w = { id: i, human: i < humans, net: i < humans ? i !== me : !host, px: new Float32Array(CAP), pz: new Float32Array(CAP), py: new Float32Array(CAP), kills: 0, best: 0, deaths: 0, ai: { bold: 0.35 + 0.65 * r(), care: 0.4 + 0.6 * r(), size: 0.75 + 0.6 * r(), wild: r() } }; this.born(w, x, z, a + Math.PI + (r() - 0.5)); w.len = L0; return w; });
		this.orbs = Array.from({ length: ORBS }, () => ({ x: 0, z: 0, k: 0, who: -1, on: false, t: 0, ask: -9 })); this.scatter(r, WILD).forEach((q, i) => Object.assign(this.orbs[i], q, { on: true })); this.more = 0;
	}
	say(e) { if (!this.quiet) this.events.push(e); }
	/** Grains of light lie in strings, as if the wind had laid them down. */
	scatter(r, n) { const L = []; while (L.length < n) { const a = r() * 6.2832, d = Math.sqrt(r()) * (RW - 16); let x = Math.sin(a) * d, z = Math.cos(a) * d, h = r() * 6.2832; const m = 3 + Math.floor(r() * 9), b = (r() - 0.5) * 0.5; for (let i = 0; i < m && L.length < n; i++) { if (x * x + z * z < (RW - 8) ** 2) L.push({ x: Math.round(x * Q) / Q, z: Math.round(z * Q) / Q, k: 1, who: -1 }); h += b + (r() - 0.5) * 0.3; x += Math.sin(h) * (3.2 + r() * 1.6); z += Math.cos(h) * (3.2 + r() * 1.6); } } return L; }
	/** again: it leaps out of the sand */
	born(w, x, z, h, again) { Object.assign(w, { alive: true, dead: 0, x, z, h: wrap(h), v: V0 * 0.6, turn: 0, S: 512, dy: 0, len: 4, want: L0, power: 0.6, rush: false, dive: 0, cool: 1.5, out: false, home: true, outS: 0, fresh: 2.6, steer: 0, mode: '', idle: 0, wait: 0, told: null, T: [] }); for (let k = 0; k < 512; k++) { const s = 512 - k; w.px[k] = x - Math.sin(h) * s; w.pz[k] = z + Math.cos(h) * s; w.py[k] = 0; } w.px[512] = x; w.pz[512] = z; w.py[512] = 0; w.k = 512; this.land.disc(w.id, x, z, R0); w.lineS = 0; w.fade = 0; w.y0 = 0; if (again) { w.dive = 1.72; w.y0 = w.dy = plunge(1.72); w.py.fill(w.dy); } }
	/** Where the body is, s metres behind the head: into o [x, height above its bed, z] */
	at(w, s, o) { const S = w.S - s, k = Math.floor(S), f = S - k; if (k >= w.k) { const g = cl((S - w.k) / Math.max(1e-3, w.S - w.k), 0, 1), i = w.k & M; o[0] = w.px[i] + (w.x - w.px[i]) * g; o[1] = w.py[i] + (w.dy - w.py[i]) * g; o[2] = w.pz[i] + (w.z - w.pz[i]) * g; return o; } const i = k & M, j = (k + 1) & M; o[0] = w.px[i] + (w.px[j] - w.px[i]) * f; o[1] = w.py[i] + (w.py[j] - w.py[i]) * f; o[2] = w.pz[i] + (w.pz[j] - w.pz[i]) * f; return o; }

	// ---------- one step
	/** input: { turn -1..1 or null, rush, dive } for my own worm */
	step(dt, input) {
		this.t += dt; const L = this.land; if (this.t < 0) return; if (this.t >= TIME) { if (!this.done) { this.done = true; for (const w of this.w) w.best = Math.max(w.best, L.share(w.id)); this.say({ k: 'over' }); } }
		for (const w of this.w) {
			if (!w.alive) { w.dead += dt; if (this.host && !this.done && w.dead > 2.6) this.rebirth(w); continue; } if (w.fresh > 0) w.fresh -= dt; if (w.net) { this.follow(w, dt); continue; }
			const mine = w.id === this.me && input && !this.done; if (mine) w.idle = input.turn === null && !input.rush && !input.dive ? w.idle + dt : 0; const auto = !mine || (w.human && w.idle > 20); if (auto) this.pilot(w, dt); else { w.steer = input.turn ?? 0; w.push = input.rush; if (input.dive) this.plungeIn(w); else if (!(w.cool > 0) && !(w.dive > 0) && this.wall(w)) { this.plungeIn(w); w.reflex = true; } }
			this.move(w, dt); if (!this.done) this.rules(w);
		}
		const q = this.star; if (q && !q.down && this.t >= q.t) { q.down = true; this.say({ k: 'impact', x: q.x, z: q.z }); if (this.host) this.shower(q); }
		if (this.host && !this.done) { if (this.starNo < STARS.length && this.t > STARS[this.starNo]) { this.starNo++; this.fall(); } if (this.t > this.more) { this.more = this.t + 0.8; const free = []; let on = 0; this.orbs.forEach((q, i) => { if (q.on) { if (q.who < 0) on++; } else free.push(i); }); const n = Math.min(12, WILD - on, free.length - 40); if (n > 3) this.act({ k: 'orbs', L: this.scatter(this.rnd, n).map((q, j) => [free[j], q.x, q.z, q.k, -1]) }, true); } if (this.t > this.sumAt) { this.sumAt = this.t + 6; if (this.humans > 1) this.out.push({ k: 'sum', h: L.sum() }); } }
	}
	/** A star falls, rather near to those who have little land. */
	fall() { const r = this.rnd, last = this.order.filter(w => w.alive).slice(-3); let b = -1e9, x = 0, z = 0; for (let i = 0; i < 24; i++) { const a = r() * 6.2832, d = Math.sqrt(r()) * (RW - 40), u = Math.sin(a) * d, v = Math.cos(a) * d; let q = -Math.min(...last.map(w => Math.abs(Math.hypot(w.x - u, w.z - v) - 70)), 200); for (const w of this.w) if (w.alive && Math.hypot(w.x - u, w.z - v) < 34) q -= 60; q += r() * 40; if (q > b) { b = q; x = u; z = v; } } this.act({ k: 'star', x: Math.round(x * Q) / Q, z: Math.round(z * Q) / Q, t: Math.round((this.t + 3.6) * 100) / 100 }, true); }
	/** Grains of light spring from where it has struck. */
	shower(q) { const L = []; for (let i = 0; i < ORBS && L.length < 16; i++) if (!this.orbs[i].on) { const a = L.length * 0.3927 + 0.2, d = 9 + 5 * (L.length % 2) + 2 * this.rnd(); L.push([i, Math.round((q.x + Math.sin(a) * d) * Q) / Q, Math.round((q.z + Math.cos(a) * d) * Q) / Q, 2, -2]); } this.act({ k: 'orbs', L }, true); }
	/** Is a body so near ahead that only going under helps? */
	wall(w) { const k = 0.42 * w.v + 1.5, h = w.h + w.turn * 0.25; for (const f of [0.55, 1]) if (this.room(w, w.x + Math.sin(h) * k * f, w.z - Math.cos(h) * k * f) < 0.9) return true; return false; }
	plungeIn(w) { if (w.cool > 0 || w.dive > 0 || !w.alive) return false; w.dive = 1e-4; w.reflex = false; this.say({ k: 'dive', w }); return true; }
	move(w, dt) {
		if (w.cool > 0) w.cool -= dt; if (w.dive > 0) { const a = w.dy; w.dive += dt; w.dy = plunge(w.dive); if (a > -1.2 && w.dy <= -1.2) this.say({ k: 'in', w }); if (a < -0.6 && w.dy >= -0.6) this.say({ k: 'leap', w }); if (w.dive >= DIVE) { w.dive = 0; w.dy = 0; w.cool = COOL; this.say({ k: 'land', w }); } }
		w.rush = !!w.push && w.power > (w.rush ? 0 : 0.12) && !(w.dive > 0); if (w.rush) w.power = Math.max(0, w.power - 0.36 * dt); else w.power = Math.min(1, w.power + 0.045 * dt); w.len += (w.want - w.len) * Math.min(1, dt * 1.1);
		const V = w.dive > 0 ? VD : w.rush ? VS : V0; w.v += (V - w.v) * Math.min(1, dt * 3.2); w.turn += (cl(w.steer, -1, 1) * (w.rush ? TURNS : TURN) - w.turn) * Math.min(1, dt * 9); let h = w.h + w.turn * dt;
		// the edge turns a worm along itself
		const r = Math.hypot(w.x, w.z), lim = RW - 5; if (r > lim - 14) { const c = Math.atan2(w.x, -w.z), d = wrap(h - c), out = Math.cos(d), need = sst(lim - 14, lim, r); if (out > -0.05) h += (d >= 0 ? 1 : -1) * need * (0.6 + out) * 3.4 * dt; }
		w.h = wrap(h); const S = w.S + w.v * dt, x = w.x + Math.sin(h) * w.v * dt, z = w.z - Math.cos(h) * w.v * dt; let nx = x, nz = z; const q = Math.hypot(x, z); if (q > lim) { nx = x * lim / q; nz = z * lim / q; }
		this.lay(w, nx, nz, w.dy, S);
	}
	/** The head comes to x, z: the way behind it gets a point every metre. */
	lay(w, x, z, dy, S) { const s0 = w.S, x0 = w.x, z0 = w.z, y0 = w.y0 ?? 0; while (w.k + 1 <= S) { w.k++; const f = S > s0 ? cl((w.k - s0) / (S - s0), 0, 1) : 1, i = w.k & M; w.px[i] = x0 + (x - x0) * f; w.pz[i] = z0 + (z - z0) * f; w.py[i] = y0 + (dy - y0) * f; } w.x = x; w.z = z; w.S = S; w.dy = dy; w.y0 = dy; }
	/** Coming home, cutting, bumping, eating: seen by the phone that steers the worm, settled by the host. */
	rules(w) {
		const L = this.land, home = L.at(w.x, w.z) === w.id; if (w.wait > 0) w.wait -= STEP;
		if (!w.out && !home && !(w.wait > 0)) { w.out = true; w.outS = w.S; this.say({ k: 'leave', w }); } else if (w.out && home) { if (w.S - w.outS > 5) { const p = [], a = Math.max(w.S - CAP + 8, w.outS - 3), n = Math.max(2, Math.ceil((w.S - a) / 2)), o = [0, 0, 0]; for (let i = 0; i <= n; i++) { this.at(w, w.S - a - (w.S - a) * i / n, o); p.push(Math.round(o[0] * Q), Math.round(o[2] * Q)); } w.wait = 0.6; this.ask({ k: 'take', w: w.id, p, s: Math.round(w.outS * 8) / 8 }); } w.out = false; }
		const low = under(w.dy), high = above(w.dy), R = thick(w.len), st = this.star; if (st?.on && st.down && !low && this.t - (w.grabAt ?? -9) > 0.7 && (st.x - w.x) ** 2 + (st.z - w.z) ** 2 < 49) { w.grabAt = this.t; this.ask({ k: 'grab', w: w.id }); }
		for (let i = 0; i < ORBS; i++) { const q = this.orbs[i]; if (q.on && !low && this.t - q.ask > 0.7 && (q.x - w.x) ** 2 + (q.z - w.z) ** 2 < 16) { q.ask = this.t; this.ask({ k: 'eat', w: w.id, i }); } }
		if (low || high || w.fresh > 0) return; for (const b of this.w) {
			if (b === w || !b.alive || b.fresh > 0) continue; const o = [0, 0, 0], len = Math.min(b.len, b.S - 1), rb = thick(b.len);
			// its line, where no body lies on it
			if (b.out && b.S - b.outS > len + 2 && this.t - (b.cutAt ?? -9) > 0.6) for (let S = Math.ceil(Math.max(b.outS, b.S - CAP + 8)); S < b.S - len; S++) { const j = S & M; if ((b.px[j] - w.x) ** 2 + (b.pz[j] - w.z) ** 2 < 6.2 && !under(b.py[j]) && b.py[j] < 2.6) { b.cutAt = this.t; this.ask({ k: 'die', w: b.id, by: w.id, how: 'cut', x: Math.round(w.x * 4) / 4, z: Math.round(w.z * 4) / 4 }); break; } }
			if (this.t - (w.hitAt ?? -9) < 0.6) continue; const lim = (R * 0.30 + rb * 0.92) ** 2; if ((b.x - w.x) ** 2 + (b.z - w.z) ** 2 > (len + 12) ** 2) continue;
			for (let s = 0; s < len; s += 1.5) { this.at(b, s, o); if (Math.abs(o[1] - w.dy) > 3.2 || (o[0] - w.x) ** 2 + (o[2] - w.z) ** 2 > lim) continue; if (s < 3.2 && w.len > b.len + 1.5) break; w.hitAt = this.t; this.ask({ k: 'die', w: w.id, by: b.id, how: s < 3.2 ? 'head' : 'body', x: Math.round(w.x * 4) / 4, z: Math.round(w.z * 4) / 4 }); break; }
		}
	}

	// ---------- what the host decides
	ask(m) { if (this.host) this.judge(m, -1); else this.out.push(m); }
	/** m: what a phone has seen; seat: who says so (-1: this phone itself) */
	judge(m, seat) {
		const w = this.w[m.w]; if (!w || this.done || this.t < 0) return; const by = m.k === 'die' && m.how === 'cut' ? this.w[m.by] : w; if (seat >= 0 && by?.id !== seat) return; // everybody speaks only for the worm it steers
		if (m.k === 'take') { if (!w.alive || !Array.isArray(m.p) || m.p.length < 4 || m.p.length > 1100) return; const p = m.p.map(v => cl(Math.round(+v || 0), -HALFQ, HALFQ)); for (let i = 2; i + 1 < p.length; i += 2) if (Math.abs(p[i] - p[i - 2]) + Math.abs(p[i + 1] - p[i - 1]) > 9 * Q) return; if (Math.hypot(p.at(-2) / Q - w.x, p.at(-1) / Q - w.z) > 90) return; this.act({ k: 'take', w: w.id, p, s: +m.s || 0 }, true); }
		else if (m.k === 'die') { if (!w.alive || w.fresh > 0) return; if (m.how === 'cut') { if (!by?.alive || !w.out) return; } this.kill(w, this.w[m.by]?.alive && m.by !== w.id ? m.by : -1, m.how, +m.x || 0, +m.z || 0); }
		else if (m.k === 'grab') { if (this.star?.on && this.star.down && w.alive) this.act({ k: 'grab', w: w.id }, true); }
		else if (m.k === 'eat') { const q = this.orbs[m.i]; if (q?.on && w.alive) this.act({ k: 'eat', w: w.id, i: m.i }, true); }
	}
	kill(w, by, how, x, z) { const L = [], free = []; this.orbs.forEach((q, i) => { if (!q.on) free.push(i); }); const n = Math.min(free.length, Math.round(6 + w.len / 4)), o = [0, 0, 0]; for (let j = 0; j < n; j++) { this.at(w, w.len * (j + 0.5) / n, o); const x = o[0] + (this.rnd() - 0.5) * 4, z = o[2] + (this.rnd() - 0.5) * 4; if (x * x + z * z < (RW - 4) ** 2) L.push([free[j], Math.round(x * Q) / Q, Math.round(z * Q) / Q, 2, w.id]); } this.act({ k: 'die', w: w.id, by, how, x, z, L }, true); }
	rebirth(w) { const r = this.rnd; let b = -1, bx = 0, bz = 0; for (let i = 0; i < 36; i++) { const a = r() * 6.2832, d = Math.sqrt(r()) * (RW - 34), x = Math.sin(a) * d, z = Math.cos(a) * d; let q = 90; for (const o of this.w) if (o.alive) { const c = [0, 0, 0]; for (let s = 0; s < o.len; s += 9) { this.at(o, s, c); q = Math.min(q, Math.hypot(c[0] - x, c[2] - z)); } } for (let k = 0; k < 8; k++) if (this.land.at(x + Math.sin(k) * 14, z + Math.cos(k) * 14) >= 0) q -= 6; if (q > b) { b = q; bx = x; bz = z; } } this.act({ k: 'born', w: w.id, x: Math.round(bx * Q) / Q, z: Math.round(bz * Q) / Q, h: Math.round(Math.atan2(-bx, bz) * 100) / 100 }, true); }
	/** Something has been settled. own: here, by the host; it is passed on to all. */
	act(m, own = false) {
		if (own) { if (!this.host) return; this.out.push(m); } const w = this.w[m.w], L = this.land;
		if (m.k === 'take') { const g = L.take(w.id, m.p); w.lineS = m.s; w.lineE = w.net ? w.S : w.S; w.fade = 1; if (!w.net) w.wait = 0; if (g.n > 0) { w.want = Math.min(LMAX, w.want + Math.sqrt(g.n) * 0.10); w.power = Math.min(1, w.power + Math.min(0.35, g.n / 6000)); } w.best = Math.max(w.best, L.share(w.id)); this.say({ k: 'take', w, n: g.n, share: g.n / L.total, from: g.from, x: g.x, z: g.z, no: L.no, hx: m.p.at(-2) / Q, hz: m.p.at(-1) / Q }); }
		else if (m.k === 'die') { if (!w.alive) return; const by = this.w[m.by], n = L.count[w.id + 1]; w.alive = false; w.dead = 0; w.deaths++; w.out = false; w.dive = 0; if (by) { by.kills++; by.power = Math.min(1, by.power + 0.4); } L.give(w.id, m.by); for (const [i, x, z, k, who] of m.L ?? []) if (this.orbs[i]) Object.assign(this.orbs[i], { x, z, k, who, on: true, t: this.t, ask: this.t + 0.5 }); this.say({ k: 'die', w, by, how: m.how, x: m.x, z: m.z, no: L.no, n, share: n / L.total }); }
		else if (m.k === 'born') { this.born(w, m.x, m.z, m.h, true); this.say({ k: 'born', w, no: L.no }); }
		else if (m.k === 'eat') { const q = this.orbs[m.i]; if (!q?.on) return; q.on = false; w.want = Math.min(LMAX, w.want + 0.6 * q.k); w.power = Math.min(1, w.power + 0.055 * q.k); this.say({ k: 'eat', w, x: q.x, z: q.z, q }); }
		else if (m.k === 'orbs') { for (const [i, x, z, k, who] of m.L) if (this.orbs[i]) Object.assign(this.orbs[i], { x, z, k, who, on: true, t: this.t, ask: -9 }); }
		else if (m.k === 'star') { this.star = { x: m.x, z: m.z, t: m.t, from: this.t, on: true, down: false }; this.say({ k: 'star', x: m.x, z: m.z, t: m.t }); }
		else if (m.k === 'grab') { const q = this.star; if (!q?.on) return; q.on = false; const n = L.disc(w.id, q.x, q.z, STARR); w.power = 1; w.want = Math.min(LMAX, w.want + 6); w.best = Math.max(w.best, L.share(w.id)); this.say({ k: 'grab', w, x: q.x, z: q.z, n, share: n / L.total, no: L.no }); }
		else if (m.k === 'sum') { if (m.h !== L.sum()) this.out.push({ k: 'whole' }); }
		else if (m.k === 'grid') { L.unpack(m.g); for (const [i, a] of (m.a ?? []).entries()) if (this.w[i] && !a && this.w[i].alive) { this.w[i].alive = false; this.w[i].dead = 0; } }
	}
	whole() { return { k: 'grid', g: this.land.pack(), a: this.w.map(w => w.alive ? 1 : 0) }; }

	// ---------- several phones
	/** What the others have to know about a worm: SIZE numbers into A from o on. */
	tell(w, A, o) { A[o] = w.id; A[o + 1] = this.t; A[o + 2] = w.x; A[o + 3] = w.z; A[o + 4] = w.h; A[o + 5] = w.v; A[o + 6] = w.turn; A[o + 7] = w.dy; A[o + 8] = w.len; A[o + 9] = w.power; A[o + 10] = w.S; A[o + 11] = w.out ? w.S - w.outS : -1; A[o + 12] = (w.rush ? 1 : 0) + (w.dive > 0 ? 2 : 0) + (w.alive ? 4 : 0) + (w.deaths & 15) * 8; A[o + 13] = w.dive; }
	hear(A, o) {
		const w = this.w[A[o]]; if (!w || !w.net) return; for (let i = 0; i < SIZE; i++) if (!Number.isFinite(A[o + i])) return; const t = A[o + 1], T = w.T, f = A[o + 12] | 0; if (!(f & 4) || !w.alive || (f >> 3) !== (w.deaths & 15) || (T.length && t <= T.at(-1).t)) return;
		const q = { t, x: cl(A[o + 2], -RW, RW), z: cl(A[o + 3], -RW, RW), h: A[o + 4], v: cl(A[o + 5], 0, 40), turn: cl(A[o + 6], -3, 3), dy: cl(A[o + 7], -8, 8), len: cl(A[o + 8], 2, LMAX), power: cl(A[o + 9], 0, 1), S: A[o + 10], out: A[o + 11], f, dive: cl(A[o + 13], 0, DIVE) }; T.push(q); if (T.length > 40) T.shift();
		const late = this.late; late.push(this.t - t); if (late.length > 90) late.shift();
	}
	/** A worm steered elsewhere is shown a moment late, exactly on the way it really took. */
	follow(w, dt) {
		if (this.late.length > 10) { const L = [...this.late].sort((a, b) => a - b); this.delay += (cl(L[Math.floor(L.length * 0.95)] + 0.03, 0.07, 0.45) - this.delay) * Math.min(1, dt * 0.7); } const T = w.T; if (!T.length) return; const t = this.t - this.delay; while (T.length > 2 && T[1].t <= t) T.shift(); const a = T[0], b = T[1]; let q, was = w.dive, y0 = w.dy;
		if (b && t > a.t) { const D = b.t - a.t, f = cl((t - a.t) / D, 0, 1), d = b.S - a.S, u = f * f, c = u * f, h00 = 2 * c - 3 * u + 1, h10 = c - 2 * u + f, h01 = 3 * u - 2 * c, h11 = c - u; q = { x: h00 * a.x + h10 * d * Math.sin(a.h) + h01 * b.x + h11 * d * Math.sin(b.h), z: h00 * a.z - h10 * d * Math.cos(a.h) + h01 * b.z - h11 * d * Math.cos(b.h), h: a.h + wrap(b.h - a.h) * f, S: a.S + d * f, dy: a.dy + (b.dy - a.dy) * f, e: f < 0.5 ? a : b }; }
		else { const g = b ?? a, D = cl(t - g.t, 0, 0.5), h = g.h + g.turn * D * 0.5; q = { x: g.x + Math.sin(h) * g.v * D, z: g.z - Math.cos(h) * g.v * D, h: g.h + g.turn * D, S: g.S + g.v * D, dy: g.dy, e: g }; }
		if (!(q.S > w.S - 40 && q.S < w.S + 300)) { const d = q.S - w.S; if (Math.abs(d) > 40) { w.S = q.S; w.k = Math.floor(q.S); for (let i = 0; i < CAP; i++) { const s = w.k - i, j = s & M; w.px[j] = q.x - Math.sin(q.h) * i; w.pz[j] = q.z + Math.cos(q.h) * i; w.py[j] = 0; } } }
		if (q.S > w.S) this.lay(w, q.x, q.z, q.dy, q.S); w.h = q.h; const e = q.e; w.v = e.v; w.turn = e.turn; w.len += (e.len - w.len) * Math.min(1, dt * 4); w.want = e.len; w.power = e.power; w.rush = !!(e.f & 1); w.dive = e.dive; const out = e.out >= 0; if (out && !w.out) w.outS = e.S - e.out; w.out = out; if (out) w.outS = e.S - e.out;
		if (w.dive > 0 && !(was > 0)) this.say({ k: 'dive', w }); if (y0 > -1.2 && w.dy <= -1.2) this.say({ k: 'in', w }); if (y0 < -0.6 && w.dy >= -0.6) this.say({ k: 'leap', w }); if (was > 0 && !(w.dive > 0)) this.say({ k: 'land', w });
	}
	/** This phone takes over a worm whose owner has gone. */
	adopt(w) { w.net = false; w.idle = 99; w.gone = w.human; w.T = []; w.wait = 0; }
	get order() { return [...this.w].sort((a, b) => this.land.count[b.id + 1] - this.land.count[a.id + 1] || b.kills - a.kills || a.id - b.id); }
}
const HALFQ = 205 * Q;
