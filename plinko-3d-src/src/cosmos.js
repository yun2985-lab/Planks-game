// Space around the toy: the real Milky Way (NASA/Gaia star map), a black hole that bends its light, a boiling sun, galaxies and meteors.
// Everything lies at infinity and is drawn after the solid things, only where nothing else is (depth = 1).
import * as THREE from 'three';
const DEG = Math.PI / 180, PI = Math.PI, BC = 3 * Math.sqrt(3), BMAX = 34, X0 = 0.35, RI = 4.7, RO = 23, FIRST = 900;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t, V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- shared shader parts
// the pictures are stored as they should look on screen: this is the way back through the game's film look
const CV = 'vec3 cv(vec3 v){ v=max(v,vec3(2e-4)); vec3 w=v*v; return exp(-2.21819+v*(-.75365+v*(6.76378-5.82514*v))+3.02638*w*w*w)*pow(v,vec3(.83242)); }';
const VIEW = 'uniform mat3 V; uniform vec2 P; uniform float D; vec4 prj(vec3 d){ vec3 c=normalize(V*d); float w=(D-c.z)/(1.+D); return vec4(c.xy*P,w,w); }'; // galactic direction -> screen, at the far end. D 0: like the game's camera, 1: balls stay round at a wide angle
const RAY = 'uniform mat3 V; uniform vec2 P; uniform float D; varying vec2 n; vec3 eye(){ vec2 s=n/P/(1.+D); float a=dot(s,s), z=(a*D-sqrt(1.+a*(1.-D*D)))/(a+1.); return vec3(s*(D-z),z)*V; }'; // and back
const FIRE = `vec3 ramp(float x,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,vec3 f){ x=clamp(x,0.,1.)*5.; a=mix(a,b,clamp(x,0.,1.)); a=mix(a,c,clamp(x-1.,0.,1.)); a=mix(a,d,clamp(x-2.,0.,1.)); a=mix(a,e,clamp(x-3.,0.,1.)); return mix(a,f,clamp(x-4.,0.,1.)); }
	vec3 sunny(float x){ return ramp(x,vec3(.039,.0102,.0034),vec3(.120,.028,.0043),vec3(.349,.075,.0010),vec3(.602,.180,.0010),vec3(.736,.417,.046),vec3(.903,1.088,.279)); }
	vec3 glow(float x){ return x<.17 ? mix(vec3(.010,.0035,.002),vec3(.074,.026,.0093),x/.17) : ramp((x-.17)/.83,vec3(.074,.026,.0093),vec3(.236,.065,.0124),vec3(.540,.158,.0274),vec3(.767,.440,.137),vec3(.932,1.179,.564),vec3(1.05,1.65,1.95)); }`;
const LENS = `uniform vec3 bh; uniform float bm;`;

