// Multiplayer rules (missiles, jumps) and the exact copy / fingerprint of a race. No drawing, no network: every phone runs this same code.
import { $ } from './rt.js';
import * as D from './dmath.js';
export const RELOAD = 300, STACK = 10, GAP = 20, SAFE = 1.5, AIR = 1.55, HOP = 0.4, HEIGHT = 7.5, SPEED = 880, LIFE = 2.7, CONE = 0.17, REACH = 1700; // ticks, s, s, world units, sim units
export const airZ = b => { const t = b.air_t ?? -1; if (t < 0) return 0; if (t < AIR) { const u = t / AIR; return HEIGHT * 4 * u * (1 - u); } const u = (t - AIR) / HOP; return u < 1 ? 0.9 * 4 * u * (1 - u) : 0; };
const turn = a => { a %= 6.283185307179586; return a > 3.141592653589793 ? a - 6.283185307179586 : a < -3.141592653589793 ? a + 6.283185307179586 : a; };
const alive = b => !b.landed && !b.recorded && !(b.warp_t >= 0);
/** Who would a missile fired by `me` at angle `a` go for? Same rule for the aiming mark and the missile. */
export function lockOn(sim, me, a) { let best = null, m = 9; for (const b of sim.balls) { if (b === me || !alive(b)) continue; const dx = b.x - me.x, dy = b.y - me.y, d = D.hypot(dx, dy); if (d > REACH || d < 1) continue; const e = Math.abs(turn(D.atan2(dy, dx) - a)), c = CONE + Math.min(0.5, 30 / d); if (e > c) continue; const s = e / c + d / REACH * 0.6; if (s < m) { m = s; best = b; } } return best; }

