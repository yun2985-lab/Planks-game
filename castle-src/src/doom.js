// Disasters: what comes between the waves, what it does to the beach, how one meets it. The same sums as in game.js, so that every phone sees the same.
import { ARMS } from './arms.js';
import { hard } from './march.js';
import { NX, NZ, D, W, X0, Z0, Z1, HALF, WIDE, LONG, STEP, CX, CZ, cl, ci, cj, at, smooth, COS, round } from './grid.js';
import { away, DOME, KIND_OF } from './game.js';
/** n: name, w: what helps against it, long: how many seconds it lasts */
export const DOOM = {
	quake: { n: '지진', w: '벽을 두드려 다져요', long: 7 }, storm: { n: '태풍', w: '젖은 적에게 번개가 두 배예요', long: 13 }, tidal: { n: '해일', w: '벽을 높이 쌓아요', long: 14 }, bolt: { n: '벼락', w: '번개 탑이 맞으면 더 빨라져요', long: 10.5 },
	twist: { n: '회오리', w: '톡톡 눌러 밀어내요', long: 15 }, fire: { n: '화산', w: '불덩이를 눌러 식혀요', long: 12 }, flood: { n: '홍수', w: '성 뒤쪽을 막아요', long: 11 } };
/** seconds between the warning and the thing itself; how much later the next wave comes when there is a disaster. Which ones come first, and when: course.js */
export const OMEN = 11, REST = 14;
const /** the great wave comes in so many seconds after the beginning */ TIDE = 1.5, /** a bolt of lightning can be seen coming */ AIM = 2.2, FALL = 3.2;
export const FLIGHT = FALL;
/** Which ones come, and when. on: 0 not yet, 1 announced, 2 raging, 3 over */
export function foresee(g) { const r = g.r, used = new Set(); g.D = g.course.doom.map(([i, pool, p]) => { const L = pool.filter(k => !used.has(k)), k = L[Math.floor(r() * L.length)]; used.add(k); return one(g, k, g.W[i].hit + 5.2, g.vs ? OMEN - 2 : OMEN, p + 0.06 * (g.level - 1)); }); }
/** one of those that come later on, with other dice; p: how strong */
export const foresee_ = (g, r, w, p) => { const L = Object.keys(DOOM).filter(k => k !== g.last_); const k = g.last_ = L[Math.floor(r() * L.length)], late = g.vs ? OMEN - 2 : OMEN; return { k, w, t: w + late, e: w + late + DOOM[k].long, a: r() < 0.5 ? -1 : 1, s: r() * 1000 | 0, p: Math.min(2.2, p), on: 0 }; };
const one = (g, k, w, late, p) => ({ k, w, t: w + late, e: w + late + DOOM[k].long, a: g.r() < 0.5 ? -1 : 1, s: g.r() * 1000 | 0, p, on: 0 });
/** one more that nobody had foreseen */
export function call(g) { const i = g.W.findIndex(w => w.hit > g.t + 1 && !g.D.some(d => d.w > w.hit && d.w < w.hit + 14)); if (i < 0) return false; const L = Object.keys(DOOM), d = one(g, L[Math.floor(g.r() * L.length)], g.W[i].hit + 4, 8, 0.92 + 0.06 * (g.level - 1)); g.D.push(d); g.D.sort((a, b) => a.t - b.t); g.K.push(...waves(g, d)); return true; }
/** the waves that belong to it */
export const waves = (g, d) => d.k === 'tidal' ? [{ t: d.t + TIDE, H: 0.265 * d.p * (g.vs ? 0.90 : g.f), /* in a duel the others send waves as well */ w: g.vs ? 2.0 : 2.3, a: 0, s: d.s, k: 'tidal' }] : d.k === 'storm' ? [0.6, 4.2, 7.8].map((t, i) => ({ t: d.t + t, H: (0.165 + 0.012 * i) * d.p * g.f, w: 0.95, a: d.a, s: d.s + i * 17, k: 'storm' })) : [];
/** what is going on at this moment, also on a beach that is only looked at: the one that is announced or rages */
export const now = g => g.D.find(d => g.t >= d.w && g.t < d.e);
/** how far the sea has drawn back, 0..1 */
export const pull = (g, t) => { for (const d of g.D) if (d.k === 'tidal' && t > d.t - 9.5 && t < d.t + 5) return smooth(cl((t - d.t + 9.5) / 3.2, 0, 1)) * (1 - smooth(cl((t - d.t - 0.6) / 3.4, 0, 1))); return 0; };
/** how the ground trembles: 0..1 */
export const tremor = (g, t) => { for (const d of g.D) if (d.k === 'quake' && t > d.t && t < d.e) { let y = 0; for (const a of [0, 2.2, 4.4]) { const v = (t - d.t - a) / 1.5; if (v > 0 && v < 1) y = 4 * v * (1 - v); } return y * d.p; } return 0; };
/** the wind of a storm: below 0 from the left, above 0 from the right */
export const gale = (g, t) => { for (const d of g.D) if (d.k === 'storm' && t > d.t - 4 && t < d.e) return d.a * smooth(cl(Math.min((t - d.t + 4) / 4, (d.e - t) / 2.5), 0, 1)); return 0; };
const covered = (g, x, z) => g.dome > 0 && (x - CX) * (x - CX) + (z - CZ) * (z - CZ) < DOME * DOME;
/** what stands there is hurt. v: a part of the castle, w: a building */
const hurt = (g, x, z, R, v, w, why) => { let hit = 0; for (const p of g.parts) if (p.hp > 0 && away(p, x - CX, z - CZ) < R) { g.bite(p, (p.w ? v : w) * g.soft, why); hit = p.w ? 1 : 2; } return hit; };
/** a hole is torn into the sand; blocks above it fly off. baked: its ground is hard like glass */
function blast(g, x, z, R, deep, baked) { const s = g.s; deep *= 0.5 + 0.5 * g.soft; round(x, z, R, (n, d) => { if (s.o[n] > s.b[n]) return; const q = (1 - d * d) * (1 - d * d), y = Math.min(deep * q * 1.25, Math.max(0, s.b[n] - s.b0[n] + 0.20)); s.b[n] -= y; s.k[n] = baked ? Math.max(s.k[n], 0.9 * q) : s.k[n] * (1 - 0.6 * q); s.r[n] = 1; if (baked) s.m[n] *= 1 - 0.6 * q; }); for (let i = g.blocks.length; i--;) { const b = g.blocks[i]; if ((b.x - x) * (b.x - x) + (b.z - z) * (b.z - z) < R * R * 0.5) { g.blocks.splice(i, 1); g.gap(b); } } for (const c of g.crabs) if (c.st < 3 && (c.x - x) * (c.x - x) + (c.z - z) * (c.z - z) < R * R * 1.6) g.beat(c, 80, null); }
/** shells that the thing leaves behind */
const gift = (g, x, z, v) => { x = cl(x, 0.3 - HALF, HALF - 0.3); z = cl(z, -2.4, Z1 - 0.3); g.shells.push({ id: g.no++, x, z, v, a: g.r(), t: g.t }); };
const ACT = {
	quake: {
		begin(g, d) { d.c = []; for (let i = 0; i < (d.p > 1 ? 3 : 2); i++) { const a = Math.floor(g.r() * 16); d.c.push({ x: CX + COS[a] * 1.55, z: CZ - 0.2 + COS[(a + 12) % 16] * 1.45, a, m: 1.5 + 1.1 * g.r(), w: 0, y: 0.4 + 0.5 * g.r() }); } },
		run(g, d, dt, u) {
			for (const j of [0, 2.2, 4.4]) if (u >= j && u - dt < j) { g.say({ k: 'jolt', d, i: j / 2.2 }); for (const p of g.parts) if (p.hp > 0) g.bite(p, (p.w ? 0.014 : 0.055) * (0.6 + 0.8 * g.r()) * d.p * g.soft, 'quake'); }
			for (const c of d.c) { if (c.m <= 0) continue; const v = Math.min(c.m, 0.62 * dt); c.m -= v; c.w += v; c.x += COS[c.a] * v; c.z += COS[(c.a + 12) % 16] * v; if (c.w > 0.17) { c.w = 0; const q = g.r(); c.a = (c.a + (q < 0.36 ? 1 : q < 0.72 ? 15 : 0)) % 16; } if (c.x < 0.3 - HALF || c.x > HALF - 0.3 || c.z < -2.6 || c.z > Z1 - 0.2) { c.m = 0; continue; } if (g.parts.some(p => p.hp > 0 && away(p, c.x - CX, c.z - CZ) < 0.14)) continue; g.s.x.dig(ci(c.x), cj(c.z), 1.75, 0.022 * dt, 0.36); if (c.m < c.y) { c.y = -1; gift(g, c.x + 0.2, c.z, g.r() < 0.4 ? 4 : 2); } }
		} },
	storm: { begin(g, d) { g.rain = Math.max(g.rain, d.e - d.t - 1.5); }, run(g, d, dt) { for (const c of g.crabs) if (c.st < 2) c.x = cl(c.x + d.a * 0.10 * dt, 0.3 - HALF, HALF - 0.3); if (!g.dome) for (const p of g.parts) if (p.hp > 0) g.bite(p, (p.w ? 0.0036 : 0.010) * d.p * g.soft * dt, 'storm'); }, end(g) { for (let i = 0; i < 2 + g.people; i++) gift(g, (6 + 2 * WIDE) * (g.r() - 0.5), -1.2 + 2 * g.r(), g.r() < 0.5 ? 2 : 1); } },
	tidal: { early(g, d, t) { if (!d.sh && t > d.t - 7) { d.sh = 1; for (let i = 0; i < 6 + Math.round(g.people * 1.2); i++) { const v = g.r(); gift(g, (6.8 + 2 * WIDE) * (g.r() - 0.5), -3.9 + 1.7 * g.r(), v < 0.5 ? 1 : v < 0.84 ? 2 : 4); g.shells.at(-1).z = -3.9 + 1.8 * g.r(); } } } },
	bolt: {
		times: d => { const n = 3 + Math.round(d.p * 1.6); return Array.from({ length: n }, (_, i) => AIM + (DOOM.bolt.long - AIM - 1) * i / (n - 1)); },
		run(g, d, dt, u) {
			const L = ACT.bolt.times(d); d.i ??= 0; if (d.i < L.length && !d.at && u >= L[d.i] - AIM) { d.at = target(g); g.say({ k: 'aim', d, x: d.at.x, z: d.at.z }); } if (d.at && u >= L[d.i]) { const { x, z, rod, arm } = d.at; d.i++; d.at = null; if (arm) { /* it drinks the lightning: for a while it shoots twice as fast */ const q = g.items.find(q => q.id === arm && !q.gone); if (q) { q.zap = g.n + 1080; for (const e of g.crabs) if (e.st < 4 && (e.x - x) * (e.x - x) + (e.z - z) * (e.z - z) < 0.5) g.beat(e, 20 * hard(Math.max(0, g.wave)), g.p[q.p]?.on ? g.p[q.p] : null, 0, 'e'); g.say({ k: 'bolt', x, z, arm: true, it: q }); return; } } if (covered(g, x, z)) { g.say({ k: 'bolt', x, z, dome: true }); return; }
				if (rod) { const p = g.parts[rod]; if (p?.hp > 0) { for (const q of g.p) if (q.on) g.pay(q, 1); g.say({ k: 'bolt', x, z, rod: true }); return; } } const hit = hurt(g, x, z, 0.10, 0.17 * d.p, 0.34 * d.p, 'bolt'); blast(g, x, z, 0.36, 0.42 * d.p, true); if (!hit) g.leave('glass', x, z); g.say({ k: 'bolt', x, z, hit }); }
		} },
	twist: {
		begin(g, d) { d.x = -d.a * (HALF - 0.3); d.z = -0.5 + 2.0 * g.r(); d.vx = d.vz = 0; d.hp = 1; },
		run(g, d, dt, u, t) {
			if (d.gone) return; const s = g.s, away_ = u > 10.5; /* it goes from wall to wall, once also to the castle */ if (away_) { d.gx = d.a * (HALF + 0.5); d.gz = 0.6; } else if (d.gx === undefined || u > d.nx) { d.nx = u + 2.4; d.go = (d.go ?? 0) + 1; const B = g.blocks; if (d.go !== 3 && B.length) { const b = B[Math.floor(g.r() * B.length)]; d.gx = b.x; d.gz = b.z; } else { d.gx = CX + d.a * 0.9 * (d.go > 2 ? 1 : -1); d.gz = CZ - 0.95; } } const gx = d.gx, gz = d.gz, ex = gx - d.x, ez = gz - d.z, e = Math.sqrt(ex * ex + ez * ez) + 1e-6, v = 0.60 * Math.min(1, e * 2), k = COS[(Math.floor(t * 5) + d.s) % 16] * 0.32; d.vx -= d.vx * 1.5 * dt; d.vz -= d.vz * 1.5 * dt; d.x += (ex / e * v - ez / e * k + d.vx) * dt; d.z += (ez / e * v + ex / e * k + d.vz) * dt; if (covered(g, d.x, d.z)) { const x = d.x - CX, z = d.z - CZ, q = DOME / Math.sqrt(x * x + z * z + 1e-6); d.x = CX + x * q; d.z = CZ + z * q; }
			const q = d.hp * d.p, n = at(d.x, d.z), firm = s.k[n], a = s.x.dig(ci(d.x), cj(d.z), 5.6, 0.115 * q * dt * (1 - 0.50 * firm), 0.10); if (a > 0) { const c = Math.floor(g.r() * 16), f = 0.8 + 0.4 * g.r(); s.x.pile(ci(d.x + COS[c] * f), cj(d.z + COS[(c + 12) % 16] * f), 4.5, a * 0.55, 0.30); } if (s.h[n] > 0.02) s.x.suck(ci(d.x), cj(d.z), 9, 0.006 * dt, 1.4); hurt(g, d.x, d.z, 0.24, 0.045 * q * dt, 0.10 * q * dt, 'twist'); for (const c of g.crabs) if (c.st < 3 && c.k !== 2 && (c.x - d.x) * (c.x - d.x) + (c.z - d.z) * (c.z - d.z) < 0.12) g.beat(c, 9, null);
			if (d.hp < 0.2 || d.x < 0.15 - HALF || d.x > HALF - 0.15 || d.z < -3.6) { d.gone = g.n; d.e = Math.min(d.e, t + 1.6); const won = d.hp < 0.2 || !away_; for (let i = 0; i < (won ? 4 : 2); i++) gift(g, d.x + (g.r() - 0.5) * 0.9, d.z + (g.r() - 0.5) * 0.9, won ? 2 : 1); g.say({ k: 'calmed', d, x: d.x, z: d.z, won }); }
		} },
	fire: {
		run(g, d, dt, u, t) { const n = 6 + Math.round(3.4 * d.p + g.people * 0.5), gap = (DOOM.fire.long - FALL - 0.8) / n; d.i ??= 0; if (d.i < n && u >= d.i * gap) { d.i++; const r = g.r, q = r(), B = g.blocks; let x, z; if (q < 0.52 && B.length) { const b = B[Math.floor(r() * B.length)]; x = b.x; z = b.z; } else if (q < 0.80) { const L = g.parts.filter(p => p.hp > 0), p = L[Math.floor(r() * L.length)] ?? g.parts[0]; x = CX + p.x; z = CZ + p.z; } else { x = (6.4 + 2 * WIDE) * (r() - 0.5); z = -1 + (4 + LONG) * r(); } g.fire.push({ id: g.no++, x: cl(x + (r() - 0.5) * 0.3, 0.4 - HALF, HALF - 0.4), z: cl(z + (r() - 0.5) * 0.3, -2.2, Z1 - 0.4), t, c: 0, p: d.p, a: r() }); g.say({ k: 'spit', d }); } } },
	flood: {
		begin(g, d) { const r = g.r; d.xs = [(r() - 0.5) * 1.5, d.a * (1.9 + 0.8 * r())]; if (d.p > 1) d.xs.push(-d.a * (2.0 + 0.8 * r())); },
		run(g, d, dt, u) { const s = g.s, e = smooth(cl(Math.min(u / 1.2, (DOOM.flood.long - 2 - u) / 1.2), 0, 1)); if (e <= 0) return; for (const x of d.xs) { const i0 = ci(x); for (let j = NZ - 6; j < NZ; j++) for (let i = Math.max(1, Math.floor(i0 - 6)); i <= Math.min(NX, i0 + 7); i++) { const n = j * W + i, q = 1 - (i - i0) * (i - i0) / 49; if (q <= 0) continue; const h = 0.125 * d.p * e * q; if (s.h[n] < h) { s.h[n] = h; s.s[n] = Math.max(s.s[n], h * 0.075); } s.v[n - W] = Math.min(s.v[n - W], -0.85 * e); } } }, end(g) { for (let i = 0; i < 2 + g.people; i++) gift(g, (6 + 2 * WIDE) * (g.r() - 0.5), CZ - 2.3 + g.r(), g.r() < 0.5 ? 2 : 1); } } };
