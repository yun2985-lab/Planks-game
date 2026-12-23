import * as THREE from 'three';
import { Kit, G, merge } from './kit.js';
import { tex } from './space.js';
const Std = o => new THREE.MeshStandardMaterial(o), Phy = o => new THREE.MeshPhysicalMaterial(o);
export function materials() {
	const panel = tex('panel', true, true), pn = tex('panel_n', false, true), pr = tex('panel_r', false, true), rn = tex('rock_n', false, true);
	const m = {
		floor: Std({ map: panel, normalMap: pn, roughnessMap: pr, metalnessMap: pr, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.92, metalness: 0.9, envMapIntensity: 1.25, color: 0x9a9cb8, side: THREE.DoubleSide }),
		rail: Std({ color: 0xe6e4f2, metalness: 0.75, roughness: 0.55, roughnessMap: pr, envMapIntensity: 1.5, side: THREE.DoubleSide }),
		steel: Std({ color: 0xd3d7e2, metalness: 0.9, roughness: 0.27 }), bar: Phy({ color: 0xbfa9ee, metalness: 0.3, roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.12 }), dark: Std({ color: 0x23252e, metalness: 0.9, roughness: 0.42 }),
		copper: Std({ color: 0xd98a5c, metalness: 1, roughness: 0.24 }), gold: Std({ color: 0xffc765, metalness: 1, roughness: 0.22 }),
		paint: Phy({ color: 0xf2a81d, metalness: 0.1, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.18, normalMap: rn, normalScale: new THREE.Vector2(0.05, 0.05) }),
		ceramic: Phy({ color: 0xc9ccd4, metalness: 0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }),
		rubber: Std({ color: 0x15161a, metalness: 0, roughness: 0.8 }), red: Phy({ color: 0xc3211d, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1 }),
		amber: Phy({ color: 0xffa02e, emissive: 0xff6a00, emissiveIntensity: 1.1, roughness: 0.06, metalness: 0.1, clearcoat: 1, flatShading: true }),
		glass: Phy({ color: 0xbfe9ff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.28, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false }),
		ice: Phy({ color: 0xd6f3ff, roughness: 0.12, metalness: 0, transparent: true, opacity: 0.5, clearcoat: 1, envMapIntensity: 2, flatShading: true, depthWrite: false }),
		cyanGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.6, 2.4) }), warmGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.9, 0.6) }), redGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.35, 0.2) }),
		shard: Phy({ color: 0xffffff, roughness: 0.15, clearcoat: 1, flatShading: true }),
		led: new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: 0 }, alarm: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
			fragmentShader: 'uniform float t,alarm; varying vec2 u; void main(){ float k=floor(u.x/6.); float d=step(.12,fract(u.x/6.))*step(fract(u.x/6.),.88); vec3 c=mod(k,2.)<.5?vec3(.25,1.25,1.5):vec3(1.35,.45,1.45); float run=smoothstep(.0,.25,fract(u.x/42.-t*.55))*smoothstep(.45,.2,fract(u.x/42.-t*.55)); c=c*(.75+run*2.6); c=mix(c,vec3(3.2,1.1,.15)*(.35+.65*step(.5,fract(t*4.))),alarm); float e=smoothstep(0.,.25,u.y)*smoothstep(1.,.75,u.y); gl_FragColor=vec4(c*d*e+vec3(.012),1.);}' }),
	};
	return m;
}
/** Balls: polished resin marbles. Their outline comes from the simulation, so every dent is real. */
export function makeBalls(scene, max) {
	const shape = new THREE.DataTexture(new Float32Array(32 * max).fill(1), 32, max, THREE.RedFormat, THREE.FloatType); shape.needsUpdate = true;
	const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 896; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 896); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
	for (let i = 0; i < 50; i++) { x.font = `800 ${i > 8 ? 78 : 96}px "Arial Black",Arial,sans-serif`; x.fillText(i + 1, (i % 8) * 128 + 64, (i >> 3) * 128 + 68); }
	const num = new THREE.CanvasTexture(cv); num.anisotropy = 8;
	const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.2 });
	const u = { uShape: { value: shape }, uNum: { value: num } };
	const head = `uniform sampler2D uShape; varying vec3 vO; varying float vId; varying float vDmg; float prof(float a){ float f=a/6.2831853*32.+64.; int i=int(floor(f)); float r0=texelFetch(uShape,ivec2(i%32,gl_InstanceID),0).r, r1=texelFetch(uShape,ivec2((i+1)%32,gl_InstanceID),0).r; return mix(r0,r1,smoothstep(0.,1.,fract(f))); }`;
	const bv = `float k=length(position.xy); float an=atan(-position.y,position.x); float pr=prof(an); float mean=0.; for(int i=0;i<32;i+=4) mean+=texelFetch(uShape,ivec2(i,gl_InstanceID),0).r/8.; float w=smoothstep(.0,.95,k); float sc=mix(mean,pr,w); vO=position; vId=float(gl_InstanceID); vDmg=clamp((1.-mean)*3.4,0.,1.);`;
	mat.onBeforeCompile = s => {
		Object.assign(s.uniforms, u);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + head)
			.replace('#include <beginnormal_vertex>', `${bv} float dr=(prof(an+.12)-prof(an-.12))/.24/max(pr,.3); vec2 tg=k>1e-4?vec2(position.y,-position.x)/k:vec2(0.); vec3 objectNormal=normalize(normal-vec3(tg*-1.,0.)*-dr*w*k);`)
			.replace('#include <begin_vertex>', 'vec3 transformed=position*sc;');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
			uniform sampler2D uNum; varying vec3 vO; varying float vId; varying float vDmg;
			vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
			float vor(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
			float gCrack=0.; float gLbl=0.;`)
			.replace('#include <color_fragment>', `#include <color_fragment>
			{ vec3 o=normalize(vO); vec3 base=diffuseColor.rgb; float sw=sin(o.x*3.+o.y*5.+sin(o.z*4.+vId)*1.6+sin(o.y*7.)*.5); base=mix(base*.55,base*1.12+.02,smoothstep(-.7,.8,sw)); float band=smoothstep(.05,.0,abs(sw-.1)-.10); base=mix(base,vec3(.93,.91,.86),band*.75);
			 float d=length(vO.xy); float disc=smoothstep(.56,.53,d)*step(0.,vO.z); if(disc>0.){ vec2 q=vO.xy/.56*.5+.5; float id=vId; vec2 cell=vec2(mod(id,8.),floor(id/8.)); vec2 uvn=vec2((cell.x+clamp(q.x,.03,.97))/8.,1.-(cell.y+1.-clamp(q.y,.03,.97))/7.); float tx=texture2D(uNum,uvn).r; base=mix(base,mix(vec3(.94,.93,.90),vec3(.02),tx),disc);} 
			 float v=vor(vO*2.6+vId*3.1); float w=.02+vDmg*.10; float g=smoothstep(.0,.7,vDmg*1.6-h3(floor(vO*1.7)+vId).x*.5); gCrack=smoothstep(w,w*.25,v)*g; base=mix(base,vec3(.018,.014,.02),gCrack*.95); base=mix(base,base*.72+vec3(.05),g*.35*smoothstep(.0,.4,v)); diffuseColor.rgb=base; }`)
			.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor+vDmg*.28,.95,gCrack);')
			.replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\n')
			.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.clearcoat*=(1.-gCrack)*(1.-vDmg*.55);');
	};
	const kit = new Kit(scene, max, [[new THREE.SphereGeometry(1, 48, 32), mat]]); kit.shape = shape; return kit;
}
/** Upright name plates. */
export function makeTags(scene, max) {
	const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 448; const x = cv.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
	for (let i = 0; i < 50; i++) { const X = (i % 8) * 128, Y = (i >> 3) * 64; x.font = '800 46px system-ui,"Noto Sans KR",Arial,sans-serif'; x.fillStyle = '#fff'; x.fillText('P' + (i + 1), X + 64, Y + 34); }
	const map = new THREE.CanvasTexture(cv); map.anisotropy = 4; const q = new THREE.PlaneGeometry(2, 1), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
	const at = {}; for (const k of ['aP', 'aC']) g.setAttribute(k, at[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage));
	const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: map }, s: { value: 1 } },
		vertexShader: 'attribute vec4 aP,aC; uniform float s; varying vec2 u,q; varying vec4 c; void main(){ q=uv; float i=floor(aC.w); u=(vec2(mod(i,8.),6.-floor(i/8.))+uv)/vec2(8.,7.); c=vec4(aC.rgb,aP.w); vec4 m=viewMatrix*vec4(aP.xyz,1.); m.xy+=position.xy*s*vec2(1.05,1.15); gl_Position=projectionMatrix*m; }',
		fragmentShader: 'uniform sampler2D map; varying vec2 u,q; varying vec4 c; void main(){ vec2 p=(q-.5)*vec2(2.,1.); vec2 d=abs(p)-vec2(.88-.36,.0); float r=length(max(d,0.))-.36; float f=smoothstep(.03,.0,r); float b=smoothstep(.03,.0,abs(r+.02)-.022); float t=texture2D(map,u).a; vec3 k=mix(c.rgb*.42,vec3(1.),max(b*.8,t)); gl_FragColor=vec4(k,f*c.a*.93); }' }));
	mesh.frustumCulled = false; mesh.renderOrder = 30; scene.add(mesh); let n = 0;
	return { mesh, begin() { n = 0; }, add(px, py, pz, col, id, a) { at.aP.array.set([px, py, pz, a], n * 4); at.aC.array.set([col.r, col.g, col.b, id + 0.01], n * 4); n++; }, end(scale) { g.instanceCount = n; at.aP.needsUpdate = at.aC.needsUpdate = true; mesh.material.uniforms.s.value = scale; mesh.visible = n > 0; } };
}
const barGeo = () => { const s = new THREE.Shape(); const p = [[-0.875, -0.35], [0.72, -0.35], [0.83, -0.31], [0.875, -0.22], [0.875, 0.22], [0.83, 0.31], [0.72, 0.35], [-0.875, 0.35]]; p.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5).rotateY(-Math.PI / 2); };
export function makeActors(scene, m) {
	const k = {};
	k.pegB = new Kit(scene, 420, [[barGeo(), m.bar]]);
	k.pegC = new Kit(scene, 840, [[G.lathe([[0, -0.85], [0.35, -0.85], [0.35, 0.72], [0.31, 0.83], [0.22, 0.875], [0, 0.875]], 'z', 20), m.steel]]);
	const blade = [0, 1, 2, 3].map(i => G.box(1.95, 0.66, 0.3, 1.2, 0, 0.25, 0, 0.09).rotateX(0.32).rotateZ(i * Math.PI / 2)), tip = [0, 1, 2, 3].map(i => G.box(0.34, 0.7, 0.34, 2.12, 0, 0.25, 0, 0.1).rotateX(0.32).rotateZ(i * Math.PI / 2));
	k.mill = new Kit(scene, 14, [[blade, m.paint], [tip, m.rubber], [[G.lathe([[0, -1.2], [0.85, -1.2], [0.8, -1.02], [0.36, -0.9], [0.3, -0.2], [0.55, -0.12], [0.6, 0.35], [0.46, 0.66], [0.2, 0.82], [0, 0.85]], 'z', 32), ...[0, 1, 2, 3, 4, 5].map(i => G.cyl(0.07, 0.07, 0.12, Math.cos(i * 1.047) * 0.42, Math.sin(i * 1.047) * 0.42, 0.62, 'z', 6))], m.steel]]);
	// guardian: ceramic turret with an amber hexagonal crystal emitter (barrel along +X)
	const ring = G.tor(0.98, 0.13, 0, 0, 0, 0, 0), fins = [-1, 1].map(s => G.box(1.15, 0.2, 0.7, -0.35, s * 0.86, 0.1, s * 0.5));
	const T = [[[G.sph(0.82, 0, 0, 0.2, 1.08, 0.9, 0.92, 32), ...fins], m.ceramic], [[ring, G.cyl(0.42, 0.52, 0.5, 0.75, 0, 0.2, 'x', 28), G.tor(0.47, 0.07, 1.0, 0, 0.2, 0, Math.PI / 2)], m.copper], [[G.cyl(0.72, 0.6, 0.9, 0, 0, -0.6), G.cyl(0.95, 0.95, 0.22, 0, 0, -1.05), G.box(0.5, 0.16, 0.5, -0.8, 0, 0.55)], m.dark], [[G.hex(0.26, 0.7, 0.36, 1.2, 0, 0.2), G.hex(0.15, 0.4, 0.3, -0.45, 0.32, 0.95, 'y').rotateX(0.5), G.hex(0.12, 0.3, 0.24, -0.15, -0.1, 0.98, 'y').rotateX(1.1)], m.amber]];
	k.turret = new Kit(scene, 20, T);
	k.boss = new Kit(scene, 2, [...T, [[-0.42, 0.42].map(z => G.tor(1.28, 0.055, 0, 0, z))].map(g => [g, m.gold])[0]]);
	k.orb = new Kit(scene, 16, [[G.hex(0.3, 0.9, 0.5, 0, 0, 0, 'y'), m.amber]]);
	k.gyro = new Kit(scene, 4, [[[G.tor(1, 0.035, 0, 0, 0, 0, 0, 72), ...[0, 1, 2, 3].map(i => G.box(0.22, 0.12, 0.16, Math.cos(i * 1.571), Math.sin(i * 1.571), 0, i * 1.571))], m.gold]]);
	// saucer
	const hull = G.lathe([[0, -0.32], [0.3, -0.34], [0.42, -0.26], [0.75, -0.2], [0.98, -0.05], [1.0, 0.0], [0.97, 0.05], [0.7, 0.16], [0.5, 0.21], [0.46, 0.26], [0, 0.26]], 'y', 72);
	const lamps = [...Array(14)].map((_, i) => G.sph(0.035, Math.cos(i * 0.4488) * 0.86, 0.075, Math.sin(i * 0.4488) * 0.86, 1, 0.7, 1, 8));
	k.ufo = new Kit(scene, 51, [[hull, m.steel], [[G.tor(0.72, 0.03, 0, 0.16, 0, Math.PI / 2), G.tor(0.99, 0.028, 0, 0, 0, Math.PI / 2), G.cyl(0.32, 0.36, 0.1, 0, -0.33, 0, 'y', 32)], m.dark], [[...lamps, G.cyl(0.25, 0.25, 0.03, 0, -0.385, 0, 'y', 32)], m.cyanGlow], [G.sph(0.44, 0, 0.2, 0, 1, 0.95, 1, 32), m.glass]]);
	// construction robots that shake the tube
	k.bot = new Kit(scene, 4, [[[G.box(1.7, 1.9, 1.3, 0, -0.2, 0, 0, 0.34), G.sph(0.78, 0, 1.45, 0, 1, 0.86, 0.9)], m.ceramic], [[G.sph(0.86, 0, 1.72, 0, 1, 0.72, 1), G.cyl(1.08, 1.08, 0.09, 0, 1.72, 0.05, 'y', 36), G.box(0.18, 0.5, 1.3, 0, 2.16, 0)], m.paint], [[G.box(0.96, 0.42, 0.3, 0, 1.4, 0.62, 0, 0.1), G.box(0.5, 0.9, 0.7, -0.45, -1.5, 0), G.box(0.5, 0.9, 0.7, 0.45, -1.5, 0), G.box(1.2, 0.5, 0.2, 0, 0.1, 0.62)], m.dark], [[-0.22, 0.22].map(a => G.sph(0.1, a, 1.42, 0.78, 1, 1.2, 0.5, 12)), m.cyanGlow]]);
	k.arm = new Kit(scene, 8, [[[G.cyl(0.16, 0.16, 1, 0, 0.5, 0, 'y', 14)], m.steel], [[G.cyl(0.27, 0.27, 0.45, 0, 0.22, 0, 'y', 16), G.sph(0.3, 0, 0, 0)], m.paint]]);
	k.bomb = new Kit(scene, 60, [[G.sph(0.72, 0, 0, 0), m.dark], [[G.cyl(0.26, 0.26, 0.2, 0, 0.74, 0, 'y', 16), G.tor(0.73, 0.05, 0, 0, 0, 0, Math.PI / 2)], m.gold], [G.sph(0.13, 0, 0.98, 0, 1, 1, 1, 8), m.redGlow]]);
	k.walker = new Kit(scene, 3, [[[G.box(0.95, 0.8, 0.85, 0, 0.35, 0, 0, 0.2)], m.paint], [[G.box(1.2, 0.4, 1, 0, -0.25, 0, 0, 0.17), G.box(0.5, 0.28, 0.2, 0.18, 0.42, 0.44)], m.rubber], [G.sph(0.09, 0.2, 0.42, 0.55, 1, 1, 1, 8), m.cyanGlow]]);
	k.medic = new Kit(scene, 1, [[[G.sph(0.72, 0, 0, 0, 1, 0.8, 1), G.cyl(0.95, 0.95, 0.1, 0, 0.55, 0, 'y')], m.ceramic], [[G.box(0.62, 0.2, 0.14, 0, 0, 0.7), G.box(0.2, 0.62, 0.14, 0, 0, 0.7)], m.red]]);
	k.mole = new Kit(scene, 1, [[[G.sph(0.66, 0, -0.1, 0)], m.paint], [[new THREE.ConeGeometry(0.42, 1, 18, 5).translate(0, 0.8, 0), G.tor(0.42, 0.09, 0, 0.34, 0, Math.PI / 2)], m.steel]]);
	k.rocket = new Kit(scene, 12, [[[G.lathe([[0, 0.75], [0.12, 0.62], [0.22, 0.35], [0.24, -0.4], [0.17, -0.55], [0, -0.55]], 'y', 20)], m.ceramic], [[0, 1, 2].map(i => G.box(0.32, 0.36, 0.05, 0.3, -0.38, 0).rotateY(i * 2.09)), m.red]]);
	k.ice = new Kit(scene, 50, [[new THREE.DodecahedronGeometry(1, 0), m.ice]], { cast: false });
	k.shard = new Kit(scene, 800, [[new THREE.TetrahedronGeometry(1, 0), m.shard]]);
	k.clamp = new Kit(scene, 260, [[[G.box(0.55, 1.65, 0.62, 0, 0, 1.05, 0, 0.12)], m.dark], [[-0.5, 0.5].map(y => G.cyl(0.12, 0.12, 0.12, 0, y, 1.4, 'z', 6)), m.steel]]);
	k.deck = new Kit(scene, 1, [[[G.lathe([[0, -0.6], [2, -0.75], [7.2, -0.35], [8.6, -0.1], [8.8, 0.05], [8.6, 0.2], [0, 0.2]], 'y', 72)], m.dark], [[G.tor(8.75, 0.12, 0, 0.05, 0, Math.PI / 2, 0, 90), G.tor(5.4, 0.05, 0, 0.22, 0, Math.PI / 2, 0, 80)], m.warmGlow]]);
	k.cap = new Kit(scene, 1, [[[G.box(0.7, 10.9, 2.9, 0.2, 0, -0.25, 0, 0.16)], m.dark], [[G.box(0.2, 8.6, 0.2, -0.1, 0, 1.25, 0, 0.04)], m.warmGlow]]);
	k.post = new Kit(scene, 4, [[[G.box(0.9, 0.9, 5.4, 0, 0, 1.0, 0, 0.14)], m.dark], [[G.box(1.02, 1.02, 0.18, 0, 0, 2.6), G.box(1.02, 1.02, 0.18, 0, 0, 3.2)], m.warmGlow]]);
	// back structure: long pipes and trusses under the track
	const pipe = []; for (const [x, r] of [[13, 0.7], [15.2, 0.4], [31, 0.7], [33.2, 0.4], [23, 1.1]]) pipe.push(G.cyl(r, r, 168, x, -76, -5.4 - r, 'y', 16)); for (const [y, r] of [[-147.5, 0.7], [-158, 0.5], [-153, 1.0]]) pipe.push(G.cyl(r, r, 170, 113, y, -5.2 - r, 'x', 16));
	const truss = []; for (let i = 0; i < 28; i++) { const y = 4 - i * 5.8; truss.push(G.box(26, 0.5, 0.5, 23, y, -3.6), G.box(0.5, 0.5, 2, 16, y, -2.7), G.box(0.5, 0.5, 2, 30, y, -2.7)); } for (let i = 0; i < 27; i++) { const x = 36 + i * 5.9; truss.push(G.box(0.5, 14, 0.5, x, -153, -4.4), G.box(0.5, 0.5, 2.4, x, -150, -3.2), G.box(0.5, 0.5, 2.4, x, -156, -3.2)); }
	for (const [g, mt] of [[pipe, m.steel], [truss, m.dark]]) { const q = new THREE.Mesh(merge(g), mt); q.receiveShadow = true; scene.add(q); }
	return k;
}
export function makeCat(scene) {
	const t = tex('cat', true); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, color: new THREE.Color(0.92, 0.9, 0.98) });
	const g = new THREE.PlaneGeometry(19, 19), m = new THREE.Mesh(g, mat); m.renderOrder = 5; scene.add(m);
	return { m, frame(i) { const u = g.attributes.uv, c = i % 6, r = i / 6 | 0, e = 2.5 / 1536; u.setXY(0, c / 6 + e, 1 - r / 6 - e); u.setXY(1, (c + 1) / 6 - e, 1 - r / 6 - e); u.setXY(2, c / 6 + e, 1 - (r + 1) / 6 + e); u.setXY(3, (c + 1) / 6 - e, 1 - (r + 1) / 6 + e); u.needsUpdate = true; } };
}
export function makeFinish(scene) {
	const c = document.createElement('canvas'); c.width = 1024; c.height = 192; const x = c.getContext('2d'); x.fillStyle = '#120a02'; x.fillRect(0, 0, 1024, 192); x.fillStyle = '#ffb648'; x.font = '900 150px "Arial Black",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FINISH', 512, 104);
	const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const g = new THREE.Group();
	const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 1.76), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(2.1, 2.1, 2.1), side: THREE.DoubleSide })); sign.position.set(0, 0, 4.25);
	const chk = document.createElement('canvas'); chk.width = 32; chk.height = 256; const y = chk.getContext('2d'); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { y.fillStyle = (i + j) % 2 ? '#f4f4f4' : '#0c0c10'; y.fillRect(j * 16, i * 16, 16, 16); } const ct = new THREE.CanvasTexture(chk); ct.colorSpace = THREE.SRGBColorSpace; ct.magFilter = THREE.NearestFilter;
	const line = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 8.4), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.4, metalness: 0.1 })); line.position.z = -1.17; line.receiveShadow = true; g.add(line); scene.add(g, sign); return { g, sign, line };
}
