// The evening air: sky picture all around, low sun, haze. Shared by all materials.
import * as THREE from 'three';
import { X0, Z0, NX, NZ, PART, COLS } from './stage.js';
const az = -50 * Math.PI / 180, el = 16 * Math.PI / 180;
export const SUN = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
export const U = { tSky: { value: null }, eye: { value: new THREE.Vector3() }, sunDir: { value: SUN }, time: { value: 0 }, tS: { value: null }, tL: { value: null }, tK: { value: null }, tR: { value: null }, tN: { value: null }, tM: { value: null } };
export const CV = 'vec3 cv(vec3 v){ v=max(v,vec3(2e-4)); vec3 w=v*v; return exp(-2.21819+v*(-.75365+v*(6.76378-5.82514*v))+3.02638*w*w*w)*pow(v,vec3(.83242)); }';
// SUNC: direct sun (already divided by pi), SKYC: mean light of the whole sky
export const AIR = `uniform sampler2D tSky; uniform vec3 eye,sunDir; uniform float time; ${CV}
	const vec3 SUNC=vec3(1.50,.90,.335), SKYC=vec3(.262,.236,.350);
	vec3 pano(vec3 d,float lod){ float e=(asin(clamp(d.y,-1.,1.))+.1396263)/1.2566371; vec3 a=cv(textureLod(tSky,vec2(atan(d.x,-d.z)*.15915494+.5,clamp(1.-e,.004,.996)),lod).rgb); return mix(a,vec3(.135,.235,.44),smoothstep(.93,1.22,e)); }
	vec3 glow(vec3 d){ float m=max(dot(d,sunDir),0.); return vec3(1.,.70,.38)*(.50*pow(m,900.)+.20*pow(m,120.)+.12*pow(m,16.)+.06*pow(m,4.)); }
	vec3 airy(vec3 c,vec3 w){ vec3 v=w-eye; float D=length(v); vec3 d=v/max(D,1e-3); vec3 H=pano(normalize(vec3(d.x,.06,d.z)),5.5)*.78+glow(d)*.42; vec3 T=exp(-D*vec3(.00066,.00076,.00094)); return c*T+H*(1.-T); }
	vec3 amb(vec3 n,float sky){ return SKYC*(.17+.70*sky)*(.56+.44*n.y)+vec3(.17,.105,.052)*(.10+.90*sky)*max(0.,.22+.78*dot(n,normalize(vec3(sunDir.x,.12,sunDir.z)))); }`;
/** Light that reaches a place: from the maps of the land (2 m sun; 4 m sky and height of the shadow) and of the road. */
export const PLACE = `uniform sampler2D tL,tK,tR; float sunL(vec2 p){ return texture2D(tL,((p-vec2(${X0}.,${Z0}.))/2.+.5)/vec2(${NX * 2}.,${NZ * 2}.)).r; } vec2 skyK(vec2 p){ return texture2D(tK,((p-vec2(${X0 + 1}.,${Z0 + 1}.))/4.+.5)/vec2(${NX}.,${NZ}.)).rg; }
	float acr(float d){ float x=d/6.; return log(x+sqrt(x*x+1.))*.222667+.5; } vec2 ruv(float u,float d){ float c=clamp(floor(u/${PART}.),0.,${COLS - 1}.); return vec2((clamp(acr(d),.004,.996)+c)*${1 / COLS},(u-c*${PART}.)/${PART}.); }
	vec2 sunR(float u,float d){ return textureLod(tR,ruv(u,d),0.).rg; }`;
/** One of three's own materials in the same air. */
export function breathe(m, solid = 1, extra) {
	m.onBeforeCompile = s => { Object.assign(s.uniforms, U); extra?.(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAir;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n q=instanceMatrix*q;\n#endif\n vAir=(modelMatrix*q).xyz; }');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAir;\n${AIR}`).replace('#include <opaque_fragment>', `#include <opaque_fragment>\n gl_FragColor=vec4(airy(gl_FragColor.rgb,vAir),${solid.toFixed(1)});`); };
	m.toneMapped = false; return m;
}
export function skyMesh() {
	const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const u = { inv: { value: new THREE.Matrix4() } };
	const q = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...u }, depthWrite: false, toneMapped: false, vertexShader: 'uniform mat4 inv; varying vec3 r; void main(){ vec4 a=inv*vec4(position.xy,1.,1.); r=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,1.,1.); }',
		fragmentShader: `${AIR} varying vec3 r; void main(){ vec3 d=normalize(r), c=pano(d,0.); float m=dot(d,sunDir); c+=glow(d)*1.1; c=mix(c,vec3(22.,15.,8.),smoothstep(.99990,.99996,m)); gl_FragColor=vec4(c,1.); }` }));
	q.frustumCulled = false; q.renderOrder = 900; q.onBeforeRender = (r, s, cam) => u.inv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); return q;
}
