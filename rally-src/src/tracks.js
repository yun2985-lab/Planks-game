// Every wheel leaves its groove for the whole race: one long picture of the road, 16 m wide, 4 columns side by side (12.5 cm x 25 cm a point).
import * as THREE from 'three';
import * as S from './stage.js';
import { U } from './air.js';
export const TW = 512, TH = 3752, PART = 938;
export const TRACK = `uniform sampler2D tM; vec2 tuv(float u,float d){ float c=floor(clamp(u,0.,3751.)/938.); return vec2((clamp(d/16.+.5,.006,.994)+c)*.25,(u-c*938.)/938.); }`;
export function makeTracks(renderer, n) {
	const rt = new THREE.WebGLRenderTarget(TW, TH, { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter }); U.tM.value = rt.texture;
	const max = n * 4, q = new THREE.PlaneGeometry(2, 1).translate(0, 0.5, 0), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage), b = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', a); g.setAttribute('b', b);
	const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, vertexShader: `attribute vec4 a; attribute vec2 b; varying float x,k; void main(){ float c=floor(clamp(a.x,0.,3751.)/938.); vec2 p0=vec2(a.y,a.x-c*938.), p1=vec2(a.w,a.z-c*938.); vec2 t=p1-p0; float l=max(length(t),.01); t/=l; vec2 nn=vec2(t.y,-t.x); vec2 p=mix(p0-t*.12,p1+t*.12,position.y)+nn*position.x*(b.x*.5+.13); x=abs(position.x)*(b.x*.5+.13)/(b.x*.5+.0001); k=b.y; vec2 v=vec2((clamp(p.x/16.+.5,0.,1.)+c)*.25,p.y/938.); gl_Position=vec4(v*2.-1.,0.,1.); }`, fragmentShader: 'varying float x,k; void main(){ gl_FragColor=vec4(k*smoothstep(1.75,.55,x),0.,0.,1.); }' })); m.frustumCulled = false; const sc = new THREE.Scene(); sc.add(m); const cam = new THREE.Camera(); let c = 0; const was = Array.from({ length: max }, () => null);
	return { clear() { was.fill(null); renderer.setRenderTarget(rt); const o = new THREE.Color(); renderer.getClearColor(o); const al = renderer.getClearAlpha(); renderer.setClearColor(0, 1); renderer.clear(true, false, false); renderer.setClearColor(o, al); renderer.setRenderTarget(null); c = 0; },
		/** wheel j of car i stands at u, d with weight k (0: in the air). */
		wheel(i, j, u, d, k, w) { const e = i * 4 + j, p = was[e]; if (k <= 0 || Math.abs(d) > 7.9) { was[e] = null; return; } if (!p) { was[e] = [u, d]; return; } const L = Math.hypot(u - p[0], d - p[1]); if (L < 0.22) return; if (L < 9 && Math.floor(p[0] / PART) === Math.floor(u / PART) && c < max) { a.setXYZW(c, p[0], p[1], u, d); b.setXY(c++, w, k); } p[0] = u; p[1] = d; },
		draw() { if (!c) return; g.instanceCount = c; a.needsUpdate = b.needsUpdate = true; const ac = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(rt); renderer.render(sc, cam); renderer.setRenderTarget(null); renderer.autoClear = ac; c = 0; } };
}
void S;
