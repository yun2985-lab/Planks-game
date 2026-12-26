// Who owns which piece of sand: a grid of cells. Every phone applies the same changes in the same order, so it is the same everywhere.
export const G = 512, CELL = 0.8, HALF = G * CELL / 2, RW = 192; // RW: radius of the battlefield, metres
export const Q = 16; // places are sent in sixteenths of a metre
export class Land {
	constructor() {
		this.a = new Uint8Array(G * G); /* 0 nobody, 1..8 owner + 1, 255 outside */ this.w = new Uint8Array(G * G); /* number of the last change of each cell */ this.count = new Int32Array(10); this.no = 0; this.v = 0; this.seen = new Uint8Array(G * G); this.stack = new Int32Array(G * G);
		let n = 0; for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { const x = (i + 0.5) * CELL - HALF, z = (j + 0.5) * CELL - HALF; if (x * x + z * z > RW * RW) this.a[j * G + i] = 255; else n++; } this.total = n;
	}
	clear() { for (let k = 0; k < G * G; k++) if (this.a[k] !== 255) this.a[k] = 0; this.w.fill(0); this.count.fill(0); this.no = 0; this.v++; }
	cell(x, z) { const i = Math.floor((x + HALF) / CELL), j = Math.floor((z + HALF) / CELL); return i < 0 || j < 0 || i >= G || j >= G ? -1 : j * G + i; }
	/** Whose land is this? -1: nobody's */
	at(x, z) { const k = this.cell(x, z), o = k < 0 ? 0 : this.a[k]; return o === 255 ? -1 : o - 1; }
	share(who) { return this.count[who + 1] / this.total; }
	next() { this.no = this.no % 255 + 1; this.v++; return this.no; }
	/** cell k goes to o (owner + 1) */
	set(k, o, no) { const was = this.a[k]; if (was === 255 || was === o) return 0; this.count[was]--; this.count[o]++; this.a[k] = o; this.w[k] = no; return 1; }
	disc(who, x, z, r) { const no = this.next(), i0 = Math.floor((x + HALF) / CELL), j0 = Math.floor((z + HALF) / CELL), n = Math.ceil(r / CELL), m = (r / CELL) ** 2; let c = 0; for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const a = i0 + i, b = j0 + j; if (a < 0 || b < 0 || a >= G || b >= G || i * i + j * j > m) continue; c += this.set(b * G + a, who + 1, no); } return c; }
	give(from, to) { const no = this.next(), f = from + 1; let c = 0; for (let k = 0; k < G * G; k++) if (this.a[k] === f) c += this.set(k, to < 0 ? 0 : to + 1, no); return c; }
	/** A way around a piece of land comes home: everything inside belongs to who. p: x, z, x, z ... in sixteenths of a metre. Returns how many cells were won and from whom. */
	take(who, p) {
		const o = who + 1, no = this.next(), { a, seen, stack } = this, T = []; let x0 = G, x1 = -1, z0 = G, z1 = -1; const fit = (i, j) => { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < z0) z0 = j; if (j > z1) z1 = j; };
		// the way itself, two cells thick on each side so that nothing leaks through
		const dab = (i, j) => { for (let n = -2; n <= 2; n++) for (let m = -2; m <= 2; m++) { if (m * m + n * n > 5) continue; const u = i + m, v = j + n; if (u < 1 || v < 1 || u >= G - 1 || v >= G - 1) continue; const k = v * G + u; if (a[k] === 255) continue; T.push(k); fit(u, v); } };
		for (let q = 0; q + 3 < p.length; q += 2) { const ax = p[q], az = p[q + 1], bx = p[q + 2], bz = p[q + 3], n = Math.max(1, Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(bz - az)) / (CELL * Q))); for (let s = 0; s <= n; s++) dab(Math.floor((Math.round(ax + (bx - ax) * s / n) / Q + HALF) / CELL), Math.floor((Math.round(az + (bz - az) * s / n) / Q + HALF) / CELL)); }
		for (let k = 0; k < G * G; k++) if (a[k] === o) fit(k % G, k / G | 0); if (x1 < 0) return { n: 0, from: [] };
		x0 = Math.max(0, x0 - 1); z0 = Math.max(0, z0 - 1); x1 = Math.min(G - 1, x1 + 1); z1 = Math.min(G - 1, z1 + 1); for (let j = z0; j <= z1; j++) seen.fill(0, j * G + x0, j * G + x1 + 1); for (const k of T) seen[k] = 2;
		let n = 0; const go = k => { if (seen[k] || a[k] === o) return; seen[k] = 1; stack[n++] = k; }; for (let i = x0; i <= x1; i++) { go(z0 * G + i); go(z1 * G + i); } for (let j = z0; j <= z1; j++) { go(j * G + x0); go(j * G + x1); }
		while (n) { const k = stack[--n], i = k % G, j = k / G | 0; if (i > x0) go(k - 1); if (i < x1) go(k + 1); if (j > z0) go(k - G); if (j < z1) go(k + G); }
		const from = new Array(9).fill(0); let c = 0, sx = 0, sz = 0; for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) { const k = j * G + i; if (seen[k] === 1) continue; const was = a[k]; if (this.set(k, o, no)) { c++; from[was]++; sx += i; sz += j; } }
		return { n: c, from, x: c ? (sx / c + 0.5) * CELL - HALF : 0, z: c ? (sz / c + 0.5) * CELL - HALF : 0 };
	}
	/** The nearest cell of who's land, looked for coarsely: [x, z, distance] */
	nearest(who, x, z, step = 3) { const o = who + 1; let b = 1e9, bx = 0, bz = 0; for (let j = step >> 1; j < G; j += step) for (let i = step >> 1; i < G; i += step) if (this.a[j * G + i] === o) { const u = (i + 0.5) * CELL - HALF, v = (j + 0.5) * CELL - HALF, d = (u - x) ** 2 + (v - z) ** 2; if (d < b) { b = d; bx = u; bz = v; } } return b < 1e9 ? [bx, bz, Math.sqrt(b)] : null; }
	/** A number that tells whether two phones see the same land. */
	sum() { let h = 2166136261; for (let k = 0; k < G * G; k++) { const v = this.a[k]; if (v && v !== 255) h = Math.imul(h ^ (k * 9 + v), 16777619); } return h >>> 0; }
	/** The whole grid in short: how many of the same follow each other. */
	pack() { const L = []; let c = this.a[0], n = 0; for (let k = 0; k < G * G; k++) { if (this.a[k] === c && n < 60000) n++; else { L.push(c, n); c = this.a[k]; n = 1; } } L.push(c, n); return L; }
	unpack(L) { const no = this.next(); let k = 0; for (let q = 0; q + 1 < L.length; q += 2) for (let n = L[q + 1]; n > 0 && k < G * G; n--, k++) if (L[q] !== 255) this.set(k, L[q], no); }
}
