// The whole picture: beach, sea, castle, things, light. Draws what a camera sees of a game.
import * as THREE from 'three';
import { loadSea } from './game.js';
import { U, setDay, cl, VER } from './air.js';
import { Maps } from './maps.js';
import { picture, rubble, noises, meshes } from './tex.js';
import { makeGround, makeSky } from './ground.js';
import { makeCastle, makeThings } from './things.js';
import { Lens } from './lens.js';
import { loadPuffs, makeSpray } from './spray.js';
import { makeGlow } from './glow.js';
import { makeLines } from './lines.js';
export async function makeStage(canvas, dir, test) {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: test }); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
	const [puff, sea, sandn, sandc, foam, rip, C, G, B] = await Promise.all([loadPuffs(dir + 'puff.webp'), loadSea(dir + 'sea.wasm' + VER), picture(dir + 'sandn.webp', false, 4), picture(dir + 'sandc.webp', true, 4), picture(dir + 'foam.webp'), picture(dir + 'rip.webp'), meshes(dir + 'castle.bin', ['keep', 'tower', 'wall', 'gate']), meshes(dir + 'props.bin', ['stone0', 'stone1', 'scallop', 'snail', 'star', 'crab', 'shovel', 'bucket', 'fence', 'gull']), meshes(dir + 'pals.bin', ['block', 'tetra', 'coral', 'sponge', 'duck', 'penguin', 'whale', 'turtle', 'squid', 'pit', 'clam', 'pearl', 'lamp', 'palm', 'grass', 'peb', 'ice'])]);
	const tex = { sandn, sandc, foam, rip, rub: rubble(), noi: noises() }, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.15, 6000), maps = new Maps(renderer, tex), castle = makeCastle(scene, maps, tex, C), things = makeThings(scene, maps, tex, G, C, B), ground = makeGround(scene, tex), sky = makeSky(scene), spray = makeSpray(scene, puff), glow = makeGlow(scene, maps), lines = makeLines(scene, B.block), lens = new Lens(renderer), inv = new THREE.Matrix4(), sunP = new THREE.Vector3(), flash = [0, 0, 0]; let clock = 0, sunK = 0;
	return {
		renderer, scene, cam, sea, maps, spray, castle, things, ground, lens, flash, glow, lines, get clock() { return clock; }, size(w, h) { lens.size(w, h); }, fresh(g) { castle.fresh(); things.plant(g); spray.clear(); glow.clear(); maps.row = -1; flash.fill(0); void g; },
		/** g: the game; f.day: 0..1 and more, f.hands: the shovels to be seen */
		draw(g, dt, f = {}) {
			clock += dt; U.time.value = clock; setDay(f.day ?? 0); U.tide.value = g.tide; const e = cam.position; U.eye.value.copy(e); cam.updateMatrixWorld(); castle.pose(g, dt); things.pose(g, dt, f.hands ?? [], clock, f.carry); if (dt > 0) spray.sea(g, dt, e); spray.update(g, dt); glow.update(dt); maps.load(g); maps.update();
			inv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); sky.material.uniforms.inv.value.copy(inv); sunP.copy(U.sunDir.value).multiplyScalar(3000).add(e).project(cam); const c = U.sunC.value, vis = sunP.z < 1 && Math.abs(sunP.x) < 1.25 && Math.abs(sunP.y) < 1.25 ? cl(c.x / 4, 0, 1) : 0; sunK += (vis - sunK) * Math.min(1, dt * 9 + (dt === 0 ? 1 : 0)); for (let i = 0; i < 3; i++) flash[i] *= Math.exp(-dt * 7); renderer.info.reset();
			lens.draw(scene, cam, { blur: f.blur ?? 0, flash, sun: sunP.set(sunP.x * 0.5 + 0.5, sunP.y * 0.5 + 0.5, sunK), seed: (clock * 60 | 0) % 97, ex: (f.ex ?? 1) * (0.300 + 0.050 * U.eve.value + 0.17 * U.night.value), eve: U.eve.value, dull: f.dull ?? 0, focus: f.focus ?? null });
		}
	};
}
