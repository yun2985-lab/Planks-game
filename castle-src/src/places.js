// Where the thing that has been chosen can be set down: painted green on sand and water before the finger comes, golden where the same thing stands already and may grow. The ground draws it (ground.js), here it is reckoned.
import * as THREE from 'three';
import { SHOP, brew } from './game.js';
import { cl, NX, NZ, X0, Z0 } from './grid.js';
/** so many places across the beach and from the sea to the dunes: one every 12.5 cm */
export const PW = NX / 2, PH = NZ / 2;
const S_ = 0.125, X_ = X0, Z_ = Z0;
/** Friends that walk, traps and towers are of use where the waves run out, not in the open sea: it is not a law, only what is offered */
const dry = q => !q.sea && (q.tab === 2 || q.tab === 3 || q.tab === 7);
export function makePlaces() {
	const now = new Uint8Array(PW * PH), data = new Uint8Array(PW * PH * 2), tex = new THREE.DataTexture(data, PW, PH, THREE.RGFormat, THREE.UnsignedByteType); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.generateMipmaps = false; tex.unpackAlignment = 1; tex.needsUpdate = true;
	let kind = -1, row = PH, test = null, age = 9;
	/** can i be set down at x, z, and is it of any use there? */
	const ask = (g, i) => { const f = g.clear(i), d = dry(SHOP[i]); return (x, z) => f(x, z) && !(d && g.s.b0[g.at(x, z)] < -0.125); };
	/** soft edges, so that the border runs round and not in steps */
	const paint = g => { const T = g.items.filter(q => !q.gone && (SHOP[kind].tab === 3 ? brew(q, SHOP[kind].k) && (brew(q, SHOP[kind].k) !== q.k || q.lv < 3) : q.i === kind && q.lv < 3)), r = Math.max(0.22, SHOP[kind].r * 0.9) + 0.06; for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) { let a = 0, w = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const x = i + u, y = j + v, k = (2 - Math.abs(u)) * (2 - Math.abs(v)); if (x < 0 || y < 0 || x >= PW || y >= PH) continue; a += now[y * PW + x] * k; w += k; } const n = (j * PW + i) * 2, X = X_ + (i + 0.5) * S_, Z = Z_ + (j + 0.5) * S_; data[n] = a / w * 255; let b = 0; for (const q of T) b = Math.max(b, cl(0.5 + (r - Math.hypot(q.x - X, q.z - Z)) / 0.25, 0, 1)); data[n + 1] = b * 255; } tex.needsUpdate = true; };
	const rows = (g, n) => { for (; n > 0 && row < PH; n--, row++) for (let i = 0; i < PW; i++) now[row * PW + i] = test(X_ + (i + 0.5) * S_, Z_ + (row + 0.5) * S_) ? 1 : 0; if (row >= PH) { paint(g); test = null; } };
	return { tex, /** how clearly it is seen, 0..1 */ k: 0,
		/** i: what has been chosen, -1: nothing; poor: it cannot be paid yet; rest: one has just been set down, the beach is to be seen again */
		frame(g, i, dt, poor, rest) {
			const on = i >= 0; this.k += ((on && !rest ? (poor ? 0.45 : 1) * (SHOP[i].tab === 3 ? 0.42 : 1) : 0) - this.k) * (dt > 0 ? Math.min(1, dt * (rest ? 5 : 9)) : 1); if (this.k < 0.01 && (!on || rest)) this.k = 0; if (!on) { kind = -1; return; }
			age += dt; if (i !== kind) { kind = i; test = ask(g, i); row = 0; age = 0; rows(g, PH); } else if (test) rows(g, 20); else if (age > 0.25) { age = 0; test = ask(g, i); row = 0; }
		},
		/** the place next to x, z where i can stand, in whole centimetres; null: there is none within R */
		near(g, i, x, z, R = 0.85) { const f = ask(g, i), r = v => Math.round(v * 100) / 100; if (f(r(x), r(z))) return [r(x), r(z)]; for (let d = 0.06; d <= R; d += 0.06) { let b = null, B = 9; const n = Math.ceil(6.3 * d / 0.09); for (let k = 0; k < n; k++) { const a = k / n * 6.2832, u = r(x + Math.sin(a) * d), v = r(z + Math.cos(a) * d); if (!f(u, v)) continue; /* rather in front than behind something */ const w = v * 0.02; if (w < B) { B = w; b = [u, v]; } } if (b) return b; } return null; } };
}
