import * as D from './dmath.js';
// Runtime for the compiled simulation: Godot-compatible vectors, RNG and helpers.
const fr = Math.fround;
class Vec {
	constructor(x, y) { this.x = fr(x); this.y = fr(y); }
	add(o) { return new Vec(this.x + o.x, this.y + o.y); }
	sub(o) { return new Vec(this.x - o.x, this.y - o.y); }
	mul(k) { return typeof k === 'number' ? new Vec(this.x * k, this.y * k) : new Vec(this.x * k.x, this.y * k.y); }
	div(k) { return new Vec(this.x / k, this.y / k); }
	neg() { return new Vec(-this.x, -this.y); }
	dot(o) { return fr(this.x * o.x + this.y * o.y); }
	cross(o) { return fr(this.x * o.y - this.y * o.x); }
	length() { return fr(Math.sqrt(this.x * this.x + this.y * this.y)); }
	length_squared() { return fr(this.x * this.x + this.y * this.y); }
	normalized() { const l = this.length(); return l === 0 ? new Vec(0, 0) : new Vec(this.x / l, this.y / l); }
	rotated(a) { const s = D.sin(a), c = D.cos(a); return new Vec(this.x * c - this.y * s, this.x * s + this.y * c); }
	angle() { return D.atan2(this.y, this.x); }
	distance_to(o) { return D.hypot(this.x - o.x, this.y - o.y); }
	lerp(o, k) { return new Vec(this.x + (o.x - this.x) * k, this.y + (o.y - this.y) * k); }
	clamp(a, b) { return new Vec(clampf(this.x, a.x, b.x), clampf(this.y, a.y, b.y)); }
	limit_length(m) { const l = this.length(); return l > m && l > 0 ? this.mul(m / l) : this; }
	is_zero_approx() { return Math.abs(this.x) < 1e-5 && Math.abs(this.y) < 1e-5; }
}
const V = (x, y) => new Vec(x, y);
V.ZERO = () => new Vec(0, 0); V.LEFT = () => new Vec(-1, 0); V.RIGHT = () => new Vec(1, 0);
V.UP = () => new Vec(0, -1); V.DOWN = () => new Vec(0, 1); V.from_angle = a => new Vec(D.cos(a), D.sin(a));
class VecI { constructor(x, y) { this.x = x | 0; this.y = y | 0; } add(o) { return new VecI(this.x + o.x, this.y + o.y); } toString() { return this.x + ',' + this.y; } }
class Color { constructor(r, g, b, a = 1) { this.r = r; this.g = g; this.b = b; this.a = a; } }
const C = (r, g, b, a) => new Color(r, g, b, a); C.WHITE = new Color(1, 1, 1);
const clampf = (x, a, b) => x < a ? a : x > b ? b : x;
const M64 = (1n << 64n) - 1n, MUL = 6364136223846793005n, INC = ((1442695040888963407n << 1n) | 1n) & M64;
class RNG { // PCG32, same stream as Godot's RandomNumberGenerator
	constructor() { this.seed = 0; }
	set seed(v) { this.state = 0n; this.next(); this.state = (this.state + BigInt.asUintN(64, BigInt(v))) & M64; this.next(); }
	next() {
		const o = this.state; this.state = (o * MUL + INC) & M64;
		const x = Number((((o >> 18n) ^ o) >> 27n) & 0xffffffffn), r = Number(o >> 59n);
		return ((x >>> r) | (x << ((-r) & 31))) >>> 0;
	}
	randf() { const e = this.next(); if (e === 0) return 0; return fr((((this.next() | 0x80000001) >>> 0)) ) * 2 ** (-32 - Math.clz32(e)); }
	randf_range(a, b) { return fr(this.randf() * (b - a) + a); }
	randi_range(a, b) {
		if (a === b) return a;
		const n = Math.abs(b - a) + 1, th = (4294967296 - n) % n; let r;
		do r = this.next(); while (r < th);
		return Math.min(a, b) + r % n;
	}
}
const isObj = o => o !== null && typeof o === 'object';
export const $ = {
	mods: {}, TAU: Math.PI * 2, V, VI: (x, y) => new VecI(x, y), C, C8: (r, g, b) => new Color(r / 255, g / 255, b / 255), RNG, clampf, clampi: clampf,
	XF: a => ({ xform: v => v.rotated(a) }),
	Color: Object.assign(Color, {
		from_hsv(h, s, v) { const f = n => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return new Color(f(5), f(3), f(1)); },
		from_string: () => C.WHITE }),
	t: v => v !== null && v !== undefined && v !== false && v !== 0 && v !== '' && !(Array.isArray(v) && !v.length),
	get(o, k, d = null) { const v = o[k]; return v === undefined ? d : v; },
	has(o, k) { return Array.isArray(o) ? o.includes(k) : o[k] !== undefined; },
	size: o => Array.isArray(o) ? o.length : Object.keys(o).length,
	empty: o => { if (Array.isArray(o)) return !o.length; for (const _ in o) return false; return true; },
	clear(o) { if (Array.isArray(o)) o.length = 0; else for (const k in o) delete o[k]; },
	resize(a, n) { const s = a.length; a.length = n; for (let i = s; i < n; i++) a[i] = 0; },
	dup: o => Array.isArray(o) ? o.slice() : { ...o },
	sortc(a, f) { a.sort((x, y) => f(x, y) ? -1 : f(y, x) ? 1 : 0); },
	veq: (a, b) => a.x === b.x && a.y === b.y,
	xor: (a, b) => BigInt(a) ^ BigInt(b),
	fmt(s, a) { a = Array.isArray(a) ? a : [a]; let i = 0; return s.replace(/%(%|s|d|\.(\d)f)/g, (m, c, n) => c === '%' ? '%' : c === 'd' ? Math.trunc(a[i++]) : n ? a[i++].toFixed(n) : a[i++]); },
	round: x => x < 0 ? -Math.round(-x) : Math.round(x),
	lerpf: (a, b, t) => a + (b - a) * t,
	smoothstep(a, b, x) { const t = clampf((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); },
	posmod: (a, b) => ((a % b) + b) % b, fposmod: (a, b) => { const v = a % b; return v < 0 ? v + b : v; }, fmod: (a, b) => a % b,
	angle_difference(a, b) { const d = (b - a) % $.TAU; return (2 * d) % $.TAU - d; },
	is_finite: Number.isFinite,
	Geometry2D: {
		get_closest_point_to_segment(p, a, b) { const n = b.sub(a), l = n.length_squared(); if (l < 1e-20) return a; const d = p.sub(a).dot(n) / l; return d <= 0 ? a : d >= 1 ? b : a.add(n.mul(d)); },
		is_point_in_polygon(p, g) { let c = false; for (let i = 0, j = g.length - 1; i < g.length; j = i++) if ((g[i].y > p.y) !== (g[j].y > p.y) && p.x < (g[j].x - g[i].x) * (p.y - g[i].y) / (g[j].y - g[i].y) + g[i].x) c = !c; return c; },
		segment_intersects_segment(a, b, c, d) { const r = b.sub(a), s = d.sub(c), k = r.cross(s); if (Math.abs(k) < 1e-9) return null; const q = c.sub(a), t = q.cross(s) / k, u = q.cross(r) / k; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? a.add(r.mul(t)) : null; },
	},
};
