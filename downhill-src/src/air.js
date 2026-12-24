// Everything the air does: sky pictures, haze, the layer of clouds. Shared by all materials.
import * as THREE from 'three';
import { CLOUD0, CLOUD1 } from './land.js';
const az = -16 * Math.PI / 180, el = 14 * Math.PI / 180;
export const SUN = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
export const U = { tA: { value: null }, tB: { value: null }, eye: { value: new THREE.Vector3() }, sunDir: { value: SUN }, low: { value: 0 }, inC: { value: 0 }, sunK: { value: 1 }, time: { value: 0 }, snowT: { value: null },
	// for the way down from space: fk 1 while falling, 0 on the mountain, in between for a moment after the landing; eyeR: the eye's true place above the curved Earth; kS: metres of the game for one true metre
	tS: { value: null }, fk: { value: 0 }, eyeR: { value: new THREE.Vector3() }, kS: { value: 1 }, tSun: { value: null }, tE: { value: null }, tM: { value: null } };
export const CV = 'vec3 cv(vec3 v){ v=max(v,vec3(2e-4)); vec3 w=v*v; return exp(-2.21819+v*(-.75365+v*(6.76378-5.82514*v))+3.02638*w*w*w)*pow(v,vec3(.83242)); }';
// colours in the light units of the pictures. SUNC: direct sun (already divided by pi), SKYC: mean light of the sky
export const AIR = `uniform sampler2D tA,tB,snowT; uniform vec3 eye,sunDir; uniform float low,inC,sunK,time,fk; ${CV}
	const vec3 SUNC=vec3(.787,.614,.436), SKYC=vec3(.036,.054,.082), WHITE=vec3(.46,.47,.485);
	vec3 pano(vec3 d,float lod){ vec2 u=vec2(atan(d.x,-d.z)*.31830989+.5,(asin(clamp(d.y,-1.,1.))+.593412)/1.640609); float v=clamp(u.y,.003,.997); vec3 a=low<1.?cv(textureLod(tA,vec2(u.x,v),lod).rgb):vec3(0.), b=low>0.?cv(textureLod(tB,vec2(u.x,v),lod).rgb):vec3(0.); vec3 c=mix(a,b,low); return mix(c,mix(vec3(.006,.013,.030),vec3(.10,.105,.115),low),smoothstep(.965,1.5,u.y)); }
	vec3 glow(vec3 d){ float m=max(dot(d,sunDir),0.); return vec3(1.,.78,.52)*(.42*pow(m,1400.)+.16*pow(m,160.)+.085*pow(m,24.)+.045*pow(m,6.)); }
	vec3 mist(vec3 d){ return WHITE*(.86+.22*d.y)+vec3(1.,.82,.58)*.30*pow(max(dot(d,sunDir),0.),5.); }
	float slab(vec3 w,float n){ vec3 v=w-eye; float top=${CLOUD1.toFixed(1)}+n, y0=min(eye.y,w.y), y1=max(eye.y,w.y), k=max(0.,min(y1,top)-max(y0,${CLOUD0.toFixed(1)})), D=length(v); return k/max(abs(v.y),.4)*D; }
	vec3 airy0(vec3 c,vec3 w,float n){ vec3 v=w-eye; float D=length(v); vec3 d=v/max(D,1e-3); vec3 H=pano(normalize(vec3(d.x,.035,d.z)),5.)*mix(1.,.9,low)+glow(d)*sunK*.9; vec3 T=exp(-D*mix(vec3(3.2e-5,4.2e-5,6.4e-5),vec3(8.0e-5,9.6e-5,12.4e-5),low)); c=c*T+H*(1.-T);
		float f=1.-exp(-min(slab(w,n)*.0135,20.)); if(f>.002){ vec3 F=mix(pano(d,0.),mist(d),inC); c=mix(c,F,f); } return c; }
	/** What the air makes of the light c from the place w. High up in the fall there is next to none between things so near. */
	vec3 airy(vec3 c,vec3 w,float n){ return fk>=1.?c:fk>0.?mix(airy0(c,w,n),c,fk):airy0(c,w,n); }`;
/** Lets one of three's own materials stand in the same air. solid 0: the picture's motion blur leaves it sharp. */
export function breathe(m, solid = 1, extra) {
	m.onBeforeCompile = s => { Object.assign(s.uniforms, U); extra?.(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAir;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n q=instanceMatrix*q;\n#endif\n vAir=(modelMatrix*q).xyz; }');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAir;\n${AIR}`).replace('#include <opaque_fragment>', `#include <opaque_fragment>\n gl_FragColor=vec4(airy(gl_FragColor.rgb,vAir,0.),${solid.toFixed(1)});`); };
	m.toneMapped = false; return m;
}
export function skyMesh() {
	const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const u = { inv: { value: new THREE.Matrix4() } };
	const q = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...u }, depthWrite: false, toneMapped: false, vertexShader: 'uniform mat4 inv; varying vec3 r; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); r=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }',
		fragmentShader: `${AIR} varying vec3 r; void main(){ vec3 d=normalize(r), c=pano(d,0.); float m=dot(d,sunDir); c+=glow(d)*sunK*1.9; c=mix(c,vec3(26.,20.,13.),smoothstep(.99992,.99997,m)*smoothstep(.35,.7,sunK)); gl_FragColor=vec4(mix(c,mist(d),inC),1.); }` }));
	q.frustumCulled = false; q.renderOrder = 900; q.onBeforeRender = (r, s, cam) => u.inv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); return q;
}
const lerp = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** eye: camera place, s: how far down the course. */
export function setAir(eye, s, time) { U.eye.value.copy(eye); U.time.value = time; const y = eye.y; U.low.value = 1 - sst(828, 858, y); U.inC.value = sst(958, 900, y) * sst(742, 778, y); U.sunK.value = y > 850 ? sst(870, 950, y) : lerp(0.10, 0.95, sst(2850, 3650, s)) * sst(765, 670, y); }
