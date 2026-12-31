// Those who come out of the sea: who they are, which way they find through what has been built, what holds them up.
import { NX, NZ, D, W, X0, Z0, CX, CZ, GX, GZ, GN, PACE, cl, ci, cj, at, round } from './grid.js';
import { away } from './game.js';
/** hp: how much one bears, v: how fast it walks (metres a second), dig: how much sand it digs away (cubic metres a second), bit: how hard it gnaws at things that stand in its way, eat: so much of the castle it carries off when nobody stops it (a share); then it goes away, pay: shells for whoever beats it, s: how large, arm: so much of every blow of water and lightning its armour takes away (a share), kg: how hard it is to push, fly: it comes through the air, high: it floats over walls, brk: it goes straight through them; n, w: its name, what helps against it */
export const CRAB = [
	{ k: 'crab', n: '게', w: '아무 탑이나 좋아요', hp: 10, v: 0.56, up: 0.11, dig: 0.0013, bit: 0.0060, eat: 0.018, pay: 1, s: 0.86, arm: 0, kg: 1 },
	{ k: 'big', n: '큰 게', w: '아무 탑이나 좋아요', hp: 26, v: 0.46, up: 0.09, dig: 0.0022, bit: 0.0085, eat: 0.030, pay: 2, s: 1.12, arm: 0, kg: 1.5 },
	{ k: 'king', n: '대왕게', w: '돌과 빛이 좋아요', hp: 400, v: 0.31, up: 0.24, dig: 0.0160, bit: 0.0260, eat: 0.200, pay: 12, s: 2.5, arm: 0.3, kg: 9 },
	{ k: 'ghost', n: '달랑게', w: '아주 빨라요. 도랑과 번개가 좋아요', hp: 7, v: 1.04, up: 0.2, dig: 0.0008, bit: 0.0040, eat: 0.012, pay: 1, s: 0.72, arm: 0, kg: 0.8 },
	{ k: 'hermit', n: '소라게', w: '껍데기가 단단해요. 돌과 빛이 좋아요', hp: 26, v: 0.37, up: 0.09, dig: 0.0018, bit: 0.0085, eat: 0.032, pay: 2, s: 1.05, arm: 0.6, kg: 2.2 },
	{ k: 'lobster', n: '바닷가재', w: '벽을 뚫고 곧장 와요. 앞에서 먼저 잡아요', hp: 46, v: 0.41, up: 0.2, dig: 0.0110, bit: 0.0100, eat: 0.040, pay: 3, s: 1.25, arm: 0.25, kg: 2.5, brk: 1 },
	{ k: 'gull', n: '갈매기', w: '벽 위로 날아와요. 물과 번개에 약해요', hp: 10, v: 0.70, up: 1, dig: 0.0010, bit: 0.0055, eat: 0.018, pay: 2, s: 1, arm: 0, kg: 0.7, fly: 1 },
	{ k: 'jelly', n: '해파리', w: '벽 위로 떠 와요. 번개는 안 통해요', hp: 20, v: 0.30, up: 1, dig: 0.0010, bit: 0.0070, eat: 0.026, pay: 2, s: 1, arm: 0, kg: 0.6, high: 1 }];
