import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const S = 0.1; // simulation units -> world units
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), K = new THREE.Vector3(), E = new THREE.Euler();
/** One kind of object drawn with several materials, many copies. */
export class Kit {
	constructor(scene, max, parts, { cast = true, receive = true } = {}) {
		this.max = max; this.n = 0;
		this.meshes = parts.map(([geo, mat]) => {
			const m = new THREE.InstancedMesh(Array.isArray(geo) ? merge(geo) : geo, mat, max);
			m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; m.frustumCulled = false; m.castShadow = cast && !mat.transparent; m.receiveShadow = receive; scene.add(m); return m;
		});
	}
	begin() { this.n = 0; }
	add(x, y, z, sx = 1, sy = sx, sz = sx, rz = 0, rx = 0, ry = 0) {
		if (this.n >= this.max) return -1;
		M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'ZYX')), K.set(sx, sy, sz));
		for (const m of this.meshes) M.toArray(m.instanceMatrix.array, this.n * 16);
		return this.n++;
	}
	color(i, c) { for (const m of this.meshes) m.setColorAt(i, c); }
	end() { for (const m of this.meshes) { m.count = this.n; m.visible = this.n > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } }
}
export const merge = list => mergeGeometries(list.map(g => { g = g.index ? g.toNonIndexed() : g; for (const k in g.attributes) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); return g; }));
export const G = {
	box: (w, h, d, x = 0, y = 0, z = 0, rz = 0, b = Math.min(w, h, d) * 0.16) => {
		const s = new THREE.Shape(), a = w / 2 - b, c = h / 2 - b; s.moveTo(-a, -c); s.lineTo(a, -c); s.lineTo(a, c); s.lineTo(-a, c);
		const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelSize: b, bevelThickness: b, bevelSegments: 2, steps: 1 });
		return g.translate(0, 0, -d / 2 + b).rotateZ(rz).translate(x, y, z);
	},
	cyl: (r0, r1, h, x = 0, y = 0, z = 0, axis = 'z', n = 24, open = false) => { const g = new THREE.CylinderGeometry(r1, r0, h, n, 1, open); if (axis === 'z') g.rotateX(Math.PI / 2); if (axis === 'x') g.rotateZ(-Math.PI / 2); return g.translate(x, y, z); },
	sph: (r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, n = 24) => new THREE.SphereGeometry(r, n, n * 0.66 | 0).scale(sx, sy, sz).translate(x, y, z),
	tor: (R, r, x = 0, y = 0, z = 0, rx = 0, ry = 0, n = 40) => new THREE.TorusGeometry(R, r, 10, n).rotateX(rx).rotateY(ry).translate(x, y, z),
	lathe: (pts, axis = 'y', n = 48) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n); if (axis === 'z') g.rotateX(Math.PI / 2); return g; },
	hex: (r, len, tip, x = 0, y = 0, z = 0, axis = 'x') => { // hexagonal crystal prism with a pointed end
		const g = merge([new THREE.CylinderGeometry(r, r * 0.82, len, 6, 1).toNonIndexed(), new THREE.ConeGeometry(r, tip, 6, 1).translate(0, len / 2 + tip / 2, 0).toNonIndexed(), new THREE.ConeGeometry(r * 0.82, tip * 0.6, 6, 1).rotateX(Math.PI).translate(0, -len / 2 - tip * 0.3, 0).toNonIndexed()]);
		g.computeVertexNormals(); if (axis === 'x') g.rotateZ(-Math.PI / 2); return g.translate(x, y, z);
	},
};
/** Rails + floor swept along a list of left/right edge points. */
const PROFILE = [[0, -1.7], [0, 0.85], [0.1, 1.08], [0.32, 1.2], [0.9, 1.2], [1.14, 1.08], [1.26, 0.82], [1.26, -1.7]];
const PN = PROFILE.map((p, i) => { const a = PROFILE[Math.max(0, i - 1)], b = PROFILE[Math.min(7, i + 1)]; const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; });
export class Sweep {
	constructor(scene, max, mats) {
		this.max = max; this.L = new Float32Array(max * 2); this.R = new Float32Array(max * 2); this.n = 0;
		const np = PROFILE.length, rg = this.rail = new THREE.BufferGeometry(), fg = this.floor = new THREE.BufferGeometry(), lg = this.led = new THREE.BufferGeometry();
		const mk = (g, v, a = ['position', 'normal']) => { for (const k of a) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(v * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(v * 2), 2).setUsage(THREE.DynamicDrawUsage)); };
		mk(rg, max * np * 2); mk(fg, max * 2); fg.setAttribute('aE', new THREE.BufferAttribute(new Float32Array(max * 6), 3).setUsage(THREE.DynamicDrawUsage)); mk(lg, max * 4);
		const ri = [], fi = [], li = [];
		for (let i = 0; i < max - 1; i++) {
			for (let s = 0; s < 2; s++) for (let k = 0; k < np - 1; k++) { const a = (i * 2 + s) * np + k, b = a + np * 2; s ? ri.push(a, a + 1, b, a + 1, b + 1, b) : ri.push(a, b, a + 1, a + 1, b, b + 1); }
			fi.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
			for (let s = 0; s < 2; s++) { const a = i * 4 + s * 2; li.push(a, a + 4, a + 1, a + 1, a + 4, a + 5); }
		}
		rg.setIndex(ri); fg.setIndex(fi); lg.setIndex(li);
		this.m = [new THREE.Mesh(rg, mats.rail), new THREE.Mesh(fg, mats.floor), new THREE.Mesh(lg, mats.led)];
		for (const m of this.m) { m.frustumCulled = false; m.receiveShadow = true; scene.add(m); } this.m[0].castShadow = true;
		this.per = [(np - 1) * 12, 6, 12];
	}
	set(i, lx, ly, rx, ry) { this.L[i * 2] = lx * S; this.L[i * 2 + 1] = -ly * S; this.R[i * 2] = rx * S; this.R[i * 2 + 1] = -ry * S; }
	/** rebuild samples from..n */
	build(n, from = 0) {
		this.n = n; const { L, R } = this, np = PROFILE.length;
		const rp = this.rail.attributes, fp = this.floor.attributes, lp = this.led.attributes;
		let len = from ? this.len[from] : 0; this.len ??= new Float32Array(this.max);
		for (let i = from; i < n; i++) {
			const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
			if (i > 0) len += Math.hypot((L[i * 2] + R[i * 2] - L[i * 2 - 2] - R[i * 2 - 2]) / 2, (L[i * 2 + 1] + R[i * 2 + 1] - L[i * 2 - 1] - R[i * 2 - 1]) / 2);
			this.len[i] = len;
			for (let s = 0; s < 2; s++) {
				const A = s ? R : L, B = s ? L : R; let tx = A[b * 2] - A[a * 2], ty = A[b * 2 + 1] - A[a * 2 + 1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
				let nx = -ty, ny = tx; if (nx * (A[i * 2] - B[i * 2]) + ny * (A[i * 2 + 1] - B[i * 2 + 1]) < 0) { nx = -nx; ny = -ny; }
				const x = A[i * 2], y = A[i * 2 + 1];
				for (let k = 0; k < np; k++) {
					const v = (i * 2 + s) * np + k, p = PROFILE[k], q = PN[k];
					rp.position.array.set([x + nx * p[0], y + ny * p[0], p[1]], v * 3); rp.normal.array.set([nx * q[0], ny * q[0], q[1]], v * 3); rp.uv.array[v * 2] = len / 12; rp.uv.array[v * 2 + 1] = k / 7 * 0.35;
				}
				const f = i * 2 + s; fp.position.array.set([x + nx * 0.3, y + ny * 0.3, FLOOR], f * 3); fp.normal.array.set([0, 0, 1], f * 3); fp.uv.array[f * 2] = x / 25.6; fp.uv.array[f * 2 + 1] = y / 25.6; { const w = Math.hypot(L[i * 2] - R[i * 2], L[i * 2 + 1] - R[i * 2 + 1]); fp.aE.array.set([s ? w : 0, s ? 0 : w, len], f * 3); }
				for (let e = 0; e < 2; e++) { const v = i * 4 + s * 2 + e, o = 0.5 + e * 0.24; lp.position.array.set([x + nx * o, y + ny * o, 1.215], v * 3); lp.normal.array.set([0, 0, 1], v * 3); lp.uv.array[v * 2] = len; lp.uv.array[v * 2 + 1] = e; }
			}
		}
		this.m.forEach((m, j) => { m.visible = n > 1; m.geometry.setDrawRange(0, Math.max(0, n - 1) * this.per[j]); for (const k in m.geometry.attributes) m.geometry.attributes[k].needsUpdate = true; });
	}
}
export const FLOOR = -1.2;

