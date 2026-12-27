// The laws of the game: who builds what, which waves come, how the castle fares. Only + - * / and roots are used, so the same orders give the same sea on every phone.
export const NX = 144, NZ = 192, D = 0.0625, W = NX + 2, X0 = -4.5, Z0 = -8, TPS = 90, STEP = 1 / TPS, N = 8, CX = 0, CZ = 1.65;
export const TOOL = { pile: 0, dig: 1, pat: 2 }, COST = [3, 4, 2, 5], ITEMS = ['돌', '나무판', '양동이 탑', '성 고치기'], FULL = 0.10, WAVES = 10, LEAST = 0.25; // LEAST: with less of the castle left the game is lost; FULL: cubic metres of sand in a bucket
const cl = (x, a, b) => x < a ? a : x > b ? b : x, ci = x => (x - X0) / D + 0.5, cj = z => (z - Z0) / D + 0.5, at = (x, z) => cl(Math.floor(cj(z) + 0.5), 1, NZ) * W + cl(Math.floor(ci(x) + 0.5), 1, NX);
/** chance that can be written down and taken up again: rng(seed), its state by at() */
export const rng = s => { const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.at = v => v === undefined ? s : (s = v); return f; };
const hash = (i, j, s) => { let h = Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) + Math.imul(s | 0, 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }, smooth = t => t * t * (3 - 2 * t), noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = smooth(x - i), b = smooth(y - j); return (hash(i, j, s) * (1 - a) + hash(i + 1, j, s) * a) * (1 - b) + (hash(i, j + 1, s) * (1 - a) + hash(i + 1, j + 1, s) * a) * b; };
/** The beach before anybody has touched it. */
export const beach = (x, z, s) => { let y = z < -1.5 ? -0.02 + (z + 1.5) * 0.062 : z < 1.4 ? -0.02 + (z + 1.5) * 0.074 : z < 2.6 ? 0.1946 + (z - 1.4) * 0.052 : 0.257 + (z - 2.6) * 0.125; const up = cl((z + 3) / 3, 0, 1); y += (noise(x * 0.42 + 9, z * 0.20, s) - 0.5) * 0.050 * up + (noise(x * 1.1, z * 0.8, s + 1) - 0.5) * 0.022 * up + (noise(x * 0.5, z * 0.5, s + 3) - 0.5) * 0.05 * (1 - up); return y; };
/** Parts of the castle: round ones (r) and walls (from, to, thickness); H: height, w: share of the whole. */
export const PARTS = [
	{ k: 'keep', x: 0, z: 0.02, r: 0.40, H: 1.45, w: 0.30, hard: 1.9 }, { k: 'tower', x: -0.82, z: -0.70, r: 0.25, H: 0.98, w: 0.11, hard: 1.1 }, { k: 'tower', x: 0.82, z: -0.70, r: 0.25, H: 0.98, w: 0.11, hard: 1.1 }, { k: 'tower', x: -0.82, z: 0.72, r: 0.25, H: 0.98, w: 0.10, hard: 1.1 }, { k: 'tower', x: 0.82, z: 0.72, r: 0.25, H: 0.98, w: 0.10, hard: 1.1 },
	{ k: 'wall', x: 0, z: -0.70, x1: -0.60, x2: 0.60, t: 0.20, H: 0.56, w: 0.08, hard: 0.85 }, { k: 'wall', x: -0.82, z: 0.01, z1: -0.48, z2: 0.50, t: 0.20, H: 0.56, w: 0.06, hard: 0.85 }, { k: 'wall', x: 0.82, z: 0.01, z1: -0.48, z2: 0.50, t: 0.20, H: 0.56, w: 0.06, hard: 0.85 }, { k: 'gate', x: 0, z: 0.72, x1: -0.60, x2: 0.60, t: 0.22, H: 0.64, w: 0.08, hard: 0.9 }];
