// Things that come to the course from outside, in place of the marbles' own skills: a neodymium magnet, an alien, a blizzard. Rules only, no drawing.
import { $ } from './rt.js';
import * as D from './dmath.js';
export const GROW = { from: 30, every: 3.5, max: 2200 }; // the course gets longer: twice as often as in the 2D game (7 s), up to the same length
export const MAG = { first: 8, stay: 30, every: 5, gap: 10, reach: 1100, speed: 640, max: 1.35 }, ALIEN = { first: 20, every: 40, zap: 1.3, stay: 2.8 }, SNOW = { first: 30, every: 45, warn: 1.4, stay: 3.0, r: 150, freeze: 3 };
const live = b => !b.landed && !b.recorded && !(b.warp_t >= 0);
export class Hazards {
	constructor(sim) {
		this.sim = sim; const phys = sim.physics.bind(sim), go = sim.start_race.bind(sim), res = sim.resolve_balls.bind(sim), knock = sim.skill_knockback.bind(sim);
		sim.update_player_skills = dt => this.step(dt); sim.events.trigger_sky_light = () => { }; sim.events.apply_laser_hit = (b, dx, dy) => knock(b, dx, dy, 800, true);
		sim.update_extension = () => { const el = sim.state.elapsed; if (el < GROW.from) return; const n = Math.floor((el - GROW.from) / GROW.every) + 1; while (sim.extend_count < n && sim.finish_extra < GROW.max - 0.5) sim._add_extension(); };
		sim.start_race = () => { const r = go(); if (r) sim.hz = { rs: ((sim.initial_seed ^ 0x5bd1e995) >>> 0) || 1, mag: null, mag_at: MAG.first, alien: null, alien_at: ALIEN.first, snow: null, snow_at: SNOW.first, n: 0 }; return r; };
		sim.resolve_balls = () => { const up = sim.balls.filter(b => b.pull && !b.landed); for (const b of up) b.landed = true; res(); for (const b of up) b.landed = false; }; // a dragged marble passes over the others
		sim.physics = (b, dt, src) => { if (b.pull) { if (!live(b) || b.air_t >= 0 || b.freeze > 0) b.pull = null; else return this.drag(b, dt); } phys(b, dt, src); };
	}
	rnd() { const h = this.sim.hz; h.rs = (Math.imul(h.rs, 1664525) + 1013904223) >>> 0; return h.rs / 4294967296; }
	pick(f = () => true) { const l = this.sim.balls.filter(b => live(b) && f(b)); return l.length ? l[Math.floor(this.rnd() * l.length)] : null; }
	end() { const s = this.sim; let e = this.zero(s.FINISH_X); if (s.has_extension()) { const l = s.ext_centerline(); for (let i = 1; i < l.length; i++) e += D.hypot(l[i].x - l[i - 1].x, l[i].y - l[i - 1].y); } return e; }
	zero(x) { const s = this.sim; return s.ELBOW_START_Y + s.ELBOW_R * Math.PI / 2 + x - s.HORIZ_START_X; }
	/** The middle of the course at a given distance from the start, with the direction it runs in. */
	at(p) {
		const s = this.sim, a = p - s.ELBOW_START_Y, q = s.ELBOW_R * Math.PI / 2; if (a < 0) { const w = s.funnel_bounds(p); return { x: (w.left + w.right) / 2, y: p, dx: 0, dy: 1, half: (w.right - w.left) / 2, zone: 'vertical' }; }
		if (a < q) { const t = Math.PI - a / s.ELBOW_R; return { x: s.ELBOW_CX + D.cos(t) * s.ELBOW_R, y: s.ELBOW_CY + D.sin(t) * s.ELBOW_R, dx: D.sin(t), dy: -D.cos(t), half: 41, zone: 'elbow' }; }
		const x = a - q + s.HORIZ_START_X; if (x < s.FINISH_X - 31 || !s.has_extension()) { const X = Math.min(x, s.FINISH_X - 32), w = s.horizontal_bounds(X); return { x: X, y: (w.top + w.bot) / 2, dx: 1, dy: 0, half: 41, zone: 'horizontal' }; }
		let left = Math.max(0, x - s.FINISH_X); const l = s.ext_centerline(); for (let i = 1; i < l.length; i++) { const A = l[i - 1], B = l[i], d = D.hypot(B.x - A.x, B.y - A.y); if (left <= d || i === l.length - 1) { const k = Math.min(1, left / d); return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k, dx: (B.x - A.x) / d, dy: (B.y - A.y) / d, half: 41, zone: 'ext' }; } left -= d; }
	}
	step(dt) {
		const { sim } = this, h = sim.hz, el = sim.state.elapsed; for (const b of sim.balls) b.magnetTime = 0; if (!h) return;
		// ---- magnet: drops anywhere along the stretch the marbles are on, pulls one marble every 5 s, leaves after 30 s
		if (!h.mag && el >= h.mag_at) { const l = sim.balls.filter(live); if (l.length) { let a = 1e9, z = -1e9; for (const b of l) { const p = sim.camera_progress(b); a = Math.min(a, p); z = Math.max(z, p); } const p = Math.max(170, Math.min(this.end() - 170, a - 60 + this.rnd() * (z - a + 360))), q = this.at(p), side = this.rnd() < 0.5 ? -1 : 1, o = q.half + 40; h.mag = { id: ++h.n, p, x: q.x - q.dy * o * side, y: q.y + q.dx * o * side, t: 0, next: 2, to: -1, to_t: 0 }; sim.announce('🧲 하늘에서 네오디움 자석이 떨어져요!'); } else h.mag_at = el + 1; }
		if (h.mag) { const m = h.mag; m.t += dt; m.to_t = Math.max(0, m.to_t - dt); if (m.t >= m.next && m.t < MAG.stay - 0.5) { m.next += MAG.every; const ok = b => !(b.air_t >= 0) && !(b.freeze > 0), T = this.pick(b => ok(b) && Math.abs(sim.camera_progress(b) - m.p) < MAG.reach) ?? this.pick(ok); if (T) { const c = this.at(sim.camera_progress(T)); T.pull = { p: sim.camera_progress(T), to: m.p, t: 0, ox: T.x - c.x, oy: T.y - c.y }; m.to = T.id; m.to_t = MAG.max; sim.announce($.fmt('🧲 네오디움 자석 → %s', T.name)); } } if (m.t >= MAG.stay) { h.mag = null; h.mag_at = el + MAG.gap; } }
		// ---- alien: pops up beside the course, a little ahead of somebody so that the rider sees it, and makes that marble bigger or smaller
		if (!h.alien && el >= h.alien_at) { h.alien_at += ALIEN.every; const T = this.pick(); if (T) { const c = this.at(Math.min(this.end() - 40, sim.camera_progress(T) + (T.zone === "vertical" ? 90 : 230))), s = this.rnd() < 0.5 ? -1 : 1, o = Math.min(c.half + 26, 74); h.alien = { id: ++h.n, x: (c.zone === 'vertical' ? T.x : c.x) - c.dy * o * s, y: c.y + c.dx * o * s, t: 0, to: T.id, grow: this.rnd() < 0.5, done: false }; } }
		if (h.alien) { const a = h.alien; a.t += dt; let T = sim.balls[a.to]; if (!a.done && !live(T)) { T = this.pick(); if (T) a.to = T.id; else a.done = true; } if (!a.done && a.t >= ALIEN.zap) { a.done = true; T.r = $.clampf(T.r * (a.grow ? 1.38 : 0.72), 4, 34); T.grow = 0; sim._sync_body(T); sim.burst(T.x, T.y, a.grow ? '205,120,255' : '140,255,180', 18); sim.announce($.fmt(a.grow ? '👽 외계인 · %s 커져라!' : '👽 외계인 · %s 작아져라!', T.name)); } if (a.t >= ALIEN.stay) h.alien = null; }
		// ---- blizzard: a circle is marked, then it comes down and freezes everyone who is inside
		if (!h.snow && el >= h.snow_at) { h.snow_at += SNOW.every; const T = this.pick(); if (T) { const p = Math.max(120, Math.min(this.end() - 120, sim.camera_progress(T) + 40 + this.rnd() * 60)), q = this.at(p); h.snow = { id: ++h.n, x: q.x, y: q.y, t: 0, hit: [] }; sim.announce('🌨️ 블리자드가 와요! 원 밖으로!'); } }
		if (h.snow) { const w = h.snow; w.t += dt; if (w.t >= SNOW.warn && w.t < SNOW.warn + 1.6) for (const b of sim.balls) if (live(b) && !(b.air_t >= 0) && !w.hit.includes(b.id) && D.hypot(b.x - w.x, b.y - w.y) < SNOW.r + b.r * 0.5) { w.hit.push(b.id); b.freeze = SNOW.freeze; b.pull = null; b.vx = b.vy = 0; b.omega = 0; } if (w.t >= SNOW.warn + SNOW.stay) h.snow = null; }
	}
	/** Dragged along the course towards the magnet, just above the pegs. */
	drag(b, dt) {
		const { sim } = this, u = b.pull, d = u.to - u.p, s = d < 0 ? -1 : 1; u.t += dt; const v = Math.min(MAG.speed, 2600 * u.t); u.p += s * Math.min(Math.abs(d), v * dt); const c = this.at(u.p), k = D.exp(-u.t * 4), m = Math.max(0, c.half - b.r - 2), o = D.hypot(u.ox, u.oy) * k, f = o > m ? m / o * k : k;
		const x = c.x + u.ox * f, y = c.y + u.oy * f; b.vx = (x - b.x) / dt; b.vy = (y - b.y) / dt; b.x = x; b.y = y; b.rot += s * 0.16; if (c.zone === 'ext' && b.zone !== 'ext') b.escort_at = sim.state.elapsed; b.zone = c.zone; if (Math.abs(u.to - u.p) < 6 || u.t >= MAG.max) { b.pull = null; b.vx = c.dx * s * 110; b.vy = c.dy * s * 110; b.omega = 0; }
	}
}
