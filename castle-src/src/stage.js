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
import { makeRain } from './rain.js';
export async function makeStage(canvas, dir, test) {
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: test }); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
	const [puff, sea, sandn, sandc, foam, rip, C, G, B] = await Promise.all([loadPuffs(dir + 'puff.webp'), loadSea(dir + 'sea.wasm' + VER), picture(dir + 'sandn.webp', false, 4), picture(dir + 'sandc.webp', true, 4), picture(dir + 'foam.webp'), picture(dir + 'rip.webp'), meshes(dir + 'castle.bin', ['keep', 'tower', 'wall', 'gate']), meshes(dir + 'props.bin', ['stone0', 'stone1', 'scallop', 'snail', 'star', 'crab', 'shovel', 'bucket', 'fence', 'gull']), meshes(dir + 'pals.bin', ['block', 'tetra', 'coral', 'sponge', 'duck', 'penguin', 'whale', 'turtle', 'squid', 'pit', 'clam', 'pearl', 'lamp', 'palm', 'grass', 'peb', 'ice'])]);
	const tex = { sandn, sandc, foam, rip, rub: rubble(), noi: noises() }, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.15, 6000), maps = new Maps(renderer, tex), castle = makeCastle(scene, maps, tex, C), things = makeThings(scene, maps, tex, G, C, B), ground = makeGround(scene, tex), sky = makeSky(scene), spray = makeSpray(scene, puff), glow = makeGlow(scene, maps), lines = makeLines(scene, B.block), rain = makeRain(scene), lens = new Lens(renderer), inv = new THREE.Matrix4(), eyeOf = c => { inv.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse).invert(); sky.material.uniforms.inv.value.copy(inv); }, sunP = new THREE.Vector3(), flash = [0, 0, 0], pics = []; let clock = 0, sunK = 0, small = null;
	const cards = new THREE.Scene(), card = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0), new THREE.ShaderMaterial({ uniforms: { t: { value: null }, cut: { value: new THREE.Vector4(1, 1, 0, 0) }, box: { value: new THREE.Vector4() }, s: { value: new THREE.Vector3() }, a: { value: new THREE.Vector2(1, 0) } }, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'uniform vec4 box,cut; varying vec2 u,p; void main(){ u=uv; p=(uv-.5)*cut.xy+.5+cut.zw; gl_Position=vec4(box.xy+uv*box.zw,0.,1.); }', fragmentShader: 'uniform sampler2D t; uniform vec3 s; uniform vec2 a; varying vec2 u,p; void main(){ vec3 c=texture2D(t,p).rgb; float l=dot(c,vec3(.3,.6,.1)); c=mix(clamp((l+(c-l)*1.22-.5)*1.14+.52,0.,1.),vec3(l)*.62,a.y); vec2 q=abs(u-.5)*s.xy-s.xy*.5+s.z; float r=length(max(q,0.))-s.z; gl_FragColor=vec4(c,a.x*smoothstep(.6,-.6,r)); }' })); card.frustumCulled = false; cards.add(card);
	/** while it rains the light is grey */
	const wet = r => { const k = Math.min(1, (r ?? 0) * 0.7) * 0.75; if (k <= 0) return; const g = v => { const l = v.x * 0.3 + v.y * 0.5 + v.z * 0.2; v.x += (l * 0.86 - v.x) * k; v.y += (l * 0.93 - v.y) * k; v.z += (l * 1.04 - v.z) * k; }; for (const n of ['skyC', 'horC', 'zenC']) g(U[n].value); U.horC.value.multiplyScalar(1 - 0.38 * k); U.zenC.value.multiplyScalar(1 - 0.10 * k); U.skyC.value.multiplyScalar(1 - 0.10 * k); U.sunC.value.multiplyScalar(1 - 0.80 * k); U.glC.value.multiplyScalar(1 - 0.85 * k); };
	return {
		renderer, scene, cam, sea, maps, spray, castle, things, ground, lens, flash, glow, lines, get clock() { return clock; }, size(w, h) { lens.size(w, h); }, get pics() { return pics; }, fresh(g) { castle.fresh(); things.plant(g); spray.clear(); glow.clear(); if (g._in) g._in.row = -1; flash.fill(0); },
		/** g: the game; f.day: 0..1 and more, f.hands: the shovels to be seen */
		draw(g, dt, f = {}) {
			clock += dt; U.time.value = clock; setDay(f.day ?? 0); wet(g.rain); rain.set(Math.min(1, g.rain * 0.7)); U.tide.value = g.tide; const e = cam.position; U.eye.value.copy(e); cam.updateMatrixWorld(); castle.pose(g, dt); things.pose(g, dt, f.hands ?? [], clock, f.carry, f.guest); if (dt > 0) spray.sea(g, dt, e); spray.update(g, dt); glow.update(dt); maps.load(g); maps.update();
			eyeOf(cam); sunP.copy(U.sunDir.value).multiplyScalar(3000).add(e).project(cam); const c = U.sunC.value, vis = sunP.z < 1 && Math.abs(sunP.x) < 1.25 && Math.abs(sunP.y) < 1.25 ? cl(c.x / 4, 0, 1) : 0; sunK += (vis - sunK) * Math.min(1, dt * 9 + (dt === 0 ? 1 : 0)); for (let i = 0; i < 3; i++) flash[i] *= Math.exp(-dt * 7); renderer.info.reset();
			lens.draw(scene, cam, { blur: f.blur ?? 0, flash, sun: sunP.set(sunP.x * 0.5 + 0.5, sunP.y * 0.5 + 0.5, sunK), seed: (clock * 60 | 0) % 97, ex: (f.ex ?? 1) * (0.300 + 0.050 * U.eve.value + 0.17 * U.night.value), eve: U.eve.value, dull: f.dull ?? 0, focus: f.focus ?? null });
		},
		/** Somebody else's beach in a small picture. g: his game, i: which picture, w, h: how large, f: as above; eye: { p, t, fov } */
		mini(g, i, w, h, f, eye) {
			if (!small) { small = { maps: new Maps(renderer, tex, maps, 2), lens: new Lens(renderer, 3), cam: new THREE.PerspectiveCamera(42, 4 / 3, 0.15, 6000) }; } const m2 = small.maps, c = small.cam, gu = ground.mat.uniforms, br = gu.br.value.w, gi = gu.gui.value, hide = [spray.mesh, glow.sparks, ...lines.meshes, ...(f.hide ?? [])], was = hide.map(o => o.visible), T = pics[i] ??= new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); if (T.width !== w || T.height !== h) T.setSize(w, h);
			c.aspect = w / h; c.fov = eye.fov; c.position.set(...eye.p); c.lookAt(...eye.t); c.updateProjectionMatrix(); c.updateMatrixWorld(); m2.bind(); setDay(f.day ?? 0); wet(g.rain); rain.set(Math.min(1, g.rain * 0.7), true); U.tide.value = g.tide; U.eye.value.copy(c.position); gu.br.value.w = gu.gui.value = 0; hide.forEach(o => { o.visible = false; }); maps.nl = 0;
			castle.pose(g, f.dt ?? 0.1); things.pose(g, f.dt ?? 0.1, f.hands ?? [], clock, null, true); m2.load(g); m2.old = m2.fresh = true; m2.update(); eyeOf(c); small.lens.size(w, h); small.lens.first = true; small.lens.draw(scene, c, { ex: 0.300 + 0.050 * U.eve.value + 0.17 * U.night.value, eve: U.eve.value, dull: f.dull ?? 0, to: T }); maps.bind(); gu.br.value.w = br; gu.gui.value = gi; hide.forEach((o, k) => { o.visible = was[k]; }); maps.old = true; maps.nl = 0;
		},
		/** The small pictures are laid over the large one. L: [{ i, x, y, w, h, r: corners, a: how clear, grey }] in pixels of the page, W, H: its size */
		cards(L, W, H) {
			if (!L.length) return; const ac = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(null); for (const q of L) { const t = pics[q.i]; if (!t) continue; const u = card.material.uniforms; u.t.value = t.texture; const k = q.w / q.h * t.height / t.width; /* another shape: a part of the picture is left out */ if (k > 1) u.cut.value.set(1, 1 / k, 0, 0.06 * (1 - 1 / k)); else u.cut.value.set(k, 1, 0, 0); u.box.value.set(q.x / W * 2 - 1, 1 - (q.y + q.h) / H * 2, q.w / W * 2, q.h / H * 2); u.s.value.set(q.w, q.h, q.r ?? 10); u.a.value.set(q.a ?? 1, q.grey ?? 0); renderer.render(cards, small.cam); } renderer.autoClear = ac;
		}
	};
}
