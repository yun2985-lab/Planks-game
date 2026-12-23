import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { plinko_sim } from './simmod.js';
import { S, Sweep, Fx, Beams, FLOOR } from './kit.js';
import { Space, studioEnv } from './space.js';
import { materials, makeActors, makeBalls, makeTags, makeCat, makeFinish, makeDecals, makeTheme, SUN } from './actors.js';
const $ = q => document.querySelector(q), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const url = new URLSearchParams(location.search), TEST = url.has('test');
const sim = new plinko_sim(); let count = 8, seed = TEST ? 4242 : (Math.random() * 1e9) | 0; sim.reset(count, seed);

// ---------- renderer
const renderer = new THREE.WebGLRenderer({ canvas: $('#c'), antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 5, 2000);
const envSpace = studioEnv(renderer); scene.environment = envSpace; scene.environmentIntensity = 0.85;
const sun = new THREE.DirectionalLight(0xffecd2, 5.0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0x6aa8ff, 0.8); rim.position.set(60, 20, 18); scene.add(rim);
const lamps = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffffff, 0, 34, 1.6); scene.add(l); return l; });
const space = new Space(scene), mat = materials(), K = makeActors(scene, mat), balls = makeBalls(scene, 50), tags = makeTags(scene, 50), cat = makeCat(scene), fin = makeFinish(scene);
const decals = makeDecals(scene), over = new THREE.Scene(); over.add(tags.mesh);
const main = new Sweep(scene, 340, mat), ext = new Sweep(scene, 260, mat), fx = new Fx(scene), beams = new Beams(scene);
const setMaterials = makeTheme(mat, decals, fin);
/** Scene -> ambient occlusion from depth -> composite. */
class ScenePass extends Pass {
	constructor() {
		super(); this.needsSwap = false; this.ao = true; this.lens = false; this.full = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.coc = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.bok = this.coc.clone(); this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.rt.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); this.half = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
		const vs = 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', lin = 'uniform vec2 nf; float lz(vec2 p){ float d=texture2D(tDepth,p).r*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x)); }';
		this.a = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { tDepth: { value: this.rt.depthTexture }, nf: { value: new THREE.Vector2() }, k: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() } }, vertexShader: vs, fragmentShader: `uniform sampler2D tDepth; uniform vec2 k,px; varying vec2 u; ${lin}
			vec3 P(vec2 p){ float z=lz(p); return vec3((p*2.-1.)*k*z,-z); }
			void main(){ vec3 p=P(u); if(-p.z>260.){ gl_FragColor=vec4(1.); return; } vec3 a=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(px.x,0.)),c=P(u+vec2(0.,px.y))-p,d=p-P(u-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
			 float r0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853, o=0.; float R=2.6; vec2 s=R/(k*-p.z)*.5;
			 for(int i=0;i<14;i++){ float f=(float(i)+.5)/14.; float an=r0+f*6.2831853*3.; vec3 q=P(u+vec2(cos(an),sin(an))*s*f)-p; float l=length(q); o+=max(0.,dot(q,n)/max(l,1e-3)-.10)*smoothstep(R*1.25,R*.3,l); }
			 gl_FragColor=vec4(vec3(clamp(1.-o/14.*2.7,0.,1.)),1.); }` }));
		this.c = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: this.rt.texture }, tAo: { value: this.half.texture }, tDepth: { value: this.rt.depthTexture }, nf: this.a.material.uniforms.nf, px: { value: new THREE.Vector2() }, on: { value: 1 } }, vertexShader: vs, fragmentShader: `uniform sampler2D t,tAo,tDepth; uniform vec2 px; uniform float on; varying vec2 u; ${lin}
			void main(){ vec3 c=max(texture2D(t,u).rgb,0.); if(on>.5){ float z=lz(u),s=0.,w=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){ vec2 q=u+(vec2(x,y)+.5)*px; float k=exp(-abs(lz(q)-z)*1.6); s+=texture2D(tAo,q).r*k; w+=k; } float a=w>1e-3?s/w:1.; float l=max(c.r,max(c.g,c.b)); a=mix(a,1.,smoothstep(.9,2.2,l)); c*=mix(vec3(a),pow(vec3(a),vec3(.80,.88,1.)),.7); }
			 float m=max(c.r,max(c.g,c.b)); c*=m>1.2?(1.2+(1.-exp(-(m-1.2)/2.6))*2.6)/m:1.; gl_FragColor=vec4(c,1.); }` }));
	}
	lensInit() {
		const vs = 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', nf = this.a.material.uniforms.nf, dep = { value: this.rt.depthTexture }; this.f = { value: 120 }; this.A = { value: 20 }; this.mx = { value: 16 };
		const coc = 'uniform sampler2D tDepth; uniform vec2 nf; uniform float f,A,mx; float cz(vec2 p){ float d=texture2D(tDepth,p).r*2.-1.; float z=2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x)); return clamp(A*(z-f)/z,-mx,mx); }', C = { tDepth: dep, nf, f: this.f, A: this.A, mx: this.mx };
		this.q1 = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { ...C, t: { value: this.full.texture }, px: { value: new THREE.Vector2() } }, vertexShader: vs, fragmentShader: `${coc} uniform sampler2D t; uniform vec2 px; varying vec2 u; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=0;i<4;i++){ vec2 o=(vec2(i%2,i/2)-.5)*px; vec3 s=texture2D(t,u+o).rgb; float k=1.; c+=s*k; w+=k; } gl_FragColor=vec4(c/w,cz(u)); }` }));
		this.q2 = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: this.coc.texture }, px: { value: new THREE.Vector2() }, mx: this.mx }, vertexShader: vs, fragmentShader: `uniform sampler2D t; uniform vec2 px; uniform float mx; varying vec2 u; void main(){ vec4 c=texture2D(t,u); float r0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.6; vec3 s=c.rgb; float w=1.; float cc=abs(c.a);
			for(int i=0;i<44;i++){ float k=(float(i)+.5)/44.; float r=sqrt(k)*mx, a=float(i)*2.3999632+r0; vec4 q=texture2D(t,u+vec2(cos(a),sin(a))*r*px); float sc=abs(q.a); if(q.a>c.a) sc=min(sc,cc*2.); float m=smoothstep(r-1.,r+1.,sc); float hl=1.+smoothstep(1.,3.,max(q.r,max(q.g,q.b)))*2.; s+=mix(s/w,q.rgb,m)*1.; w+=1.; } gl_FragColor=vec4(s/w,cc); }` }));
		this.q3 = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { ...C, t: { value: this.full.texture }, b: { value: this.bok.texture }, px: { value: new THREE.Vector2() } }, vertexShader: vs, fragmentShader: `${coc} uniform sampler2D t,b; uniform vec2 px; varying vec2 u; void main(){ vec3 a=texture2D(t,u).rgb; vec3 s=(texture2D(b,u+px*.5).rgb+texture2D(b,u-px*.5).rgb+texture2D(b,u+px*vec2(.5,-.5)).rgb+texture2D(b,u+px*vec2(-.5,.5)).rgb)*.25; float k=smoothstep(.35,1.5,abs(cz(u))); gl_FragColor=vec4(mix(a,s,k),1.); }` }));
	}
	setSize(w, h) { if (!this.q1) this.lensInit(); { const a = Math.max(1, w >> 1), b = Math.max(1, h >> 1); this.full.setSize(w, h); this.coc.setSize(a, b); this.bok.setSize(a, b); this.q1.material.uniforms.px.value.set(1 / w, 1 / h); this.q2.material.uniforms.px.value.set(1 / a, 1 / b); this.q3.material.uniforms.px.value.set(1 / a, 1 / b); this.mx.value = clamp(h / 1320 * 15, 6, 17); } this.rt.setSize(w, h); const a = Math.max(1, w >> 1), b = Math.max(1, h >> 1); this.half.setSize(a, b); this.a.material.uniforms.px.value.set(1 / a, 1 / b); this.c.material.uniforms.px.value.set(1 / a, 1 / b); }
	render(r, w, read) { r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam); const u = this.a.material.uniforms; u.nf.value.set(cam.near, cam.far); const t = Math.tan(cam.fov * Math.PI / 360); u.k.value.set(t * cam.aspect, t); if (this.ao) { r.setRenderTarget(this.half); this.a.render(r); } this.c.material.uniforms.on.value = this.ao ? 1 : 0; if (this.lens) { r.setRenderTarget(this.full); this.c.render(r); r.setRenderTarget(this.coc); this.q1.render(r); r.setRenderTarget(this.bok); this.q2.render(r); r.setRenderTarget(read); this.q3.render(r); } else { r.setRenderTarget(read); this.c.render(r); } const ac = r.autoClear; r.autoClear = false; r.render(over, cam); r.autoClear = ac; }
}
const view3 = new ScenePass(), rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }), comp = new EffectComposer(renderer, rt), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.22, 0.4, 1.3);
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, flash: { value: 0 }, photo: { value: 0 }, asp: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `uniform sampler2D tDiffuse; uniform float t,flash,photo,asp; varying vec2 u; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} void main(){ vec2 d=u-.5; float r=dot(d,d); vec2 o=d*r*.006; vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b); c*=1.-r*.55; if(photo>.5){ float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.22); c=mix(c,smoothstep(.02,.96,c),.72); c*=mix(vec3(.985,1.,1.03),vec3(1.035,1.,.945),smoothstep(.1,.8,l)); c=c*.985+vec3(.010,.009,.010);
			 vec2 g=floor(u*vec2(asp,1.)*760.); float n=h(g+fract(t*7.13)*91.)+h(g*1.7+fract(t*3.7)*53.)-1.; c+=n*.021*(1.-abs(l-.42)*1.1); } else c+=(h(u*917.+fract(t))-.5)*.022; c=mix(c,vec3(1.),flash*.05); gl_FragColor=vec4(c,1.); }` });
