// The art of sliding. What a slide is worth depends on how it is begun, held and ended; every trick is told from the others by
// what the two hands do and when. All times here are real seconds on the race's clock.
// b.dr: the car slides, nose to the right (1) or to the left (-1); it rolls on for a while after the button is let go.
import { cl, sst } from './stage.js';
import { FAST } from './race.js';
const wrap = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
export const SHORT = 0.24, CUT = 0.32, FLIP = 0.46, AGAIN = 0.95, READY = 1.5; // a tap; a cut; a cut with the button held; how long the last trick counts for the next; how long a push waits to be used
/** What a car knows about its slide. */
export const calm = () => ({ dr: 0, was: 0, sd0: false, tp: -9, tr: -9, wait: false, sl: null, cp: null, cut: 0, cutAt: -9, cutD: 0, endT: -9, endD: 0, shorts: 0, shortT: -9, shortD: 0, sb: 0, sbT: -9, land: -9, kick: 0, kf: 0, quick: 0, chain: 0, chainT: -9, tapT: -9, taps: 0, st0: 0, dfP: 0, dfC: 0, touchT: [], touchC: 0, early: false, dash: 0, spin: 0, tech: 0, best: 0, ai: 0 });
/** A push: force, seconds. */
export function push(b, f, sec) { b.kf = b.kick > 0 ? Math.max(b.kf, f) : f; b.kick = Math.max(b.kick, sec * FAST); }
const tell = (R, b, n, more) => { if (R.quiet) return; b.tech++; R.events.push({ k: 'tech', b, n, ...more }); };
/** So many short pushes are ready: two fit, and they do not keep for long. */
const ready = (R, b, n, sec = READY) => { b.sb = Math.min(2, Math.max(b.sb, 0) + n); b.sbT = R.t + sec; b.ai = 0; };
function begin(R, b, dir, rev = false) {
	const t = R.t, m = b.sl = { t, v: b.v, c: b.c, max: 0, mul: 1, dbl: 0, drag: 0, rev, name: '', said: false }; if (!rev && b.shortD === dir && t - b.shortT < AGAIN) { m.mul = b.shorts > 1 ? 1.9 : 1.55; m.name = b.shorts > 1 ? '숏숏풀' : '숏풀'; } if (b.cutD === dir && t - b.cutAt < AGAIN) { m.after = true; m.mul = Math.max(m.mul, 1.6); if (!m.name) m.name = '커팅 게이지'; } if (rev) m.mul = 1.35;
	b.dr = dir; b.taps = 0; { const be = wrap(b.h - b.c) * dir; b.w += dir * (b.ground ? rev ? 2.6 : b.hand ? 2.3 : 1.3 : 1.1) * sst(0.95, 0.35, be); } b.cut = 0;
}
/** The slide is over: was it a good one? */
function end(R, b, cut) { const m = b.sl, t = R.t; if (m && !cut && !m.short && t - m.t > 0.55 && m.max > 0.2 && m.max < 0.62 && b.v > m.v * 0.965 && Math.abs(wrap(b.c - m.c)) > 0.28 && !m.name && !m.dbl) { R.fill(b, 0.07); tell(R, b, '최적화'); } b.endT = t; b.endD = b.dr; b.dr = 0; b.sl = null; b.taps = 0; }
/** The nose snaps back to where the car is going. */
function cutting(R, b, kind) { const m = b.sl, deep = m?.max ?? 0; b.cp = null; b.cutAt = R.t; b.cutD = b.dr || b.endD; b.cut = 0.42; if (deep > 0.14 || b.dr === 0) { const one = kind === 'flip'; R.fill(b, one ? 0.11 : 0.15); ready(R, b, one ? 1 : 2); tell(R, b, one ? '뉴커팅' : '커팅', { gain: one ? 11 : 15 }); } end(R, b, true); }
/** The short push that belongs to the end of a slide. */
export function pop(R, b) {
	if (b.sb < 1 || b.fin) return false; const t = R.t, dual = b.boost > 0.2, land = t - b.land < 0.5; b.sb--; b.chain = t - b.chainT < 2.4 ? b.chain + 1 : 1; b.chainT = t; b.best = Math.max(b.best, b.chain); push(b, (dual ? 15 : 10.5) + Math.min(4, b.chain - 1) * 0.8, dual ? 0.85 : 0.52); b.quick = 0.5 * FAST; if (b.dr && !b.slide) { b.cut = Math.max(b.cut, 0.34); end(R, b, true); }
	if (!R.quiet) { b.tech++; R.events.push({ k: 'kick', b, dual, land, chain: b.chain }); } return true;
}
/** Every step for every car that is steered here. st: the wheel, on: the button, act: { boost, kick, tap }. */
export function tricks(R, b, dt, st, on, act) {
	const t = R.t, be = wrap(b.h - b.c), ab = Math.abs(be), dir = Math.abs(st) > 0.2 ? Math.sign(st) : 0, fast = b.v > 14, m = b.sl; if (b.fin) { b.dr = 0; b.sl = null; b.cp = null; b.sd0 = false; b.sb = 0; return; }
	if (b.sb && t > b.sbT) b.sb = 0;
	if (on && !b.sd0) { // the button goes down
		b.tp = t; b.wait = false; const rh = b.rh ?? b.c;
		if (b.v < 15 && (b.deep > 0.25 || Math.abs(wrap(b.h - rh)) > 0.6) && t - (b.spinT ?? -9) > 2.5) { b.spinT = t; b.spin = 0.5 * FAST; b.dr = 0; b.sl = null; ready(R, b, 1); tell(R, b, '스핀턴'); }
		else if (dir && ((b.dr && dir === -b.dr) || (!b.dr && dir === -b.endD && t - b.endT < 0.4 && t - b.cutAt > 0.5))) { b.cp = { k: 'cut', t, d: b.dr || b.endD }; b.cut = 0.42; }
		else if (b.dr && m) { // once more to the same side
			if (m.short) { m.t = t; m.short = false; m.max = 0; m.mul = b.shorts > 1 ? 1.9 : 1.55; m.name = b.shorts > 1 ? '숏숏풀' : '숏풀'; m.said = false; b.w += b.dr * 1.5 * sst(1.0, 0.5, be * b.dr); }
			else if (t - b.tr < 0.9) { m.dbl++; b.deepT = 0.45 * FAST; b.w += b.dr * 2.2 * sst(1.15, 0.6, be * b.dr); push(b, 5, 0.4); if (m.dbl < 3) tell(R, b, '더블 드리프트'); }
		} else if (dir && fast) begin(R, b, dir); else b.wait = true;
	}
	if (on && b.wait && dir && fast && !b.dr) { b.wait = false; begin(R, b, dir); }
	const n = b.sl;
	if (on && b.dr) { // it is held
		if (st * b.dr < -0.5) b.flip = (b.flip ?? 0) + dt; else b.flip = 0; if (!b.cp && b.flip > (b.lazy ? 0.22 : 0.05) && ab > 0.12) { b.cp = { k: 'flip', t, d: b.dr }; b.cut = 0.42; } // a little against it only steadies the slide; far over cuts it
		if (b.cp && t - b.cp.t > (b.cp.k === 'cut' ? CUT : FLIP)) { const d = -b.cp.d, deep = n?.max ?? 0; b.cp = null; if (dir === d) { end(R, b, true); begin(R, b, d, true); b.sl.name = deep > 0.3 ? (b.boost > 0 || b.kick > 0 ? '역방향 게이지' : '탄력 드리프트') : ''; } }
		if (b.sl && b.sl.name && !b.sl.said && t - b.sl.t > (b.sl.rev ? 0.18 : 0.30) && be * b.dr > 0.12) { b.sl.said = true; const g = b.sl.rev ? (b.boost > 0 ? 0.30 : 0.14) : 0; if (g) R.fill(b, g); if (b.sl.name === '탄력 드리프트') push(b, 4.5, 0.35); tell(R, b, b.sl.name, g ? { gain: Math.round(g * 100) } : {}); }
	} else if (on && b.cp && t - b.cp.t > CUT) { const d = -b.cp.d; b.cp = null; if (dir === d) begin(R, b, d, true); }
	if (!on && b.sd0) { // the button comes up
		b.tr = t; const c = b.cp; if (c) cutting(R, b, c.k); else if (b.dr && n) {
			if (t - b.tp < SHORT && !n.dbl) { if (n.after) { R.fill(b, 0.17); n.after = false; tell(R, b, '비틀기', { gain: 17 }); } else R.fill(b, 0.07); b.shorts = b.shortD === b.dr && t - b.shortT < AGAIN + 0.4 ? b.shorts + 1 : 1; b.shortD = b.dr; b.shortT = t; n.short = true; }
			else if (n.max > 0.2 && t - n.t > 0.22) ready(R, b, n.dbl ? 2 : 1); }
	}
	b.sd0 = on;
	if (b.dr && b.sl) { // sliding, held or rolling on
		const q = b.sl, long = t - q.t; q.max = Math.max(q.max, be * b.dr); const push_ = b.boost > 0 || b.kick > 0;
		if (b.ground && be * b.dr > 0.14 && b.v > 11) { const r = 0.46 * sst(0.08, 0.50, ab) * sst(10, 26, b.v) * q.mul * (push_ ? 1.45 : 1) * (1 - 0.45 * sst(1.5, 3.4, long)) * (1 + 0.9 * R.behind(b)) * (b.lazy ? 0.6 : 1); R.fill(b, r * dt); if (b.boost > 0 && (q.drag += dt) > 0.7 && !q.dragged) { q.dragged = true; tell(R, b, '끌기'); } }
		if (!on && b.ground) { const s = st * b.dr; if (s < 0.3) b.st0 = 0; else if (s > 0.5 && !b.st0) { b.st0 = 1; if (t - b.tr > 0.06) { b.taps++; b.tapT = t; b.w += b.dr * 0.55; push(b, 4.2, 0.26); if (b.taps === 2 || b.taps === 5) { tell(R, b, '톡톡이'); if (q.max > 0.2) ready(R, b, 1); } } } }
		if (!on && !b.cp && (be * b.dr < 0.13 || b.v < 9)) end(R, b, false);
	} else b.st0 = Math.abs(st) > 0.5 ? 1 : 0;
	if (act.tap) { b.touchT.push(t); b.touchT = b.touchT.filter(q => t - q < 0.9); if (b.touchT.length >= 3 && t > b.touchC && !b.dr && !on) { b.touchC = t + 2.6; b.touchT.length = 0; push(b, 5.5, 0.8); tell(R, b, '터치 부스터'); } }
	if (act.kick || (act.boost && b.sb > 0)) { if (pop(R, b)) act.boost = false; }
	// the hole in the air behind a car: whoever stays in it long enough is thrown forward
	if (b.draft > 0.42 && t > b.dfC && t > 2.5) { b.dfP += dt / 0.8; if (b.dfP >= 1) { b.dfP = 0; b.dfC = t + 2.4; const both = b.boost > 0 && b.quick > 0; push(b, both ? 15 : 9, 1.05); tell(R, b, both ? '듀래프트' : '드래프트'); } } else b.dfP = Math.max(0, b.dfP - dt * 1.4);
}
/** The computer knows some of it too. */
export function clever(R, b, dt, was, on) {
	const t = R.t, act = {}, eager = b.human ? 0.8 : R.eager(b); if (b.sb > 0 && !on) { if (!b.ai) b.ai = R.rnd() < eager ? t + 0.05 + 0.32 * R.rnd() : 1e9; if (t >= b.ai) { act.kick = true; b.ai = 0; } }
	if (was && !on && b.dr && b.sl && b.sl.max > 0.25 && t - b.tp > SHORT && R.rnd() < 0.5 * eager) { b.cut = 0.42; R.fill(b, 0.12); ready(R, b, 1); } void dt; void cl; return act;
}
/** The jump off the line: the button at the moment the light goes green. d: seconds off. */
export function launch(R, b, d) { const e = Math.abs(d); if (b.dash || e > 0.34) return false; b.dash = 1; const top = e < 0.12; push(b, top ? 13 : 9.5, top ? 1.15 : 0.9); if (!R.quiet) { b.tech++; R.events.push({ k: 'tech', b, n: top ? '완벽한 출발 부스터' : '출발 부스터', big: true }); } return true; }