/** Paths of light around a black hole (mass 1): u = 1/r after turning by psi, for a ray that would pass at distance b; g: how far the ray is bent in the end. */
function bendTable() {
	const NB = 256, NP = 256, PSI = 3 * PI, d = new Uint16Array(NB * NP * 4), H = THREE.DataUtils.toHalfFloat, n = 3072, h = PSI / n;
	for (let i = 0; i < NB; i++) {
		const x = (i + 0.5) / NB, b = Math.max(0.02, x < X0 ? BC * (1 - (1 - x / X0) ** 2) : BC + (BMAX - BC) * ((x - X0) / (1 - X0)) ** 2); let u = 0, v = 1 / b, end = 2 * PI, out = false, hold = false, j = 0; const row = new Float32Array(NP), f = q => 3 * q * q - q;
		for (let s = 0; s < n; s++) {
			if (!hold) { const k1 = f(u), k2 = f(u + h / 2 * v), k3 = f(u + h / 2 * v + h * h / 4 * k1), k4 = f(u + h * v + h * h / 2 * k2), u0 = u; u += h * v + h * h / 6 * (k1 + k2 + k3); v += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); if (u > 0.62) { u = 0.62; hold = true; } if (u < 0 && !out) { out = true; end = (s + u0 / (u0 - u)) * h - PI; } if (u < -0.12) { u = -0.12; hold = true; } }
			while (j < NP && (j + 0.5) / NP * n <= s + 1) row[j++] = u;
		}
		while (j < NP) row[j++] = u;
		for (let k = 0; k < NP; k++) { const o = (k * NB + i) * 4; d[o] = H(row[k]); d[o + 1] = H(b < BC ? 2 * PI : Math.min(end, 2 * PI)); d[o + 3] = H(1); }
	}
	const t = new THREE.DataTexture(d, NB, NP, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
const COL = `const float BC=${BC.toFixed(5)}, BM=${BMAX.toFixed(1)}, X0=${X0}; float bx(float b){ return b<BC ? X0*(1.-sqrt(max(0.,1.-b/BC))) : X0+(1.-X0)*sqrt((b-BC)/(BM-BC)); }`;

/** Countless faint stars for a repeating tile. */
function starTile(rnd) {
	const N = 1024, d = new Uint8Array(N * N * 4), C = [[1, 0.78, 0.55], [1, 0.9, 0.76], [1, 0.97, 0.92], [0.86, 0.92, 1], [0.68, 0.8, 1]];
	for (let i = 0; i < 15000; i++) {
		const x = rnd() * N, y = rnd() * N, a = Math.min(1, 0.13 * Math.pow(rnd() + 1e-4, -0.42)), c = C[Math.min(4, rnd() * 5 | 0)], s = 0.5 + a * 0.35, R = 3;
		for (let v = -R; v <= R; v++) for (let u = -R; u <= R; u++) { const X = Math.floor(x) + u, Y = Math.floor(y) + v, e = Math.exp(-((X + 0.5 - x) ** 2 + (Y + 0.5 - y) ** 2) / (2 * s * s)) * a * 255; if (e < 1) continue; const o = (((Y + N) % N) * N + (X + N) % N) * 4; for (let k = 0; k < 3; k++) d[o + k] = Math.min(255, d[o + k] + e * c[k]); }
	}
	for (let i = 3; i < d.length; i += 4) d[i] = 255;
	const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const picture = (n, grey) => new Promise(ok => new THREE.TextureLoader().load(`./plinko-3d/${n}.webp`, t => { t.colorSpace = THREE.NoColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.wrapS = THREE.RepeatWrapping; if (grey) { t.format = THREE.RedFormat; t.unpackAlignment = 1; } ok(t); }, undefined, () => ok(null)));

/** W: rotation (seen direction -> galactic). f: where the centre of the galaxy is seen, right: which way is right there, roll: tilt of the band (ccw). */
function frame(f, right, roll) {
	f = f.clone().normalize(); const r = right.clone().addScaledVector(f, -right.dot(f)).normalize(), u = r.clone().cross(f), c = Math.cos(roll), s = Math.sin(roll), er = r.clone().multiplyScalar(c).addScaledVector(u, s), eu = u.clone().multiplyScalar(c).addScaledVector(r, -s);
	return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(f.x, f.y, f.z, 0, -er.x, -er.y, -er.z, 0, eu.x, eu.y, eu.z, 0, 0, 0, 0, 1));
}
const worldDir = (az, el) => V3(Math.sin(az * DEG) * Math.cos(el * DEG), -Math.cos(az * DEG) * Math.cos(el * DEG), Math.sin(el * DEG));

export async function makeCosmos(scene, o = {}) {
	let sd = o.seed ?? (Math.random() * 1e9 | 0); const rnd = () => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; };
	const [band, deep, fire, bin] = await Promise.all([picture('sky_band'), picture('sky_deep'), picture('sky_fire', true), fetch('./plinko-3d/stars.bin').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null)]); if (!band || !fire) throw new Error('sky pictures'); if (deep) { deep.generateMipmaps = true; deep.minFilter = THREE.LinearMipmapLinearFilter; }
	const bend = bendTable(), tile = starTile(rnd), U = { V: { value: new THREE.Matrix3() }, P: { value: new THREE.Vector2() }, bh: { value: V3(1, 0, 0) }, bm: { value: 0.011 }, t: { value: 0 }, dim: { value: 1 }, D: { value: 1 }, px: { value: new THREE.Vector2(1, 1) }, tFire: { value: fire }, tBend: { value: bend } };
	const add = (g, m, i) => { const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = FIRST + i; q.userData.sky = true; q.layers.enable(1); scene.add(q); return q; };
	const mat = (u, vs, fs, x = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...u }, vertexShader: vs, fragmentShader: fs, depthWrite: false, toneMapped: false, ...x }), LIGHT = { blending: THREE.AdditiveBlending }, OVER = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };

	// ---------- the sky itself, seen through the bent space around the black hole
	const quad = new THREE.BufferGeometry(); quad.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
	const sky = mat({ tCore: { value: band }, near: { value: 0 }, tBand: { value: band }, tTile: { value: tile }, lod: { value: 0 } }, 'varying vec2 n; void main(){ n=position.xy; gl_Position=vec4(position.xy,1.,1.); }', `${RAY} ${LENS} ${COL} ${CV} uniform sampler2D tCore,tBand,tTile,tBend; uniform float dim,lod,near;
		vec3 dust(vec3 d){ vec3 a=abs(d); vec2 q=a.x>a.y&&a.x>a.z ? d.yz/a.x+.13 : a.y>a.z ? d.xz/a.y+.41 : d.xy/a.z+.77; return textureLod(tTile,q*1.6,lod).rgb; }
		vec3 look(vec3 d){
			vec2 h=vec2(-d.y,d.z)/(max(d.x,1e-3)*.625); float k=d.x>0. ? 1.-smoothstep(.84,.985,max(abs(h.x),abs(h.y))) : 0.; k*=near; vec3 c=vec3(0.);
			if(k<1.){ float b=asin(clamp(d.z,-1.,1.))/.736311; c=cv(texture2D(tBand,vec2(.5-atan(d.y,d.x)*.15915494,.5+.5*clamp(b,-.996,.996))).rgb); vec3 s=dust(d); c+=s*s*(.30+min(c.g*9.,1.4)); }
			if(k>0.) c=mix(c,cv(textureLod(tCore,h*.5+.5,lod).rgb),k);
			return c; }
		void main(){ vec3 d=eye(); float ct=dot(d,bh), hole=1.; vec3 s=d-bh*ct; float sl=length(s), q=sl/max(ct,.2), b=q/bm, w=fwidth(b);
			if(ct>.62){ hole=smoothstep(BC-w,BC+w,b); if(hole<=0.){ gl_FragColor=vec4(0.,0.,0.,1.); return; }
				float al=b<BM ? texture2D(tBend,vec2(bx(b),.5)).g : 4./b*(1.+2.945/b), th=atan(q); al*=1.-smoothstep(.22,.88,th); th-=al; d=bh*cos(th)+s/max(sl,1e-6)*sin(th); }
			gl_FragColor=vec4(look(d)*hole*dim,1.); }`);
	add(quad, sky, 0); const late = picture('sky_core').then(t => { if (!t) return; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; sky.uniforms.tCore.value = t; sky.uniforms.near.value = 0.01; });

	// ---------- galaxies: real photographs. [picture on the sheet x,y,w,h], size in degrees, roll, light, view (0 outside, 1 first person)
	const SW = 1536, SH = 896, PIC = { andromeda: [0, 0, 1024, 512], swirl: [1024, 0, 512, 512], south: [0, 512, 384, 384], face: [384, 512, 384, 384], bar: [768, 512, 384, 384], orion: [1152, 512, 384, 384] };
	const galaxies = []; let gal = null;
	if (deep) {
		const list = o.galaxies ?? [], n = list.length, pos = [], uv = [], a = [], idx = [], g = new THREE.BufferGeometry(); list.forEach((q, i) => { const p = PIC[q.pic]; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(0, 0, 0); uv.push((p[0] + (x * 0.5 + 0.5) * p[2]) / SW, 1 - (p[1] + (0.5 - y * 0.5) * p[3]) / SH); a.push(q.pov ? 1 : 0, q.light ?? 1); } idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); });
		g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('a', new THREE.Float32BufferAttribute(a, 2)); g.setIndex(idx); if (n) gal = add(g, mat({ tDeep: { value: deep }, mode: { value: 0 } }, `${VIEW} attribute vec2 a; uniform float mode; varying vec2 u; varying float k; void main(){ u=uv; k=a.y*(a.x>.5?mode:1.-mode); gl_Position=k>.003?prj(position):vec4(2.,2.,2.,1.); }`, `${CV} uniform sampler2D tDeep; uniform float dim; varying vec2 u; varying float k; void main(){ vec3 c=cv(texture2D(tDeep,u).rgb)-cv(vec3(.016)); gl_FragColor=vec4(max(c,0.)*k*dim,1.); }`, LIGHT), 1);
		galaxies.push(...list);
	}

	// ---------- the 7000 brightest stars at their real places, in their real colours
	if (bin) {
		const n = bin.byteLength / 12, g = new THREE.BufferGeometry(), i16 = new THREE.InterleavedBuffer(new Int16Array(bin), 6), i8 = new THREE.InterleavedBuffer(new Uint8Array(bin), 12); g.setAttribute('position', new THREE.InterleavedBufferAttribute(i16, 3, 0, true)); g.setAttribute('c', new THREE.InterleavedBufferAttribute(i8, 4, 6, true)); g.setDrawRange(0, n);
		const p = new THREE.Points(g, mat({ pr: { value: 1 } }, `${VIEW} ${LENS} attribute vec4 c; uniform float pr,t; varying vec4 k; varying float s;
			void main(){ vec3 d=normalize(position); float ct=dot(d,bh); if(ct>.62){ vec3 e=d-bh*ct; float l=length(e), be=atan(l,ct), w=1.-smoothstep(.22,.88,be), th=.5*(be+sqrt(be*be+16.*bm*w)); d=bh*cos(th)+e/max(l,1e-5)*sin(th); }
				float m=c.a, a=.26+5.2*pow(m,1.6); s=smoothstep(.40,.62,m); float r=(1.05+4.2*pow(m,1.4))*pr; r=mix(r,r*2.6+6.*pr,s); gl_PointSize=r*2.+1.; k=vec4(c.rgb*a*(1.+.10*sin(t*(1.7+3.*fract(m*917.))+m*4000.)), r); gl_Position=prj(d); }`, `uniform float dim; varying vec4 k; varying float s; void main(){ vec2 q=(gl_PointCoord*2.-1.)*(k.a+.5); float r=length(q)/k.a; float l; if(s<.01) l=exp(-r*r*3.6); else { vec2 e=abs(q)/k.a; l=exp(-r*r*mix(3.6,46.,s))*mix(1.,1.7,s)+s*(.13*exp(-r*r*7.)+.42*(exp(-e.x*30.)*exp(-e.y*3.6)+exp(-e.y*30.)*exp(-e.x*3.6))*smoothstep(1.,.35,max(e.x,e.y))); } gl_FragColor=vec4(k.rgb*l*smoothstep(1.02,.8,r)*dim,1.); }`, LIGHT)); p.frustumCulled = false; p.renderOrder = FIRST + 2; p.userData.sky = true; p.layers.enable(1); scene.add(p); sky.points = p;
	}

	// ---------- the sun: boiling surface, prominences, corona
	const sheetGeo = k => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-k, -k, 0, k, -k, 0, k, k, 0, -k, k, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; }, PLANE = 'uniform vec3 at,ex,ey; uniform float size; varying vec2 n; void main(){ gl_Position=prj(at+(ex*position.x+ey*position.y)*size); n=gl_Position.xy/gl_Position.w; gl_Position=vec4(n,1.,1.); }', ONIT = 'uniform vec3 at,ex,ey; uniform float size; vec2 onit(){ vec3 d=eye(); return vec2(dot(d,ex),dot(d,ey))/(max(dot(d,at),.05)*size); }';
	const plane = s => ({ at: { value: V3(1, 0, 0) }, ex: { value: V3(0, 1, 0) }, ey: { value: V3(0, 0, 1) }, size: { value: s } });
	const sun = mat({ ...plane(0.06) }, `${VIEW} ${PLANE}`, `${RAY} ${ONIT} ${FIRE} uniform sampler2D tFire; uniform float t,dim; const float SPIN=.12;
		float S(vec2 u){ return texture2D(tFire,vec2(u.x,1.-(clamp(u.y,0.,1.)*511.+.5)/1024.)).r; }
		float R(float a,float row,float h){ return texture2D(tFire,vec2(a,1.-(row+.5+clamp(h,0.,1.)*127.)/1024.)).r; }
		void main(){ vec2 p=onit(); float r=length(p), w=fwidth(r), h=max(r-1.,0.), an=atan(p.y,p.x)*.15915494, face=1.-smoothstep(1.-w,1.+w*.6,r); vec3 c=vec3(0.); float a=0.;
			if(face<1.){ float ray=mix(R(an+t*.0011,640.,h/2.2),R(-an+.37-t*.0008,640.,h/2.2),.5), edge=smoothstep(3.75,1.9,r);
				float g=(.66*exp(-h*10.)+.26*exp(-h*3.6)+.055*exp(-h*1.7))*(.34+1.9*ray)+.012*exp(-h*1.1);
				c=mix(vec3(.62,.17,.045),vec3(.95,.60,.26),exp(-h*4.5))*g*edge*1.45;
				float f1=fract(t*.045), f2=fract(t*.045+.5), q1=R(an+(f1-.5)*.010*sin(h*22.+an*40.),512.,h/.40*(1.10-.2*f1)), q2=R(an+.005*sin(h*17.+3.),512.,h/.40*(1.10-.2*f2)), pr=mix(q1,q2,abs(f1*2.-1.)); pr*=step(h,.40);
				c=mix(c,mix(vec3(.30,.024,.007),vec3(.80,.16,.05),pr)*1.5,clamp(pr*2.2,0.,1.)); a=clamp(pr*1.4,0.,1.); }
			if(face>0.){ float z=sqrt(max(0.,1.-r*r)); vec3 n=vec3(p.x*.95+p.y*.31,p.y*.95-p.x*.31,z); vec2 u=vec2(atan(n.x,n.z)*.15915494+t*.0016+SPIN,.5-asin(clamp(n.y,-1.,1.))*.31830989);
				vec2 fl=vec2(sin(u.y*61.+t*.21)+cos(u.x*97.),cos(u.x*83.-t*.17)+sin(u.y*47.))*.0042; float f1=fract(t*.10), f2=fract(t*.10+.5), s=mix(S(u+fl*(f1-.5)),S(u+fl.yx*(f2-.5)),abs(f1*2.-1.)); s=clamp(s+.06*(S(u*vec2(3.,2.)+vec2(t*.004,.1))-.4),0.,1.);
				float mu=pow(max(z,0.),.62); vec3 e=sunny((.23+.86*s)*mix(.50,1.,mu)+.10*smoothstep(.55,.95,s)); e*=1.+.55*smoothstep(.60,1.,s*mix(.7,1.,mu)); e=mix(e,vec3(.50,.080,.012),.55*pow(1.-z,5.));
				c=mix(c,e,face); a=mix(a,1.,face); }
			gl_FragColor=vec4(c*dim,a*min(dim*3.,1.)); }`, OVER);
	const sunMesh = add(sheetGeo(3.8), sun, 3);

	// ---------- the black hole's disk: each pixel meets it up to three times on its bent way
	const hole = mat({ ...plane(0.011), inc: { value: 80 * DEG } }, `${VIEW} ${PLANE}`, `${RAY} ${ONIT} ${FIRE} ${COL} uniform sampler2D tBend,tFire; uniform float t,inc,dim; const float RI=${RI}, RO=${RO}.;
		float K(float a,float e){ return texture2D(tFire,vec2(a,1.-(768.5+clamp(e,0.,1.)*255.)/1024.)).r; }
		vec4 disk(float u,float ps,float ca,float sa,float b,float si,float ci,float fine){ if(u<.03) return vec4(0.); float r=1./u, e=(r-RI)/(RO-RI); if(e<=0.||e>=1.) return vec4(0.);
			float sp=sin(ps), ph=atan(sp*sa*ci-cos(ps)*si,sp*ca)*.15915494, om=.115*pow(r/6.,-1.5), f1=fract(t*.16), f2=fract(t*.16+.5), s=mix(K(ph-om*(f1-.5)*6.25,e),K(ph+.5-om*(f2-.5)*6.25,e),abs(f1*2.-1.));
			s=mix(.5,s,fine); float x=RI/r, F=x*x*(1.-pow(x,2.2))*3.05, g=sqrt(1.-3./r)/(1.+pow(r,-1.5)*b*si*ca), hot=.10*(g-1.);
			float body=smoothstep(0.,.05,e)*smoothstep(1.,.42,e+(.5-s)*.55), I=F*(.13+1.75*s*s)*pow(g,1.9)*(1.+.9*smoothstep(.42,.08,e)), x2=1.-exp(-1.62*pow(I,.66)); vec3 c=glow(x2*1.06+hot)*(1.+1.2*smoothstep(.72,1.,x2)); float a=body*mix(.96,.62,smoothstep(.10,.85,e))*(.50+.50*smoothstep(.10,.50,s)); return vec4(c*a*1.12,a); }
		void main(){ vec2 p=onit(); float b=length(p); if(b>27.) discard; float ca=p.x/max(b,1e-4), sa=p.y/max(b,1e-4), si=sin(inc), ci=cos(inc), ps=atan(ci,-si*sa), x=bx(b); vec4 o=vec4(0.);
			for(int i=0;i<3;i++){ float q=ps+float(i)*3.14159265; vec4 d=disk(texture2D(tBend,vec2(x,q/9.42477796)).r,q,ca,sa,b,si,ci,i==0?1.:i==1?.7:0.); o+=(1.-o.a)*d; }
			float w=max(fwidth(b),.03), ring=exp(-pow((b-BC-.03)/max(.038,w*.62),2.)); o.rgb+=vec3(1.,.70,.38)*ring*(.40-.26*ca+.30*K(atan(sa,ca)*.15915494,.5))*(1.-o.a);
			o.rgb+=vec3(1.,.40,.11)*.075*exp(-max(b-6.,0.)*.21)*smoothstep(BC,BC+1.5,b)*smoothstep(27.,16.,b)*(1.-o.a)*(1.-.4*ca); gl_FragColor=vec4(o.rgb*dim,o.a*min(dim*3.,1.)); }`, OVER);
	const holeMesh = add(sheetGeo(27), hole, 4);

	// ---------- meteors
	const MAX = 14, mg = new THREE.InstancedBufferGeometry(); mg.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); mg.setIndex([0, 1, 2, 0, 2, 3]); const mA = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), mB = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), mC = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); for (const q of [mA, mB, mC]) q.setUsage(THREE.DynamicDrawUsage); mg.setAttribute('A', mA); mg.setAttribute('B', mB); mg.setAttribute('C', mC); mg.instanceCount = 0;
	const met = mat({}, `${VIEW} attribute vec4 A,B,C; uniform vec2 px; varying vec2 q; varying vec4 k; varying float L;
		void main(){ vec4 h=prj(A.xyz), e=prj(B.xyz); if(h.w<.2||e.w<.2){ gl_Position=vec4(2.,2.,2.,1.); return; } vec2 a=h.xy/h.w*px*.5, b=e.xy/e.w*px*.5, d=a-b; L=max(length(d),1e-3); d/=L; vec2 n=vec2(-d.y,d.x); float w=max(A.w*px.y,1.1), r=w*(C.x>.5?3.2:3.); vec2 o=mix(b-d*r,a+d*r,position.x)+n*position.y*r; q=vec2(mix(-L-r,r,position.x),position.y*r)/w; L/=w; k=vec4(B.w,C.xyz); gl_Position=vec4(o/(px*.5),1.,1.); }`, `uniform sampler2D tFire; uniform float t,dim; varying vec2 q; varying vec4 k; varying float L;
		float N(vec2 u){ return texture2D(tFire,vec2(u.x,1.-(790.+clamp(fract(u.y),0.,1.)*200.)/1024.)).r; }
		void main(){ float s=clamp(-q.x/L,0.,1.), y=q.y, hd=length(q); vec3 c;
			if(k.y<.5){ float w=mix(1.,.16,s), l=exp(-y*y/(w*w)*2.4)*pow(1.-s,1.7)*step(q.x,0.)+exp(-hd*hd*2.2)*step(0.,q.x); vec3 col=mix(vec3(1.,1.02,1.05),mix(vec3(.45,1.,.80),vec3(1.,.55,.50),smoothstep(.25,.8,s)),smoothstep(.02,.22,s)); c=col*l*2.1+vec3(.6,.85,1.)*exp(-hd*hd*.60)*.30*smoothstep(2.95,2.,hd); }
			else { float n=N(vec2(q.x*.010+t*.55+k.z,y*.10+k.z)), m=N(vec2(q.x*.030+t*1.3,y*.21+.3)), w=mix(.50,1.55,sqrt(s))*(.55+.9*n), v=exp(-y*y/(w*w)*1.7)*smoothstep(.55,-.9,q.x); float tail=v*pow(1.-s,1.35)*(.25+1.3*m);
				vec3 hot=mix(vec3(1.,.93,.75),vec3(1.,.50,.13),smoothstep(0.,.20,s)); hot=mix(hot,vec3(.75,.17,.05),smoothstep(.18,.60,s)); hot=mix(hot,vec3(.10,.12,.15),smoothstep(.55,1.,s)); c=hot*tail*2.3;
				vec2 e=vec2(q.x*(q.x<0.?.50:1.3),y*1.08); float hh=length(e); c+=vec3(1.,.90,.66)*exp(-hh*hh*2.3)*3.2+vec3(1.,.52,.17)*exp(-hh*1.5)*.70*(.7+.6*m)+vec3(.42,.95,.80)*exp(-pow((hh-.95)*3.,2.))*smoothstep(.1,1.,q.x)*.16; c*=smoothstep(3.15,1.9,abs(y))*smoothstep(3.15,2.,q.x)*smoothstep(3.15,2.,-q.x-L); }
			gl_FragColor=vec4(max(c,0.)*k.x*dim,1.); }`, LIGHT); const metMesh = add(mg, met, 2.5); metMesh.visible = false;
	const flying = []; let nextS = 0.6, nextB = 2.5; const D = V3(0, 0, 0), T = V3(0, 0, 0);
	/** big: burning rock; else a shooting star. Starts somewhere in the picture; the angles are those of the eye. */
	function meteor(big, eye, half, pov, at) {
		const [hw, hh] = half, x = at ? at[0] : (rnd() * 2 - 1) * hw * 1.05, lo = pov ? 0.18 : -1, y = at ? at[1] : lerp(lo, pov ? 0.95 : 1, rnd()) * hh, side = at ? at[2] : x > hw * 0.25 ? -1 : x < -hw * 0.25 ? 1 : rnd() < 0.5 ? -1 : 1, ang = (big ? 14 + rnd() * 20 : 20 + rnd() * 30) * DEG, len = (big ? 13 + rnd() * 6 : 6 + rnd() * 8) * DEG, life = big ? 2.6 + rnd() * 1.2 : 0.45 + rnd() * 0.55, far = big ? (30 + rnd() * 14) * DEG : len * 1.7;
		const X = x - (big ? side * hw * 0.55 : 0), Y = y + (big ? hh * 0.12 : 0), dd = U.D.value, sx = X / (1 + dd), sy = Y / (1 + dd), aa = sx * sx + sy * sy, zz = (aa * dd - Math.sqrt(1 + aa * (1 - dd * dd))) / (aa + 1), start = V3(sx * (dd - zz), sy * (dd - zz), zz).normalize(), dir = V3(side * Math.cos(ang), -Math.sin(ang), 0); dir.addScaledVector(start, -dir.dot(start)).normalize(); start.applyQuaternion(eye); dir.applyQuaternion(eye);
		if (flying.length < MAX) flying.push({ p: start, d: dir, len, life, far, age: 0, big, k: big ? 0.9 + rnd() * 0.3 : 0.55 + rnd() * 0.75, w: big ? 0.0062 + rnd() * 0.003 : 0.0013 + rnd() * 0.0011, s: rnd() * 9 });
	}

	// ---------- where things are: seen from outside (degrees right / up in the picture) and in first person (degrees left of "down the course" / above the horizon)
	const place = { wide: -1, qA: new THREE.Quaternion(), qB: new THREE.Quaternion() }, A = {}, B = {}, tmp = V3(0, 0, 0), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), m4 = new THREE.Matrix4(), E = new THREE.Euler();
	const local = (dir, right, roll, q) => { const e = right.clone().addScaledVector(dir, -right.dot(dir)).normalize(), u = e.clone().cross(dir), c = Math.cos(roll * DEG), s = Math.sin(roll * DEG); return { at: dir.clone().applyQuaternion(q), ex: e.clone().multiplyScalar(c).addScaledVector(u, s).applyQuaternion(q), ey: u.clone().multiplyScalar(c).addScaledVector(e, -s).applyQuaternion(q) }; };
	const RX = V3(1, 0, 0), flat = az => V3(-Math.cos(az * DEG), -Math.sin(az * DEG), 0);
	function settle(wide) { // wide: 0 upright phone .. 1 wide screen
		place.wide = wide; const L = o.layout(wide), th = 2 * Math.tan(L.fov * DEG / 4); place.L = L; place.tn = th;
		const eyeDir = (x, y, at = 'mid') => { x *= th / 2; y *= th / 2; const a = x * x + y * y, z = (a - 1) / (a + 1), p = o.pans[at]; return V3(x * (1 - z), y * (1 - z), z).applyEuler(E.set(p[1] * DEG, -p[0] * DEG, 0, 'YXZ')); }; place.qA.copy(frame(eyeDir(...L.core), RX, L.band * DEG)); A.hole = local(eyeDir(...L.hole), RX, L.holeRoll, place.qA); A.sun = local(eyeDir(...L.sun), RX, 0, place.qA); A.hole0 = local(eyeDir(...L.lobby.hole, 'lobby'), RX, L.lobby.holeRoll, place.qA); A.sun0 = local(eyeDir(...L.lobby.sun, 'lobby'), RX, 0, place.qA); const p = L.pov; place.qB.copy(frame(worldDir(...p.core), flat(p.core[0]), p.band * DEG)); B.hole = local(worldDir(...p.hole), flat(p.hole[0]), p.holeRoll, place.qB); B.sun = local(worldDir(...p.sun), flat(p.sun[0]), 0, place.qB);
		if (gal) { const at = gal.geometry.attributes.position; galaxies.forEach((g, i) => { const w = g.pov ? place.qB : place.qA, xy = wide > 0.5 && g.wide ? g.wide : g.at, f = g.pov ? local(worldDir(...xy), flat(xy[0]), g.roll ?? 0, w) : local(eyeDir(xy[0], xy[1], g.ref), RX, g.roll ?? 0, w), p = PIC[g.pic], s = Math.tan(g.size * DEG / 2), r = p[3] / p[2]; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], j) => { tmp.copy(f.at).addScaledVector(f.ex, x * s).addScaledVector(f.ey, y * s * r); at.setXYZ(i * 4 + j, tmp.x, tmp.y, tmp.z); }); }); at.needsUpdate = true; }
	}
	const setPlane = (m, a, b, k) => { const at = m.uniforms.at.value.copy(a.at).lerp(b.at, k).normalize(), ex = m.uniforms.ex.value.copy(a.ex).lerp(b.ex, k); ex.addScaledVector(at, -ex.dot(at)).normalize(); m.uniforms.ey.value.copy(ex).cross(at); };
	const H0 = {}, S0 = {}, blend = (a, b, k, o) => { for (const n of ['at', 'ex', 'ey']) (o[n] ??= V3(0, 0, 0)).copy(a[n]).lerp(b[n], k); return o; };
	/** cam: the camera; base: its direction without the player's own turning; k: 0 outside .. 1 first person; lobby: 1 while the start page is open; pan: drift with the travel, degrees. */
	function update({ cam, base, k, lobby, pan, time, dt, w, h, pr }) {
		const asp = w / h, wide = sst(0.75, 1.5, asp); if (Math.abs(wide - place.wide) > 0.02 || place.wide < 0) settle(wide); const L = place.L, s = sst(0, 1, k), pov = s > 0.5;
		q1.copy(base).invert().multiply(cam.quaternion); E.set(pan[1] * DEG, -pan[0] * DEG, 0, 'YXZ'); q2.setFromEuler(E).multiply(q1).premultiply(place.qA); q3.copy(place.qB).multiply(cam.quaternion); q2.slerp(q3, s);
		const tn = lerp(place.tn, Math.tan(cam.fov * DEG / 2), s); U.D.value = 1 - s; U.V.value.setFromMatrix4(m4.makeRotationFromQuaternion(q2)).transpose(); U.P.value.set(1 / (tn * asp), 1 / tn); U.t.value = time; if (sky.uniforms.near.value > 0) sky.uniforms.near.value = Math.min(1, sky.uniforms.near.value + dt * 0.8); U.px.value.set(w * pr, h * pr); U.dim.value = 1 - 0.92 * Math.exp(-(((k - 0.5) / 0.16) ** 2));
		const grow = sst(0.02, 0.8, Math.abs(k - 0.5) * 2), bm = Math.max(1e-4, Math.tan(lerp(L.holeSize, L.pov.holeSize, s) * DEG / 2) / BC * grow); U.bm.value = bm; hole.uniforms.size.value = bm; sun.uniforms.size.value = Math.max(1e-4, Math.tan(lerp(L.sunSize, L.pov.sunSize, s) * DEG / 2) * grow); setPlane(hole, blend(A.hole, A.hole0, lobby, H0), B.hole, s); setPlane(sun, blend(A.sun, A.sun0, lobby, S0), B.sun, s); U.bh.value.copy(hole.uniforms.at.value); hole.uniforms.inc.value = lerp(L.holeTilt, L.pov.holeTilt, s) * DEG;
		if (gal) gal.material.uniforms.mode.value = sst(0.35, 0.65, k); if (sky.points) { const ppd = h / 2 / tn * DEG, c = clamp(ppd / 9, 0.25, 1); sky.points.material.uniforms.pr.value = pr * clamp(Math.sqrt(ppd / 10.4), 0.7, 1.45); sky.points.geometry.setDrawRange(0, Math.round(sky.points.geometry.attributes.position.count * c ** 1.7)); } sky.uniforms.lod.value = Math.max(0, Math.log2(1638 / (h * pr / 2 / tn)));
		nextS -= dt; nextB -= dt; const half = [tn * asp, tn]; if (nextS < 0) { nextS = 0.35 + rnd() * 1.3; meteor(false, q2, half, pov); } if (nextB < 0) { nextB = 5 + rnd() * 4.5; meteor(true, q2, half, pov); }
		let n = 0; for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i]; f.age += dt; if (f.age > f.life) flying.splice(i, 1); }
		for (const f of flying) { const e = f.age / f.life, go = f.far * (f.big ? e : 1 - (1 - e) ** 1.5), tail = Math.min(go, f.len) + 1e-3, lit = sst(0, f.big ? 0.12 : 0.18, e) * (1 - sst(f.big ? 0.72 : 0.45, 1, e)), at = (a, v) => v.copy(f.p).multiplyScalar(Math.cos(a)).addScaledVector(f.d, Math.sin(a)); at(go, D); at(go - tail, T); mA.setXYZW(n, D.x, D.y, D.z, f.w); mB.setXYZW(n, T.x, T.y, T.z, f.k * lit); mC.setXYZW(n, f.big ? 1 : 0, f.s, 0, 0); n++; }
		mg.instanceCount = n; metMesh.visible = n > 0; mA.needsUpdate = mB.needsUpdate = mC.needsUpdate = true; D.set(0, 0, -1).applyQuaternion(q2); sunMesh.visible = grow > 0.01 && D.dot(sun.uniforms.at.value) > -0.1; holeMesh.visible = grow > 0.01 && D.dot(hole.uniforms.at.value) > -0.1;
	}
	return { late, update, meteor: (big, at) => meteor(big, q2, [1 / U.P.value.x, 1 / U.P.value.y], false, at), U, sun, hole, sky, place, settle, flying };
}