export class Duel {
	constructor(sim, on) {
		this.sim = sim; this.on = on; const phys = sim.physics.bind(sim), res = sim.resolve_balls.bind(sim);
		sim.physics = (b, dt, src) => { if (sim.mp && b.air_t >= 0) { if (b.landed || b.warp_t >= 0) b.air_t = -1; else return this.fly(b, dt); } phys(b, dt, src); };
		sim.resolve_balls = () => { const up = sim.mp ? sim.balls.filter(b => b.air_t >= 0 && !b.landed) : []; for (const b of up) b.landed = true; res(); for (const b of up) b.landed = false; };
	}
	/** humans = how many of the marbles are people; the rest fire by themselves. */
	begin(humans, seed) { const n = this.sim.balls.length; this.sim.mp = { tick: 0, humans, ammo: Array(n).fill(1), load: Array(n).fill(0), last: Array(n).fill(-GAP), fired: Array(n).fill(0), think: Array.from({ length: n }, (_, i) => 240 + i * 47), shots: [], next: 1, rs: (seed >>> 0) || 1 }; for (const b of this.sim.balls) { b.air_t = -1; b.safe_until = -1; } }
	end() { this.sim.mp = null; }
	rnd() { const m = this.sim.mp; m.rs = (Math.imul(m.rs, 1664525) + 1013904223) >>> 0; return m.rs / 4294967296; }
	/** One 1/60 s step; fires = [[player, angle]] in the order the host fixed. */
	step(fires, dt) {
		const { sim } = this, m = sim.mp; m.tick++; if (sim.state.mode === 'RACING') for (let p = 0; p < m.ammo.length; p++) if (m.ammo[p] >= STACK) m.load[p] = 0; else if (++m.load[p] >= RELOAD) { m.load[p] = 0; m.ammo[p]++; } for (const [p, a] of fires) this.fire(p, a); if (sim.state.mode === 'RACING') { this.bots(); this.missiles(dt); } sim.step(dt);
		for (const b of sim.balls) if (b.recorded && !b.landed) { b.landed = true; b.vx = b.vy = b.omega = 0; b.magnetTime = 0; b.air_t = -1; b.just = true; b.place = sim.state.finishOrder.findIndex(o => o.id === b.id) + 1; }
	}
	fire(p, a) { const { sim } = this, m = sim.mp, b = sim.balls[p]; if (!b || !Number.isFinite(a) || sim.state.mode !== 'RACING' || !(m.ammo[p] > 0) || m.tick - m.last[p] < GAP || !alive(b)) return false; m.ammo[p]--; m.fired[p]++; m.last[p] = m.tick; const T = lockOn(sim, b, a), c = D.cos(a), s = D.sin(a); m.shots.push({ id: m.next++, p, x: b.x + c * (b.r + 6), y: b.y + s * (b.r + 6), a, t: 0, to: T ? T.id : -1, z0: airZ(b) }); this.on.fire?.(b, T); return true; }
	bots() { const { sim } = this, m = sim.mp; for (let p = m.humans; p < sim.balls.length; p++) { if (m.tick < m.think[p]) continue; const b = sim.balls[p]; if (!alive(b)) continue; const near = sim.balls.filter(o => o !== b && alive(o) && D.hypot(o.x - b.x, o.y - b.y) < 1100); if (!near.length) { m.think[p] = m.tick + 45; continue; } const T = near[Math.floor(this.rnd() * near.length)], a = D.atan2(T.y - b.y, T.x - b.x) + (this.rnd() - 0.5) * 0.5; this.fire(p, a); m.think[p] = m.tick + 480 + Math.floor(this.rnd() * 420); } }
	missiles(dt) {
		const { sim } = this, m = sim.mp; m.shots = m.shots.filter(s => {
			s.t += dt; if (s.t > LIFE) { this.on.fizzle?.(s); return false; } const T = s.to >= 0 ? sim.balls[s.to] : null; if (T && !alive(T)) s.to = -1; else if (T) { const w = 1.0 + s.t * 1.3; s.a += Math.max(-w * dt, Math.min(w * dt, turn(D.atan2(T.y - s.y, T.x - s.x) - s.a))); }
			for (let k = 0; k < 2; k++) { s.x += D.cos(s.a) * SPEED * dt / 2; s.y += D.sin(s.a) * SPEED * dt / 2; for (const b of sim.balls) if (b.id !== s.p && alive(b) && !(b.air_t >= 0) && !(sim.state.elapsed < b.safe_until) && D.hypot(b.x - s.x, b.y - s.y) < b.r + 11) { this.hit(b, s); return false; } }
			return true; });
	}
	hit(b, s) { const { sim } = this, c = D.cos(s.a), n = D.sin(s.a); b.air_t = 0; b.freeze = 0; b.vx = c * 46; b.vy = n * 46; b.omega = c * 9; b.hit_by = s.p; b.hit_at_mp = sim.state.elapsed; sim.chip_ball(b, $.V(-c, -n), 330); this.on.hit?.(b, s); }
	/** In the air: no gravity along the board, no pegs, only the side walls. Comes down where it went up, its speed gone. */
	fly(b, dt) {
		const { sim } = this; b.air_t += dt; b.rot += b.omega * dt; b.knockTime = Math.max(0, b.knockTime - dt); if (b.air_t >= AIR + HOP) { b.air_t = -1; b.safe_until = sim.state.elapsed + SAFE; b.vx *= 0.5; b.vy *= 0.5; return; } if (b.air_t >= AIR) return;
		if (b.zone === 'vertical') { b.x += b.vx * dt; b.y += b.vy * dt; const w = sim.funnel_bounds(b.y); b.x = Math.max(w.left + b.r + 1, Math.min(w.right - b.r - 1, b.x)); b.y = Math.max(b.r + 3, Math.min(1400, b.y)); }
		else if (b.zone === 'horizontal') { b.x = Math.max(345, Math.min(sim.FINISH_X - 40, b.x + b.vx * dt)); const w = sim.horizontal_bounds(b.x); b.y = Math.max(w.top + b.r + 1, Math.min(w.bot - b.r - 1, b.y + b.vy * dt)); }
	}
}

