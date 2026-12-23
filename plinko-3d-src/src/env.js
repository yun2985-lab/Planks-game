import * as THREE from 'three';
import { Kit } from './kit.js';
export const tex = (() => { const L = new THREE.TextureLoader(); return (n, srgb = false, rep = false) => { const t = L.load(`./plinko-3d/${n}.webp`); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }; })();
/** Studio-style reflections: dark hall with soft boxes, so metal and glass read as real. */
export function studioEnv(renderer) {
	const s = new THREE.Scene(), box = (w, h, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
	s.add(new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p; void main(){ float h=p.y*.5+.5; vec3 c=mix(vec3(.018,.014,.03),vec3(.05,.07,.12),h); c+=vec3(.10,.17,.32)*smoothstep(.72,.95,dot(p,normalize(vec3(.6,.45,-.5))))*2.; c+=vec3(.12,.07,.04)*smoothstep(.8,.97,dot(p,normalize(vec3(-.5,-.5,-.6)))); gl_FragColor=vec4(c,1.);}' })));
	box(16, 7, -10, 18, 14, 0xfff1dc, 11); box(5, 22, 22, 4, 8, 0x9fc4ff, 6); box(4, 20, -24, -2, 6, 0xd8b4ff, 3.2); box(26, 3, 0, -20, 10, 0xffb27a, 2.0); box(3, 10, 8, 10, 24, 0xffffff, 7);
	const g = new THREE.PMREMGenerator(renderer), r = g.fromScene(s, 0.008).texture; g.dispose(); return r;
}
