// The whole picture: beach, sea, castle, things, light. Draws what a camera sees of a game.
import * as THREE from 'three';
import { loadSea } from './game.js';
import { U, setDay, cl, VER, SEA } from './air.js';
import { Maps } from './maps.js';
import { picture, rubble, noises, scars, meshes, lods, pile } from './tex.js';
import { makeAround } from './around.js';
import { makeGround, makeSky } from './ground.js';
import { lite, makeCastle, makeThings } from './things.js';
import { Lens } from './lens.js';
import { loadPuffs, makeSpray } from './spray.js';
import { makeGlow } from './glow.js';
import { makeLines } from './lines.js';
import { makeRain } from './rain.js';
import { makeTown } from './town.js';
import { makeWild } from './wild.js';
import { makeOver } from './over.js';
import { makeStrait } from './strait.js';
import { makeBrood } from './brood.js';
import { makeArsenal } from './arsenal.js';
import { Mirror } from './mirror.js';
import { Mist } from './mist.js';
import { ROCKS } from './march.js';
import { HOUSE } from './city.js';
import { slopes } from './grid.js';
export async function makeStage(canvas, dir, test) {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: test }); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
	const [puff, sea, sandn, sandc, foam, rip, C, G, B, K, A, LOD, REAL, ARM, FOE] = await Promise.all([loadPuffs(dir + 'puff.webp'), loadSea(dir + 'sea.wasm' + SEA), picture(dir + 'sandn.webp', false, 4), picture(dir + 'sandc.webp', true, 4), picture(dir + 'foam.webp'), picture(dir + 'rip.webp'), meshes(dir + 'castle.bin', ['keep', 'tower', 'wall', 'gate']), meshes(dir + 'props.bin', ['stone1', 'scallop', 'snail', 'star', 'bucket', 'fence', 'gull']), meshes(dir + 'pals.bin', ['block', 'coral', 'pit', 'clam', 'pearl', 'lamp', 'palm', 'peb', 'ice']), meshes(dir + 'city.bin', [...HOUSE.map(h => h.k), 'age1', 'age2', 'age3']), meshes(dir + 'army.bin', ['pole', 'bann']), lods(dir + 'lod.bin'), meshes(dir + 'real.bin', ['mill', 'ring', 'icebox', 'pump', 'spade', 'tetra2', 'rock0', 'rock1', 'sponge2', 'turtle2', 'octo', 'crab2', 'marram']), meshes(dir + 'arms.bin', ['jet', 'sling', 'lens', 'coil', 'mud', 'prism', 'storm', 'magma', 'rail', 'laser']), meshes(dir + 'foes.bin', ['shellh', 'lobster', 'medusa'])]); Object.assign(B, REAL, FOE); /* what there is a lot of has fewer triangles */ B.crab1 = lite(B.crab2, LOD.crab2); for (const k of ['shellh', 'lobster']) B[k] = lite(B[k], LOD[k]); for (const k in ARM) ARM[k] = lite(ARM[k], LOD[k]); B.crag = [lite(B.rock0, LOD.rock0), lite(B.rock1, LOD.rock1), lite(B.rock0, LOD.rock01), lite(B.rock1, LOD.rock11)];
	const tex = { sandn, sandc, lay: pile([foam, rip], 768), rub: rubble(), noi: noises() }, worn = U.wear.value = scars(), veil = U.clo.value = null, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.15, 6000), maps = new Maps(renderer, tex), castle = makeCastle(scene, maps, tex, C, K), things = makeThings(scene, maps, tex, G, C, B), ground = makeGround(scene, tex), sky = makeSky(scene), spray = makeSpray(scene, puff), glow = makeGlow(scene, maps), lines = makeLines(scene, B.block), rain = makeRain(scene), flash = [0, 0, 0], town = makeTown(scene, maps, tex, K, G, spray, glow), wild = makeWild(scene, maps, tex, G, B, spray, glow, town, flash), over = makeOver(scene, maps, tex, A, C, K, things, town, spray, glow), brood = makeBrood(scene, maps, tex, spray, glow, town, wild), arsenal = makeArsenal(scene, maps, tex, ARM, B, spray, glow, flash), around = (Object.entries({ block: 'block', crab: 'crab21', tetra: 'tetra2', scallop: 'scallop', snail: 'snail', star: 'star' }).forEach(([k, l]) => things.f[k].farther(LOD[l])), town.f.cap.farther(LOD.scallop), makeAround(scene, maps, tex, C, LOD, things, town, over)), strait = makeStrait(spray, q => stage.struck?.(q)), lens = new Lens(renderer), mirror = new Mirror(renderer, scene, tex), mist = new Mist(renderer, maps), inv = new THREE.Matrix4(), eyeOf = c => { inv.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse).invert(); sky.material.uniforms.inv.value.copy(inv); }, sunP = new THREE.Vector3(); let clock = 0, sunK = 0; const NONE = { full: 0, of: () => null, built: () => false };
	/** while it rains the light is grey */
	const wet = r => { const k = Math.min(1, (r ?? 0) * 0.7) * 0.75; if (k <= 0) return; const g = v => { const l = v.x * 0.3 + v.y * 0.5 + v.z * 0.2; v.x += (l * 0.86 - v.x) * k; v.y += (l * 0.93 - v.y) * k; v.z += (l * 1.04 - v.z) * k; }; for (const n of ['skyC', 'horC', 'zenC']) g(U[n].value); U.horC.value.multiplyScalar(1 - 0.38 * k); U.zenC.value.multiplyScalar(1 - 0.10 * k); U.skyC.value.multiplyScalar(1 - 0.10 * k); U.sunC.value.multiplyScalar(1 - 0.80 * k); U.glC.value.multiplyScalar(1 - 0.85 * k); }, /** rain, or the sky that a disaster brings */ sky_ = g => { const [d, red] = wild.dark(g); wet(Math.max(g.rain, d * 1.3)); if (d > 0) { const f = 1 - 0.45 * U.night.value; U.sunC.value.multiplyScalar(1 - 0.62 * d * f); for (const n of ['horC', 'zenC']) U[n].value.multiply(tint.set(1 - 0.52 * d * f, 1 - 0.48 * d * f, 1 - 0.40 * d * f)); U.skyC.value.multiply(tint.set(1 - 0.36 * d * f, 1 - 0.32 * d * f, 1 - 0.24 * d * f)); U.gndC.value.multiplyScalar(1 - 0.45 * d * f); U.glC.value.multiplyScalar(1 - 0.7 * d); } if (red > 0) { U.horC.value.multiply(tint.set(1 + 0.50 * red, 1 - 0.12 * red, 1 - 0.34 * red)); U.skyC.value.multiply(tint.set(1 + 0.22 * red, 1 - 0.05 * red, 1 - 0.16 * red)); } }, tint = new THREE.Vector3();
	U.clo.value = tex.noi; void worn; void veil; /* what can be seen in the wet sand */ for (const L of [castle.P.map(e => e.m), Object.values(things.f).map(f => f.m), Object.values(town.f).map(f => f.m), Object.values(arsenal.f).map(f => f.m), arsenal.rocks_, Object.values(brood.f).map(f => f.m)]) mirror.show((L ?? []).filter(Boolean)); arsenal.rib.mist = mist; maps.mist = mist;
	const stage = {
		mirror, mist, /** how much the phone can bear: 2 everything, 1 lighter, 0 neither mirror nor light in the air */ rich: 2,
		/** what is to be done when a wave strikes over there */ struck: null, strait,
		around, renderer, scene, cam, sea, maps, spray, castle, things, ground, lens, flash, glow, lines, town, wild, over, brood, arsenal, get clock() { return clock; }, size(w, h) { lens.size(w, h); mirror.size(w, h); mist.size(w, h); }, fresh(g) { castle.fresh(); ground.fresh(g); spray.clear(); glow.clear(); wild.fresh(); brood.fresh(); strait.clear(); if (g._in) g._in.row = -1; flash.fill(0); },
		/** g: the game; f.day: 0..1 and more, f.hands: the shovels to be seen */
		draw(g, dt, f = {}) {
			clock += dt; U.time.value = clock; setDay(f.day ?? 0, f.sun ?? null); sky_(g); things.hero = f.hero ?? null; rain.set(Math.min(1, g.rain * 0.7)); U.tide.value = g.tide; const e = cam.position; U.eye.value.copy(e); cam.updateMatrixWorld(); castle.flagC.value.copy(over.hues.value[g.vs ? g.me : 9]); if (f.over) over.far.flagC.value.copy(over.hues.value[f.over.hue]); castle.pose(g, dt); over.src = f.over ?? null; if (f.over || strait.running) strait.pose(f.now ?? g.t, dt, clock); over.begin(); things.also = over.walls; town.also = over.homes; things.boats = strait.boats; things.pose(g, dt, f.hands ?? [], clock, f.carry, f.guest); town.begin(); wild.pose(g, dt, clock, f.guest); town.pose(g, dt, clock, f.guest); over.pose(g, dt, clock, f.guest); brood.pose(g, dt, clock, f.guest); arsenal.rocks = ROCKS; arsenal.carry = f.carry ?? null; arsenal.yonder = f.over ? over.forts : null; arsenal.pose(g, dt, clock); over.over(dt, clock); around.pose(cam, clock, f.around ?? NONE); over.end(); if (dt > 0) spray.sea(g, dt, e); spray.update(g, dt); glow.update(dt); maps.load(g); maps.update(); ground.pose(e);
			eyeOf(cam); sunP.copy(U.sunDir.value).multiplyScalar(3000).add(e).project(cam); const c = U.sunC.value, vis = sunP.z < 1 && Math.abs(sunP.x) < 1.25 && Math.abs(sunP.y) < 1.25 ? cl(c.x / 4, 0, 1) : 0; sunK += (vis - sunK) * Math.min(1, dt * 9 + (dt === 0 ? 1 : 0)); for (let i = 0; i < 3; i++) flash[i] *= Math.exp(-dt * 7); renderer.info.reset(); /* how far away the air begins to count: beyond what one plays with */ U.haz.value.set(f.clear ?? 24, 0.0068, 0.030); mirror.lift = f.hero ? f.hero.y - 0.004 - slopes(f.hero.z) : 0; /* from high above every other picture will do */ mirror.draw(cam, f.hero ? stage.rich : Math.min(stage.rich, 1), f.hero ? f.focus : null);
			lens.draw(scene, cam, { blur: f.blur ?? 0, flash, sun: sunP.set(sunP.x * 0.5 + 0.5, sunP.y * 0.5 + 0.5, sunK), seed: (clock * 60 | 0) % 97, ex: (f.ex ?? 1) * (0.300 + 0.050 * U.eve.value + 0.17 * U.night.value), eve: U.eve.value, dull: f.dull ?? 0, focus: f.focus ?? null, mist, rich: stage.rich, hazy: globalThis.EYE?.hz ? { k: globalThis.EYE.hz, from: globalThis.EYE.hf ?? 0 } : f.hazy });
			mist.begin();
		},
	};
	return stage;
}