/** How far x, z (from the castle's middle) lies outside a part; below 0: inside */
export const away = (p, x, z) => { if (p.r) return Math.sqrt((x - p.x) * (x - p.x) + (z - p.z) * (z - p.z)) - p.r; const a = p.x1 !== undefined ? Math.max(p.x1 - x, x - p.x2) : Math.abs(x - p.x) - p.t / 2, b = p.z1 !== undefined ? Math.max(p.z1 - z, z - p.z2) : Math.abs(z - p.z) - p.t / 2, u = Math.max(a, 0), v = Math.max(b, 0); return u || v ? Math.sqrt(u * u + v * v) : Math.max(a, b); };
/** A hump that comes and goes; t / w */
const hump = q => { q = 1 + q * q; return 1 / (q * q); };
const KIND = { small: '잔잔한 파도', plain: '보통 파도', twin: '연달아 두 번', left: '왼쪽에서', right: '오른쪽에서', swell: '길고 큰 너울', three: '연달아 세 번', cross: '양쪽에서', king: '왕파도' };
export const KINDS = KIND;

export async function loadSea(url) { const b = typeof url === 'string' ? await (await fetch(url)).arrayBuffer() : url, M = await WebAssembly.compile(b); return () => { const x = new WebAssembly.Instance(M).exports, B = x.memory.buffer, F = (i) => new Float32Array(B, x.field(i), W * (NZ + 2)); return { x, b0: F(0), b: F(1), o: F(2), h: F(3), u: F(4), v: F(5), s: F(6), m: F(7), k: F(8), r: F(9), f: F(10), hit: F(11), sp: F(12), Z: F(13), e: F(14), P: F(15), Q: F(16), in: new Float32Array(B, x.shore(), W), half: new Uint16Array(B, x.halves(), NX * NZ * 8) }; }; }