export const FOE_OF = Object.fromEntries(CRAB.map((q, i) => [q.k, i]));
export const /** they walk between the two rows of rocks: so far from the middle */ COVE = 3.24, /** sand that stands higher than this is a wall */ STEEP = 0.15, /** from this price on a place is shut */ SHUT = 100, /** where they come ashore */ SPOTS = [-2.1, 0, 2.1], /** every so many steps the way is looked for anew */ LOOK = 36, /** whoever sees the gate before him runs: so much faster; behind walls they feel their way */ RUN = 1.6;
/** The rocks at both sides: x, z, how large, how far turned */
export const ROCKS = Array.from({ length: 34 }, (_, k) => { const i = k >> 1, e = k & 1 ? -1 : 1, z = -3.62 + 0.462 * i, x = 3.32 + [0.02, 0.12, -0.02, 0.15, 0.01, 0.12, 0.02, 0.16, 0.04, 0.15, 0.10][i % 11], q = [0.29, 0.36, 0.30, 0.38, 0.29, 0.35, 0.31, 0.37, 0.30, 0.33, 0.27][i % 11]; return e > 0 ? [x, z, q, i * 2.1] : [-x - 0.03 * (i % 3 - 1), z + 0.09 * (i % 2 ? 1 : -1), q * (i % 3 ? 1.04 : 0.95), i * 1.7 + 1]; });
/** how much stronger the enemies of the i-th wave are than those of the first one; l: the step (단계) that is played */
export const hard = (i, l = 1) => { const k = Math.min(i, 9); let v = 1 + 0.60 * k + 0.66 * k * k; for (let j = 9; j < i; j++) v *= 1.29 + 0.02 * (Math.max(1, l) - 1); return v; };
const place = (x, z) => cl(Math.floor((z - Z0) * 8), 0, GZ - 1) * GX + cl(Math.floor((x - X0) * 8), 0, GX - 1), mid = c => [X0 + (c % GX + 0.5) * 0.125, Z0 + (Math.floor(c / GX) + 0.5) * 0.125];
const AROUND = [1, -1, GX, -GX, GX + 1, 1 - GX, GX - 1, -1 - GX];
export const march = {
	/** the place of the coarse grid that x, z belongs to */ spot_: place,
	/** the shortest way from everywhere to the castle, as things stand now */
	ways() {
		const s = this.s, G = s.goals; let m = 0; const S = new Set(); for (const p of this.parts) { if (p.hp <= 0 || !p.w) continue; const e = p.k === 'gate' ? 0 : p.k === 'keep' ? 8 : 26; for (const n of p.ring) { const c = Math.floor((Math.floor(n / W) - 1) / 2) * GX + Math.floor((n % W - 1) / 2), k = c * 100 + e; if (S.has(k) || m > 590) continue; S.add(k); G[2 * m] = c; G[2 * m + 1] = e; m++; } } s.x.ways(m, Math.round((4.5 - COVE) * 8), STEEP); this.way = true;
	},
	/** the price of the place at x, z: SHUT and more: a wall or a thing */
	price(x, z) { return this.s.way[GN + place(x, z)]; },
	/** the next place on the way from the place c, or c itself when there is nothing nearer to the castle */
	onward(c) { const F = this.s.way, K = GN; let b = F[c], B = c; for (let q = 0; q < 8; q++) { const d = c + AROUND[q]; if (d < 0 || d >= GN) continue; if (q > 3) { const u = q === 4 || q === 5 ? 1 : -1, v = q === 4 || q === 6 ? GX : -GX; if (F[K + c] < SHUT && F[K + d] < SHUT && (F[K + c + u] >= SHUT || F[K + c + v] >= SHUT)) continue; } if (F[d] < b) { b = F[d]; B = d; } } return B; },
	/** where c wants to go now: [x, z, is it a wall that is in the way?] */
	lead(c) {
		const F = this.s.way; let p = place(c.x, c.z), X = CX, Z = CZ - 0.95, wall = false; for (let k = 0; k < 4; k++) { const q = this.onward(p); if (q === p) break; const [x, z] = mid(q); if (F[GN + q] >= SHUT) { if (k === 0) { X = x; Z = z; wall = true; } break; } if (k > 0 && !this.sees(c.x, c.z, x, z)) break; X = x; Z = z; p = q; } return [X, Z, wall];
	},
	/** nothing stands on the straight line between two places */
	sees(x, z, X, Z) { const dx = X - x, dz = Z - z, n = Math.ceil(Math.sqrt(dx * dx + dz * dz) / 0.05); for (let i = 1; i < n; i++) if (this.price(x + dx * i / n, z + dz * i / n) >= SHUT) return false; return true; },
	/** can the gate be seen from x, z? */ open_(x, z) { return z > CZ - 1.9 || this.sees(x, z, CX + cl(x - CX, -0.7, 0.7), CZ - 1.75); },
	/** The way that enemies will take from x, z, as points: for the picture and for the computers */
	trail(x, z) { const L = [[x, z]]; let p = place(x, z), n = 0; const F = this.s.way; while (n++ < 400) { const q = this.onward(p); if (q === p || F[p] < 14) break; const [a, b] = mid(q); L.push([a, b, F[GN + q] >= SHUT ? 1 : 0]); p = q; } return L; },
	/** how many seconds of the clock a common crab needs from where they come ashore to the castle, along the shortest of the ways from there; from: which of the places */
	eta(from = [0, 1, 2]) { let b = 1e9; for (const i of from) { const L = this.trail(SPOTS[i], Math.min(-3.3, this.strand(SPOTS[i]) - 0.7)); if (L.length < 2) continue; let v = this.left(L[0][0], L[0][1]), run = 0; for (let k = 0; k + 1 < L.length; k += 4) { const m = Math.min(k + 4, L.length - 1); if (this.open_(L[k][0], L[k][1])) for (let e = k; e < m; e++) run += Math.sqrt((L[e + 1][0] - L[e][0]) * (L[e + 1][0] - L[e][0]) + (L[e + 1][1] - L[e][1]) * (L[e + 1][1] - L[e][1])); } b = Math.min(b, v - run * (1 - 1 / RUN)); } return b / CRAB[0].v / PACE; },
	/** f(): asked while a wall stands along the line L, up metres higher than the sand is now; afterwards all is as it was. For the picture only: it changes nothing */
	what_if(L, up, top, f) { const s = this.s, B = s.b, b = this.wb_ ??= new Float32Array(B.length), w = this.ww_ ??= new Float32Array(2 * GN), way = this.way; b.set(B); w.set(s.way.subarray(0, 2 * GN)); for (const [x, z] of L) round(x, z, 0.16, n => { if (s.o[n] < b[n]) B[n] = Math.max(B[n], Math.min(s.b0[n] + top, Math.max(b[n], s.b0[n]) + up)); }); this.ways(); let v; try { v = f(); } finally { B.set(b); s.way.set(w); this.way = way; } return v; },
	/** how far it still is for somebody at x, z, in metres of level sand */
	left(x, z) { return this.s.way[place(x, z)] * 0.0125; },

	// ---------- who comes with which wave
	/** P: [[kind, how many], ...], from: at which of the three places they come ashore, i: the number of the wave */
	muster_(w, i, P, from, r, x = 1) {
		w.p = P.map(([k, n]) => [FOE_OF[k] ?? k, n]); w.from = from; w.crabs = 0; let t = w.hit + 0.6; const c = this.course, m = this.people - 1, h = hard(i, this.level) * (c.hp ?? 1) * (0.70 + 0.30 * this.level) * (1 + 0.20 * m) * x * (this.vs ? (0.95 + 0.07 * Math.max(0, i - 4)) * (i > 8 ? 1 + 0.10 * (i - 8) : 1) : 1); let j = 0;
		for (const q of w.p) { const [k, n0] = q, n = k === 2 ? n0 : Math.min(26, Math.round(n0 * (1 + 0.34 * m) * (this.fed ? 1.6 : 1))); q[1] = n; w.crabs += n; const gap = k === 2 ? 5 : Math.min(k === 3 ? 0.55 : k === 5 ? 2.0 : 0.95, 13 / n); for (let e = 0; e < n; e++) this.spawn.push({ t: t + gap * (e + 0.4 * r()), k, x: SPOTS[from[(j + e) % from.length]] + (r() - 0.5) * 0.7, h: k === 2 ? h * (0.7 + 0.3 * this.people) : h }); t += k === 2 ? 1.5 : gap * n * 0.55; j++; }
	},
	/** the party of the i-th wave after the tenth: r: chance, c: which ten */
	party(i, j, c, r) { const K = [[['crab', 12], ['hermit', 3]], [['ghost', 14]], [['hermit', 8]], [['gull', 7], ['crab', 5]], [['lobster', 4], ['crab', 7]], [['jelly', 7], ['ghost', 5]], [['big', 7], ['ghost', 5]], [['gull', 5], ['jelly', 4]], [['lobster', 3], ['hermit', 5]]]; return j === 9 ? [['king', Math.min(3, c)], ['big', 5], ['hermit', 3]] : K[this.turns[j]].map(([k, n]) => [k, Math.min(22, Math.round(n * (1 + 0.10 * c)))]); void i; void r; },

	// ---------- they come out of the sea and make for the castle. st: 1 walks, 2 digs or pinches, 3 held (trap, arm), 5 beaten, 6 carried off
	arrive(q) { const K = CRAB[q.k], x = cl(q.x ?? (q.r - 0.5) * 3.4, 0.4 - COVE, COVE - 0.4), h = Math.round((q.hp ?? K.hp * (q.h ?? hard(Math.max(0, this.wave)))) * 10) / 10, z = K.fly ? -5.4 : Math.max(-5.3, Math.min(-3.75, this.strand(x) - 1.1)), c = { id: this.no++, k: q.k, x, z, st: 1, t: 0, c: 0, d: 1, at: -1, foe: q.foe ?? -1, hp: h, max: h, hurt: -999, by: 0, wet: 0, slow: 0, sv: 1, burn: 0, bd: 0, bp: -1, stun: 0, ate: 0 }; this.crabs.push(c); this.say({ k: 'crab', c }); return c; },
	crawl(dt, t) {
		if ((this.n - 1) % LOOK === 0 || !this.way) this.ways(); const s = this.s, C = this.crabs; while (this.spawn.length && this.spawn[0].t < t) { const q = this.spawn.shift(); if (this.done) continue; if (C.length > 69) { q.t = t + 1; this.spawn.push(q); this.spawn.sort((a, b) => a.t - b.t); break; } this.arrive(q); }
		for (let i = C.length; i--;) {
			const c = C[i], K = CRAB[c.k], n = at(c.x, c.z), h = s.h[n], air = K.fly || K.high; c.t += dt; if (c.st > 3) { if (c.t > (c.st === 7 ? 2.6 : c.st === 6 ? 1.7 : 1.1)) C.splice(i, 1); continue; }
			/* fire eats, water puts it out and wets; rain wets everybody */ if (h > 0.05 && !air) { c.wet = this.n + 300; c.burn = 0; } else if (this.rain > 0) c.wet = Math.max(c.wet, this.n + 90); if (c.burn > this.n) { const p = this.p[c.bp]; this.src_ = this.items.find(q => q.id === c.bq); this.beat(c, c.bd * dt, p?.on ? p : null, 1, 'l'); this.src_ = null; if (c.st > 3) continue; } else if (c.bd) c.bd = 0; if (c.st === 3) { if (!c.by) c.st = 1; continue; } if (this.done || c.stun > this.n) continue;
			/* whoever sees the gate runs */ if (!air && !K.brk && ((this.n + c.id * 3) % 9 < 3 || c.run === undefined)) c.run = this.open_(c.x, c.z) ? 1 : 0; let v = K.v * dt * (c.run ? RUN : 1); if (c.slow > this.n) v *= c.sv; for (const q of this.items) if (q.k === 'lamp' && !q.gone && (q.x - c.x) * (q.x - c.x) + (q.z - c.z) * (q.z - c.z) < 0.7 + 0.35 * q.lv) v *= 0.62;
			if (!air) { /* the sea carries them along; a ditch holds them up */ if (h > 0.10 && c.k !== 2) { const e = 0.24 * dt / K.kg; this.shove(c, e * (s.u[n] + s.u[n - 1]), e * (s.v[n] + s.v[n - W])); if (c.st === 2) c.st = 1; } if (h > 0.05) v *= 0.64; const y = s.b[n] - s.b0[n]; if (y < -0.10) v *= 1 - 1.1 * Math.min(0.45, -y); }
			/* is a part of the castle within reach? */ const part = this.parts.find(p => p.hp > 0 && p.w && away(p, c.x + c.c * 0.10 * K.s - CX, c.z + c.d * 0.10 * K.s - CZ) < 0.04);
			if (part) { /* the great tower comes last: as long as anything else stands, they go for that */ let P = part; if (part.k === 'keep') { let b = 9; for (const p of this.parts) if (p.w && p.hp > 0 && p !== part) { const d = away(p, c.x - CX, c.z - CZ); if (d < b) { b = d; P = p; } } } if (c.st !== 2 || c.at !== part.i) { c.st = 2; c.at = part.i; c.t = 0; if (!c.in) { c.in = 1; this.say({ k: 'inside', c }); } } { /* a mouthful: always the same share of the castle, whatever they gnaw at */ const w = Math.max(0, this.wave), all = K.eat * (1.1 + 0.02 * w + 0.005 * w * w) * (this.vs ? 1 + Math.max(0, t - 230) / 170 : 1) / (this.tough_ * (1 + 0.15 * (this.people - 1))), v = Math.min(all - c.ate, all * dt / (c.k === 2 ? 26 : 13)); c.ate += v; this.bite(P, v * P.hard * this.tough_ / (P.w * (0.5 + 0.5 * this.age)), c.k === 2 ? 'king' : K.fly ? 'gull' : K.high ? 'drift' : 'crab'); if (c.ate > all * 0.999) { c.st = 7; c.t = 0; this.say({ k: 'sated', c, x: c.x, z: c.z }); } } continue; }
			let X = CX, Z = CZ - 0.95, wall = false; if (air || K.brk) { if (K.fly && c.z > CZ - 1) Z = CZ; } else [X, Z, wall] = this.lead(c); if (!air && this.s.way[place(c.x, c.z)] < 20) { X = CX + cl(c.x - CX, -0.8, 0.8); Z = CZ + cl(c.z - CZ, -0.7, 0.7); }
			const dx = X - c.x, dz = Z - c.z, d = Math.sqrt(dx * dx + dz * dz) + 1e-9, e = Math.min(1, dt * (K.fly ? 2.5 : 7)); c.c += (dx / d - c.c) * e; c.d += (dz / d - c.d) * e; const l = Math.sqrt(c.c * c.c + c.d * c.d) + 1e-9; c.c /= l; c.d /= l;
			if (air) { c.st = 1; c.x += c.c * v; c.z += c.d * v; continue; }
			/* what stands right before it: a wall is dug away, a thing is gnawed at, or it waits */ const fx = c.x + (wall ? dx / d : c.c) * 0.11, fz = c.z + (wall ? dz / d : c.d) * 0.11, m = at(fx, fz), up = s.b[m] - s.b0[m] > STEEP && s.b[m] - s.b[n] > 0.07, th = s.o[m] > s.b[m] + 0.05;
			if (up || th) { if (wall || K.brk || c.st === 2 || c.t > 1.5) { if (c.st !== 2) { c.st = 2; c.at = -1; c.t = 0; } if (up) { const a = this.peb.some(q => (q.x - fx) * (q.x - fx) + (q.z - fz) * (q.z - fz) < 0.03) ? 0.45 : 1; s.x.dig(ci(fx), cj(fz), 2.7 * (c.k === 2 ? 1.7 : 1), K.dig * dt * a, 0.06); } else this.gnaw(fx, fz, K.bit * dt * 6); if (c.t > 9) { c.st = 1; c.t = 0; } } else { /* it slides along */ const q = this.price(c.x + c.c * v * 3, c.z) < SHUT, o = this.price(c.x, c.z + c.d * v * 3) < SHUT; if (q) c.x += (c.c < 0 ? -1 : 1) * v * 0.7; else if (o) c.z += (c.d < 0 ? -1 : 1) * v * 0.7; } continue; }
			if (c.st === 2) { c.st = 1; c.t = 0; } c.x = cl(c.x + c.c * v, -COVE + 0.1, COVE - 0.1); c.z += c.d * v; if (c.t > 1.4) c.t = 0;
		}
		/* they do not walk through each other */ for (let i = 0; i < C.length; i++) { const a = C[i]; if (a.st > 2) continue; const A = CRAB[a.k]; for (let j = i + 1; j < C.length; j++) { const b = C[j]; if (b.st > 2) continue; const B = CRAB[b.k]; if (!!(A.fly || A.high) !== !!(B.fly || B.high)) continue; const R = 0.105 * (A.s + B.s), dx = b.x - a.x, dz = b.z - a.z, q = dx * dx + dz * dz; if (q >= R * R) continue; const d = Math.sqrt(q) + 1e-6, v = (R - d) * Math.min(0.5, dt * 5), w = A.kg / (A.kg + B.kg), ux = q > 1e-8 ? dx / d : (a.id % 2 ? 1 : -1), uz = q > 1e-8 ? dz / d : 0; this.shove(a, -ux * v * (1 - w) * 2, -uz * v * (1 - w) * 2); this.shove(b, ux * v * w * 2, uz * v * w * 2); } }
	},
	/** c is pushed along, but not into a wall */
	shove(c, x, z) { const K = CRAB[c.k], X = cl(c.x + x, -COVE + 0.1, COVE - 0.1), Z = cl(c.z + z, -5.4, CZ + 1.85); if (K.fly || K.high || this.price(X, Z) < SHUT || this.price(c.x, c.z) >= SHUT) { c.x = X; c.z = Z; } else if (this.price(X, c.z) < SHUT) c.x = X; else if (this.price(c.x, Z) < SHUT) c.z = Z; },
	/** what stands at x, z loses v of its strength; when nothing is left of it, it falls over */
	gnaw(x, z, v) { let b = 0.36, B = null; for (const q of this.items) { if (q.gone || !q.cells.length) continue; const d = (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z); if (d < b) { b = d; B = q; } } if (!B) return; B.hp -= v * (B.k === 'fence' ? 1 : 0.4) / B.lv; B.bit = this.n; if (B.hp <= 0) { B.gone = this.n; B.cells = []; this.redo(); this.slow(); this.say({ k: 'broken', it: B, x: B.x, z: B.z }); } },
	/** A blow. v: how strong, p: who gets the shells, soft: it says nothing (fire, light), el: with what: w water, s stone, l light, e lightning */
	beat(c, v, p, soft = 0, el = '') {
		if (c.st > 3 || !(v > 0)) return; const K = CRAB[c.k]; if (v >= 99 && !el) v = c.hp; else { if (el === 'e' && K.high) { c.no = this.n; return; } if (el === 'e' && c.wet > this.n) v *= 2; if (el === 'w' || el === 'e') v *= 1 - K.arm; /* wet wings do not carry, lightning finds what flies */ if (K.fly && el === 'w') v *= 2; if (K.fly && el === 'e') v *= 1.5; } /* every tower knows how much it has done */ const S = this.src_; if (S) S.dealt = (S.dealt ?? 0) + Math.min(v, c.hp); c.hp -= v; if (!soft) c.hurt = this.n; if (c.hp > 0) return; if (S) S.kills = (S.kills ?? 0) + 1;
		c.st = 5; c.t = 0; const w = p ? K.pay + (c.k === 2 ? 0 : (p.has.hunt && p.crabs % 3 === 2 ? 1 : 0) + this.any('feast')) : 0; if (p) { if (c.k === 2) { for (const q of this.p) if (q.on) { this.pay(q, w); this.gain(q, 14); } } else { this.pay(p, w); this.gain(p, 1 + 1.3 * K.pay); } p.crabs++; p.score += 20 * K.pay; } this.say({ k: 'beaten', x: c.x, z: c.z, c, p: p ? p.id : -1, v: w });
	}
};
void NX; void NZ; void D;
