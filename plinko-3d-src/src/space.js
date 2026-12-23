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
export class Space {
	constructor(scene) {
		this.far = new THREE.Group(); this.far.rotation.set(-0.24, -(-0.20), 0, 'YXZ'); this.far.rotation.y = -0.20; scene.add(this.far);
		const sky = tex('sky', true); this.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { m: { value: sky } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D m; varying vec2 u; void main(){ vec3 c=texture2D(m,u).rgb; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.012,.16,l)*2.1+.10; gl_FragColor=vec4(c,1.); }' })); this.sky.rotation.y = 0.55; this.sky.rotation.z = 0.35; this.far.add(this.sky);
		{ const n = 5200, p = new Float32Array(n * 3), c = new Float32Array(n * 3); let sd = 5; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
			for (let i = 0; i < n; i++) { const z = 2 * R() - 1, a = R() * 6.2832, q = Math.sqrt(1 - z * z), b = 0.10 + R() ** 7 * 5, k = R(); p.set([Math.cos(a) * q * 850, z * 850, Math.sin(a) * q * 850], i * 3); c.set([b * (1.15 - k * 0.45), b * (0.95 - k * 0.08), b * (0.75 + k * 0.5)], i * 3); }
			const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
			this.stars = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { pr: { value: 1 } }, vertexShader: 'attribute vec3 color; uniform float pr; varying vec3 c; void main(){ float l=max(color.r,color.b); c=color; gl_PointSize=(1.3+min(l,4.)*.75)*pr; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 c; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c*exp(-r*r*3.),1.); }' })); this.far.add(this.stars); }
		const planet = (r, x, y, z, map, rough, tint, extra) => {
			const g = new THREE.Group(); g.position.set(x, y, z);
			const m = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), new THREE.ShaderMaterial({ uniforms: { m: { value: map }, ro: { value: rough }, tint: { value: new THREE.Color(tint) }, L: { value: new THREE.Vector3(-0.62, 0.5, 0.42).normalize() } },
				vertexShader: 'varying vec2 u; varying vec3 n,v; void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
				fragmentShader: 'uniform sampler2D m,ro; uniform vec3 tint,L; varying vec2 u; varying vec3 n,v; void main(){vec3 N=normalize(n),V=normalize(v);float d=dot(N,L);float l=smoothstep(-.12,.9,d);vec3 c=texture2D(m,u).rgb*(l*1.55+.004);float s=pow(max(dot(N,normalize(L+V)),0.),60.)*(1.-texture2D(ro,u).g);c+=vec3(1.,.9,.75)*s*1.3;float f=pow(1.-max(dot(N,V),0.),3.2);c+=tint*f*smoothstep(-.25,.6,d)*1.3;c=mix(c,c*vec3(1.35,.8,.6),smoothstep(.22,0.,abs(d-.02))*.5);gl_FragColor=vec4(c,1.);}' }));
			g.add(m);
			g.add(new THREE.Mesh(new THREE.SphereGeometry(r * 1.045, 64, 48), new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tint: { value: new THREE.Color(tint) }, L: { value: new THREE.Vector3(-0.62, 0.5, 0.42).normalize() } },
				vertexShader: 'varying vec3 n,v; void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
				fragmentShader: 'uniform vec3 tint,L; varying vec3 n,v; void main(){float k=max(0.,-dot(normalize(n),normalize(v)));float a=pow(smoothstep(0.,.42,k),2.)*smoothstep(-.3,.6,dot(normalize(n),L));gl_FragColor=vec4(tint*a*1.1,1.);}' })));
			this.far.add(g); return { g, m };
		};
		const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
		this.blue = planet(27, 27, 60, -330, tex('ocean', true), tex('ocean_r'), 0x5aa2ff); this.blue.m.rotation.set(0.3, 1.2, 0.35);
		this.gas = planet(15, -27, -56, -330, tex('gas', true), white, 0xffb070); this.gas.g.rotation.set(0.42, 0, 0.42);
		const rg = new THREE.RingGeometry(19, 33, 160, 1); this.gas.g.add(new THREE.Mesh(rg, new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false,
			vertexShader: 'varying vec3 p,w; void main(){p=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz-modelMatrix[3].xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
			fragmentShader: 'varying vec3 p,w; float h(float x){return fract(sin(x*91.7)*4375.5);} float n(float x){float i=floor(x);return mix(h(i),h(i+1.),smoothstep(0.,1.,fract(x)));} void main(){float r=(length(p)-19.)/14.;float a=n(r*14.)*.5+n(r*46.)*.3+n(r*130.)*.2;a*=smoothstep(0.,.06,r)*smoothstep(1.,.85,r);a*=1.-.85*smoothstep(.03,.0,abs(r-.58)-.012);vec3 L=normalize(vec3(-.62,.5,.42));float t=dot(w,L);float d=length(w-L*t);float sh=(t<0.)?smoothstep(14.2,16.,d):1.;gl_FragColor=vec4(vec3(.86,.70,.52)*a*1.15*mix(.04,1.,sh),a*.85);}' })).rotateX(-1.18));
		// asteroids: real geometry with rock maps
		const rock = new THREE.MeshStandardMaterial({ map: tex('rock', true, true), roughness: 0.96, metalness: 0.0, envMapIntensity: 0.25 });
		rock.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position*max(1.,length(instanceMatrix[0].xyz)*.5); vNo=normal;');
			s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP,vNo;').replace('#include <map_pars_fragment>', '#include <map_pars_fragment>\nvec3 tri(vec3 p){ vec3 w=pow(abs(normalize(vNo)),vec3(4.)); w/=w.x+w.y+w.z; return texture2D(map,p.yz).rgb*w.x+texture2D(map,p.zx).rgb*w.y+texture2D(map,p.xy).rgb*w.z; }')
				.replace('#include <map_fragment>', 'vec3 rc=tri(vP*.33); vec3 rf=tri(vP*1.3+.3); diffuseColor.rgb*=mix(rc*1.5,rc*rf*6.,.45)*vec3(1.,.93,.86)*1.15;')
				.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n { float h=dot(rc,vec3(.6))+dot(rf,vec3(.14)); vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 r1=cross(py,normal),r2=cross(normal,px); float dt=dot(px,r1); vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2); normal=normalize(abs(dt)*normal-gr*1.3); }'); };
		this.rocks = [0, 1, 2].map(k => { const g = new THREE.IcosahedronGeometry(1, 22), p = g.attributes.position, v = new THREE.Vector3(), cr = []; let sd = 7 + k * 31; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
			for (let i = 0; i < 16; i++) cr.push([new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), 0.12 + rnd() * 0.34]);
			const f = [...Array(9)].map(() => [rnd() * 5 - 2.5, rnd() * 5 - 2.5, rnd() * 5 - 2.5, rnd() * 6]);
			for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let r = 1; f.forEach((q, j) => r += Math.sin(v.x * q[0] + v.y * q[1] + v.z * q[2] + q[3]) * 0.09 / (1 + j * 0.25)); for (const [c, w] of cr) { const d = v.distanceTo(c) / w; if (d < 1.25) r += (d < 1 ? (d * d - 1) * 0.42 : (1.25 - d) * 0.22) * w; } r += Math.sin(v.x * 23 + k) * Math.sin(v.y * 19) * Math.sin(v.z * 21) * 0.018; p.setXYZ(i, v.x * r, v.y * r * 0.82, v.z * r * 0.9); }
			g.computeVertexNormals(); return new Kit(scene, 40, [[g, rock]], { cast: false }); });
		this.list = []; let sd = 99; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
		for (let i = 0; i < 100; i++) { const vert = i < 48, z = -14 - rnd() * 75, big = rnd() ** 4; this.list.push({ k: i % 3, x: vert ? 23 + (rnd() < 0.5 ? -1 : 1) * (26 + rnd() * 30 - z * 0.12) : 30 + rnd() * 330, y: vert ? 5 - rnd() * 170 : (-153 + (rnd() < 0.5 ? -1 : 1) * (17 + rnd() * 60 - z * 0.1)), z, s: 0.5 + rnd() * 1.6 + big * 7, a: rnd() * 6, w: (rnd() - 0.5) * 0.25 }); }
	}
	update(t, cam, focus, off = false) {
		if (off) { for (const r of this.rocks) { r.begin(); r.end(); } return; }
		this.far.position.copy(cam.position); this.far.position.z -= cam.position.z * 0.25; // far away: follows the camera with a little parallax
		this.far.position.x -= (focus.x - 23) * 0.03; this.far.position.y -= (focus.y + 80) * 0.06;
		this.blue.m.rotation.y = 1.2 + t * 0.006; this.gas.m.rotation.y = t * 0.01;
		for (const r of this.rocks) r.begin(); for (const o of this.list) this.rocks[o.k].add(o.x, o.y, o.z, o.s, o.s, o.s, o.a + t * o.w, o.a * 2, t * o.w * 0.7); for (const r of this.rocks) r.end();
	}
}