export class Game {
	/** o: { sea: from loadSea, seed, humans, bots, me, level } */
	constructor({ sea, seed = 1, humans = 1, bots = 0, me = 0, level = 1 }) {
		const s = this.s = sea(), r = this.r = rng(seed); this.rs = r.at; Object.assign(this, { seed, humans, me, level, n: 0, upTo: Infinity, events: [], q: [], done: false, won: false, quiet: false, tide: -0.04, wave: -1, items: [], shells: [], crabs: [], no: 0, hp: 1, people: humans + bots });
		const S = seed % 9973; for (let j = 0; j < NZ + 2; j++) for (let i = 0; i < W; i++) { const x = X0 + (i - 0.5) * D, z = Z0 + (j - 0.5) * D, n = j * W + i; let y = beach(x, z, S); const d = Math.sqrt((x - CX) * (x - CX) + (z - CZ) * (z - CZ) * 1.1), q = smooth(cl((1.75 - d) / 0.55, 0, 1)); y += 0.10 * q; s.b0[n] = s.b[n] = y; s.o[n] = -9; s.h[n] = Math.max(0, this.tide - y); const dry = smooth(cl((y - 0.02) / 0.16, 0, 1)); s.k[n] = 0.86 - 0.24 * dry; s.m[n] = y < 0.02 ? 1 : 0.62 - 0.52 * dry; s.r[n] = 0.08 + 0.80 * dry; }
		this.parts = PARTS.map((p, i) => ({ ...p, i, hp: 1, base: 0, ring: [], in: [], wet: -9, hurt: 0 })); for (const p of this.parts) { const L = []; for (let j = 1; j <= NZ; j++) for (let i = 1; i <= NX; i++) { const x = X0 + (i - 0.5) * D - CX, z = Z0 + (j - 0.5) * D - CZ; if (Math.abs(x) > 1.4 || Math.abs(z) > 1.4) continue; const d = away(p, x, z); if (d < 0.02) p.in.push(j * W + i); else if (d < 0.085) L.push(j * W + i); } let y = 0; for (const n of p.in) y += s.b[n]; p.base = y / p.in.length; p.ring = L; } for (const p of this.parts) p.ring = p.ring.filter(n => !this.parts.some(q => q !== p && q.in.includes(n))); this.stand();
		this.p = Array.from({ length: N }, (_, i) => ({ id: i, on: i < humans + bots, human: i < humans, x: CX + (i % 4 - 1.5) * 0.9, z: CZ - 1.6 - 0.5 * (i >> 2), tx: 0, tz: 0, t: 0, act: false, sand: FULL, shells: 4, found: 0, score: 0, built: 0, crabs: 0, busy: 0, low: 0, ai: null })); for (const p of this.p) { p.tx = p.x; p.tz = p.z; }
		this.plan(); this.lay();
	}
	say(e) { if (!this.quiet) this.events.push(e); }
	get t() { return this.n * STEP; }
	/** the cell at x, z */
	at(x, z) { return at(x, z); }
	/** Which waves come when, how high. The more people and the later the day, the stronger. */
	plan() {
		const r = this.r, K = ['small', 'plain', 'twin', r() < 0.5 ? 'left' : 'right', 'swell', 'plain', r() < 0.5 ? 'left' : 'right', 'three', 'cross', 'king'], H = [0.140, 0.175, 0.160, 0.205, 0.190, 0.240, 0.245, 0.200, 0.240, 0.320], f = (1 + 0.050 * (this.people - 1)) * (0.92 + 0.08 * this.level); let t = 12.5; this.W = K.map((k, i) => { const w = { k, H: H[i] * f, t, w: k === 'swell' ? 1.7 : k === 'king' ? 1.45 : 0.80 + 0.04 * i, a: k === 'left' ? 1 : k === 'right' ? -1 : 0, s: r() * 1000 | 0 }; w.hit = t + 5.2; t += (k === 'three' ? 20 : k === 'twin' || k === 'swell' ? 18.5 : 17) - 0.25 * i; return w; }); this.end = this.W.at(-1).hit + 15; this.high = 0.085 + 0.010 * (this.people - 1) + 0.018 * (this.level - 1);
	}
	lay() { const w = this.W; this.K = w.flatMap(q => { const L = []; if (q.k === 'twin') L.push([q.t, 1], [q.t + 3.1, 1.08]); else if (q.k === 'three') L.push([q.t, 0.95], [q.t + 2.9, 1], [q.t + 5.8, 1.12]); else L.push([q.t, 1]); return L.map(([t, f]) => ({ t, H: q.H * f, w: q.w, a: q.a, s: q.s, k: q.k })); }); }
	/** What the sea does at its outer border, x across */
	sea(t) {
		const s = this.s, I = s.in, q = t + 3; for (let i = 0; i < W; i++) { const x = X0 + (i - 0.5) * D, a = q * 0.27 + x * 0.03, b = q * 0.41 + 0.3 - x * 0.045, tri = v => { v -= Math.floor(v); v = v < 0.5 ? v * 2 : 2 - v * 2; return smooth(v) * 2 - 1; }; I[i] = tri(a) * 0.017 + tri(b) * 0.010; }
		for (const w of this.K) { if (t < w.t - 7 || t > w.t + 9) continue; for (let i = 0; i < W; i++) { const x = X0 + (i - 0.5) * D, n = noise(x * 0.45 + 50, w.s * 0.37, w.s), f = 0.80 + 0.40 * n; let v; if (w.k === 'cross') v = 0.80 * (hump((t - w.t - (x + 4.5) * 0.24) / w.w) + hump((t - w.t - (4.5 - x) * 0.24) / w.w)); else v = hump((t - w.t - (w.a * x + 0) * 0.27 - (n - 0.5) * 0.35) / w.w) * (w.a ? 1.10 - 0.055 * w.a * x : 1); I[i] += w.H * f * v; } }
	}
	/** The castle's parts stand in the water's way. */
	stand() { const o = this.s.o; for (const p of this.parts) if (p.hp > 0) { const y = p.base + p.H * (0.30 + 0.70 * p.hp); for (const n of p.in) o[n] = Math.max(o[n], y); } }

