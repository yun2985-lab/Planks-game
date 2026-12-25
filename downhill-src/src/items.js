// What lets a marble from behind win: presents on the way (the further behind, the stronger) and the wind shadow of the one in front.
// R is the race. Whoever steers a marble decides what happens to it; R.send tells the others.
import { height, centre } from './land.js';
import { at, toGo, along } from './fall.js';
import { knock, HIT } from './wear.js';
export const BALL = 1, ROCKET = 2, WHIRL = 3, SHIELD = 4;
const ROWS = [450, 690, 1320, 1690, 1960, 2400, 2870, 3310, 3670, 4240], clamp = (x, a, b) => x < a ? a : x > b ? b : x;
/** Rows of boxes across the line, clear of trees and stones. */
export function makeBoxes(R, room) {
	const L = []; ROWS.forEach((s, row) => { const c = centre(s), d = (centre(s + 15) - centre(s - 15)) / 30, w = room(s) * 0.6; for (const k of [-1, -1 / 3, 1 / 3, 1]) for (const e of [0, 2.5, -2.5, 5, -5]) { const x = c + k * w + e, S = s - (k * w + e) * d; if (R.spots.some(q => Math.abs(q.s - S) < 12 && Math.hypot(q.x - x, q.s - S) < q.r + 3.4)) continue; L.push({ x, s: S, y: height(x, S) + 2.0, row, got: -9 }); break; } }); return L;
}
/** 0 for the first .. 1 for the last. */
export const behind = (R, b) => R.balls.length > 1 ? (R.ranks[b.id] - 1) / (R.balls.length - 1) : 0;
/** Through a box: the first gets little, the last the best. */
export function give(R, b) {
	if (b.item) return; const r = R.ranks[b.id], f = behind(R, b); const w = r === 1 ? [0.5, 0, 0, 0, 0.5] : f < 0.36 ? [0.22, 0.42, 0.10, 0, 0.26] : f < 0.66 ? [0.18, 0.34, 0.32, 0.06, 0.10] : [0.10, 0.22, 0.46, 0.22, 0]; let q = R.rnd(), k = 0; while (k < 4 && (q -= w[k]) > 0) k++; // one more boost, snowball, rocket, whirlwind, shield
	if (!k) { if (b.stock < 3) b.stock++; R.say({ k: 'gift', b, item: 0 }); return; }
	b.item = k; b.wait = 0.7 + R.rnd() * 2.5; R.say({ k: 'gift', b, item: b.item });
}
const next = (R, b) => { let a = null, z = null; for (const q of R.balls) { if (q === b || q.fin) continue; if (q.s > b.s) { if (!a || q.s < a.s) a = q; } else if (!z || q.s > z.s) z = q; } return a ?? z; };
export function use(R, b) {
	const k = b.item; if (!k || b.fin || b.whirl > 0) return false;
	if (k === ROCKET) { b.rocket = 2.6; b.stun = 0; R.say({ k: 'rocket', b }); } else if (k === SHIELD) { b.shield = 14; R.say({ k: 'shield', b }); }
	else if (k === BALL) { const to = next(R, b); if (!to) return false; R.send({ k: 'ball', n: R.number(b), by: b.id, to: to.id }); }
	else { const L = R.balls.filter(q => q !== b && !q.fin), F = L.filter(q => q.s > b.s).sort((p, q) => q.s - p.s).slice(0, 3), T = F.length ? F : L.sort((p, q) => q.s - p.s).slice(0, 2); if (!T.length) return false; R.send({ k: 'whirl', n: R.number(b), by: b.id, to: T.map(q => q.id) }); }
	b.item = 0; return true;
}
/** What was sent, here and on every other phone. */
export function act(R, m) {
	const by = R.balls[m.by]; if (!by) return;
	if (m.k === 'ball') { const b = R.balls[m.to]; if (!b) return; R.shots.push({ n: m.n, by: m.by, to: m.to, x: by.x, y: by.y + 1.4, s: by.s, t: 0, late: 0, fast: Math.max(46, Math.hypot(b.x - by.x, b.s - by.s) / 3.2) }); R.say({ k: 'throw', b: by, to: b }); }
	else if (m.k === 'whirl' && Array.isArray(m.to)) { for (const id of m.to.slice(0, 3)) if (R.balls[id]) R.winds.push({ n: m.n, by: m.by, to: id, t: 0, x: 0, y: 0, s: 0, done: false }); R.say({ k: 'storm', b: by, to: m.to }); }
	else if (m.k === 'hit') { const b = R.balls[m.to]; if (!b) return; if (m.w === BALL) R.shots = R.shots.filter(q => q.n !== m.n); else { const w = R.winds.find(q => q.n === m.n && q.to === m.to); if (w) { w.done = true; if (!m.ok) w.t = Math.max(w.t, 2.3); } } R.say({ k: 'hit', b, by, what: m.w, ok: m.ok }); }
}
/** It has come to a marble steered here. */
function settle(R, b, what, q) {
	const ok = !(b.shield > 0) && !(b.rocket > 0) && R.t > b.safe && !b.fin; if (b.shield > 0) b.shield = 0;
	if (ok) { b.safe = R.t + (what === BALL ? 5 : 6); b.boost = 0; b.draft = 0; if (what === BALL) { const low = b.y - height(b.x, b.s) < 5, k = low ? 0.55 : 0.74; b.stun = 0.9; b.vx *= k; b.vs *= k; if (low) b.vy = Math.max(b.vy, 8); knock(R, b, HIT.snow); } else b.whirl = 1.45; }
	R.send({ k: 'hit', w: what, n: q.n, by: q.by, to: b.id, ok });
}
export function tricks(R, dt) {
	if ((R.rankT = (R.rankT ?? 0) - dt) <= 0) { R.rankT = 0.1; R.order.forEach((b, i) => { R.ranks[b.id] = i + 1; }); }
	for (const q of [...R.shots]) { const b = R.balls[q.to]; q.t += dt; const dx = b.x - q.x, ds = b.s - q.s, D = Math.hypot(dx, ds), v = Math.max(70, Math.hypot(b.vx, b.vs)) + q.fast; if (b.fin || q.t > 9) { R.shots.splice(R.shots.indexOf(q), 1); continue; }
		if (D < v * dt + 1.8) { q.x = b.x; q.s = b.s; q.y = b.y; if (!b.net) { settle(R, b, BALL, q); R.shots = R.shots.filter(p => p !== q); } else if ((q.late += dt) > 1.2) R.shots.splice(R.shots.indexOf(q), 1); }
		else { const y0 = q.y; q.x += dx / D * v * dt; q.s += ds / D * v * dt; if (b.sky) q.y += (at(1, toGo(q.s)) + b.y - at(1, toGo(b.s)) - q.y) * Math.min(1, dt * 14); else { const h = height(q.x, q.s) + 1.6, near = clamp(1 - D / 45, 0, 1), aim = h + Math.min(5, D * 0.05) * (1 - near) + (b.y + 0.2 - h) * near; q.y += (aim - q.y) * Math.min(1, dt * 10); if (q.y < h - 0.5) q.y = h - 0.5; } q.v = [dx / D * v, (q.y - y0) / dt, ds / D * v]; } }
	for (const w of [...R.winds]) { const b = R.balls[w.to]; w.t += dt; w.x = b.x; w.s = b.s; w.y = b.sky ? b.y - 3 : Math.min(b.y - 1, height(b.x, b.s) + 1); if (w.t > 0.85 && !w.done) { w.done = true; if (!b.net) settle(R, b, WHIRL, w); } if (w.t > 2.7 || b.fin) R.winds.splice(R.winds.indexOf(w), 1); }
	for (const b of R.balls) { if (b.shield > 0) b.shield -= dt; if (b.net || b.fin) continue; if (b.item && (!b.human || b.gone || b.away)) { b.wait -= dt; if (b.wait <= 0 && (b.item !== ROCKET || b.sky || (b.ground && !(b.s > 820 && b.s < 1290))) && (b.item !== WHIRL || R.ranks[b.id] > 2) && !use(R, b)) b.wait = 1; }
		// the wind shadow: close behind another marble the air pulls along; whoever stays in it long enough is flung past
		let k = 0; const v = Math.hypot(b.vx, b.vs); if (v > 28 && !(b.whirl > 0) && !(b.stun > 0)) for (const a of R.balls) { if (b.sky) { if (a === b || !a.sky) continue; const t = along(toGo(b.s)), dx = a.x - b.x, dy = a.y - b.y, dz = a.s - b.s, f = dx * t[0] + dy * t[1] + dz * t[2]; if (f < 3 || f > 75) continue; if (Math.sqrt(Math.max(0, dx * dx + dy * dy + dz * dz - f * f)) < 2.2 + f * 0.06) k = Math.max(k, 1 - f / 90); continue; } const ds = a.s - b.s; if (a === b || a.fin || ds < 2.2 || ds > 34 || Math.abs(a.y - b.y) > 7) continue; const off = Math.abs(b.x - (a.x - a.vx / Math.max(a.vs, 10) * ds)); if (off < 1.7 + ds * 0.075) k = Math.max(k, 1 - ds / 40); }
		if (k > 0) { b.draft = Math.min(1, b.draft + dt / 0.8); b.pull = 3 + 6 * k; if (b.draft >= 1) b.full = (b.full ?? 0) + dt; } else b.pull = 0; if ((k === 0 && b.draft >= 1) || b.full > 1.1) { b.boost = Math.max(b.boost, 1.0); b.draft = 0; b.full = 0; R.say({ k: 'sling', b }); } else if (k === 0) { b.draft = Math.max(0, b.draft - dt * 1.6); b.full = 0; } }
}
