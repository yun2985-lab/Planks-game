// The long shadow of the cars in the low sun: one small map around the car we look at.
import * as THREE from 'three';
import { SUN } from './air.js';
export const SH = { tSh: { value: null }, shM: { value: new THREE.Matrix4() }, shC: { value: new THREE.Vector4() } };
export const SHADE = `uniform highp sampler2DShadow tSh; uniform mat4 shM; uniform vec4 shC; float carSun(vec3 w,float b){ vec3 r=w-shC.xyz; if(dot(r,r)>shC.w*shC.w) return 1.; vec4 s=shM*vec4(w,1.); vec3 q=s.xyz*.5+.5; q.z-=b; const float e=1.1/1024.; return (texture(tSh,q)*2.+texture(tSh,q+vec3(e,e,0.))+texture(tSh,q+vec3(-e,e,0.))+texture(tSh,q+vec3(e,-e,0.))+texture(tSh,q-vec3(e,e,0.)))/6.; }`;
export class Shadow {
	constructor(renderer, half = 17) { this.r = renderer; this.half = half; const d = new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.magFilter = d.minFilter = THREE.LinearFilter; this.rt = new THREE.WebGLRenderTarget(1024, 1024, { depthTexture: d, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.cam = new THREE.OrthographicCamera(-half, half, half, -half, 1, 90); this.scene = new THREE.Scene(); SH.tSh.value = d; }
	/** Things that throw a shadow are put into this.scene. */
	draw(x, y, z) { const c = this.cam; c.position.set(x + SUN.x * 45, y + SUN.y * 45, z + SUN.z * 45); c.lookAt(x, y, z); c.updateMatrixWorld(); SH.shM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); SH.shC.value.set(x, y, z, this.half * 0.97); this.r.setRenderTarget(this.rt); this.r.clear(true, true, false); this.r.render(this.scene, c); this.r.setRenderTarget(null); }
}
export const casterMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'void main(){ vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\n p=instanceMatrix*p;\n#endif\n gl_Position=projectionMatrix*modelViewMatrix*p; }', fragmentShader: 'void main(){ gl_FragColor=vec4(1.); }' });