	// ---------- one ninetieth of a second
	step() {
		if (this.n >= this.upTo) return false; while (this.q.length && this.q[0].n <= this.n) this.act(this.q.shift()); const s = this.s, n = this.n++, t = this.t; if (this.done && !this.won && t > this.fell + 14) return true;
		if (n % 3 === 0) { const f = cl(t / this.W.at(-1).t, 0, 1), end = this.won ? cl((t - this.end) / 12, 0, 1) : 0; this.tide = -0.04 + (this.high + 0.04) * f - end * 0.20; s.x.setTide(this.tide); this.sea(t); } s.x.water(STEP);
		if (n % 3 === 0) { s.x.sand(3 * STEP); for (const p of this.p) if (p.on) this.work(p, 3 * STEP); if (n % 9 === 0) this.harm(9 * STEP); this.life(3 * STEP, t); while (this.wave + 1 < this.W.length && t > this.W[this.wave + 1].t - 1.2) { this.wave++; this.say({ k: 'wave', i: this.wave, w: this.W[this.wave] }); } if (!this.done && t > this.end) { this.done = this.won = true; this.say({ k: 'over', won: true }); } }
		return true;
	}
	/** An order: b: where a shovel goes and what it does; i: something is set down */
	act(m) {
		const p = this.p[m.p]; if (!p || m.k !== 'gone' && !Number.isFinite(m.x + m.z)) return; if (m.k === 'b') { p.tx = cl(m.x / 100, X0 + 0.2, X0 + 8.8); p.tz = cl(m.z / 100, -5.5, 3.9); p.t = m.t; if (m.on && !p.act) { p.x = p.tx; p.z = p.tz; this.tap(p); } p.act = !!m.on; } else if (m.k === 'i') this.place(p, m.i, cl(m.x / 100, X0 + 0.3, X0 + 8.7), cl(m.z / 100, -4.5, 3.7), m.a | 0); else if (m.k === 'gone') { p.on = false; p.act = false; }
	}
	tap(p) { for (const c of this.crabs) if (c.st < 3 && (c.x - p.x) * (c.x - p.x) + (c.z - p.z) * (c.z - p.z) < 0.20) { c.st = 3; p.shells = Math.min(30, p.shells + 1); p.found++; p.crabs++; p.score += 25; this.say({ k: 'shoo', p: p.id, x: c.x, z: c.z }); return; } }
	work(p, dt) {
		const s = this.s.x; p.sand = Math.min(FULL, p.sand + dt * 0.0065); const dx = p.tx - p.x, dz = p.tz - p.z, d = Math.sqrt(dx * dx + dz * dz), v = Math.min(d, 4.2 * dt * (1 + d)); if (d > 1e-6) { p.x += dx / d * v; p.z += dz / d * v; } p.busy = 0; if (!p.act || this.done && !this.won) return;
		for (let i = this.shells.length; i--;) { const q = this.shells[i]; if ((q.x - p.x) * (q.x - p.x) + (q.z - p.z) * (q.z - p.z) < 0.10) { this.shells.splice(i, 1); p.shells = Math.min(30, p.shells + q.v); p.found += q.v; p.score += 6 * q.v; this.say({ k: 'shell', p: p.id, x: q.x, z: q.z, v: q.v }); } }
		const i = ci(p.x), j = cj(p.z), x = p.x - CX, z = p.z - CZ; if (p.t === 0) { // onto the castle: mend it, elsewhere: a heap
			const near = this.parts.filter(q => q.hp > 0 && q.hp < 1 && away(q, x, z) < 0.13).sort((a, b) => a.hp - b.hp)[0]; if (near) { if (this.s.h[near.ring[0] ?? 0] < 0.05 && p.sand > 0.001) { const a = Math.min(p.sand, 0.034 * dt); p.sand -= a; near.hp = Math.min(1, near.hp + a * 2.1 / near.hard); p.score += a * 1400; p.busy = 1; p.built += a; } return; }
			if (p.sand < 0.0040) { const a = s.dig(i, j - 7.6, 3.0, 0.019 * dt, 0.26); p.sand += a * 1.05; p.low = 1; } else if (p.sand > 0.02) p.low = 0;
			if (p.sand > 0.0006) { const a = s.pile(i, j, 3.5, Math.min(p.sand, (p.low ? 0.024 : 0.040) * dt), 0.52); p.sand -= a; p.built += a; p.score += a * 1000; p.busy = a > 0 ? 1 : 0; } }
		else if (p.t === 1) { if (p.sand < FULL - 0.0004) { const a = s.dig(i, j, 3.3, 0.054 * dt, 0.36); p.sand = Math.min(FULL, p.sand + a * 1.05); p.score += a * 250; p.busy = a > 0 ? 1 : 0; } else p.busy = 0; }
		else { const a = s.pat(i, j, 3.6, dt * 3.4); p.score += a * 0.22; p.busy = 1; }
	}
	place(p, i, x, z, a) {
		if (!(COST[i] <= p.shells) || this.done) return; const s = this.s, n0 = at(x, z), y0 = s.b[n0]; if (i === 3) { let u = 0; for (const q of this.parts) if (q.hp > 0 && q.hp < 1) { q.hp = Math.min(1, q.hp + 0.22); u++; } if (!u) return; p.shells -= COST[i]; p.score += 60; this.say({ k: 'heal', p: p.id }); this.redo(); return; }
		if (this.parts.some(q => q.hp > 0 && away(q, x - CX, z - CZ) < (i === 1 ? 0.10 : 0.24)) || this.items.some(q => !q.gone && q.i !== 1 && i !== 1 && (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z) < 0.06)) return; p.shells -= COST[i]; p.score += 20 * COST[i]; const it = { id: this.no++, i, x, z, a: ((a % 16) + 16) % 16, y: y0, p: p.id, hp: 1, t: this.n, cells: [] };
		if (i === 2) { for (let j = 1; j <= NZ; j++) for (let k = 1; k <= NX; k++) { const u = X0 + (k - 0.5) * D - x, v = Z0 + (j - 0.5) * D - z, d = Math.sqrt(u * u + v * v); if (d > 0.30) continue; const n = j * W + k, q = smooth(cl((0.265 - d) / 0.09, 0, 1)); if (q <= 0) continue; s.b[n] = Math.max(s.b[n], y0 + 0.50 * q); s.k[n] = Math.max(s.k[n], q); s.m[n] = 0.5; s.r[n] = 0.12; } p.built += 0.07; }
		else if (i === 0) { for (let j = 1; j <= NZ; j++) for (let k = 1; k <= NX; k++) { const u = X0 + (k - 0.5) * D - x, v = Z0 + (j - 0.5) * D - z, d = (u * u + v * v) / 0.0484; if (d < 1) it.cells.push([j * W + k, 0.36 * Math.sqrt(1 - d * d)]); } }
		else { const c = COS[it.a], q = COS[(it.a + 12) % 16], L = 0.52; for (let e = -L; e <= L; e += 0.02) for (const f of [-0.022, 0.022]) { const n = at(x + c * e - q * f, z + q * e + c * f); if (!it.cells.some(z => z[0] === n)) it.cells.push([n, 0.46]); } }
		this.items.push(it); this.redo(); this.say({ k: 'place', it, p: p.id });
	}
	/** What stands in the water's way is written down anew. */
	redo() { const o = this.s.o, b = this.s.b; o.fill(-9); this.stand(); for (const q of this.items) if (!q.gone) for (const [n, y] of q.cells) o[n] = Math.max(o[n], q.y + y); void b; }
	/** Water at the foot of the castle eats it; planks give way under heavy water. */
	harm(dt) {
		const s = this.s; let all = 0, ch = false, lost = false; for (const p of this.parts) { if (p.hp > 0) { let q = 0, w = -9; for (const n of p.ring) { const h = s.h[n]; if (h > 0.012) { q += Math.min(h, 0.26) * (0.12 + 2.7 * Math.min(s.sp[n], 1)); w = Math.max(w, s.e[n]); } } q = q / p.ring.length; if (w > p.wet) p.wet = Math.min(w + 0.05, p.base + p.H); if (q > 0 && !(this.done && this.won)) { const a = q * dt * 0.88 / p.hard; p.hp -= a; p.hurt = 1; ch = true; if (p.hp <= 0) { p.hp = 0; const v = p.H * 0.16; for (const n of p.in) { s.b[n] = Math.max(s.b[n], p.base + v); s.k[n] = 0.2; s.m[n] = 0.8; s.r[n] = 1; } this.say({ k: 'part', i: p.i, x: CX + p.x, z: CZ + p.z }); if (p.k === 'keep') lost = true; } } } p.hurt = Math.max(0, p.hurt - dt); all += p.w * p.hp; } this.hp = all; if ((lost || all < LEAST) && !this.done) { this.done = true; this.fell = this.t; this.say({ k: 'over', won: false }); }
		for (const q of this.items) if (q.i === 1 && !q.gone) { let f = 0; for (const [n] of q.cells) { const a = Math.max(s.h[n + W], s.h[n - W], s.h[n + 1], s.h[n - 1]), v = Math.max(s.sp[n + W], s.sp[n - W], s.sp[n + 1], s.sp[n - 1]); f += a * (0.25 + v); } q.hp -= f / q.cells.length * dt * 0.42; if (q.hp <= 0) { q.gone = this.n; ch = true; this.say({ k: 'snap', it: q }); } } if (ch) this.redo();
	}
	/** Shells the sea leaves behind, crabs that dig in the walls. */
	life(dt, t) {
		const s = this.s, r = this.r; for (let i = 0; i < this.W.length; i++) { const w = this.W[i]; if (w.h0 === undefined && t > w.t - 1) w.h0 = this.hp; if (!w.left && t > w.hit + 3.6) { w.left = true; if (this.hp > w.h0 - 0.003 && !this.done) { for (const p of this.p) if (p.on) { p.shells = Math.min(30, p.shells + 2); p.score += 40; } this.say({ k: 'kept', i }); } const m = 4 + Math.round(this.people * 1.4) + (i > 4 ? 1 : 0); for (let q = 0; q < m; q++) for (let c = 0; c < 9; c++) { const x = X0 + 0.7 + r() * 7.6, z = -1.7 + r() * 2.5, n = at(x, z); if (s.h[n] > 0.05 || s.b[n] - s.b0[n] > 0.12 || Math.abs(x) < 1.2 && z > 0.7) continue; const v = r(); this.shells.push({ id: this.no++, x, z, v: v < 0.72 ? 1 : v < 0.93 ? 2 : 4, a: r(), t }); break; } } if (!w.crab && i >= 2 && t > w.hit + 4.5 && (i === 2 || i === 5 || i === 6 || i === 8)) { w.crab = true; const m = 1 + (i > 4 ? 1 : 0) + Math.floor(this.people / 3); for (let q = 0; q < m; q++) this.crabs.push({ id: this.no++, x: X0 + 1 + r() * 7, z: -2.4, tx: 0, tz: 0, st: 0, t: 0, dug: 0, c: 1, d: 0 }); } }
		for (let i = this.shells.length; i--;) { const q = this.shells[i]; if (t - q.t > 1.5 && s.h[at(q.x, q.z)] > 0.05) { this.shells.splice(i, 1); this.say({ k: 'lost', x: q.x, z: q.z }); } }
		for (let i = this.crabs.length; i--;) { const c = this.crabs[i]; c.t += dt; if (c.st === 0) { let b = -1, X = CX, Z = CZ - 1.0; for (let q = 0; q < 26; q++) { const x = c.x + (r() - 0.5) * 4, z = -0.6 + r() * 2.6, n = at(x, z), y = s.b[n] - s.b0[n]; if (y > b && s.o[n] < s.b[n]) { b = y; X = x; Z = z; } } c.tx = X; c.tz = Z; c.st = 1; } if (c.st === 3) { c.tz = -5; c.tx = c.x; } const x = c.tx - c.x, z = c.tz - c.z, d = Math.sqrt(x * x + z * z) + 1e-9, v = (c.st === 3 ? 1.5 : 0.42) * dt; if (c.st === 1 || c.st === 3) { c.x += x / d * Math.min(d, v); c.z += z / d * Math.min(d, v); c.c = x / d; c.d = z / d; if (c.st === 1 && d < 0.06) { c.st = 2; c.t = 0; } } if (c.st === 2) { const a = s.x.dig(ci(c.x), cj(c.z), 2.6, 0.0052 * dt, 0.10); c.dug += a; if (c.t > 7 || a <= 0) { c.st = c.dug > 0.045 ? 3 : 0; } } if (c.st === 3 && (c.z < -2.6 || s.h[at(c.x, c.z)] > 0.25)) this.crabs.splice(i, 1); }
	}
	/** 1 to 3 stars for what is left of the castle */
	get stars() { return !this.won ? 0 : this.hp >= 0.80 ? 3 : this.hp >= 0.50 ? 2 : 1; }
	/** The whole state, to be sent to a phone that has gone astray. */
	save() { const s = this.s, F = ['b0', 'b', 'o', 'h', 'u', 'v', 's', 'm', 'k', 'r', 'f', 'hit', 'sp', 'P', 'Q'], a = new Float32Array(F.length * s.b.length); F.forEach((k, i) => a.set(s[k], i * s.b.length)); const { n, tide, wave, items, shells, crabs, no, hp, done, won, fell, high, end } = this; return { a: a.buffer, j: JSON.stringify({ n, tide, wave, items, shells, crabs, no, hp, done, won, fell, high, end, r: this.rs?.(), p: this.p.map(({ ai, ...q }) => (void ai, q)), parts: this.parts.map(({ hp, wet, hurt }) => ({ hp, wet, hurt })), W: this.W, K: this.K }) }; }
	load({ a, j }) { const s = this.s, F = ['b0', 'b', 'o', 'h', 'u', 'v', 's', 'm', 'k', 'r', 'f', 'hit', 'sp', 'P', 'Q'], q = new Float32Array(a), o = JSON.parse(j), L = s.b.length; if (q.length !== F.length * L) return; F.forEach((k, i) => s[k].set(q.subarray(i * L, (i + 1) * L))); const { p, parts, r, ...rest } = o; Object.assign(this, rest); if (r !== undefined) this.rs(r); p.forEach((v, i) => Object.assign(this.p[i], v)); parts.forEach((v, i) => Object.assign(this.parts[i], v)); this.q = this.q.filter(m => m.n >= this.n); s.x.setTide(this.tide); this.redo(); }
	/** One number for everything, to see whether two phones still agree. */
	sum() { let h = this.s.x.sum() >>> 0; const a = v => { h = Math.imul(h ^ Math.floor(v * 4096), 16777619) >>> 0; }; for (const p of this.p) { a(p.x); a(p.z); a(p.sand); a(p.shells); } for (const p of this.parts) a(p.hp); a(this.items.length); a(this.shells.length); for (const c of this.crabs) a(c.x + c.z); return h; }
	get order() { return this.p.filter(p => p.on || p.score > 0).sort((a, b) => b.score - a.score || a.id - b.id); }
}
/** cosines of sixteenths of a full turn, written out so that they are the same everywhere */
export const COS = [1, 0.9238795325112867, 0.7071067811865476, 0.3826834323650898, 0, -0.3826834323650898, -0.7071067811865476, -0.9238795325112867, -1, -0.9238795325112867, -0.7071067811865476, -0.3826834323650898, 0, 0.3826834323650898, 0.7071067811865476, 0.9238795325112867];
export { ci, cj, at };