// ---------- exact copy
const SKIP = new Set(['srev', 'sser', 'tr', 'aim', 'goneAt', '__a', '__b', 'just']), proto = { v: Object.getPrototypeOf($.V.ZERO()), i: Object.getPrototypeOf($.VI(0, 0)), c: Object.getPrototypeOf($.C.WHITE), r: $.RNG.prototype };
const roots = sim => [sim, sim.events, sim._camera_follow];
const num = x => Number.isFinite(x) && !Object.is(x, -0) ? x : { n: String(Object.is(x, -0) ? '-0' : x) };
export function freeze(sim) {
	const ids = new Map(), out = []; const val = v => typeof v === 'number' ? num(v) : typeof v === 'bigint' ? { b: v.toString() } : v === undefined ? { u: 1 } : typeof v === 'object' && v !== null ? { o: ref(v) } : v;
	const ref = o => { let i = ids.get(o); if (i !== undefined) return i; i = out.length; ids.set(o, i); const e = [0, 0]; out.push(e); if (Array.isArray(o)) { e[0] = 'a'; e[1] = o.map(val); } else if (o instanceof Float32Array) { e[0] = 'f'; e[1] = [...o]; } else { const p = Object.getPrototypeOf(o), k = i < 3 ? 's' : p === Object.prototype || p === null ? 'o' : Object.keys(proto).find(k => proto[k] === p); if (!k) throw Error('cannot copy ' + o.constructor?.name); const r = []; for (const q of Object.keys(o)) if (!SKIP.has(q) && typeof o[q] !== 'function') r.push(q, val(o[q])); e[0] = k; e[1] = r; } return i; };
	const R = roots(sim); R.forEach((o, i) => { ids.set(o, i); out.push(null); }); R.forEach((o, i) => { const r = []; for (const q of Object.keys(o)) if (!SKIP.has(q) && typeof o[q] !== 'function') r.push(q, val(o[q])); out[i] = ['s', r]; }); return JSON.stringify(out);
}
export function thaw(sim, text) {
	const src = JSON.parse(text); if (!Array.isArray(src) || src.length < 3 || src.length > 60000) throw Error('bad copy'); const R = roots(sim), objs = src.map(([k], i) => i < 3 ? R[i] : k === 'a' ? [] : k === 'f' ? new Float32Array(src[i][1].length) : k === 'o' ? {} : Object.create(proto[k] ?? Object.prototype));
	const val = v => v === null || typeof v !== 'object' ? v : 'o' in v ? objs[v.o] : 'n' in v ? Number(v.n) : 'b' in v ? BigInt(v.b) : undefined;
	src.forEach(([k, d], i) => { const o = objs[i]; if (k === 'a') for (const v of d) o.push(val(v)); else if (k === 'f') o.set(d); else { if (k === 's') for (const q of Object.keys(o)) if (typeof o[q] !== 'function') delete o[q]; for (let j = 0; j < d.length; j += 2) { if (d[j] === '__proto__' || k === 's' && typeof o[d[j]] === 'function') continue; Object.defineProperty(o, d[j], { value: val(d[j + 1]), writable: true, enumerable: true, configurable: true }); } } });
}
const F = new Float64Array(1), U = new Uint32Array(F.buffer);
export function print(sim) { let h = 2166136261; const add = x => { F[0] = x; h = Math.imul(h ^ U[0], 16777619); h = Math.imul(h ^ U[1], 16777619); }; for (const b of sim.balls) { add(b.x); add(b.y); add(b.vx); add(b.vy); add(b.rot); add(b.omega); add(b.r); add(b.air_t ?? -1); } for (const s of sim.mp?.shots ?? []) { add(s.x); add(s.y); } add(Number(sim.rng.state & 0xffffffffn)); add(sim.finish_extra); return h >>> 0; }
