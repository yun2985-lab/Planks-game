// The waves that run over to the other island, to look at: where their crests are, how far they run up the beach there, what flies about when they strike the walls.
import { U, HUES, cl, sst } from './air.js';
import { ISLE } from './isle.js';
const R = Math.random, /** where a wave rises before the island, where its beach begins, where the walls stand there */ I = ISLE, W3 = { get a() { return I.z - 10.4; }, get b() { return I.z - I.rz * 1.02; }, get w() { return I.z - 1.94; } };
/** boat(x, y, z, turn, size, colour): somebody's paper boat rides on his wave; hit(q): it strikes */
export function makeStrait(spray, hit) {
	let L = [], wet = 0, wetZ = -999, X = ISLE.x, was = 0; const boats = [];
	/** where the crest of q is at the time t, how high */
	const at = (q, t) => { const T = q.T - 0.42, u = cl((t - q.t0) / Math.max(0.3, T - q.t0), 0, 1), h = Math.min(0.72, q.H * 1.85); if (t < T) { const e = u * (1.18 - 0.18 * u); return [W3.a + (W3.b - W3.a) * e, h * sst(0, 0.26, u) * (0.80 + 0.35 * u), u]; } const v = cl((t - T) / 0.42, 0, 1); return [W3.b + (W3.w - 0.15 - W3.b) * (1 - (1 - v) * (1 - v)), h * (1.15 - 0.25 * v) * (1 - sst(q.T, q.T + 0.45, t)), 1]; };
	return { boats, clear() { L = []; boats.length = 0; wet = 0; was = 0; wetZ = -999; X = ISLE.x; for (const w of U.fw.value) w.y = 0; U.fz.value.set(0, 0, 0, 0); U.fx.value = ISLE.x; U.fy.value = ISLE.z; }, get running() { return L.length; },
		/** q: { id, w, H, t0, T (when it strikes, seconds of the game), x (from the middle of the castle), hue } */
		send(q) { if (L.some(o => o.id === q.id)) return; if (L.length > 5) L.shift(); L.push({ ...q, x: ISLE.x + (q.x ?? 0), n: 0 }); },
		/** t: seconds of the game, dt: seconds of the clock */
		pose(t, dt, clock) {
			boats.length = 0; if (t < was - 1) this.clear(); was = t; L = L.filter(q => t < q.T + 3.4); const F = U.fw.value, S = L.filter(q => t >= q.t0 && t < q.T + 0.45).slice(-3); let k = 0, run = 0, far = 0, mid = X; for (const q of S) { const [z, h, u] = at(q, t); F[k].set(z, h, q.x, 3.1 + 1.5 * u); k++;
					if (q.hue !== undefined && t < q.T) { const y = U.tide.value + h * 0.92; boats.push([q.x + 0.12 * Math.sin(clock * 2.1 + q.id), y, z + 0.10, 0.12 * Math.sin(clock * 3.3 + q.id), 1.9 * sst(0, 0.2, u) * (1 - sst(q.T - 0.25, q.T, t)), HUES[q.hue] ?? HUES[0]]); }
					if (dt > 0 && u > 0.3) { const br = sst(0.5, 1, u); for (let i = 0; i < 4; i++) if (R() < dt * 30 * br) { const x = q.x + (R() - 0.5) * 6.4; spray.add(1, x, U.tide.value + h * 0.9, z + 0.05, (R() - 0.5) * 0.3, 0.35 + 0.4 * R(), 0.5, 0.8, 0.13 + 0.10 * R(), 0.26); } for (let i = 0; i < 6; i++) if (R() < dt * 34 * br) spray.add(0, q.x + (R() - 0.5) * 6.4, U.tide.value + h + 0.02, z + 0.1, (R() - 0.5) * 0.5, 0.9 + 1.0 * R(), 0.9 + 0.5 * R(), 0.5, 0.014 + 0.014 * R(), 0.9); } }
			for (; k < 3; k++) F[k].y = 0;
			for (const q of L) { const a = t - q.T; if (a > -0.42 && a < 3.4) { const ZW = W3.w, ZB = W3.b, up = ZW - 0.55 + 3.4 * Math.min(0.42, q.H), z = a < 0 ? at(q, t)[0] + 0.12 : a < 0.35 ? ZW - 0.05 + (up - ZW + 0.05) * sst(0, 0.35, a) : up - (up - ZB + 0.6) * sst(0.35, 3.2, a), s = a < 0 ? sst(-0.42, -0.2, a) : 1 - sst(1.6, 3.3, a); if (s * (22 + z - ISLE.z) > run) { run = s * (22 + z - ISLE.z); far = z; mid = q.x; U.fz.value.y = s; } wetZ = Math.max(wetZ, z); wet = Math.max(wet, s); } if (a >= 0 && !q.n) { q.n = 1; this.crash(q, dt); hit?.(q); } }
			if (run > 0) { U.fz.value.x = far; X = mid; } else U.fz.value.y = 0; if (wet > 0) { wet = Math.max(0, wet - dt / 34); if (!wet) wetZ = -999; } U.fz.value.z = wetZ; U.fz.value.w = wet; U.fx.value = X; U.fy.value = ISLE.z;
		},
		/** the wall over there is struck */
		crash(q, dt) { if (dt <= 0) return; const k = cl(q.H / 0.3, 0.4, 1.4); for (let i = 0; i < 150 * k; i++) { const w = (R() - 0.5) * 2.0, x = q.x * 0.5 + ISLE.x * 0.5 + Math.sin(w) * 2.55, z = ISLE.z - Math.cos(w) * 2.62, u = R(); spray.add(0, x, 0.45 + 0.3 * R(), z, (R() - 0.5) * 1.5, (2.0 + 3.6 * u * u) * Math.sqrt(k), -0.2 - 0.7 * R(), 0.8 + 0.6 * R(), 0.022 + 0.030 * R() * R(), 1); } for (let i = 0; i < 40 * k; i++) { const w = (R() - 0.5) * 2.0; spray.add(2, ISLE.x + Math.sin(w) * 2.5, 0.6 + 0.4 * R(), ISLE.z - Math.cos(w) * 2.5, (R() - 0.5) * 1.6, 1.2 + 2.0 * R(), -0.6 * R(), 0.8, 0.018 + 0.022 * R(), 1); } for (let i = 0; i < 38 * k; i++) { const w = (R() - 0.5) * 2.1; spray.add(1, ISLE.x + Math.sin(w) * 2.55, 0.55 + 0.4 * R(), ISLE.z - Math.cos(w) * 2.65, (R() - 0.5) * 0.8, 1.2 + 2.2 * R() * Math.sqrt(k), (R() - 0.7) * 0.6, 1.0 + 0.6 * R(), 0.26 + 0.26 * R(), 0.50); } }
	};
}
