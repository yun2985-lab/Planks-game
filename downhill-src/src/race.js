// The race: marbles tumbling down an open mountainside. Coordinates x (sideways), y (up), s (down the course), metres and seconds.
// With several people every phone runs the whole race for itself. Each marble has one master: a person's own phone, or the host for the
// computer's marbles. The others foresee it with the same laws and are put right by what its master sends (hear).
import { ground, height, centre, width, level, FINISH } from './land.js';
import { makeBoxes, give, use, act, tricks, behind } from './items.js';
import { knock, askew, rattle, HIT } from './wear.js';
import { LAND, LEN, T, layPath, at, along, toGo, tube, fly, skyPilot, skyRings, skyBoxes, skyJunk } from './fall.js';
export const STEP = 1 / 120, SIZE = 15;
const G = 18.5, DRAG = 0.0023, ROLL = 0.35, TURN = 33, R = 1, clamp = (x, a, b) => x < a ? a : x > b ? b : x, sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const RAD = R, KICKS = [560, 820, 1455, 1770, 2230, 2660, 3010, 3420, 3760];
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const g = [0, 0, 0];
/** Half the room between the two flags of a gate. */
export const room = s => clamp(width(s) * 0.42, 9, 18);
export class Race {
	/** humans: the first so many are people. host: this phone also steers the computer's marbles. */
	constructor(spots, { seed = 1, n = 8, me = 0, humans = 1, host = true } = {}) {
		const r = this.rnd = rng(seed); this.seed = seed; this.spots = spots; this.me = me; this.humans = humans; this.t = -3; this.events = []; this.done = 0; layPath(); const up = skyRings(), ub = skyBoxes(); this.rings = [...up, ...this.makeRings()]; this.gates = this.makeGates(); this.boxes = [...ub, ...makeBoxes(this, room)]; this.junk = skyJunk(up, ub); this.shots = []; this.winds = []; this.out = []; this.count = 0; this.ranks = Array(n).fill(1);
		const seat = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [seat[i], seat[j]] = [seat[j], seat[i]]; } const l0 = LEN - 40, START = this.start = { l: l0, x: T[0][Math.round(l0 / 10)], y: T[1][Math.round(l0 / 10)], s: T[2][Math.round(l0 / 10)], fall: Math.tan(T[7][Math.round(l0 / 10)]) };
		this.balls = Array.from({ length: n }, (_, i) => { const k = seat[i], q = START, x = q.x + (k - (n - 1) / 2) * 3.3, s = q.s + (k % 2) * 2.6; return { id: i, sky: true, x, y: q.y - (k % 2) * 2.6 * q.fall, s, vx: 0, vy: 0, vs: 0, air: 0, ground: false, boost: 0, stock: 1, charge: 0, fin: 0, hit: -9, at: 0, steer: 0, lift: 0, wantUp: 0, lane: (r() * 2 - 1) * 0.6, laneT: 2 + r() * 4, skill: 0.955 + 0.075 * r(), human: i < humans, net: i !== me && (i < humans || !host), stamp: -9, hold: -9, heard: -9, want: 0, ex: 0, ey: 0, es: 0, wake: 0.06 + r() * 0.5, up: [0, 1, 0], jump: 0, ghost: 0, ax: 0, item: 0, wait: 0, rocket: 0, shield: 0, whirl: 0, stun: 0, safe: 5, draft: 0, pull: 0, idle: 9, near: null, last: -1, wear: 0, cut: -9, hop: 0, rat: 0.3 }; });
	}
	makeRings() { const L = [], r = rng(99); for (let s = 300; s < 4250; s += 170 + r() * 130) { if (s > 960 && s < 1230) { L.push({ x: centre(s), s, y: height(centre(s), s) + 2.6, r: 5.4 }); continue; } const k = KICKS.find(k => Math.abs(s - k) < 75); let S = s, x = centre(s) + (r() * 2 - 1) * width(s) * 0.45, up = 2.8; if (k) { S = k + 34; x = centre(k) + (r() * 2 - 1) * 14; up = k === 1455 ? 13 : 8; } if (this.spots.some(q => Math.abs(q.s - S) < 16 && Math.hypot(q.x - x, q.s - S) < q.r + 8)) { s -= 120; continue; } if (L.length && S - L.at(-1).s < 90) continue; L.push({ x, s: S, y: height(x, S) + up, r: 5.4 }); } return L; }
	/** Pairs of flags along the natural line, about one a second. Riding through them is a hint, not a duty. */
	makeGates() { const L = []; for (let s = 96; s < FINISH - 215; s += 60) { if (this.rings.some(q => Math.abs(q.s - s) < 15)) continue; const c = centre(s), d = (centre(s + 15) - centre(s - 15)) / 30, w = room(s); for (const k of [-1, 1]) { const x = c + k * w, S = s - k * w * d; if (this.spots.some(q => Math.abs(q.s - S) < 6 && Math.hypot(q.x - x, q.s - S) < q.r + 2.4)) continue; L.push({ x, s: S, y: height(x, S), d, k, c: L.length ? (L.at(-1).s0 === s ? L.at(-1).c : 1 - L.at(-1).c) : 0, s0: s, hit: -99 }); } } return L.sort((a, b) => a.s - b.s); }
	get order() { return [...this.balls].sort((a, b) => (a.fin && b.fin) ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.s - a.s); }
	/** own input: steer -1..1 or null (nobody steers: it finds its own way), lift: the same up and down while falling, boost: pressed. */
	step(dt, input) {
		this.t += dt; const go = this.t >= 0; if (go && !this.started) { this.started = true; for (const b of this.balls) { b.vs += 15 + this.rnd() * 2.5; b.kick = 1.2; } this.events.push({ k: 'go' }); }
		if (!go) return; let sum = 0, m = 0, top = 0; for (const b of this.balls) if (b.human) { if (b.s > top) top = b.s; if (!b.fin) { sum += b.s; m++; } } const pace = this.pace = m ? sum / m : FINISH + 40; this.top = top;
		for (const b of this.balls) {
			let want = 0, press = false; const own = b.id === this.me && input && !b.fin; if (own) { b.idle = input.steer === null ? b.idle + dt : 0; press = input.boost; if (input.item) use(this, b); }
			if (b.net) want = this.t - b.heard < 0.6 ? b.want : this.pilot(b, dt); else if (own && b.idle < 1.1) { want = input.steer ?? 0; b.wantUp = input.lift ?? 0; } else { want = this.pilot(b, dt); if (b.id !== this.me && !b.fin && b.stock > 0 && b.boost <= 0 && (b.ground || b.sky) && this.t > 3 && this.rnd() < dt * (b.s < pace - 20 ? 0.5 : 0.16)) press = true; }
			{ const k = Math.min(1, dt * (own || b.net ? 11 : 6)); b.steer += (want - b.steer) * k; b.lift += (b.wantUp - b.lift) * k; } if (press && b.stock > 0 && b.boost < 0.4 && !b.fin) { b.stock--; b.boost = 1.7; this.events.push({ k: 'boost', b }); }
			if (b.stock < 3) { b.charge += dt / 6 * (1 + 0.9 * behind(this, b)); if (b.charge >= 1) { b.charge = 0; b.stock++; } } else b.charge = 0; this.go(b, dt);
		}
		this.touch(dt); tricks(this, dt);
	}
	/** Tells the other phones, and does it here. */
	send(m) { this.out.push(m); act(this, m); }
	act(m) { act(this, m); }
	number(b) { return b.id * 1000 + (this.count = (this.count + 1) % 1000); }
	/** What a marble's master tells the others: SIZE numbers. */
	tell(b, A, o) { A[o] = b.id; A[o + 1] = this.t; A[o + 2] = b.x; A[o + 3] = b.y; A[o + 4] = b.s; A[o + 5] = b.vx; A[o + 6] = b.vy; A[o + 7] = b.vs; A[o + 8] = b.steer; A[o + 9] = Math.max(0, b.boost) + (b.ground ? 0 : 10) + (b.ghost > 0 ? 20 : 0); A[o + 10] = b.air; A[o + 11] = b.fin; A[o + 12] = (b.shield > 0 ? 1 : 0) + (b.rocket > 0 ? 2 : 0) + (b.whirl > 0 ? 4 : 0) + (b.stun > 0 ? 8 : 0) + (b.draft > 0.5 ? 16 : 0) + (b.sky ? 32 : 0); A[o + 13] = b.lift; A[o + 14] = b.wear; }
	/** News of a marble steered elsewhere. It is a little old: put it there and let it run on to now. The picture eases over (ex, ey, es). */
	hear(A, o) {
		const b = this.balls[A[o]], t = A[o + 1]; if (!b || !b.net) return; for (let i = 1; i < SIZE; i++) if (!Number.isFinite(A[o + i])) return; b.heard = this.t; b.want = clamp(A[o + 8], -1, 1); if (t < 0 || this.t < 0) return;
		if (A[o + 11] > 0 && !b.fin) { b.fin = A[o + 11]; this.done++; this.events.push({ k: 'fin', b }); }
		if (t <= b.stamp) return; b.stamp = t; { const w = clamp(A[o + 14], b.wear, 1), was = b.wear; if (w > was) { b.wear = w; this.events.push({ k: 'chip', b, was }); } } if (t < b.hold) return; // it does not know yet that we touched
		const x = b.x, y = b.y, s = b.s; b.x = A[o + 2]; b.y = A[o + 3]; b.s = A[o + 4]; b.vx = A[o + 5]; b.vy = A[o + 6]; b.vs = A[o + 7]; b.steer = b.want; b.lift = b.wantUp = clamp(A[o + 13], -1, 1); b.sky = !!(A[o + 12] & 32); b.ground = A[o + 9] % 20 < 10; b.boost = A[o + 9] % 10; b.air = A[o + 10]; b.kick = 0; b.ghost = A[o + 9] >= 20 ? 0.12 : 0; { const x = A[o + 12] | 0; b.shield = x & 1 ? 0.5 : 0; b.rocket = x & 2 ? 0.25 : 0; b.whirl = x & 4 ? 0.25 : 0; b.stun = x & 8 ? 0.2 : 0; b.draft = x & 16 ? 1 : 0; }
		const n = clamp(Math.round((this.t - t) / STEP), 0, 72); this.quiet = true; for (let i = 0; i < n; i++) this.go(b, STEP); this.quiet = false;
		const dx = x - b.x, dy = y - b.y, ds = s - b.s; this.miss = Math.hypot(dx, dy, ds); if (this.miss > 25) b.ex = b.ey = b.es = 0; else { b.ex += dx; b.ey += dy; b.es += ds; } if (b.o) { b.o.x -= dx; b.o.y -= dy; b.o.s -= ds; }
	}
	/** Its person has gone: from now on it is steered here. */
	adopt(b) { b.net = false; b.idle = 9; b.gone = true; }
	/** Finds a line: towards a lane or a ring, around trees and stones. */
	pilot(b, dt) {
		if (b.sky) return skyPilot(this, b, dt); b.wantUp = 0; if ((b.laneT -= dt) < 0) { b.laneT = 3 + this.rnd() * 5; b.lane = (this.rnd() * 2 - 1) * 0.6; } const v = Math.hypot(b.vx, b.vs) + 5, T = b.s + v * 1.25, cx = centre(T); let tx = cx + b.lane * 1.5 * (room(T) - 3.5);
		const ring = this.rings.find(q => !q.l && q.s > b.s + v * 0.35 && q.s < b.s + v * 2.6); if (ring && (ring.x - b.x) ** 2 < ((ring.s - b.s) * 0.42) ** 2) tx = b.x + (ring.x - b.x) * Math.min(1, (T - b.s) / (ring.s - b.s) * 1.2);
		else if (!b.item) { let q = null, m = 1e9; const near = b.s + v * 0.3; for (const e of this.boxes) { if (e.s < near || e.l) continue; if (e.s > b.s + v * 2.2 || (q && e.row !== q.row)) break; const o = Math.abs(e.x - b.x - b.vx * (e.s - b.s) / Math.max(b.vs, 10)); if (o < m) { m = o; q = e; } } if (q && m < 26) tx = b.x + (q.x - b.x) * Math.min(1, (T - b.s) / (q.s - b.s) * 1.2); }
		const px = b.x + b.vx * 1.25; let k = (tx - px) / (v * 0.30); if (b.s > 830 && b.s < 1300) { k = 0; let bad = 0; for (const q of [0.3, 0.6, 0.95, 1.3]) { const S = b.s + b.vs * q, d = b.x + b.vx * q - centre(S) - b.lane * 5, o = Math.abs(d) / (width(S) * 0.5) / (0.55 + q * 0.5); if (o > bad) { bad = o; k = -Math.sign(d) * Math.min(1, o * 0.9); } } } const lo = this.first(b.s + 2), out = b.x - centre(b.s), lost = sst(room(b.s) - 2, room(b.s) + 14, Math.abs(out)); let dodge = 0, worst = 0; for (let i = lo; i < this.spots.length; i++) { const q = this.spots[i], ds = q.s - b.s; if (ds > v * 1.7) break; const tt = ds / Math.max(b.vs, 8), off = b.x + b.vx * tt - q.x, need = q.r + R + 1.5; if (Math.abs(off) < need) { const u = (1 - Math.abs(off) / need) * (1.5 - ds / (v * 1.7)); if (u > worst) { worst = u; dodge = (lost > 0.3 && Math.abs(off) < need * 0.6 ? -Math.sign(out) : off >= 0 ? 1 : -1) * (0.55 + u); } } } if (worst) k = clamp(k, -1.5, 1.5) * (0.25 + 0.55 * lost) + dodge * 1.5; return clamp(k, -1, 1); // off the line in the woods: rather towards it
	}
	first(s) { let a = 0, b = this.spots.length; while (a < b) { const m = (a + b) >> 1; if (this.spots[m].s < s) a = m + 1; else b = m; } return a; }
	say(e) { if (!this.quiet) this.events.push(e); }
	/** One step: down the sky, or down the mountain. */
	go(b, dt) {
		if (!b.sky) return this.move(b, dt); const s0 = b.s; if (fly(this, b, dt)) { b.sky = false; ground(b.x, b.s, g); const nl = 1 / Math.sqrt(1 + g[1] * g[1] + g[2] * g[2]), vn = (b.vy - b.vx * g[1] - b.vs * g[2]) * nl, low = b.y - R - g[0] < 1; b.y = Math.max(b.y, g[0] + R); if (low && vn < 0) { b.vx += g[1] * nl * vn; b.vy -= nl * vn; b.vs += g[2] * nl * vn; } b.ground = low; b.air = 0; b.boost = Math.min(b.boost, 0.6); this.say({ k: 'down', b, hard: Math.max(6, -vn) }); knock(this, b, HIT.down, [0, -1, 0]); } this.pass(b, s0);
	}
	move(b, dt) {
		ground(b.x, b.s, g); const nl = 1 / Math.sqrt(1 + g[1] * g[1] + g[2] * g[2]), nx = -g[1] * nl, ny = nl, ns = -g[2] * nl, gap = b.y - R - g[0], sp = Math.hypot(b.vx, b.vy, b.vs); let vn = b.vx * nx + b.vy * ny + b.vs * ns; b.ax = 0;
		b.vy -= G * dt; if (b.stun > 0) b.stun -= dt; if (b.hop > 0) b.hop -= dt; if (b.whirl > 0) { b.whirl -= dt; const up = g[0] + R + 6.5; b.vy += (G + clamp((up - b.y) * 9, -60, 60) - (b.vy - b.vs * g[2]) * 5) * dt; const f = Math.exp(-dt * 0.72); b.vx *= f; b.vs *= f; } const near = gap < 0.9 && vn < 5 && !(b.whirl > 0) && !(b.hop > 0); if (near) { const q = 34 * dt * sst(0.02, 0.3, gap); b.vx -= nx * q; b.vy -= ny * q; b.vs -= ns * q; } // the snow holds it over small bumps, big ones throw it off
		vn = b.vx * nx + b.vy * ny + b.vs * ns; if (gap <= 0.02) { b.y = g[0] + R; if (vn < 0) { const e = vn < -13 ? 1.22 : 1; b.vx -= nx * vn * e; b.vy -= ny * vn * e; b.vs -= ns * vn * e; } if (b.vy > 13) b.vy = 13 + (b.vy - 13) * 0.2; if (!b.ground) { const hard = -vn; if (b.air > 0.3) { this.say({ k: 'land', b, hard, air: b.air }); knock(this, b, HIT.land(hard), [-nx, -ny, -ns]); } b.jump = b.air; b.ground = true; const h = Math.hypot(b.vx, b.vs) + 1e-6, up = askew(this, b, hard, b.vs / h, -b.vx / h); b.vx += nx * up; b.vy += ny * up; b.vs += ns * up; } b.air = 0; }
		else if (gap > 0.9 || vn > 5) { if (b.ground) { b.ground = false; b.takeoff = this.t; } } if (!b.ground) b.air += dt;
		const h0 = Math.hypot(b.vx, b.vs) + 1e-6, rx = b.vs / h0, rs = -b.vx / h0; if (b.ground) rattle(this, b, dt, h0, rx, rs);
		if (b.ground) { b.up = [nx, ny, ns]; const grip = TURN * sst(2, 22, h0) * (b.stun > 0 ? 0.3 : 1), a = b.steer * grip; b.vx += rx * a * dt; b.vs += rs * a * dt; b.vy += (g[1] * rx + g[2] * rs) * a * dt; b.ax = a; const slow = ROLL + b.steer * b.steer * 1.6; if (sp > 0.2) { const f = Math.max(0, 1 - slow * dt / sp); b.vx *= f; b.vy *= f; b.vs *= f; } } else { const a = b.steer * 9; b.vx += rx * a * dt; b.vs += rs * a * dt; b.ax = a; }
		let push = 0; if (b.boost > 0) { b.boost -= dt; push = 23; } if (b.rocket > 0) { b.rocket -= dt; push = Math.max(push, 36); } if (b.pull > 0 && !b.net) push += b.pull; if (b.kick > 0) { b.kick -= dt; push = Math.max(push, 14); } if (!b.fin && !b.human) { const d = this.pace - b.s; push += (d < 0 ? Math.max(-6.5, d / 45) : Math.min(2.6, d / 60)) + (b.skill - 1) * 42; } else if (!b.fin && this.humans > 1) push += clamp((this.top - b.s - 10) / 28, 0, 6.5); // a friend who fell behind gets a little wind in the back
		const w = Math.hypot(b.vx, b.vy, b.vs) + 1e-6; if (!b.fin && b.ground && w < 72 && !(b.stun > 0)) push += (72 - w) * 0.62 * sst(2, 8, this.t); { const q = push * dt / w; b.vx += b.vx * q; if (b.ground || b.vy < 0) b.vy += b.vy * q; b.vs += b.vs * q; } const f = 1 / (1 + (b.fin ? 0.028 : DRAG) * w * dt); b.vx *= f; b.vy *= f; b.vs *= f; if (b.fin && w > 0.5) { const q = Math.max(0, 1 - 5 * dt / w); b.vx *= q; b.vs *= q; }
		const d = b.x - centre(b.s), lim = width(b.s) + (b.s > 930 && b.s < 1270 ? 6 : 62), over = Math.abs(d) - lim; if (over > 0) b.vx -= Math.sign(d) * Math.min(60, over * 2.2) * dt; if (b.vs < 3 && !b.fin) b.vs += 14 * dt; if (!b.net && (b.pt = (b.pt ?? 0) + dt) > 0.8) { if (!b.fin && b.ps !== undefined && this.t > 2 && b.s - b.ps < 6) b.ghost = 1.5; b.ps = b.s; b.pt = 0; } if (b.ghost > 0) { b.ghost -= dt; b.vs += 12 * dt; }
		b.x += b.vx * dt; b.y += b.vy * dt; const s0 = b.s; b.s += b.vs * dt; const h = height(b.x, b.s) + R; if (b.y < h) b.y = h; this.pass(b, s0);
		if (!b.fin && b.s >= FINISH && !b.net) { b.fin = this.t; this.done++; this.say({ k: 'fin', b }); }
		this.woods(b);
	}
	/** Rings, boxes and flags between s0 and here. */
	pass(b, s0) {
		for (const q of this.rings) if (s0 < q.s && b.s >= q.s && (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < (q.r + (q.l ? 2 : 1.1)) ** 2) { b.boost = Math.max(b.boost, (q.l ? 0.95 : 1.35) + 0.7 * behind(this, b)); if (!this.quiet) q.lit = this.t; this.say({ k: 'ring', b, q }); }
		for (const q of this.boxes) if (s0 < q.s && b.s >= q.s && !b.fin && Math.abs(b.x - q.x) < (q.l ? 4.4 : 3.1) && Math.abs(b.y - q.y) < (q.l ? 5 : 4.6)) { if (!this.quiet) q.got = this.t; if (!b.net) give(this, b); }
		for (let i = b.gi ?? 0; i < this.gates.length; i++) { const q = this.gates[i]; if (q.s < s0 - 4) { b.gi = i + 1; continue; } if (q.s > b.s) break; if (q.s >= s0 && Math.abs(b.x - q.x) < 2.1 && b.y < q.y + 4.6 && !this.quiet) { q.hit = this.t; this.say({ k: 'flag', b, q }); } }
	}
	/** Trees and stones. */
	woods(b) {
		b.near = null; if (!(b.ghost > 0 || b.rocket > 0 || b.whirl > 0)) for (let i = this.first(b.s - 9); i < this.spots.length; i++) { const q = this.spots[i]; if (q.s > b.s + 9) break; const dx = b.x - q.x, ds = b.s - q.s, m = q.r + R; if (q.tree) { const d2 = dx * dx + ds * ds; if (b.y > q.y + q.h) continue; if (d2 < 30 && d2 > m * m) b.near = q; if (d2 < m * m) this.bump(b, dx, 0, ds, Math.sqrt(d2), m, q); } else { const dy = b.y - (q.y + q.h * 0.15), d2 = dx * dx + dy * dy + ds * ds; if (d2 < 36 && d2 > m * m) b.near = q; if (d2 < m * m) this.bump(b, dx, dy, ds, Math.sqrt(d2), m, q); } }
	}
	/** Trees and stones. A graze slides off. A real hit takes about half the speed: through the branches of a tree, up and over a stone. It never stops a marble. */
	bump(b, dx, dy, ds, d, m, q) {
		d = Math.max(d, 0.01); dx /= d; dy /= d; ds /= d; const vn = b.vx * dx + b.vy * dy + b.vs * ds, hard = -vn; if (hard <= 0 || hard < 10) { b.x += dx * (m - d); b.s += ds * (m - d); if (dy) b.y += dy * (m - d); if (hard > 0) { b.vx += dx * hard * 1.25; b.vy += dy * hard * 1.25; b.vs += ds * hard * 1.25; if (b.vy > 9) b.vy = 9; } }
		else { const k = clamp(1.02 - hard * 0.011, q.tree ? 0.46 : 0.55, 0.9), side = b.x >= q.x ? 1 : -1; b.vx = b.vx * k + side * 6.5; b.vs = Math.max(b.vs * k, 15); b.vy = q.tree ? b.vy * k : Math.max(b.vy * k, Math.min(12, 6 + q.h * 1.6)); b.ghost = Math.max(b.ghost ?? 0, q.tree ? 0.22 : 0.35); }
		if (hard > 5) { if (this.t - b.hit > 0.25) { this.say({ k: 'crash', b, q, hard }); knock(this, b, HIT.wood(hard), [-dx, -dy, -ds]); } b.hit = this.t; } if (b.vs < 7) b.vs = 7; if (Math.abs(b.vx) < 2.5) b.vx += (b.x >= q.x ? 1 : -1) * 4;
	}
	touch() { const B = this.balls; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, ds = b.s - a.s, d2 = dx * dx + dy * dy + ds * ds; if (d2 > 4 * R * R || d2 < 1e-6) continue; if (a.net !== b.net) { const o = a.net ? a : b; if (this.t - o.hold > 0.3) o.hold = this.t; } const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ns = ds / d, p = (2 * R - d) / 2; a.x -= nx * p; a.y -= ny * p; a.s -= ns * p; b.x += nx * p; b.y += ny * p; b.s += ns * p; const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny + (b.vs - a.vs) * ns; if (vn < 0) { const k = -vn * 0.86; a.vx -= nx * k; a.vy -= ny * k; a.vs -= ns * k; b.vx += nx * k; b.vy += ny * k; b.vs += ns * k; if (-vn > 1.5) { this.events.push({ k: 'clack', b: a, c: b, hard: -vn }); knock(this, a, HIT.marble(-vn), [nx, ny, ns]); knock(this, b, HIT.marble(-vn), [-nx, -ny, -ns]); } } } }
}
