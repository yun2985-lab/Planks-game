// The worms' bodies as numbers for the drawing: one row for each worm, a point every ring; rows 8 to 15 hold those that are breaking up.
import * as THREE from 'three';
import { dune, sst } from './dunes.js';
import { thick } from './worms.js';
export const COLS = 128, RING = 1.62, ROWS = 16;
const o = [0, 0, 0], q = [0, 0, 0], cl = (x, a, b) => x < a ? a : x > b ? b : x;
/** How thick the body is, s metres behind the tip of the head. */
export const girth = (s, len, R) => s > len || s < 0 ? 0 : R * (0.60 + 0.40 * sst(-0.5, 6.0, s)) * Math.min(1, Math.pow(Math.max(0, len - s) / 15, 0.62) + 0.02);
export class Bodies {
	constructor() { this.d = new Float32Array(COLS * ROWS * 4); this.tex = new THREE.DataTexture(this.d, COLS, ROWS, THREE.RGBAFormat, THREE.FloatType); this.n = new Int32Array(ROWS); this.gone = new Float32Array(8).fill(-1); this.head = Array.from({ length: 8 }, () => ({ x: 0, y: 0, z: 0, h: 0, r: 2, off: 0, lift: 0 })); this.I = Array.from({ length: ROWS }, () => new THREE.Vector4(0, 0, 0, 0)); /* breaking up (seconds), light, wave (place), its strength */ }
	/** a: how far between the last two steps */
	update(g, a, dt) {
		const { d, n, head } = this; for (const w of g.w) {
			const i = w.id, H = head[i]; if (!w.alive) { if (n[i] !== 0 || d[i * COLS * 4 + 7] > 0) d.fill(0, i * COLS * 4, (i + 1) * COLS * 4); n[i] = 0; continue; } const R = thick(w.len), off = Math.max(0, (1 - a) * (w.S - (w.S0 ?? w.S))), m = Math.min(COLS - 3, Math.ceil(w.len / RING) + 1); n[i] = m;
			let y0 = 0; for (let k = -1; k < m + 2; k++) { const s = k * RING; g.at(w, Math.max(0, s) + off, o); if (k < 0) { o[0] += Math.sin(w.h) * RING; o[2] -= Math.cos(w.h) * RING; } const r = girth(Math.max(0, s), w.len, R), y = o[1] + r * 0.50 + (dune(o[0], o[2]) * 2 + dune(o[0] + 2, o[2]) + dune(o[0] - 2, o[2]) + dune(o[0], o[2] + 2) + dune(o[0], o[2] - 2)) / 6, e = (i * COLS + k + 1) * 4; d[e] = o[0]; d[e + 1] = y; d[e + 2] = o[2]; d[e + 3] = r; if (k === 0) { H.x = o[0]; H.y = y; H.z = o[2]; H.lift = o[1]; H.r = R; H.off = off; } if (k === 2) { q[0] = o[0]; q[1] = y; q[2] = o[2]; } y0 = y; }
			// the head rears a little and sways
			for (let k = 0; k < 6; k++) { const e = (i * COLS + k) * 4, f = 1 - k / 6; d[e + 1] += R * 0.34 * f * f; } H.y += R * 0.24; H.h = w.h; void y0; void q;
		}
		for (let i = 0; i < 8; i++) { const I = this.I[i + 8]; if (this.gone[i] >= 0) { this.gone[i] += dt; I.x = this.gone[i]; if (this.gone[i] > 4.2) { this.gone[i] = -1; n[i + 8] = 0; } } const J = this.I[i]; if (J.w > 0) { J.z += dt * 95; J.w = J.z > 230 ? 0 : J.w; } J.y += (0 - J.y) * Math.min(1, dt * 2.2); }
		this.tex.needsUpdate = true;
	}
	/** Worm i dies: its body stays behind and breaks up. */
	leave(i) { this.d.copyWithin((i + 8) * COLS * 4, i * COLS * 4, (i + 1) * COLS * 4); this.n[i + 8] = this.n[i]; this.gone[i] = 0; this.I[i + 8].set(0, 0, 0, 0); this.n[i] = 0; }
	wave(i, k) { this.I[i].z = 0; this.I[i].w = k; }
	at(i, k, v) { const e = (i * COLS + k + 1) * 4, d = this.d; return v.set(d[e], d[e + 1], d[e + 2]); }
	clear() { this.n.fill(0); this.gone.fill(-1); }
}
void cl;
export const SPINE = `uniform highp sampler2D spine; uniform vec4 body[16];
vec4 knot(float row,float k){ return texelFetch(spine,ivec2(int(k)+1,int(row)),0); }
/* point and direction on the body at ring k, share a of the way to the next */
void bone(float row,float k,float a,out vec4 c,out vec3 t){ vec4 p=knot(row,k-1.), q=knot(row,k), r=knot(row,k+1.), s=knot(row,k+2.); vec4 A=(r-p)*.5, B=p-2.5*q+2.*r-.5*s, C=(s-p)*.5+1.5*(q-r); c=q+a*(A+a*(B+a*C)); c.w=mix(q.w,r.w,a); t=normalize((A+a*(2.*B+a*3.*C)).xyz); }
float plate(float a){ return .915+.165*pow(clamp(a,0.,1.),1.7)-.25*smoothstep(.93,1.06,a); }
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float jag(float row,float k,float th){ float s=k*7.31+row*3.7; vec2 q=vec2(th*1.9099+s,s*1.7); float a=floor(q.x), f=fract(q.x), b=floor(q.x*2.37), g=fract(q.x*2.37); return (mix(h11(a+s),h11(a+1.+s),f*f*(3.-2.*f))-.5)*.20+(mix(h11(b+s*3.),h11(b+1.+s*3.),g)-.5)*.12; }`;
