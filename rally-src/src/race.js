// The race: rally cars on snow. Metres and seconds; world x z y, and the road's own u (along) and d (to the right of its middle).
// With several people every phone runs the whole race for itself. Each car has one master: its driver's own phone, or the host for the
// computer's cars. The others foresee it with the same laws and are put right by what its master sends (hear).
import * as S from './stage.js';
const { cl, sst, mix, START, FINISH, row, half, cross, land, find } = S;
export const STEP = 1 / 120, SIZE = 16;
/** The laws below are those of an ordinary rally car; time runs this much quicker for the cars. b.v is the speed before that: on the road it is b.v * FAST. */
export const FAST = 1.7;
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const wrap = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)), G = 9.0, GRIP = 16.2, POWER = 400, DRAG = 0.0044, R = [0, 0, 0], PI = Math.PI;
export const FULL = 3; // boosters that fit in
/** The wheel: how fast the car turns at full lock, how strongly the tyres pull it straight, how wide the angle of full grip; for gripping and for sliding. */
const TURN = [1.40, 1.95], PULL = [3.4, 2.1], WIDE = [0.20, 0.40], GAIN = [1, 1.18];
/** The car helps: it follows a share of the bend by itself, turns back along the road when nobody pulls at the wheel, and shies away from the banks. */
export const HELP = { road: 0.8, keep: 1.6, edge: 0.3, hand: 0.5 };
/** At full lock, for gripping and sliding: the faster, the calmer. */
const lock = (g, v) => TURN[g] * (1 - 0.42 * sst(22, 48, v));
const guide = (b, K, rh) => K * b.v * HELP.road - wrap(b.c - rh) * HELP.keep * (1 - 0.8 * Math.min(1, Math.abs(b.steer))) - Math.sign(b.d) * sst(0.35, 1.05, Math.abs(b.d) / half(b.u)) * HELP.edge;
/** How far from the middle a car can get: in the galleries, and between the low walls before them. */
export const walls = u => { for (const [a, b] of S.SHEDS) if (u > a - 46 && u < b) return 6.45 + Math.max(0, a - u) * 0.16; return 99; }, sideways = (b, rh, sd) => b.v * Math.sin(b.c - rh) * sd;
let LINE = null, VMAX = null, SPOTS = null;
/** Once for the stage: the quickest line through the bends, how fast each place can be taken, trees near the road. */
export function prepare() {
	const n = S.N, L = new Float64Array(n), X = new Float64Array(n), Z = new Float64Array(n), c = new Float64Array(n), s = new Float64Array(n); for (let i = 0; i < n; i++) { const h = S.P[i * 8 + 3]; c[i] = Math.cos(h); s[i] = Math.sin(h); }
	const put = i => { X[i] = S.P[i * 8] + c[i] * L[i]; Z[i] = S.P[i * 8 + 1] + s[i] * L[i]; }; for (let i = 0; i < n; i++) put(i);
	for (const st of [24, 12, 6, 3]) for (let k = 0; k < 260; k++) for (let i = st; i < n - st; i++) { const w = half(i * 2) - 1.55, mx = (X[i - st] + X[i + st]) / 2 - S.P[i * 8], mz = (Z[i - st] + Z[i + st]) / 2 - S.P[i * 8 + 1]; L[i] = cl(L[i] + (mx * c[i] + mz * s[i] - L[i]) * 0.5, -w, w); put(i); }
	const V = new Float64Array(n).fill(99); for (let i = 5; i < n - 5; i++) { const ax = X[i] - X[i - 5], az = Z[i] - Z[i - 5], bx = X[i + 5] - X[i], bz = Z[i + 5] - Z[i], k = Math.abs(wrap(Math.atan2(bx, bz) - Math.atan2(ax, az))) / ((Math.hypot(ax, az) + Math.hypot(bx, bz)) / 2); V[i] = Math.sqrt(GRIP * 0.93 / Math.max(k, 1e-4)); } for (let i = n - 2; i >= 0; i--) V[i] = Math.min(V[i], Math.sqrt(V[i + 1] ** 2 + 2 * 7.5 * 2)); LINE = L; VMAX = V;
	SPOTS = []; const T = S.TREES, q = [0, 0, 0]; const bins = new Map(); for (let i = 0; i < n; i += 4) { const k = Math.floor(S.P[i * 8] / 40) + ',' + Math.floor(S.P[i * 8 + 1] / 40); if (!bins.has(k)) bins.set(k, i * 2); } for (let i = 0; i < T.length; i += 5) { const a = Math.floor(T[i] / 40), b = Math.floor(T[i + 2] / 40); let u = -1; for (let e = -1; e < 2 && u < 0; e++) for (let f = -1; f < 2 && u < 0; f++) u = bins.get((a + e) + ',' + (b + f)) ?? -1; if (u < 0) continue; let m = 1e9, bu = u; for (let v = Math.max(0, u - 90); v < Math.min(S.LEN, u + 90); v += 6) { const d = Math.hypot(row(v, 0) - T[i], row(v, 1) - T[i + 2]); if (d < m) { m = d; bu = v; } } find(T[i], T[i + 2], bu, q); if (Math.abs(q[1]) < 34) SPOTS.push({ x: T[i], z: T[i + 2], u: q[0], d: q[1], r: 0.30 + T[i + 3] * 0.012, h: T[i + 3], y: T[i + 1] }); } SPOTS.sort((a, b) => a.u - b.u); return SPOTS;
}
const at = (A, u) => { const v = cl(u / 2, 0, S.N - 1.001), k = Math.floor(v); return A[k] + (A[k + 1] - A[k]) * (v - k); };
export const line = u => at(LINE, u), pace = u => at(VMAX, u);
const first = u => { let a = 0, b = SPOTS.length; while (a < b) { const m = (a + b) >> 1; if (SPOTS[m].u < u) a = m + 1; else b = m; } return a; };
/** Height the wheels feel: the banks are soft. */
const floor = (x, z, u, d) => land(x, z) + (cross(u, d) + cross(u, d - 0.9) + cross(u, d + 0.9)) / 3;
export class Race {
	/** humans: the first so many are people. host: this phone also drives the computer's cars. */
	constructor({ seed = 1, n = 8, me = 0, humans = 1, host = true, soft = true } = {}) {
		const r = this.rnd = rng(seed); this.me = me; this.humans = humans; this.t = -3; this.events = []; this.done = 0; this.out = []; this.soft = soft; const at = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [at[i], at[j]] = [at[j], at[i]]; }
		this.cars = Array.from({ length: n }, (_, i) => { const k = at[i], u = START - 3.5 - k * 6.2, d = k % 2 ? 2.1 : -2.1, h = row(u, 3), x = row(u, 0) + Math.cos(h) * d, z = row(u, 1) + Math.sin(h) * d; return { id: i, x, z, y: floor(x, z, u, d), u, d, v: 0, c: h, h, w: 0, vy: 0, a: 0, ax: 0, steer: 0, slide: false, ground: true, air: 0, boost: 0, stock: 1, charge: 0, draft: 0, deep: 0, bank: 0, fin: 0, ghost: 0, off: 0, slow: 0, pu: u, pt: 0, human: i < humans, net: i !== me && (i < humans || !host), stamp: -9, hold: -9, heard: -9, want: 0, wantS: false, ex: 0, ey: 0, ez: 0, eh: 0, skill: 0.945 + 0.075 * r(), lane: (r() * 2 - 1) * 1.3, laneT: 3 + r() * 5, idle: 9, push: 0, last: -9, dist: 0 }; });
	}
	get order() { return [...this.cars].sort((a, b) => (a.fin && b.fin) ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.u - a.u); }
	/** How far behind the leader, 0..1. */
	behind(b) { let top = 0; for (const o of this.cars) if (o.u > top) top = o.u; return sst(8, 170, top - b.u); }
	/** own input: { steer -1..1 or null, slide, boost } */
	step(dt, input) {
		this.t += dt; const go = this.t >= 0; if (go && !this.started) { this.started = true; this.events.push({ k: 'go' }); } if (!go) return;
		let sum = 0, m = 0, top = 0; for (const b of this.cars) if (b.human) { if (b.u > top) top = b.u; if (!b.fin) { sum += b.u; m++; } } const pc = m ? sum / m : FINISH + 60;
		for (const b of this.cars) {
			const own = b.id === this.me && input && !b.fin; let st = 0, sl = false, press = false; if (own) { b.idle = input.steer === null && !input.slide ? b.idle + dt : 0; press = input.boost; }
			if (b.net) { if (this.t - b.heard < 0.7) { st = b.want; sl = b.wantS; } else [st, sl] = this.pilot(b, dt); } else if (own && b.idle < 2.6) { st = input.steer ?? 0; sl = input.slide; b.auto = false; b.lazy = sl && input.steer === null; if (b.lazy) st = this.pilot(b, 0)[0]; else { const [p, q] = this.pilot(b, 0); if (q === sl) st += (p - st) * HELP.hand * (sl ? 0.6 : 1) * (1 - 0.55 * Math.abs(st)); } /* only the button: the car finds the way through the bend */ } else { [st, sl] = this.pilot(b, dt); b.auto = true; if (b.id !== this.me && !b.fin && b.stock > 0 && b.boost <= 0 && b.ground && this.t > 4 && pace(b.u + 25) > 44 && Math.abs(row(b.u, 4)) < 0.003 && this.rnd() < dt * (b.u < pc - 25 ? 0.9 : 0.22)) press = true; }
			b.steer += (st - b.steer) * Math.min(1, dt * FAST * (own && !b.auto ? 9 : 7)); b.slide = !!sl && b.v > 7 && !b.fin; if (press && b.stock > 0 && b.boost < 0.35 && !b.fin) { b.stock--; b.boost = FAST * (1.5 + 0.5 * this.behind(b)); this.events.push({ k: 'boost', b }); }
			b.push = b.fin ? 0 : !b.human ? cl((pc - b.u) / (pc > b.u ? 180 : 130), -1, 1) * (pc > b.u ? 0.055 : 0.105) + (b.skill - 1) : this.humans > 1 ? cl((top - b.u - 25) / 200, 0, 1) * 0.07 : 0; this.move(b, dt * FAST);
		}
		this.touch();
	}
	send(m) { this.out.push(m); this.act(m); }
	act() { }
	/** What a car's master tells the others: SIZE numbers. */
	tell(b, A, o) { A[o] = b.id; A[o + 1] = this.t; A[o + 2] = b.x; A[o + 3] = b.y; A[o + 4] = b.z; A[o + 5] = b.v; A[o + 6] = wrap(b.c); A[o + 7] = wrap(b.h); A[o + 8] = b.w; A[o + 9] = b.vy; A[o + 10] = b.steer; A[o + 11] = (b.ground ? 0 : 1) + (b.slide ? 2 : 0) + (b.ghost > 0 ? 4 : 0) + (b.draft > 0.5 ? 8 : 0); A[o + 12] = Math.max(0, b.boost); A[o + 13] = b.fin; A[o + 14] = b.u; A[o + 15] = b.push; }
	/** News of a car driven elsewhere. It is a little old: put it there and let it run on to now. The picture eases over (ex, ey, ez, eh). */
	hear(A, o) {
		const b = this.cars[A[o]], t = A[o + 1]; if (!b || !b.net) return; for (let i = 1; i < SIZE; i++) if (!Number.isFinite(A[o + i])) return; b.heard = this.t; const f = A[o + 11] | 0; b.want = cl(A[o + 10], -1, 1); b.wantS = !!(f & 2); if (t < 0 || this.t < 0) return;
		if (A[o + 13] > 0 && !b.fin) { b.fin = A[o + 13]; this.done++; this.events.push({ k: 'fin', b }); } if (t <= b.stamp) return; b.stamp = t; if (t < b.hold) return; // it does not know yet that we touched
		const { x, y, z, h } = b; if (A[o + 12] > b.boost + 0.6) this.events.push({ k: 'boost', b }); b.x = A[o + 2]; b.y = A[o + 3]; b.z = A[o + 4]; b.v = A[o + 5]; b.c = A[o + 6]; b.h = A[o + 7]; b.w = A[o + 8]; b.vy = A[o + 9]; b.steer = b.want; b.ground = !(f & 1); b.slide = b.wantS; b.ghost = f & 4 ? 0.15 : 0; b.draft = f & 8 ? 1 : 0; b.boost = A[o + 12]; b.u = A[o + 14]; b.push = cl(A[o + 15], -0.2, 0.2);
		const n = cl(Math.round((this.t - t) / STEP), 0, 72); this.quiet = true; for (let i = 0; i < n; i++) this.move(b, STEP * FAST); this.quiet = false;
		const dx = x - b.x, dy = y - b.y, dz = z - b.z; this.miss = Math.hypot(dx, dy, dz); if (this.miss > 25) b.ex = b.ey = b.ez = b.eh = 0; else { b.ex += dx; b.ey += dy; b.ez += dz; b.eh += wrap(h - b.h); } if (b.o) { b.o.x -= dx; b.o.y -= dy; b.o.z -= dz; b.o.h -= wrap(h - b.h); }
	}
	/** Its driver has gone: from now on it is driven here. */
	adopt(b) { b.net = false; b.idle = 9; b.gone = true; }
	/** The computer at the wheel: looks ahead along the quick line, goes around slower cars, slides through tight bends. */
	pilot(b, dt) {
		if ((b.laneT -= dt) < 0) { b.laneT = 3 + this.rnd() * 6; b.lane = (this.rnd() * 2 - 1) * 1.3; } const v = Math.max(b.v, 6), La = 7 + v * 0.52, T = b.u + La, w = half(T) - 1.3; let td = cl(line(T) * 0.92 + b.lane, -w, w);
		for (const o of this.cars) { if (o === b) continue; const du = o.u - b.u; if (du > 0.5 && du < 5 + Math.max(0, b.v - o.v) * 1.4 + 9 && Math.abs(o.d - b.d) < 2.5) { const room = half(o.u) - 1.2, l = o.d - 2.5, r = o.d + 2.5; td = (r > room || (l > -room && Math.abs(l - b.d) < Math.abs(r - b.d))) ? l : r; } }
		const h = row(T, 3), tx = row(T, 0) + Math.cos(h) * td, tz = row(T, 1) + Math.sin(h) * td, want = Math.atan2(tx - b.x, -(tz - b.z)), e = wrap(want - b.c), k = 2 * Math.sin(e) / Math.hypot(tx - b.x, tz - b.z), turn = k * v; const beta = wrap(b.h - b.c), need = turn * v / GRIP, slide = !b.fin && b.v > 15 && (b.slide ? Math.abs(need) > 0.42 : Math.abs(need) > 0.80), g = slide ? 1 : 0, bw = WIDE[g] * Math.atanh(cl(need / GAIN[g], -0.96, 0.96));
		return [cl((turn - guide(b, row(b.u, 4), row(b.u, 3)) + PULL[g] * bw + (bw - beta) * 2.2) / lock(g, b.v), -1, 1), slide];
	}
	say(e) { if (!this.quiet) this.events.push(e); }
	move(b, dt) {
		find(b.x, b.z, b.u, R); const u0 = b.u; b.u = R[0]; b.d = R[1]; const rh = R[2], K = row(b.u, 4), w = half(b.u), ad = Math.abs(b.d), sd = Math.sign(b.d) || 1; let v = b.v; const beta = wrap(b.h - b.c), ab = Math.abs(beta), sl = b.slide, turn = K * v;
		// height: over a crest the road falls away faster than the car
		const gy = floor(b.x, b.z, b.u, b.d); { const fx = Math.sin(b.c), fz = -Math.cos(b.c), e = 1.2, ga = floor(b.x + fx * e, b.z + fz * e, b.u + e, b.d), gb = floor(b.x - fx * e, b.z - fz * e, b.u - e, b.d), g = (ga + gb + gy) / 3, slope = (ga - gb) / (2 * e); b.slope = slope; const vg = slope * v; b.vy -= G * dt; const gap = b.y - g; if (gap < 0.16 && b.vy < vg + 1.6 && b.ground) b.vy = Math.max(b.vy - 30 * dt, vg - (gap > 0 ? 3 : 0)); b.y += b.vy * dt; if (b.y <= g) { if (!b.ground) { const hard = vg - b.vy; if (b.air > 0.18) this.say({ k: 'land', b, hard, air: b.air }); if (b.air > 0.45 && !b.net) this.fill(b, Math.min(0.5, b.air * 0.22)); b.sus = Math.min(1, hard * 0.10); } b.ground = true; b.y = g; b.vy = Math.max(b.vy, vg); b.air = 0; } else if (b.y > g + 0.14) { if (b.ground && b.vy > 0.5) this.say({ k: 'fly', b }); b.ground = false; } if (!b.ground) b.air += dt; }
		let acc = 0; const stage = b.fin ? 0 : 1;
		if (b.ground) {
			const g = sl ? 1 : 0, lo = sst(0.5, 9, v), grip = GRIP * (b.lazy ? 0.93 : 1) * (1 + b.push * 0.6) * (1 - 0.35 * b.deep) * (1 + 0.25 * sst(20, 8, v)), Wm = lock(g, v) * lo; let align = -beta * PULL[g]; if (ab > 0.66) align -= Math.sign(beta) * (ab - 0.66) * 13; if (sl && !b.sw && Math.abs(b.steer) > 0.3) b.w += Math.sign(b.steer) * 0.55 * lo; b.sw = sl; // the pull at the hand brake
			b.w += (b.steer * Wm + guide(b, K, rh) * lo + align - b.w) * Math.min(1, dt * (sl ? 5.5 : 7.5)); const a = grip * GAIN[g] * Math.tanh(beta / WIDE[g]); b.a = a; const T = Math.min(9.8, POWER / Math.max(v, 1)) * stage; b.c += (a + (sl ? 0.35 : 0) * T * Math.sin(beta)) / Math.max(v, 4) * lo * dt;
			// how fast may it be here? Without the button the car lifts off by itself before a bend that is too tight
			let lim = 99; const f = sl ? (b.lazy ? 1.06 : 1.24) : b.auto || !b.human ? 1.0 + b.push * 1.2 : 1.0; for (let q = 4; q < 100; q += q < 30 ? 8 : 14) { const k = b.auto || !b.human ? pace(b.u + q) : Math.sqrt(GRIP * 1.12 / Math.max(Math.abs(row(b.u + q, 4)), 1e-4)), m = Math.sqrt((k * f) ** 2 + 2 * 7.2 * Math.max(0, q - 6)); if (m < lim) lim = m; } b.lim = lim;
			const over = v - lim; let brake = b.fin ? 7.5 : over > 0 ? Math.min(9.5, 1.5 + over * 3.2) : 0; if (b.slow > 0) b.slow -= dt; b.held = sl && Math.abs(b.steer) < 0.22 && ab < 0.2 ? (b.held ?? 0) + dt : 0; b.brake = brake > 0.5 || b.held > 0.35; if (b.held > 0.35) brake = Math.max(brake, 8.5); // the button without steering: brakes
			acc += (brake > 0.5 ? 0 : T * Math.cos(beta) * (1 + b.push)) - brake - Math.abs(a) * Math.sin(ab) * (sl ? 0.26 : 0.30) - 9.8 * b.slope * 0.55; if (b.boost > 0 && stage) acc += 12 * (brake > 3 ? 0 : 1);
			// loading the booster: the wider and faster the slide, the quicker
			if (sl && ab > 0.16 && v > 12 && !b.net) this.fill(b, dt * 0.62 * sst(0.10, 0.60, ab) * sst(10, 26, v) * (1 + 1.1 * this.behind(b)) * (b.lazy ? 0.5 : 1));
			// banks and deep snow
			const pen = ad + 0.92 - (w + 0.55), vd = v * Math.sin(b.c - rh) * sd; b.bank = 0; if (pen > 0) { const q = sst(0, 1.5, pen), deep = sst(1.6, 3.2, pen); b.bank = Math.min(1, pen); b.deep += (deep - b.deep) * Math.min(1, dt * 6); if (b.was !== 1 && vd > 1.5) { b.was = 1; this.say({ k: 'bank', b, hard: vd }); } const inn = (23 * q * (1 - 0.55 * deep) + Math.max(0, vd) * 6.5 * q * (1 - 0.55 * deep)); b.c -= sd * inn / Math.max(v, 6) * dt; b.w -= sd * q * 0.9 * Math.min(1, v / 20) * dt * 4 * (1 - deep); acc -= (1.1 + 2.4 * q + Math.max(0, vd) * 0.4) * Math.min(1, v / 6) * (1 - deep) + deep * (3 + v * 0.20) * sst(4, 13, v); } else { b.deep *= Math.max(0, 1 - dt * 5); if (pen < -0.3) b.was = 0; }
		} else { b.a = 0; b.w *= Math.exp(-dt * 0.9); b.w += b.steer * 0.5 * dt; b.w -= beta * 1.2 * dt; }
		if (b.boost > 0) b.boost -= dt; b.h += b.w * dt; if (b.draft > 0 && !b.net) acc += 2.6 * b.draft; acc -= DRAG * v * v * (1 - 0.18 * b.draft); if (b.fin && v < 2) acc = -v * 2; v = Math.max(0, v + acc * dt); if (v < 3 && stage && b.ground) v += 5 * dt; b.ax = acc; b.v = v;
		const sx = Math.sin(b.c) * v, sz = -Math.cos(b.c) * v; b.x += sx * dt; b.z += sz * dt; b.dist += v * dt; if (b.ghost > 0) b.ghost -= dt; if (b.sus > 0) b.sus = Math.max(0, b.sus - dt * 3.2);
		// the galleries and the low walls that lead into them: nobody leaves here, the car scrapes along
		{ const wl = walls(b.u) - 0.9 * Math.min(1, ab); if (ad > wl) { const e = Math.min(ad - wl, 0.4 + 9 * dt); b.x -= sd * e * Math.cos(rh); b.z -= sd * e * Math.sin(rh); const out = sideways(b, rh, sd), al = b.v * Math.cos(b.c - rh); if (out > 0) { if (out > 2 && this.t - (b.scr ?? -9) > 0.25) { b.scr = this.t; this.say({ k: 'scrape', b, hard: out, side: sd }); } b.v = Math.hypot(al * Math.max(0.90, 1 - out * 0.004), out * 0.25); b.c = rh - sd * Math.atan2(out * 0.25, al); b.w -= sd * Math.min(1.4, out * 0.11); } } }
		// trees
		if (ad > w + 3.5 && !(b.ghost > 0)) for (let i = first(b.u - 5); i < SPOTS.length; i++) { const q = SPOTS[i]; if (q.u > b.u + 5) break; const dx = b.x - q.x, dz = b.z - q.z, m = q.r + 1.05, d2 = dx * dx + dz * dz; if (d2 > m * m) continue; const l = Math.sqrt(d2) || 0.01, nx = dx / l, nz = dz / l, vn = sx * nx + sz * nz; b.x += nx * (m - l); b.z += nz * (m - l); if (vn < 0) { let X = sx - nx * vn * 1.3, Z = sz - nz * vn * 1.3; const e = Math.max(0.35, 1 + vn * 0.022); X *= e; Z *= e; b.v = Math.hypot(X, Z); if (b.v > 0.5) b.c = Math.atan2(X, -Z); if (-vn > 3 && this.t - b.last > 0.3) this.say({ k: 'crash', b, q, hard: -vn }); b.last = this.t; } }
		if (!b.fin && b.u >= FINISH && !b.net) { b.fin = this.t; this.done++; this.say({ k: 'fin', b }); }
		// lost or stuck: put back on the road
		if (!b.net && !b.fin) { b.off = ad > w + 4.2 ? b.off + dt : 0; if ((b.pt += dt) > 1.6) { b.stuck = b.u - b.pu < 4; b.pu = b.u; b.pt = 0; } if (b.off > 3.2 || (b.stuck && this.t > 4) || ad > 27) this.back(b); }
		if (!b.fin) for (const a of S.ARCHES) if (u0 < a && b.u >= a) { b.boost = Math.max(b.boost, FAST * 1.15); this.say({ k: 'arch', b }); }
		void mix; void PI;
	}
	back(b) { const u = b.u + 4, d = cl(line(u) * 0.5, -2, 2), h = row(u, 3); b.x = row(u, 0) + Math.cos(h) * d; b.z = row(u, 1) + Math.sin(h) * d; b.u = u; b.d = d; b.y = floor(b.x, b.z, u, d) + 0.4; b.c = b.h = h; b.w = 0; b.vy = 0; b.v = Math.max(13, b.v * 0.5); b.ghost = 1.6; b.off = 0; b.pt = 0; b.pu = u; b.stuck = false; b.deep = 0; this.say({ k: 'back', b }); }
	fill(b, x) { if (b.stock >= FULL) { b.charge = 0; return; } b.charge += x; if (b.charge >= 1) { b.charge = 0; b.stock++; this.say({ k: 'full', b }); } }
	/** Cars against cars, and the hole in the air behind them. */
	touch() {
		const B = this.cars; for (const b of B) { let dr = 0; if (!b.fin && b.v > 18 && b.ground) for (const o of B) { const du = o.u - b.u; if (o === b || du < 4 || du > 26) continue; const e = Math.abs(o.d - b.d); if (e < 2.1) dr = Math.max(dr, sst(26, 14, du) * sst(2.1, 1.0, e)); } if (!b.net) { b.draft += (dr - b.draft) * 0.025; } }
		for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j]; if (Math.abs(a.x - b.x) > 4.4 || Math.abs(a.z - b.z) > 4.4 || Math.abs(a.y - b.y) > 1.3 || a.ghost > 0 || b.ghost > 0) continue; let best = 0, bx = 0, bz = 0, la = 0, lb = 0; for (const p of [-1.12, 1.12]) for (const q of [-1.12, 1.12]) { const dx = b.x + Math.sin(b.h) * q - a.x - Math.sin(a.h) * p, dz = b.z - Math.cos(b.h) * q - a.z + Math.cos(a.h) * p, l = Math.hypot(dx, dz), e = 1.96 - l; if (e > best) { best = e; bx = dx / (l || 1); bz = dz / (l || 1); la = p; lb = q; } } if (!best) continue;
			if (a.net !== b.net) { const o = a.net ? a : b; if (this.t - o.hold > 0.3) o.hold = this.t; } a.x -= bx * best / 2; a.z -= bz * best / 2; b.x += bx * best / 2; b.z += bz * best / 2; let ax = Math.sin(a.c) * a.v, az = -Math.cos(a.c) * a.v, cx = Math.sin(b.c) * b.v, cz = -Math.cos(b.c) * b.v; const vn = (cx - ax) * bx + (cz - az) * bz; if (vn >= 0) continue; const k = -vn * 0.66; ax -= bx * k; az -= bz * k; cx += bx * k; cz += bz * k; a.v = Math.hypot(ax, az); b.v = Math.hypot(cx, cz); if (a.v > 1) a.c = Math.atan2(ax, -az); if (b.v > 1) b.c = Math.atan2(cx, -cz); const ta = (Math.sin(a.h) * bz + Math.cos(a.h) * bx) * la, tb = (Math.sin(b.h) * bz + Math.cos(b.h) * bx) * lb; a.w -= cl(ta * k * 0.10, -0.8, 0.8); b.w += cl(tb * k * 0.10, -0.8, 0.8); if (-vn > 1.2) this.events.push({ k: 'clack', b: a, c: b, hard: -vn, x: (a.x + b.x) / 2, y: a.y + 0.5, z: (a.z + b.z) / 2 }); }
	}
}
