// The whole picture: puts the world, the worms and the light together and draws what a camera sees of a game.
import * as THREE from 'three';
import { U, setDay, HUES } from './air.js';
import { loadDunes, dune, sst, cl } from './dunes.js';
import { Maps } from './maps.js';
import { Bodies } from './body.js';
import { makeSand, makeSky, ripples, picture } from './sand.js';
import { makeWorms } from './worm3d.js';
import { makeGlow } from './glow.js';
import { loadDust, makeDust } from './dust.js';
import { Lens } from './lens.js';
import { loadRider, makeRiders } from './rider.js';
import { thick, RW } from './worms.js';
const R = Math.random;
export async function makeStage(canvas, dir, test) {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: test }); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
	const [dunes, rip, hide, hidec, puff, man] = await Promise.all([loadDunes(dir), ripples(dir), picture(dir + 'hide.webp'), picture(dir + 'hidec.webp'), loadDust(dir), loadRider(dir)]);
	const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, 0.4, 5000), bodies = new Bodies(), maps = new Maps(renderer, dunes, bodies, null), sand = makeSand(scene, rip), sky = makeSky(scene), worms = makeWorms(scene, bodies, hide, hidec), riders = makeRiders(scene, bodies, man), glow = makeGlow(scene, maps), dust = makeDust(scene, puff), lens = new Lens(renderer), inv = new THREE.Matrix4(), sunP = new THREE.Vector3(), last = Array.from({ length: 8 }, () => ({ S: -1, x: 0, z: 0, h: 0, dy: 0 })), o = [0, 0, 0]; U.arena.value = RW; let sunK = 0, clock = 0, spray = 0; const flash = [0, 0, 0];
	/** The furrow behind the heads. */
	const plough = g => { const s = maps.stamp; for (const w of g.w) { const l = last[w.id]; if (!w.alive) { l.S = -1; continue; } const off = bodies.head[w.id].off || 0, S = w.S - off - 2.2; if (l.S < 0 || S - l.S > 60 || S < l.S - 1) { l.S = S - 1; g.at(w, w.S - l.S, o); l.x = o[0]; l.z = o[2]; l.h = w.h; l.dy = o[1]; } const n = Math.min(12, Math.ceil((S - l.S) / 1.6)); if (S - l.S < 0.12) continue; const a = l.S; for (let i = 1; i <= n; i++) { const t = a + (S - a) * i / n; g.at(w, w.S - t, o); const x = o[0], z = o[2], dy = o[1]; g.at(w, w.S - t + 0.8, o); const h = Math.atan2(x - o[0], -(z - o[2])); if (s.n < s.max) { const k = s.n++, r = thick(w.len) * 1.0; s.A.a.setXYZW(k, l.x, l.z, l.h, l.dy); s.A.b.setXYZW(k, x, z, h, dy); s.A.c.setXYZW(k, l.S, t, r * 3.2, r); } l.S = t; l.x = x; l.z = z; l.h = h; l.dy = dy; } } };
	/** Clouds of sand where the worms press through the desert. */
	const cloud = (g, dt, eye) => { if (g.t < 0) return; spray += dt; const n = Math.min(3, Math.floor(spray * 60)); spray -= n / 60; for (let r = 0; r < n; r++) for (const w of g.w) { if (!w.alive || w.v < 2) continue; const H = bodies.head[w.id], d = Math.hypot(H.x - eye.x, H.z - eye.z); if (d > 190) continue; const low = H.lift < -0.8, k = (w.rush ? 1.4 : 1) * (d < 55 ? 1 : d < 110 ? 0.42 : 0.16), wide = d < 55 ? 1 : 1.35, s = Math.sin(H.h), c = -Math.cos(H.h); if (H.lift < -5.4) { if (R() < 0.4) dust.add(H.x + (R() - 0.5) * 2, dune(H.x, H.z) + 0.3, H.z + (R() - 0.5) * 2, s * 4, 1.5 + R() * 2, c * 4, 1 + R(), 0.9 + R(), 0.5); continue; } if (low || H.lift > 2.6) continue;
		for (let i = 0; i < 2; i++) { if (R() > 0.52 * k) continue; const e = R() < 0.5 ? -1 : 1, b = 1.5 + R() * 5, x = H.x - s * b - c * e * H.r * 0.95, z = H.z - c * b + s * e * H.r * 0.95, f = 0.35 * w.v; dust.add(x, dune(x, z) + 0.35, z, s * f - c * e * (2 + 3.6 * R()) * k, 1.2 + 2.6 * R() * k, c * f + s * e * (2 + 3.6 * R()) * k, 1.3 + 1.4 * R(), (0.9 + 1.0 * R()) * wide, 0.50); }
		if (R() < 0.55 * k) { const e = R() < 0.5 ? -1 : 1, x = H.x + s * 0.5 - c * e * H.r * 0.8, z = H.z + c * 0.5 + s * e * H.r * 0.8; dust.add(x, dune(x, z) + 0.2, z, s * w.v * 0.7 - c * e * (3 + 6 * R()), 2.5 + 5 * R(), c * w.v * 0.7 + s * e * (3 + 6 * R()), 0.7 + 0.6 * R(), 0.05 + 0.16 * R() * R(), 1, 1); }
		if (R() < 0.30 * k) { const b = R() * w.len * 0.9, i = Math.floor(b / 1.62), v = bodies.at(w.id, i, sunP), e = R() < 0.5 ? -1 : 1; dust.add(v.x + e * 2.2 * R(), dune(v.x, v.z) + 0.2, v.z + e * 2.2 * R(), (R() - 0.5) * 2, 0.5 + R(), (R() - 0.5) * 2, 1.2 + 1.2 * R(), 0.7 + 0.8 * R(), 0.26); } } };
	return {
		renderer, scene, cam, bodies, maps, sand, worms, riders, glow, dust, lens, flash, last, get clock() { return clock; },
		size(w, h) { lens.size(w, h); },
		/** A new game: smooth sand, nothing glows any more. */
		fresh(g) { bodies.clear(); maps.land = g.land; maps.clear(); glow.clear(); dust.clear(); for (const l of last) l.S = -1; flash.fill(0); },
		/** Time goes by unseen: only the furrows are drawn (tests, coming back from another page). */
		roll(g, dt, all) { clock += dt; U.time.value = clock; for (let i = 0; i < 3; i++) flash[i] *= Math.exp(-dt * 7); bodies.update(g, 1, dt); plough(g); maps.furrow(dt); if (all) { cloud(g, dt, cam.position); dust.update(dt, cam.position); glow.update(g, bodies, dt, cam.position, 1); } },
		/** Where every body is now; the camera may look at them after this. a: share of the way between the last two steps */
		pose(g, a, dt) { bodies.update(g, a, dt); },
		/** g: the game, a: share of the way between its last two steps, dt: seconds since the last picture, f: how the film is taken */
		draw(g, a, dt, f = {}) {
			clock += dt; U.time.value = clock; setDay(f.day ?? Math.max(0, g.t)); U.lit.value = 1.32 + 0.43 * (1 - U.day.value); const e = cam.position; U.eye.value.copy(e); cam.updateMatrixWorld(); if (dt > 0) { plough(g); cloud(g, dt, e); } glow.update(g, bodies, dt, e, a); dust.update(dt, e); maps.update(dt, g.t);
			const d = cam.getWorldDirection(sunP); sand.at(e.x + d.x * 14, e.z + d.z * 14); worms.update(cam); for (let i = 0; i < 8; i++) { const w = g.w[i]; riders.set(i, w?.alive ? 1 + cl((w.v - 10) / 17, 0, 1) : 0); } inv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); sky.material.uniforms.inv.value.copy(inv);
			sunP.copy(U.sunDir.value).multiplyScalar(3000).add(e).project(cam); const c = U.sunC.value, vis = sunP.z < 1 && Math.abs(sunP.x) < 1.2 && Math.abs(sunP.y) < 1.2 && U.day.value > 0 ? cl(c.x / 6, 0, 1) * seen(e) : 0; sunK += (vis - sunK) * Math.min(1, dt * 9 + (dt === 0 ? 1 : 0)); for (let i = 0; i < 3; i++) flash[i] *= Math.exp(-dt * 7); renderer.info.reset(); const day = U.day.value;
			lens.draw(scene, cam, { blur: f.blur ?? 0, edge: f.edge ?? 0, flash, sun: sunP.set(sunP.x * 0.5 + 0.5, sunP.y * 0.5 + 0.5, sunK), seed: (clock * 60 | 0) % 97, ex: (f.ex ?? 1) * (0.168 + 0.24 * (1 - day)), k: [1.25, (0.034 + 0.060 * (1 - day)) * U.lit.value], cool: U.star.value });
		}
	};
	function seen(e) { const s = U.sunDir.value; for (let d = 8; d < 300; d *= 1.5) if (e.y + s.y * d < dune(e.x + s.x * d, e.z + s.z * d)) return 0; return 1; }
}
void sst; void HUES;