/** All glows, sparks and rings in a single draw call. type 0 glow, 1 ring, 2 star flare, 3 solid spark */
export class Fx {
	constructor(scene, max = 1800) {
		this.max = max; this.n = 0; this.gain = 1; const q = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position);
		this.a = new Float32Array(max * 4); this.c = new Float32Array(max * 4); this.d = new Float32Array(max * 4);
		for (const [k, v] of [['aP', this.a], ['aC', this.c], ['aD', this.d]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(v, 4).setUsage(THREE.DynamicDrawUsage));
		this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
			vertexShader: `attribute vec4 aP,aC,aD; varying vec2 vU; varying vec4 vC; varying vec4 vD; void main(){ vU=position.xy; vC=aC; vD=aD; float c=cos(aD.y),s=sin(aD.y); vec2 p=mat2(c,s,-s,c)*(position.xy*vec2(aD.z,1.))*aP.w; vec4 m=viewMatrix*vec4(aP.xyz,1.); if(aD.x<.5) vC.a*=mix(.42,1.,smoothstep(.3,1.4,-m.z/aP.w)); m.xy+=p; m.z+=.4; gl_Position=projectionMatrix*m; }`,
			fragmentShader: `varying vec2 vU; varying vec4 vC; varying vec4 vD; void main(){ float r=length(vU), a; if(vD.x<.5) { a=exp(-r*r*5.)*smoothstep(1.,.6,r); } else if(vD.x<1.5) { float w=vD.w; a=smoothstep(w,0.,abs(r-(1.-w)))*smoothstep(1.,.97,r); } else if(vD.x<2.5) { a=exp(-abs(vU.y)*26.)*exp(-abs(vU.x)*3.5)+exp(-abs(vU.x)*26.)*exp(-abs(vU.y)*3.5)+exp(-r*r*18.); a*=smoothstep(1.,.5,r);} else { a=smoothstep(1.,.2,r); } gl_FragColor=vec4(vC.rgb*vC.a*a,1.); }` }));
		this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; scene.add(this.mesh);
	}
	begin() { this.n = 0; }
	add(t, x, y, z, size, r, g, b, a = 1, rot = 0, stretch = 1, w = 0.12) { const i = this.n; if (i >= this.max || a <= 0) return; this.n++; if (t === 0) a *= size > 1.4 ? Math.max(0.10, 0.62 * (1.4 / size) ** 1.15) : 0.62; else if (t !== 3) a *= 0.5; if (t !== 3) a *= this.gain; this.a.set([x, y, z, size], i * 4); this.c.set([r, g, b, a], i * 4); this.d.set([t, rot, stretch, w], i * 4); }
	end() { const g = this.mesh.geometry; g.instanceCount = this.n; for (const k of ['aP', 'aC', 'aD']) g.attributes[k].needsUpdate = true; this.mesh.visible = this.n > 0; }
}
/** Energy beams / arcs: camera-facing ribbons with a noisy core. */
export class Beams {
	constructor(scene, max = 40) {
		this.max = max; this.n = 0; const q = new THREE.PlaneGeometry(1, 2, 1, 1).translate(0.5, 0, 0), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position);
		this.at = {}; for (const k of ['aA', 'aB', 'aC']) g.setAttribute(k, this.at[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage));
		this.u = { t: { value: 0 }, g: { value: 1 } };
		this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: this.u,
			vertexShader: `attribute vec4 aA,aB,aC; varying vec2 vU; varying vec4 vC; varying float vL,vM; void main(){ vec4 a=viewMatrix*vec4(aA.xyz,1.),b=viewMatrix*vec4(aB.xyz,1.); vec2 d=normalize(b.xy-a.xy+1e-5); vec4 p=mix(a,b,position.x); p.xy+=vec2(-d.y,d.x)*position.y*aA.w; p.z+=.3; vL=distance(a.xyz,b.xyz); vU=vec2(position.x*vL,position.y); vC=aC; vM=aB.w; gl_Position=projectionMatrix*p; }`,
			fragmentShader: `uniform float t,g; varying vec2 vU; varying vec4 vC; varying float vL,vM; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
			void main(){ float y=vU.y, e=smoothstep(0.,.5,vU.x)*smoothstep(0.,.5,vL-vU.x); float a; vec3 c=vC.rgb;
			 if(vM<.5){ float w=.8+.25*n(vec2(vU.x*.8-t*22.,t*3.)); float k=abs(y)/w; float s=n(vec2(vU.x*.7-t*30.,y*5.)); a=exp(-k*k*6.)*(.22+.42*s); float core=exp(-k*k*70.); c=mix(c,vec3(1.6),core*.85); a+=core*1.5; }
			 else if(vM<1.5){ float o=0.; for(int i=0;i<3;i++){ float f=float(i); float q=(n(vec2(vU.x*(1.1+f)+f*9.,floor(t*22.)+f*5.))-.5)*1.1; o+=.05/(abs(y-q)+.035)*(1.-f*.3);} a=o*.42*smoothstep(1.,.6,abs(y)); c=mix(c,vec3(1.),smoothstep(.8,1.6,o)); }
			 else { float d=smoothstep(.35,.5,abs(fract(vU.x*.55-t*3.)-.5)); a=smoothstep(.5,0.,abs(y))*d*.9; }
			 a*=mix(1.,e,step(vM,.5)); gl_FragColor=vec4(c*a*vC.a*g,1.); }` }));
		this.mesh.frustumCulled = false; this.mesh.renderOrder = 19; scene.add(this.mesh);
	}
	begin(t) { this.n = 0; this.u.t.value = t % 100; }
	/** mode 0 laser, 1 lightning, 2 aiming dashes */
	add(mode, ax, ay, az, bx, by, bz, w, r, g, b, a = 1) { const i = this.n; if (i >= this.max) return; this.n++; this.at.aA.array.set([ax, ay, az, w], i * 4); this.at.aB.array.set([bx, by, bz, mode], i * 4); this.at.aC.array.set([r, g, b, a], i * 4); }
	end() { this.mesh.geometry.instanceCount = this.n; for (const k in this.at) this.at[k].needsUpdate = true; this.mesh.visible = this.n > 0; }
}