/** where lightning goes: into the lighthouse, else into the highest sand, else into a tower of the castle */
function target(g) { const s = g.s, rod = g.parts.findIndex(p => p.hp > 0 && p.b === 3); if (rod >= 0) { const p = g.parts[rod]; return { x: CX + p.x, z: CZ + p.z, rod }; } /* a tower of lightning draws it as well, now this one, now that */ { const L = g.items.filter(q => !q.gone && ARMS[q.k]?.el.includes('e')); if (L.length) { const q = L[Math.floor(g.r() * L.length)]; return { x: q.x, z: q.z, arm: q.id }; } } let y = 0.34, b = -1; for (let j = 76; j <= NZ - 2; j++) for (let i = 3; i < NX - 2; i++) { const n = j * W + i, v = s.b[n] - s.b0[n]; if (v > y && s.o[n] < s.b[n]) { y = v; b = n; } } if (b >= 0) return { x: X0 + (b % W - 0.5) * D, z: Z0 + (Math.floor(b / W) - 0.5) * D }; const L = g.parts.filter(p => p.hp > 0 && p.w && p.r), p = L[Math.floor(g.r() * L.length)] ?? g.parts[0]; return { x: CX + p.x, z: CZ + p.z - 0.05 }; }
/** With every third step: what rages, rages. */
export function rage(g, dt, t) {
	const y = 0.92 * Math.min(1, tremor(g, t)) * (0.45 + 0.55 * g.soft); if (y !== g.shake) { g.shake = y; g.s.x.set(11, y); } if (g.done) { g.fire.length = 0; return; }
	for (const d of g.D) { if (d.on > 2) continue; const A = ACT[d.k]; if (d.on === 0) { if (t < d.w - g.sight) continue; d.on = 1; d.hp0 = g.hp; g.say({ k: 'omen', d }); } if (d.on === 1) { A.early?.(g, d, t); if (t < d.t) continue; d.on = 2; A.begin?.(g, d); g.say({ k: 'doom', d }); } A.run?.(g, d, dt, t - d.t, t); if (t >= d.e) { d.on = 3; A.end?.(g, d); g.passed(d); } }
	for (let i = g.fire.length; i--;) { const f = g.fire[i]; if (t < f.t + FALL) continue; g.fire.splice(i, 1); const e = { k: 'bang', x: f.x, z: f.z, cool: f.c > 1 }; if (covered(g, f.x, f.z)) { e.dome = true; g.say(e); continue; } if (f.c > 1) { e.hit = 0; blast(g, f.x, f.z, 0.20, 0.07, false); } else { e.hit = hurt(g, f.x, f.z, 0.14, 0.115 * f.p, 0.27 * f.p, 'fire'); blast(g, f.x, f.z, 0.32, 0.36 * f.p, false); } if (!e.hit && g.r() < 0.7) g.leave('lava', f.x, f.z); g.say(e); }
}
/** A finger: the whirl is pushed away from the castle (2), a stone that is still falling gets water (3) */
export function touch(g, p, x, z, i) {
	if (g.n - p.tapped < 6) return; if (i === 2) { const d = g.D.find(d => d.on === 2 && d.k === 'twist' && !d.gone); if (!d) return; p.tapped = g.n; const ex = d.x - CX, ez = d.z - CZ, e = Math.sqrt(ex * ex + ez * ez) + 1e-6; d.vx += ex / e * 0.75; d.vz += ez / e * 0.75; d.hp -= 0.055 / (1 + 0.35 * (g.people - 1)); p.score += 6; g.say({ k: 'push', d, p: p.id, x: d.x, z: d.z }); return; }
	let b = 0.42, f = null; for (const q of g.fire) { const d = (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z); if (d < b && q.c < 2) { b = d; f = q; } } if (!f) return; p.tapped = g.n; f.c++; p.score += 8; if (f.c === 2) g.gain(p, 2); g.say({ k: 'cool', x: f.x, z: f.z, c: f.c, p: p.id, f });
}
void STEP;