comp.addPass(view3); comp.addPass(bloom); comp.addPass(new OutputPass()); comp.addPass(grade);
let W = 1, H = 1, q = { pr: Math.min(devicePixelRatio || 1, 2), bloom: true }, qBase = q.pr;
function resize() { W = innerWidth; H = innerHeight; renderer.setPixelRatio(q.pr); renderer.setSize(W, H, false); comp.setPixelRatio(q.pr); comp.setSize(W, H); bloom.resolution.set(W * q.pr / 2, H * q.pr / 2); space.stars.material.uniforms.pr.value = q.pr; cam.aspect = W / H; cam.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

// ---------- look: 'photo' = wooden toy photographed at home, 'space' = original set
let look = 'space', envPhoto = null, roomTex = null, shake2 = 0; const LIGHT = SUN.clone(), SUNP = new THREE.Vector3(-0.60, 0.50, 0.62).normalize();
const store = { get: () => { try { return localStorage.getItem('look3d'); } catch { return null; } }, set: v => { try { localStorage.setItem('look3d', v); } catch { } } };
async function setLook(v) {
	if (v === 'photo' && !envPhoto) { roomTex = await new EXRLoader().loadAsync('./plinko-3d/apartment.exr'); roomTex.mapping = THREE.EquirectangularReflectionMapping; roomTex.minFilter = roomTex.magFilter = THREE.LinearFilter; roomTex.generateMipmaps = false; const g = new THREE.PMREMGenerator(renderer); envPhoto = g.fromEquirectangular(roomTex).texture; g.dispose(); }
	look = v; const p = v === 'photo'; setMaterials(p, [main, ext]); space.far.visible = !p; scene.environment = p ? envPhoto : envSpace; scene.background = p ? roomTex : null; scene.environmentRotation.set(0, p ? ROOM : 0, 0); scene.backgroundRotation.set(0, p ? ROOM : 0, 0); scene.backgroundIntensity = 0.21; scene.backgroundBlurriness = 0.03; scene.environmentIntensity = p ? 0.5 : 0.85;
	sun.color.set(p ? 0xffdcb0 : 0xffecd2); sun.intensity = p ? 4.6 : 5; sun.shadow.radius = p ? 4.5 : 1; rim.intensity = p ? 0 : 0.8; LIGHT.copy(p ? SUNP : SUN); renderer.toneMapping = p ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = p ? 1.5 : 0.95; bloom.strength = p ? 0.03 : 0.22; view3.lens = p; grade.uniforms.photo.value = p ? 1 : 0; fx.gain = p ? 0.55 : 1; cat.plate.visible = cat.foot.visible = p; cat.m.material.color.set(p ? 0xb9b4bd : 0x8a8494);
	store.set(v); document.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', b.dataset.look === v));
}
const ROOM = 4.2;

// ---------- simulation clock + interpolation
let acc = 0, prev = new Map(), alpha = 1, clock = 0, raceTime = 0, page = 'lobby', lastSerial = 0, strikes = [];
const STEP = 1 / 60;
function snap() { for (const b of sim.balls) { let p = prev.get(b.id); if (!p) prev.set(b.id, p = {}); p.x = b.x; p.y = b.y; p.rot = b.rot; } }
function advance(dt) {
	acc = Math.min(acc + dt, 0.12);
	while (acc >= STEP) { snap(); sim.step(STEP); acc -= STEP; for (const b of sim.balls) if (b.recorded && !b.landed) { b.landed = true; b.vx = b.vy = b.omega = 0; b.magnetTime = 0; b.goneAt = clock; if (follow === b && !peek) peek = { x: b.x, y: b.y, t: 0.85 }; b.place = sim.state.finishOrder.findIndex(o => o.id === b.id) + 1; } if (sim.announcement_serial !== lastSerial) { lastSerial = sim.announcement_serial; onAnnounce(sim.announcement); } }
	alpha = acc / STEP;
}
const V = { x: 0, y: 0, rot: 0 };
function pos(b) { const p = prev.get(b.id); if (!p || Math.abs(p.x - b.x) + Math.abs(p.y - b.y) > 60) { V.x = b.x; V.y = b.y; V.rot = b.rot; } else { V.x = lerp(p.x, b.x, alpha); V.y = lerp(p.y, b.y, alpha); V.rot = lerp(p.rot, b.rot, alpha); } return V; }
const clean = s => s.replace(/벨켓/g, '파수꾼');
function onAnnounce(s) {
	const e = $('#say'); e.textContent = clean(s); e.classList.remove('on'); void e.offsetWidth; e.classList.add('on');
	const m = s.match(/^(⚡ 낙뢰|🌪️ 회오리) → (P\d+)$/u); if (m) { const b = sim.balls.find(b => b.name === m[2]); if (b) strikes.push({ k: m[1][0] === '⚡' ? 0 : 1, b, at: clock, x: b.x, y: b.y }); }
}

// ---------- camera
const view = { x: 23, y: 20, half: 21, yaw: -0.20, pitch: 0.24, uy: 0, up: 0, zoom: 1, vx: 0, vy: 0 }; let peek = null, foxSeen = -1, follow = null;
function leader() { let l = null, m = -1e9; for (const b of sim.balls) { if (b.landed) continue; const p = sim.camera_progress(b); if (p > m) { m = p; l = b; } } return l; }
function camera(dt) {
	let tx = 230, ty = 210, half = 205; const l = follow = leader(), B = sim.events.goalBelcatEvent;
	if (page === 'lobby') { ty = 330 + Math.sin(clock * 0.18) * 170; half = 215; }
	else if (B.active && B.t < 4.2) { const p = sim.events.goal_belcat_pos(); tx = p.x - 70; ty = p.y; half = 170; }
	else if (l) { const u = l.zone === 'vertical' ? 0 : l.zone === 'elbow' ? sst(0, 1, (sim.camera_progress(l) - 1420) / 172.8) : 1; const v = { x: 230 + (l.x - 230) * 0.25, y: l.y + 60, h: Math.max(100, sim.funnel_rest_half(l.y) + 24) }, h = l.zone === 'ext' ? { x: l.x, y: l.y, h: 118 } : { x: l.x + 25, y: 1535, h: 120 }; tx = lerp(v.x, h.x, u); ty = lerp(v.y, h.y, u); half = lerp(v.h, h.h, u); }
	else if (sim.state.finishOrder.length) { const e = sim.ext_end(); tx = e.x; ty = e.y; half = 150; }
	for (const b of sim.balls) if ((b.ufo_hit_at ?? -1) > foxSeen) { foxSeen = b.ufo_hit_at; peek = { b, t: 2.5 }; }
	if (peek) { peek.t -= dt; if (peek.b) { peek.x = peek.b.x; peek.y = peek.b.y; } tx = peek.x; ty = peek.y; half = 165; if (peek.t <= 0) peek = null; }
	const s = 1 - Math.exp(-dt * (peek ? 7 : 4.2)); view.x = lerp(view.x, tx * S, s); view.y = lerp(view.y, ty * S, s); view.half = lerp(view.half, half * S, 1 - Math.exp(-dt * 1.8));
	const asp = W / H, tan = Math.tan(cam.fov * Math.PI / 360); let dist = Math.max(view.half / (tan * Math.min(asp, 1.15)), 26 / tan * (asp > 1 ? 1 : 0.6)) * view.zoom; const yaw = view.yaw + view.uy, pit = view.pitch + view.up;
	const sh = sim.shake * 0.035, sx = Math.sin(clock * 71) * sh, sy = Math.cos(clock * 83) * sh;
	const cx = view.x + sx, cy = -view.y + sy; cam.position.set(cx + Math.sin(yaw) * Math.cos(pit) * dist, cy + Math.sin(pit) * dist, Math.cos(yaw) * Math.cos(pit) * dist); cam.lookAt(cx, cy, 0);
	const vh = tan * dist, R = Math.max(vh, view.half) * 1.12; sun.target.position.set(cx, cy, 0); sun.position.set(cx - 34, cy + 38, 62); const o = sun.shadow.camera; sun.position.set(cx + LIGHT.x * 85, cy + LIGHT.y * 85, LIGHT.z * 85); o.left = o.bottom = -R; o.right = o.top = R; o.near = 10; o.far = 170; o.updateProjectionMatrix(); if (look === 'photo') { cam.rotation.z += Math.sin(clock * 0.7) * 0.0016; cam.rotation.x += Math.sin(clock * 0.9 + 1) * 0.0007; cam.rotation.y += Math.sin(clock * 0.6 + 2) * 0.0008; } view3.f.value = dist - 0.5; view3.A.value = 14 * view3.mx.value / 15 * Math.sqrt(120 / dist); grade.uniforms.asp.value = W / H; return { cx, cy, dist, vh };
}
// ---------- track
let sigV = '', goalShown = 0; const HX = 340, NV = 152, NE = 22;
function track(dt) {
	const extd = sim.has_extension(), endX = extd ? sim.FINISH_X : sim.GOAL_X, nh = Math.round((endX - HX) / 10) + 1; let sig = '' + sim.wall_hits.length + sim.course_index; for (const h of sim.wall_hits) if (h.kind !== 'h') sig += (h.power * 10 | 0);
	const full = sig !== sigV; if (full) { sigV = sig; for (let i = 0; i < NV - 1; i++) { const y = -90 + i * 10, b = sim.funnel_bounds(Math.max(0, y)); main.set(i, b.left, y, b.right, y); } for (let i = 0; i <= NE; i++) { const a = Math.PI - Math.PI / 2 * i / NE, b = sim.elbow_bounds(a), c = Math.cos(a), s = Math.sin(a); main.set(NV - 1 + i, 340 + c * b.outer, 1420 + s * b.outer, 340 + c * b.inner, 1420 + s * b.inner); } }
	const t = sim.time_ms - (1 - alpha) * 16.67, h0 = NV - 1 + NE; for (let i = 1; i < nh; i++) { const x = HX + i * 10, b = sim.horizontal_bounds(x, t); main.set(h0 + i, x, b.bot, x, b.top); } main.build(h0 + nh, full ? 0 : h0);
	// extension grows like an extrusion
	const T = sim.finish_extra; goalShown = T < goalShown - 1 ? T : Math.min(T, goalShown + dt * 260); let end = { x: endX, y: 1530, dx: 1, dy: 0 };
	if (extd) { const line = sim.ext_centerline(), pts = []; let left = Math.max(12, goalShown), n = 0; const put = (x, y) => pts.push([x, y]);
		put(line[0].x, line[0].y); for (let i = 0; i < line.length - 1 && left > 0; i++) { const a = line[i], b = line[i + 1], d = a.distance_to(b), seg = Math.max(1, Math.ceil(d / 14)); for (let j = 1; j <= seg; j++) { const k = j / seg; if (d * k > left) { const e = left / d; put(a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e); break; } put(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k); } left -= d; }
		const w0 = sim.horizontal_bounds(1840, t), wv = (w0.top + w0.bot) / 2 - 1530; n = Math.min(260, pts.length); for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l, p = pts[i], o = wv * (1 - sst(1840, 1990, p[0])) * (Math.abs(p[1] - 1530) < 1 ? 1 : 0); ext.set(i, p[0] - dy * 41, p[1] + dx * 41 + o, p[0] + dy * 41, p[1] - dx * 41 + o); if (i === n - 1) end = { x: p[0], y: p[1] + o, dx, dy }; } ext.build(n); }
	else ext.build(0);
	// clamps along the rails
	K.clamp.begin(); const cl = (w, step, off) => { for (let i = off; i < w.n - 1; i += step) for (const A of [w.L, w.R]) { const B = A === w.L ? w.R : w.L; const x = A[i * 2], y = A[i * 2 + 1], tx = A[i * 2 + 2] - A[i * 2 - 2], ty = A[i * 2 + 3] - A[i * 2 - 1], l = Math.hypot(tx, ty) || 1; let nx = -ty / l, ny = tx / l; if (nx * (x - B[i * 2]) + ny * (y - B[i * 2 + 1]) < 0) { nx = -nx; ny = -ny; } K.clamp.add(x + nx * 0.72, y + ny * 0.72, 0, 1, 1, 1, Math.atan2(ny, nx) - Math.PI / 2 + Math.PI / 2 * 1 + Math.PI / 2); } }; cl(main, 6, 4); cl(ext, 5, 3); K.clamp.end();
	return end;
}
let pegSig = -1; const cT = new THREE.Color();
function pegs() {
	let s = sim.pegs.length + sim.race_serial * 1000; for (const p of sim.pegs) s += p.x; if (s === pegSig) return; pegSig = s; K.pegB.begin(); K.pegC.begin();
	const c = { gate: 0x4fe0c4, detour: 0xffcf7a }; for (const p of sim.pegs) { const w = Math.max(0.01, (p.hw * 2 - 7) * S), x = p.x * S, y = -p.y * S; K.pegB.color(K.pegB.add(x, y, -0.32, w, p.hh * 2 / 7, 1), cT.set(c[p.shortcut] ?? 0xffffff)); for (const e of [-1, 1]) K.pegC.add(x + e * w / 2, y, -0.32, 1, 1, 1); } K.pegB.end(); K.pegC.end();
}
// ---------- frame
let prevEl = 0; const foxFrame = f => { const p = f.phase; if (p < f.charge) { const k = (p * 12 | 0) % 34; return k < 18 ? k : 34 - k; } if (p < f.fire) return 18 + clamp((p - f.charge) / (f.fire - f.charge) * 12 | 0, 0, 11); if (p < f.end) { const k = ((p - f.fire) * 10 | 0) % 10; return 30 + (k < 6 ? k : 10 - k); } return clamp(29 - (clamp((p - f.end) / (f.cycle - f.end), 0, 1) * 29 | 0), 0, 29); };
function warpPath(b, k) { const e = k * k * (3 - 2 * k), d = sim.FOX_WARP_DROP; return [lerp(b.warp_from_x, d.x, e), lerp(b.warp_from_y, d.y, e) - 260 * Math.sin(Math.PI * e), 3.5 * Math.sin(Math.PI * e)]; }
function draw(dt) {
	const t = clock, E = sim.events, racing = sim.state.mode === 'RACING', el = sim.state.elapsed, end = track(dt); pegs(); const cv = camera(dt); space.update(t, cam, { x: view.x, y: -view.y }, look === 'photo');
	fx.begin(); beams.begin(t); beams.u.g.value = look === 'photo' ? 0.75 : 1; let li = 0; const light = (x, y, z, c, i) => { if (li < 3 && Math.abs(x - cv.cx) < 40 && Math.abs(y - cv.cy) < cv.vh * 1.3) { const l = lamps[li++]; l.position.set(x, y, z); l.color.set(c); l.intensity = Math.min(46, i * 0.07); } };
	const ws = sim.worker_shake_state(), warn = racing && el > 2 && ws.next_trigger - el < 0.9 && !ws.active; mat.led.uniforms.t.value = t; mat.led.uniforms.alarm.value = (ws.active || warn) && view.x > 30 ? 1 : 0;
	// mills, bombs
	K.mill.begin(); for (const w of sim.windmills) { const k = 0.35 + 0.65 * w.hp / 100; K.mill.add(w.x * S, -w.y * S, 0, k, k, 1, -(w.a + (alpha - 1) * w.s * STEP)); } K.mill.end();
	K.bomb.begin(); for (const b of sim.bombs) { K.bomb.add(b.x * S, -b.y * S + 0.1, -0.35, 1, 1, 1, Math.sin(t * 3 + b.w) * 0.12); fx.add(2, b.x * S, -b.y * S + 1.1, 0, 0.8 + 0.4 * Math.sin(t * 31 + b.w), 3, 1.3, 0.4, 0.9, t * 5); } K.bomb.end();
	// guardians
	K.turret.begin(); const near = (c) => { let b = null, m = 420; for (const o of sim.balls) if (!o.landed) { const d = Math.hypot(o.x - c.x, o.y - c.y); if (d < m) { m = d; b = o; } } return b; };
	const turret = (c, x, y, anim) => { const T = near({ x, y }); let want = T ? Math.atan2(-(T.y - y), T.x - x) : (c.home ?? 0); c.aim ??= want; let d = want - c.aim; d = Math.atan2(Math.sin(d), Math.cos(d)); c.aim += d * Math.min(1, dt * 5); const rec = anim > 0.6 ? (0.85 - anim) / 0.25 : anim / 0.6, X = x * S, Y = -y * S, k = 1.35; K.turret.add(X - Math.cos(c.aim) * rec * 0.35 * (anim > 0), Y - Math.sin(c.aim) * rec * 0.35 * (anim > 0), 0.6, k, k, k, c.aim); const g = 0.10 + anim * 1.8 + 0.04 * Math.sin(t * 3 + x); fx.add(0, X + Math.cos(c.aim) * 2.1, Y + Math.sin(c.aim) * 2.1, 1.1, 0.9 + anim * 1.8, 2.2, 0.95, 0.2, g); if (anim > 0.55) light(X + Math.cos(c.aim) * 2, Y + Math.sin(c.aim) * 2, 3, 0xff9a30, 260 * anim); };
	for (const c of E.verticalSentries) turret(c, c.x + (c.x < 230 ? -9 : 9), c.y, c.anim); for (const c of E.sentries) turret(c, c.x, c.y + (c.y < 1530 ? -6 : 6), c.anim); turret(E.__a ??= {}, 372, 650, E.belcatAnimA); turret(E.__b ??= {}, 445, 1434, E.belcatAnimB); K.turret.end();
	K.boss.begin(); K.orb.begin(); K.gyro.begin();
	for (const [B, P, beam, side] of [[E.goalBelcatEvent, E.goal_belcat_pos, E.goal_belcat_beam, 'right'], [E.leftBelcatEvent, E.left_belcat_pos, E.left_belcat_beam, 'left']]) if (B.active) {
		const p = P.call(E), bm = beam.call(E), X = p.x * S, Y = -p.y * S, st = B.stun_remaining > 0, k = 3.6, sx = bm.sx * S, sy = -bm.sy * S; const want = B.shotT > 0 ? Math.atan2(-(bm.ey - bm.sy), bm.ex - bm.sx) : side === 'right' ? Math.PI : 0; B.aim ??= want; B.aim += Math.atan2(Math.sin(want - B.aim), Math.cos(want - B.aim)) * Math.min(1, dt * 9); const z = 2.6;
		K.boss.add(X, Y, z, k, k, k, B.aim + (st ? Math.sin(t * 40) * 0.05 : 0), st ? 0.5 : 0); K.gyro.add(X, Y, z, 5.6, 5.6, 5.6, 0, t * (st ? 0.3 : 1.3), 0.6); K.gyro.add(X, Y, z, 6.4, 6.4, 6.4, 0, 1.2 - t * (st ? 0.2 : 0.9), t * 0.5);
		for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * (st ? 0.2 : 0.9), r = 7.3; K.orb.add(X + Math.cos(a) * r, Y + Math.sin(a) * r, z + Math.sin(a * 2 + t) * 1.2, 1.3, 1.3, 1.3, a - 1.57, t); fx.add(0, X + Math.cos(a) * r, Y + Math.sin(a) * r, z, 2, 2, 0.8, 0.15, st ? 0.1 : 0.35); }
		const ch = B.t >= 4.2 && !st && B.shotT <= 0 && B.shotTimer < 1 ? 1 - B.shotTimer : 0; if (ch > 0) for (let i = 0; i < 14; i++) { const a = i * 2.4, q = 1 - ((t * 1.6 + i / 14) % 1); fx.add(3, sx + Math.cos(a) * q * 6, sy + Math.sin(a) * q * 6, 2.5, 0.16, 5, 2.2, 0.5, ch); } fx.add(0, sx, sy, 3.4, 2.5 + ch * 3, 3, 1.3, 0.3, st ? 0.1 : 0.5 + ch * 1.6);
		if (B.shotT > 0) laser(sx, sy, 2.4, bm.ex * S, -bm.ey * S, 0, 2.4, 2.6, 0.75, 0.12, 0xff8a2a);
		const cs = E.boss_counter_state(B, side); if (cs.active) { const a = cs.position.x * S, b = -cs.position.y * S, p = 0.5 + 0.5 * Math.sin(t * 12); fx.add(1, a, b, 1.6, 2.4 + p * 0.5, 0.6, 3, 3.4, 1, 0, 1, 0.12); fx.add(1, a, b, 1.6, 4.2 * (1 - (t * 1.5 % 1)) + 1.4, 0.4, 2, 2.4, 0.8, 0, 1, 0.05); fx.add(2, a, b, 1.7, 2.6, 0.8, 3, 3.4, 0.8, t); }
		if (st) for (let i = 0; i < 5; i++) { const a = t * 4 + i * 1.257; fx.add(2, X + Math.cos(a) * 3.4, Y + 4.5 + Math.sin(a) * 0.9, 5, 1.1, 1, 3, 3.4, 1, t * 3); }
	} K.boss.end(); K.orb.end(); K.gyro.end();
	function laser(ax, ay, az, bx, by, bz, w, r, g, b, col) { beams.add(0, ax, ay, az, bx, by, bz, w, r, g, b, 1); const f = 0.85 + 0.15 * Math.sin(t * 60); fx.add(0, ax, ay, az, w * 1.9 * f, r, g, b, 1); fx.add(2, bx, by, bz + 0.8, w * 2.4 * f, r * 1.2, g * 1.2, b * 1.2, 1, t * 7); fx.add(0, bx, by, bz + 0.5, w * 1.7 * f, r, g, b, 1); for (let i = 0; i < 9; i++) { const q = (t * 2.7 + i * 0.37) % 1, a = i * 2.39 + (t * 3 | 0); fx.add(3, bx + Math.cos(a) * q * w * 2.6, by + Math.sin(a) * q * w * 2.6 - q * q * 1.5, bz + 0.6 + q, 0.13 * (1 - q) + 0.03, r * 2, g * 2, b * 2, 1 - q); } light(bx, by, 3, col, 700 * f); light(lerp(ax, bx, 0.4), lerp(ay, by, 0.4), 3.4, col, 420 * f); }
	if (E.laser) { const L = E.laser, dx = Math.cos(L.angle), dy = Math.sin(L.angle), ax = L.x * S, ay = -L.y * S; if (L.age < 0.55) { beams.add(2, ax, ay, 1, ax + dx * 65, ay - dy * 65, 0, 0.5, 3, 1.2, 0.3, 0.9); fx.add(0, ax, ay, 1.6, 1 + L.age * 5, 3, 1.3, 0.3, 1.2); } else laser(ax, ay, 1.1, ax + dx * 65, ay - dy * 65, 0, 1.5, 2.6, 0.75, 0.12, 0xff8a2a); }
	for (const p of E.projectiles) { const X = p.x * S, Y = -p.y * S, tr = p.tr ??= []; while (tr.length > 15) tr.shift(); if (!tr.length || Math.hypot(tr.at(-1)[0] - X, tr.at(-1)[1] - Y) > 0.22) tr.push([X, Y]); tr.forEach((q, i) => fx.add(0, q[0], q[1], 0.4, 0.22 + i * 0.035, 2.4, 0.8 + i * 0.02, 0.15, i / tr.length * 0.6)); fx.add(0, X, Y, 0.6, 1.25, 3.2, 1.5, 0.4, 1); fx.add(0, X, Y, 0.6, 0.45, 6, 5, 3, 1); light(X, Y, 1.8, 0xff9a40, 60); }
	// the cat
	const fp = sim.fox_position(), f = sim.fox_timing(), bobY = Math.sin(t * 1.1) * 0.25; if (!racing) f.phase = t % f.charge; cat.m.position.set(fp.x * S, -fp.y * S + 9.5 + bobY, 0.4); cat.m.rotation.y = Math.atan2(cam.position.x - cat.m.position.x, cam.position.z) * 0.85; cat.frame(foxFrame(f)); K.deck.begin(); K.deck.add(fp.x * S, -fp.y * S + 0.3 + bobY, 0, 1, 1, 0.62, 0, 0.12); K.deck.end(); fx.add(0, fp.x * S, -fp.y * S - 1.2 + bobY, 0, 7, 0.9, 0.45, 1.5, 0.5, 0, 1.5);
	if (racing && f.phase >= f.charge && f.phase < f.end) { const a = sim.fox_mouth(), b = sim.fox_beam_end(), ax = a.x * S, ay = -a.y * S + bobY, bx = b.x * S, by = -b.y * S, shr = sim.fox_shrink_mode(), c = shr ? [0.5, 2.6, 3.2] : [2.4, 0.7, 3.4]; if (f.phase < f.fire) { const q = (f.phase - f.charge) / (f.fire - f.charge); beams.add(2, ax, ay, 1, bx, by, 0.4, 0.5, ...c, 0.8); fx.add(0, ax, ay, 1.5, 1 + q * 4, ...c, 1); for (let i = 0; i < 18; i++) { const a = i * 2.4 + t * 3, k = 1 - ((t * 1.7 + i / 18) % 1); fx.add(3, ax + Math.cos(a) * k * 6, ay + Math.sin(a) * k * 6, 1.4, 0.15, c[0] * 2, c[1] * 2, c[2] * 2, q); } } else laser(ax, ay, 1, bx, by, 0.3, 2.3, ...c, shr ? 0x50e0ff : 0xb060ff); }
	// workers
	K.bot.begin(); K.arm.begin(); [386, 438, 490, 542].forEach((x, i) => { const hb = sim.horizontal_bounds(x), ef = ws.envelope * Math.sin(ws.phase / 1.6 * Math.PI * 6), wy = -hb.bot * S - 1.2, by = wy - 5.2 - ef * 0.5 + Math.sin(t * 1.4 + i) * 0.12; K.bot.add(x * S, by, 0.9, 0.95, 0.95, 0.95, ef * 0.08, 0, Math.sin(t * 0.7 + i * 2) * 0.22); for (const s of [-1, 1]) { const ax = x * S + s * 0.95, ay = by + 0.4, bx = x * S + s * 1.5, d = Math.hypot(bx - ax, wy - ay); K.arm.add(ax, ay, 0.9, 1, d, 1, Math.atan2(wy - ay, bx - ax) - Math.PI / 2); } fx.add(0, x * S, by - 2.6, 0.6, 0.9, 0.5, 1.5, 3, 0.8, 0, 0.7); if (warn) fx.add(2, x * S, by + 2.9, 2, 1.8, 4, 2, 0.4, Math.sin(t * 22) > 0 ? 1 : 0.2); }); K.bot.end(); K.arm.end();
	// helpers
	K.walker.begin(); for (const w of E.walkers) K.walker.add(w.x * S, -w.y * S + 0.45 + Math.abs(Math.sin(t * 9)) * 0.08, 0, w.dir, 1, 1); K.walker.end(); K.medic.begin(); if (E.healer) { const h = E.healer, X = h.x * S, Y = -h.y * S + Math.sin(t * 4) * 0.15; K.medic.add(X, Y, 0.9, 1, 1, 1, 0, 0, Math.sin(t) * 0.3); if (h.state === 'heal') fx.add(1, X + 2.6, Y, 1, 2 + h.t * 3, 0.4, 3, 1, 1); } K.medic.end();
	K.mole.begin(); if (E.mole) { const h = E.mole, z = h.state === 'rise' ? h.t / 0.3 : h.state === 'sink' ? 1 - h.t / 0.3 : 1; K.mole.add(h.x * S, -h.y * S - 1.2 + z * 0.4, -1.4 + z * 1.6, 1, 1, 1, h.state === 'dig' ? Math.sin(t * 60) * 0.08 : 0, 0, t * 18); if (h.state === 'dig') for (let i = 0; i < 6; i++) fx.add(3, h.x * S + Math.sin(t * 40 + i * 9) * 1.1, -h.y * S + ((t * 5 + i * 0.3) % 1) * 1.2, 0.5, 0.09, 4, 2.4, 0.8, 1); } K.mole.end();
	K.rocket.begin(); for (const m of E.missiles) { K.rocket.add(m.x * S, -m.y * S, 0.3, 1.6, 1.6, 1.6, 0, 0, t * 6); for (let i = 0; i < 6; i++) fx.add(0, m.x * S, -m.y * S - 1.1 - i * 0.35, 0.3, 0.55 - i * 0.05, 3, 1.4 - i * 0.18, 0.3, 0.9 - i * 0.12); } K.rocket.end();
	// saucers
	K.ufo.begin(); { const u = sim.giant_ufo, X = u.x * S + Math.sin(t * 0.5) * 0.6, Y = -u.y * S + 1.5 + Math.sin(t * 1.35) * 0.4, Z = 6.2; K.ufo.add(X, Y, Z, 5.4, 5.4, 5.4, Math.sin(t * 0.9) * 0.04, 0.35, t * 0.5); fx.add(0, X, Y - 2.2, Z, 3, 0.3, 1.5, 1.4, 0.6); const T = u.target_id >= 0 && u.remaining > 0 ? sim.ball_by_id(u.target_id) : null; let any = 0; if (T) { const p = pos(T); beams.add(0, X, Y - 1.9, Z, p.x * S, -p.y * S, 0, 1.6, 0.4, 2, 1.8, 0.8); fx.add(1, p.x * S, -p.y * S, 0.8, T.r * S + 0.9 + Math.sin(t * 9) * 0.15, 0.5, 3, 2.6, 1); light(p.x * S, -p.y * S, 2.4, 0x60ffe0, 160); }
		for (const b of sim.balls) if (b.warp_t >= 0 && b.warp_t > 0.85) any = Math.max(any, (b.warp_t - 0.85) / 0.75); if (any) { const d = sim.FOX_WARP_DROP; beams.add(0, X, Y - 1.9, Z, d.x * S, -d.y * S, 0, 4 * any, 0.2, 1.3, 1.2, any * 0.7); light(23, -84, 4, 0x60ffe0, 500 * any); } }
	// balls
	balls.begin(); tags.begin(); K.ice.begin(); K.shard.begin(); const sh = balls.shape.image.data; let dirty = false, col = cT;
	const zoomTag = clamp(cv.dist / 118, 0.55, 1.25) * (sim.balls.length > 24 ? 0.72 : 1);
	sim.balls.forEach(b => {
		col.setRGB(b.color.r, b.color.g, b.color.b, THREE.SRGBColorSpace); if (b.srev !== b.shape_revision || b.sser !== sim.race_serial) { b.srev = b.shape_revision; b.sser = sim.race_serial; sh.set(b.shape, b.id * 32); dirty = true; }
		const wk = sim.warp_progress(b), done = el - (b.warp_done_at ?? -10);
		if (wk >= 0) { // break apart -> fly to the saucer
			const i = balls.add(0, 0, -999, 0.001); balls.color(i, col); const X = b.warp_from_x * S, Y = -b.warp_from_y * S, r = b.r * S;
			if (wk < 0.3) { const f = wk / 0.3, a = 1 - f; fx.add(0, X, Y, 1, r * (10 - f * 4), 3, 1.4, 3.6, a * 1.6); fx.add(1, X, Y, 1, r + f * 11, 2.6, 1.4, 3.4, a * 1.3, 0, 1, 0.16); fx.add(1, X, Y, 1, r + f * 6.5, 3, 3, 3.4, a, 0, 1, 0.08); fx.add(2, X, Y, 1.5, 6 + f * 7, 3, 2, 4, a * 1.4, 0.4); light(X, Y, 4, 0xc070ff, 1500 * a); }
			for (let j = 0; j < 16; j++) { const ks = clamp((wk - j / 16 * 0.28) / 0.72, 0, 1), a0 = j * 0.3927, sc = Math.sin(ks * Math.PI) * (3.4 + 1.8 * Math.sin(j * 1.7)), sp = a0 + ks * 7 + t * 2, [px, py, pz] = warpPath(b, ks), Z = pz + 0.6; const sx = px * S + Math.cos(sp) * sc + (ks <= 0 ? Math.cos(a0) * r * 0.5 : 0), sy = -py * S + Math.sin(sp) * sc + (ks <= 0 ? Math.sin(a0) * r * 0.5 : 0), sz = Z + Math.sin(sp * 1.3) * sc * 0.6; const q = K.shard.add(sx, sy, sz, r * (0.70 - 0.22 * ks), undefined, undefined, a0 + ks * 12, ks * 9 + j, j * 2); if (q >= 0) K.shard.color(q, col); fx.add(0, sx, sy, sz, 1.1, 1.5, 0.7, 2.6, 0.8); for (let g = 1; g < 7; g++) { const kk = Math.max(0, ks - g * 0.012), s2 = a0 + kk * 7 + t * 2 - g * 0.05, w = warpPath(b, kk), c2 = Math.sin(kk * Math.PI) * (3.4 + 1.8 * Math.sin(j * 1.7)); fx.add(3, w[0] * S + Math.cos(s2) * c2, -w[1] * S + Math.sin(s2) * c2, w[2] + 0.6 + Math.sin(s2 * 1.3) * c2 * 0.6, 0.17 - g * 0.02, 1.8, 0.9, 3, 0.7 - g * 0.1); } }
			return;
		}
		if (b.landed) { // through the goal: the marble bursts into light and is gone
			const g = clock - (b.goneAt ?? -9), f = clamp(g / 0.75, 0, 1), dx = end.dx, dy = -end.dy, r = b.r * S, X = b.x * S + dx * g * 7, Y = -b.y * S + dy * g * 7, k = 1 - sst(0, 0.38, f), i = balls.add(f < 1 ? X : 0, Y, f < 1 ? FLOOR + r : -999, Math.max(0.001, r * k), undefined, undefined, -b.rot - g * 14); balls.color(i, col);
			if (f < 1) { const a = 1 - f, c = [col.r * 2.4 + 0.5, col.g * 2.4 + 0.45, col.b * 2.4 + 0.4]; fx.add(0, X, Y, 1, r * 4 + 2, ...c, a * 2); fx.add(2, X, Y, 1.4, (3 + f * 5) * (1 - f * 0.4), 3, 2.3, 1.3, a * 1.8, 0.4); fx.add(1, X, Y, 0.8, r + f * 6.5, 3, 2, 0.8, a * 1.6, 0, 1, 0.09); fx.add(1, X, Y, 0.8, r + f * 4, ...c, a * 1.5, 0, 1, 0.05);
				for (let j = 0; j < 34; j++) { const h = Math.sin(j * 91.7 + b.id * 7.1) * 0.5 + 0.5, an = j * 2.4 + h, d = (1 - (1 - f) ** 2.2) * (2 + h * 6), px = X + Math.cos(an) * d + dx * f * 3, py = Y + Math.sin(an) * d + dy * f * 3 - f * f * 2; fx.add(3, px, py, 0.6 + h * 3 * f, 0.17 * a + 0.03, c[0] * 2, c[1] * 2, c[2] * 2, a); if (j < 12) { const q = K.shard.add(px, py, 0.4 + h * 2, r * 0.3 * a, undefined, undefined, an + g * 9, g * 7 + j); if (q >= 0) K.shard.color(q, col); } } light(X, Y, 3.4, 0xffc070, 900 * a);
				if (f < 0.9) tags.add(X, Y + 2.4 + f * 3.4, 3, col, b.id, a * 1.4 > 1 ? 1 : a * 1.4); }
			if (b.zone === 'ext' && g < 0.8) { const h = g / 0.8; K.ufo.add(b.x * S, -b.y * S + 5 + h * h * 26, FLOOR + r + 2.4, 1.9, 1.9, 1.9, 0, 0.3, t + b.id); }
			return; }
		const p = pos(b), r = b.r * S, X = p.x * S, Y = -p.y * S, z = FLOOR + r * 0.98, on = done >= 0 && done < 0.6 ? sst(0, 0.35, done) : 1; const i = balls.add(X, Y, z, r * on, undefined, undefined, -p.rot); balls.color(i, col); if (i !== b.id) console.warn('order');
		if (done >= 0 && done < 0.6) { const f = done / 0.6; fx.add(0, X, Y, 1, r * (8 - f * 4), 0.7, 3, 2.8, 1.3 * (1 - f)); fx.add(1, X, Y, 1, r + 5 * (1 - f), 0.8, 3, 2.8, 1 - f); }
		tags.add(X, Y + r + zoomTag * 0.95, z + r + 0.4, col, b.id, 1); fx.add(0, X + r * 0.95, Y - r * 0.9, FLOOR + 0.05 + r * 0.12, r * 0.8, col.r * 0.9 + 0.12, col.g * 0.9 + 0.12, col.b * 0.9 + 0.12, look === 'photo' ? 0.7 : 0.8);
		if (b.freeze > 0) K.ice.add(X, Y, z, r * 1.65, undefined, undefined, b.id, b.id * 2);
		if (b.magnetTime > 0) { const T = sim.ball_by_id(b.magnetTarget); if (T && !T.landed && !(T.warp_t >= 0)) { const a = X, c = Y, u = pos(T); beams.add(1, a, c, z, u.x * S, -u.y * S, FLOOR + T.r * S, 0.9, 0.5, 1.1, 3.2, 1); } }
		const sk = el - (b.shrink_hit_at ?? -10); if (sk >= 0 && sk < 0.9) { const f = sk / 0.9; fx.add(0, X, Y, 1, r * (9 - f * 6), 0.5, 2.6, 3.2, 1.2 * (1 - f)); for (let j = 0; j < 3; j++) fx.add(1, X, Y, 1, Math.max(r + 0.2, (7 - j * 1.8) * (1 - f)), 0.7, 3, 3.4, (1 - f) * (1 - j * 0.2), 0, 1, 0.07); for (let j = 0; j < 8; j++) { const a = j * 0.785 + t * 4, d = 6 * (1 - f) + r; fx.add(3, X + Math.cos(a) * d, Y + Math.sin(a) * d, 1, 0.22, 2, 4, 5, 1 - f, a, 3); } }
		if (b.burn > 0) for (let j = 0; j < 4; j++) fx.add(0, X + Math.sin(t * 9 + j * 2) * r * 0.5, Y + r * 0.5 + ((t * 2 + j * 0.25) % 1) * 1.4, z + r, 0.5, 3, 1.1, 0.2, 0.7);
		if (b.knockTime > 0.6 && Math.hypot(b.vx, b.vy) > 260) for (let j = 1; j < 8; j++) fx.add(0, X - b.vx * S * j * 0.009, Y + b.vy * S * j * 0.009, z, r * (1.3 - j * 0.12), 2.6, 1.2, 0.4, 0.5 - j * 0.06);
		if (b.zone === 'ext') { // escort saucer with tractor beam
			const s = el - (b.escort_at ?? el), d = clamp(s / 0.45, 0, 1), fade = 1, hx = X + Math.sin(t * 2.3 + b.id) * 0.4, hy = Y + 5 + (1 - d) * 20 + (1 - fade) * 14 + Math.sin(t * 3.1 + b.id) * 0.25, hz = z + 2.4 + (b.id % 3) * 0.7; K.ufo.add(hx, hy, hz, 1.9, 1.9, 1.9, Math.sin(t * 1.7 + b.id) * 0.08, 0.3, t + b.id); if (d > 0.5) { beams.add(0, hx, hy - 0.75, hz, X, Y, z, r * 1.5, 0.2, 1.0, 0.95, 0.4 * fade); for (let j = 0; j < 3; j++) { const k = (t * 1.4 + j / 3) % 1; fx.add(1, lerp(X, hx, k), lerp(Y, hy - 0.7, k), lerp(z, hz, k) + 0.3, lerp(r * 1.5, 0.6, k), 0.3, 1.5, 1.4, (1 - k) * 0.6 * fade, 0, 1, 0.06); } } }
	}); if (dirty) balls.shape.needsUpdate = true; balls.end(); tags.end(zoomTag); K.ice.end(); K.shard.end(); K.ufo.end();
	// sky strikes
	strikes = strikes.filter(s => t - s.at < 0.55); for (const s of strikes) { const f = (t - s.at) / 0.55, p = pos(s.b), X = p.x * S, Y = -p.y * S; if (s.k === 0) { const a = f < 0.5 ? 1 : 2 - f * 2; beams.add(1, X + 5, Y + 34, 12, X, Y, 0, 2.6, 1.6, 2.4, 4.2, a * 1.8); fx.add(0, X, Y, 1.4, 6, 1.6, 2.4, 4, a); fx.add(2, X, Y, 1.6, 7, 2, 3, 5, a); light(X, Y, 5, 0xa8ccff, 2200 * a); } else for (let j = 0; j < 40; j++) { const h = j / 40, a = j * 0.9 - t * 16, r = 0.4 + h * 2.4; fx.add(0, X + Math.cos(a) * r, Y - 1 + h * 6, Math.sin(a) * r + 0.6, 0.45 + h * 0.3, 0.9, 1.4, 2, 0.6 * (1 - f)); } }
	for (const p of sim.particles) { const k = 1 - p.age / p.life, c = p.c; if (p.ring) fx.add(1, p.x * S, -p.y * S, 1, (p.r + p.age * 120) * S, 2.6, 1.2, 0.4, k); else if (p.flash) fx.add(0, p.x * S, -p.y * S, 1, p.r * S * 1.8, 2.6, 1.2, 0.4, k); else fx.add(3, p.x * S, -p.y * S, p.debris ? 0.2 : 0.5 + (1 - k) * 0.8, p.debris ? 0.11 : 0.17 * k + 0.05, c.r * c.r * (p.debris ? 0.9 : 3.4), c.g * c.g * (p.debris ? 0.9 : 3.4), c.b * c.b * (p.debris ? 0.9 : 3.4), k); }
	K.cap.begin(); K.cap.add(end.x * S, -end.y * S, 0, 1, 1, 1, Math.atan2(-end.dy, end.dx)); K.cap.end();
	// wind dust in the channel
	for (let i = 0; i < 46; i++) { const s = i * 37.7, lx = ((s * 7.3 + t * (0.5 + sim.windX * 0.05)) % 60 + 60) % 60 - 30, ly = ((s * 11.1 - t * (0.4 + sim.windY * 0.05)) % 90 + 90) % 90 - 45; fx.add(3, cv.cx + lx, cv.cy + ly, 3 + (i % 9) * 1.4, 0.035 + (i % 3) * 0.012, 0.7, 0.8, 1.2, 0.3 + 0.3 * Math.sin(t + i)); }
	// finish gate
	{ const X = end.x * S - end.dx * 4, Y = -end.y * S + end.dy * 4, a = Math.atan2(-end.dy, end.dx); fin.g.position.set(sim.has_extension() ? X : 184, sim.has_extension() ? Y : -((o => (o.top + o.bot) / 2)(sim.horizontal_bounds(1840))) * S, 0); fin.g.rotation.z = a; const gx = fin.g.position.x, gy = fin.g.position.y; fin.sign.position.set(gx, gy, 4.3); fin.sign.rotation.set(0.0, 0, Math.abs(end.dx) > 0.5 ? Math.PI / 2 : 0); K.post.begin(); for (const s of [-1, 1]) K.post.add(gx - Math.sin(a) * s * 5.4, gy + Math.cos(a) * s * 5.4, 0); K.post.end(); { const q = 0.75 + 0.25 * Math.sin(t * 5); for (const z of [-0.4, 2.6]) beams.add(0, gx - Math.sin(a) * 5, gy + Math.cos(a) * 5, z, gx + Math.sin(a) * 5, gy - Math.cos(a) * 5, z, 0.7, 2.4, 1.3, 0.35, q); }
		for (const d of decals) if (d.userData.wave) { const o = sim.horizontal_bounds(d.userData.wave); d.position.y = -(o.top + o.bot) / 2 * S; }
		const since = el - sim.extend_at, grow = sim.finish_extra - goalShown > 1; if (sim.has_extension() && (grow || since < 1.8)) { const f = grow ? 1 : clamp(1 - (since - 0.9) / 0.9, 0, 1), ex = end.x * S, ey = -end.y * S; fx.add(0, ex, ey, 0.5, 13, 2.4, 1.3, 0.35, f * 0.8); fx.add(1, ex, ey, 0.6, 3 + (t * 9 % 7), 3, 1.8, 0.5, f, 0, 1, 0.06); for (let i = 0; i < 18; i++) { const s = (i / 17 - 0.5) * 9, k = (t * 2 + i * 0.29) % 1; fx.add(3, ex - Math.sin(a) * s + Math.cos(a) * k * 4, ey + Math.cos(a) * s + Math.sin(a) * k * 4, 0.2, 0.13, 6, 3.4, 1, f * (1 - k)); } light(ex, ey, 4, 0xffb050, 900 * f); } }
	for (; li < 3; li++) lamps[li].intensity = 0; fx.end(); beams.end(); grade.uniforms.t.value = t; grade.uniforms.flash.value = sim.globalFlash > 0.01 ? Math.min(1, sim.globalFlash) : 0;
	comp.render(dt);
}
// ---------- HUD
const mc = $('#map'), mx = mc.getContext('2d'); let mapT = null;
function minimap() {
	let x1 = 1970, y1 = 1600, y0 = 0; for (const p of sim.ext_path) { x1 = Math.max(x1, p.x + 70); y1 = Math.max(y1, p.y + 70); y0 = Math.min(y0, p.y - 70); } const w = 132, h = 112, d = 2, k = Math.min((w - 14) / (x1 - 40), (h - 14) / (y1 - y0)); if (mc.width !== w * d) { mc.width = w * d; mc.height = h * d; } mapT = { k, y0 }; mx.setTransform(d, 0, 0, d, 0, 0); mx.clearRect(0, 0, w, h); const X = x => 7 + (x - 40) * k, Y = y => 7 + (y - y0) * k;
	mx.fillStyle = 'rgba(150,140,215,.34)'; mx.strokeStyle = '#cfc4ff'; mx.lineWidth = 1; mx.beginPath(); for (let y = 0; y <= 1420; y += 40) mx.lineTo(X(230 - sim.funnel_rest_half(y)), Y(y)); mx.lineTo(X(205), Y(1500)); mx.lineTo(X(300), Y(1571)); mx.lineTo(X(1840), Y(1571)); mx.lineTo(X(1840), Y(1489)); mx.lineTo(X(300), Y(1489)); for (let y = 1420; y >= 0; y -= 40) mx.lineTo(X(230 + sim.funnel_rest_half(y)), Y(y)); mx.closePath(); mx.fill(); mx.stroke();
	if (sim.has_extension()) { mx.lineJoin = 'round'; for (const [c, g] of [['#cfc4ff', 82], ['#4a4375', 50]]) { mx.strokeStyle = c; mx.lineWidth = Math.max(g > 60 ? 3 : 1.4, g * k); mx.beginPath(); for (const p of sim.ext_path) mx.lineTo(X(p.x), Y(p.y)); mx.stroke(); } }
	const e = sim.ext_end(), hot = sim.state.elapsed - sim.extend_at < 1.8; mx.fillStyle = '#ffc25e'; mx.beginPath(); mx.arc(X(e.x), Y(e.y), hot ? 4 + 2 * Math.sin(clock * 20) : 3, 0, 7); mx.fill(); mx.strokeStyle = 'rgba(140,240,255,.8)'; mx.lineWidth = 1; mx.strokeRect(X(view.x * 10 - view.half * 10), Y(view.y * 10 - 260), view.half * 20 * k, 520 * k);
	const l = leader(); for (const b of sim.balls) { if (b === l || b.landed) continue; mx.globalAlpha = b.recorded ? 0.4 : 1; mx.fillStyle = css(b.color); mx.beginPath(); mx.arc(X(b.x), Y(b.y), 2.6, 0, 7); mx.fill(); } mx.globalAlpha = 1; if (l) { mx.fillStyle = css(l.color); mx.beginPath(); mx.arc(X(l.x), Y(l.y), 3.6, 0, 7); mx.fill(); mx.strokeStyle = '#ffd98a'; mx.lineWidth = 1.6; mx.stroke(); mx.fillStyle = '#ffe2a6'; mx.font = '700 10px system-ui'; mx.textAlign = 'center'; mx.fillText(l.name, X(l.x), Y(l.y) - 6); }
}
const css = c => `rgb(${c.r * 255 | 0},${c.g * 255 | 0},${c.b * 255 | 0})`, TR = { heavy: '무거움', bouncy: '탄력', small: '작음' };
mc.addEventListener('pointerdown', e => { e.stopPropagation(); const r = mc.getBoundingClientRect(); peek = { x: (e.clientX - r.left - 7) / mapT.k + 40, y: (e.clientY - r.top - 7) / mapT.k + mapT.y0, t: 2 }; });
let hudAt = 0, rankKey = '';
function hud() {
	if (clock - hudAt < 0.1 && clock > hudAt) return; hudAt = clock; if (page === 'lobby') return; minimap(); $('#time').textContent = sim.state.elapsed.toFixed(1) + ' s'; $('#quota').textContent = `${sim.state.finishOrder.length} / ${sim.balls.length}명`;
	const done = sim.state.mode === 'FINISHED'; if (done && page === 'race') { page = 'done'; $('#rank').hidden = false; } $('#again').hidden = !done;
	const key = sim.state.finishOrder.length + ':' + $('#rank').hidden + ':' + (clock * 2 | 0); if (!$('#rank').hidden && key !== rankKey) { rankKey = key; const f = sim.state.finishOrder, ids = new Set(f.map(o => o.id)), rest = sim.balls.filter(b => !ids.has(b.id)).sort((a, b) => sim.camera_progress(b) - sim.camera_progress(a)); $('#list').innerHTML = [...f.map((o, i) => `<li class="${i < 3 ? 'm' + i : ''}"><b>${i + 1}</b><i style="background:${css(o.color)}"></i><span>${o.name}</span><em>${TR[o.trait]}</em><u>${o.time.toFixed(2)} s</u></li>`), ...rest.map((b, i) => `<li class="run"><b>${f.length + i + 1}</b><i style="background:${css(b.color)}"></i><span>${b.name}</span><em>${TR[b.trait]}</em><u>달리는 중</u></li>`)].join(''); $('#rt').textContent = done ? '최종 순위' : '실시간 순위'; }
}
// ---------- lobby
const SK = ['magnet', 'ice', 'grow'], SN = { magnet: ['자석', '#6d8dff'], ice: ['얼리기', '#7fdcff'], grow: ['커져라', '#d98cff'] };
function roll() { for (let i = 0; i < 50; i++) sim.skill_choices[i] = SK[Math.random() * 3 | 0]; } if (TEST) for (let i = 0; i < 50; i++) sim.skill_choices[i] = SK[i % 3]; else roll();
function lobby() { $('#n').textContent = count + '명'; $('#nr').value = count; $('#members').innerHTML = [...Array(count)].map((_, i) => { const s = SN[sim.skill_choices[i]]; return `<li><i style="background:${css(sim.player_color(i, count))}"></i>P${i + 1}<em style="color:${s[1]}">${s[0]}</em></li>`; }).join(''); }
function setCount(n) { count = clamp(n, 1, 50); lobby(); } function toLobby() { page = 'lobby'; sim.reset(count, seed = (Math.random() * 1e9) | 0); prev.clear(); goalShown = 0; peek = null; foxSeen = -1; strikes = []; pegSig = -1; sigV = ''; document.body.className = 'lobby'; $('#rank').hidden = true; lobby(); }
function start() { sim.reset(count, TEST ? seed : (Math.random() * 1e9) | 0); prev.clear(); lastSerial = 0; goalShown = 0; peek = null; foxSeen = -1; strikes = []; pegSig = -1; sigV = ''; sim.set_course(0); sim.start_race(); snap(); acc = 0; view.uy = view.up = 0; view.zoom = 1; page = 'race'; document.body.className = 'race'; $('#rank').hidden = true; }
$('#minus').onclick = () => setCount(count - 1); $('#plus').onclick = () => setCount(count + 1); $('#nr').oninput = e => setCount(+e.target.value); $('#reroll').onclick = () => { roll(); lobby(); }; $('#go').onclick = start; $('#again').onclick = start; document.querySelectorAll('[data-look]').forEach(b => b.onclick = () => setLook(b.dataset.look)); $('#back').onclick = toLobby; $('#home').onclick = toLobby; $('#rb').onclick = () => { $('#rank').hidden = !$('#rank').hidden; }; $('#rc').onclick = () => { $('#rank').hidden = true; };
// drag to look around, pinch / wheel to zoom, double-tap to reset
const pt = new Map(); let pin = 0, tap = 0; const cvs = $('#c');
cvs.addEventListener('pointerdown', e => { cvs.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); pin = 0; if (pt.size === 1) { if (performance.now() - tap < 300) { view.uy = view.up = 0; view.zoom = 1; } tap = performance.now(); } });
cvs.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) { view.uy = clamp(view.uy - dx * 0.005, -0.75, 1.1); view.up = clamp(view.up + dy * 0.004, -0.75, 0.6); } else { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) view.zoom = clamp(view.zoom * pin / d, 0.4, 2.2); pin = d; } });
for (const k of ['pointerup', 'pointercancel']) cvs.addEventListener(k, e => { pt.delete(e.pointerId); pin = 0; }); addEventListener('wheel', e => { if (e.target === cvs) view.zoom = clamp(view.zoom * Math.exp(e.deltaY * 0.001), 0.4, 2.2); }, { passive: true });
// ---------- loop with automatic quality
let last = 0, slow = 0, fast = 0, frames = 0;
function tune(ms) { frames++; if (frames < 40) return; if (ms > 24) { slow++; fast = 0; } else { fast++; slow = Math.max(0, slow - 0.5); } if (slow > 45) { slow = 0; if (q.pr > 1.01) { q.pr = Math.max(1, q.pr - 0.25); resize(); } else if (view3.lens && ms > 40) view3.lens = false; else if (view3.ao) view3.ao = false; else if (bloom.enabled && ms > 34) bloom.enabled = false; else if (q.pr > 0.8) { q.pr = 0.75; resize(); } } }
function frame(now) { const ms = now - last; last = now; const dt = Math.min(0.1, ms / 1000); clock += dt; if (page !== 'lobby') advance(dt); else { sim.time_ms += dt * 1000; for (const w of sim.windmills) w.a += w.s * dt; } draw(dt); hud(); if (ms < 200) tune(ms); requestAnimationFrame(frame); }
lobby(); document.body.className = 'lobby'; const ready = setLook(url.get('look') ?? store.get() ?? 'photo').catch(() => setLook('space'));
if (TEST) window.T = { sim, setLook, cat, mat, scene, comp, view3, sun, fx, beams, lamps, bloom, space, main, ext, cam, start, setCount, view, renderer, THREE, run(sec) { for (let i = 0; i < sec * 60; i++) { clock += STEP; acc = STEP + 1e-9; advance(0); if (i > sec * 60 - 40 || i % 6 === 0) { camera(i > sec * 60 - 40 ? STEP : 0.1); } for (const p of sim.events.projectiles) { const q = p.tr ??= []; if (!(i % 2)) q.push([p.x * S, -p.y * S]); if (q.length > 15) q.shift(); } } goalShown = Math.min(sim.finish_extra, goalShown + sec * 260); acc = 0; alpha = 1; snap(); }, shot(dt = STEP) { clock += dt; draw(dt); hudAt = -1; hud(); }, far() { renderer.render(space.far, cam); return cvs.toDataURL('image/jpeg', .9); }, find(fn, max = 200) { for (let i = 0; i < max * 60; i++) { this.run(STEP); if (fn(sim)) return sim.state.elapsed; } return -1; } };
else ready.then(() => requestAnimationFrame(t => { last = t; frame(t); setTimeout(() => $('#load').classList.add('off'), 700); }));
if (TEST) $('#load').classList.add('off');
