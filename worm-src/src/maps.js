// Maps of the world from above that the graphics chip keeps: the sand with its furrows, the shadows, the light of everything that glows, the lands. All 512 m wide, repeating.
import * as THREE from 'three';
import { PER, MAP } from './dunes.js';
import { U, AIR } from './air.js';
import { SPINE, RING } from './body.js';
import { G, CELL } from './land.js';
const FULL = 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', V = x => ({ value: x }), HF = THREE.HalfFloatType;
const rt = (n, format, { mips = false, near = false, type = HF, wrap = THREE.RepeatWrapping } = {}) => { const t = new THREE.WebGLRenderTarget(n, n, { type, format, depthBuffer: false, stencilBuffer: false, generateMipmaps: mips, minFilter: near ? THREE.NearestFilter : mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: near ? THREE.NearestFilter : THREE.LinearFilter, wrapS: wrap, wrapT: wrap }); if (mips) t.texture.anisotropy = 4; return t; };
export class Maps {
	constructor(r, dunes, bodies, land) {
		this.r = r; this.land = land; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.quad); this.cam = new THREE.Camera(); this.one = new THREE.Scene();
		const M = (u, f, o = {}) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: FULL, fragmentShader: 'precision highp float; precision highp sampler2D; varying vec2 u;' + f, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, ...o });
		const N = THREE.RGBAFormat, RG = THREE.RGFormat; this.F = rt(MAP, RG); this.C = rt(MAP, N, { mips: true }); this.H = [rt(MAP, RG), rt(MAP, RG), rt(MAP, RG)]; this.L = rt(512, N, { mips: true }); this.T = rt(G, N, { near: true, type: THREE.UnsignedByteType, wrap: THREE.ClampToEdgeWrapping });
		// sand = dunes + furrows; slope
		this.solid = M({ d: V(dunes), f: V(this.F.texture) }, 'uniform sampler2D d,f; float h(ivec2 p){ p&=1023; return texelFetch(d,p,0).r+texelFetch(f,p,0).r; } void main(){ ivec2 p=ivec2(gl_FragCoord.xy); gl_FragColor=vec4(h(p),h(p+ivec2(1,0))-h(p-ivec2(1,0)),h(p+ivec2(0,1))-h(p-ivec2(0,1)),texelFetch(f,p&1023,0).g); }');
		this.copy = M({ t: V(this.C.texture) }, 'uniform sampler2D t; void main(){ gl_FragColor=vec4(texelFetch(t,ivec2(gl_FragCoord.xy*S),0).r,0.,0.,1.); }', { defines: { S: '1.' } });
		this.jump = M({ t: V(null), d: V(new THREE.Vector2()), k: V(0), l: V(0) }, 'uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 a=texture2D(t,u+d*f).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }');
		// fading of the furrows: the wind fills them
		this.wind = M({ k: V(1) }, 'uniform float k; void main(){ gl_FragColor=vec4(0.,0.,0.,k); }', { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.SrcAlphaFactor });
		// lands: how far each cell is from the next border
		this.grid = new Uint8Array(G * G * 2); this.gridT = new THREE.DataTexture(this.grid, G, G, THREE.RGFormat); this.gridT.unpackAlignment = 1; this.seen = -1; this.when = new Float32Array(256 * 4); this.whenT = new THREE.DataTexture(this.when, 256, 1, THREE.RGBAFormat, THREE.FloatType); this.whenT.needsUpdate = true;
		this.edge = M({ t: V(this.gridT) }, 'uniform sampler2D t; void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 a=texelFetch(t,p,0); float s=0., w=0.; for(int y=-4;y<=4;y++) for(int x=-4;x<=4;x++){ if(((x+y)&1)==1||x*x+y*y>18) continue; float k=exp(-float(x*x+y*y)*.115); s+=k*step(abs(texelFetch(t,clamp(p+ivec2(x,y),0,511),0).r-a.r),.001); w+=k; } gl_FragColor=vec4(a.r>.9?0.:a.r,clamp(s/w*2.-1.,0.,1.),a.g,1.); }');
		// ---------- furrows behind the heads
		const S = this.stamp = this.boxes(64, { a: 4, b: 4, c: 4 }, { ...U }, `attribute vec4 a,b,c; varying vec2 q; varying vec4 k; void main(){ q=vec2(position.x*c.z,mix(c.x,c.y,position.y*.5+.5)); k=vec4(a.w,b.w,c.w,position.y*.5+.5); vec2 p=mix(a.xy,b.xy,position.y*.5+.5), n=normalize(mix(vec2(cos(a.z),sin(a.z)),vec2(cos(b.z),sin(b.z)),position.y*.5+.5)); gl_Position=vec4((p+n*position.x*c.z)/256.,0.,1.); }`,
			`${AIR} varying vec2 q; varying vec4 k; void main(){ float R=abs(k.z), x=abs(q.x)/R, d=mix(k.x,k.y,k.w), saw=fract(q.y/${RING.toFixed(2)}), n=vn(vec2(q.y*.55,sign(q.x)*7.))-.5, m=vn(vec2(q.y*1.9,q.x*1.6))-.5; float X=x+.16*(saw-.5)*smoothstep(.5,1.,x)+n*.20;
			float tr=-1.28*(1.-smoothstep(.45,1.06,X))+.16*(1.-saw)*smoothstep(.75,.2,x), be=(1.12+.55*n)*exp(-pow((X-1.42)*2.5,2.))+.30*exp(-pow((X-2.05)*1.7,2.)); float up=d<-1.6?.95*exp(-x*x*1.7)*(1.+m):tr+be+m*.16; float a=1.-smoothstep(1.9,3.1,X); if(d<-1.6) a=1.-smoothstep(1.3,2.3,x); a*=smoothstep(3.4,1.2,d); gl_FragColor=vec4(up*step(0.,k.z+99.),1.,0.,a); }`, { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
		// the sand is reckoned anew only where something has changed
		this.patch = this.boxes(40, { a: 4 }, this.solid.uniforms, 'attribute vec4 a; void main(){ gl_Position=vec4(a.xy+position.xy*a.zw,0.,1.); }', this.solid.fragmentShader, {}); this.row = 0; this.whole = true; this.tick = 0;
		// ---------- the worms from above, for their shadows
		this.tops = this.boxes(ROWS8 * 112, { id: 2 }, { spine: V(bodies.tex), body: V(bodies.I) }, `precision highp float; ${SPINE} attribute vec2 id; varying vec4 q; varying vec2 k; void main(){ float a=position.y*.5+.5; vec4 c; vec3 t; bone(id.x,id.y,a,c,t); vec2 s=normalize(vec2(-t.z,t.x)); float w=c.w*1.16; q=vec4(position.x*w,a,c.w,c.y); k=id; gl_Position=vec4((c.xz+s*position.x*w)/256.,0.,c.w>.05?1.:0.); if(c.w<=.05) gl_Position=vec4(2.,2.,0.,1.); }`,
			`precision highp float; ${SPINE} varying vec4 q; varying vec2 k; void main(){ float r=q.z*(plate(q.y)+.10*(q.y-.4)); float d=r*r-q.x*q.x; if(d<0.) discard; gl_FragColor=vec4(q.w+sqrt(d),0.,0.,1.); }`, { blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
		// ---------- light: borders, lines, points
		const lm = { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };
		this.shore = new THREE.ShaderMaterial({ uniforms: U, vertexShader: FULL, fragmentShader: `${AIR} ${LAND} varying vec2 u; void main(){ vec2 p=(u-.5)*512.; float f; vec4 L=land(p,f); vec3 c=hue[int(max(L.x-1.,0.))]*(L.x>0.?1.:0.); float t=time-L.y; gl_FragColor=vec4(c*lit*((.030+.85*exp(-f*4.2))*smoothstep(0.,.06,f)+L.z*.9),1.); }`, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });
		this.spots = this.boxes(420, { a: 4, c: 4 }, {}, 'attribute vec4 a,c; varying vec2 q; varying vec4 k; void main(){ q=position.xy*a.z; k=vec4(c.rgb,a.w); gl_Position=vec4((a.xy+q)/256.,0.,1.); q=vec2(q.x,q.y); k.a=a.w; }', 'varying vec2 q; varying vec4 k; void main(){ float h=k.a, d=dot(q,q)+h*h; float r=dot(q,q)/(h*h*36.); gl_FragColor=vec4(k.rgb*h*h*h/(d*sqrt(d))*max(0.,1.-r)*1.,1.); }', lm);
		this.lm = lm; this.sunH = new THREE.Vector2(); U.uC.value = this.C.texture; U.uL.value = this.L.texture; U.uT.value = this.T.texture; U.uN.value = this.whenT; this.fine = 1; this.wait = 0;
	}
	/** Many flat pieces drawn at once onto a map. */
	boxes(n, at, uniforms, vs, fs, o) { const q = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); const A = {}; for (const k in at) { A[k] = new THREE.InstancedBufferAttribute(new Float32Array(n * at[k]), at[k]).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, A[k]); } const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms, vertexShader: vs, fragmentShader: fs.includes('precision') ? fs : 'precision highp float; precision highp sampler2D; ' + fs, depthTest: false, depthWrite: false, toneMapped: false, transparent: true, side: THREE.DoubleSide, blending: THREE.NoBlending, ...o })); m.frustumCulled = false; g.instanceCount = 0; return { m, g, A, max: n, n: 0, end() { g.instanceCount = this.n; for (const k in A) A[k].needsUpdate = true; } }; }
	pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
	put(b, to) { if (!b.n) return; b.end(); this.one.children.length = 0; this.one.children.push(b.m); this.r.setRenderTarget(to); this.r.render(this.one, this.cam); }
	clear() { this.r.setRenderTarget(this.F); this.r.setClearColor(0, 0); this.r.clear(); this.whole = true; this.seen = -1; this.when.fill(0); for (let i = 0; i < 256; i++) this.when[i * 4 + 2] = -99; this.whenT.needsUpdate = true; }
	/** A land has changed: from here the wave of light goes out. */
	mark(no, x, z, t, k) { this.when.set([x, z, t, k], no * 4); this.whenT.needsUpdate = true; }
	furrow(dt) { const r = this.r, a = r.autoClear; r.autoClear = false; this.wait += dt; if (this.wait > 0.5) { this.wind.uniforms.k.value = Math.pow(0.5, this.wait / 46); this.wait = 0; this.pass(this.wind, this.F); } this.put(this.stamp, this.F); this.stamp.n = 0; this.whole = true; r.setRenderTarget(null); r.autoClear = a; }
	update(dt, t) {
		const r = this.r, auto = r.autoClear; r.autoClear = false; this.tick++;
		// furrows
		const f = this.stamp; this.wait += dt; if (this.wait > 0.5) { this.wind.uniforms.k.value = Math.pow(0.5, this.wait / 46); this.wait = 0; this.pass(this.wind, this.F); } this.put(f, this.F);
		const mips = this.whole || this.tick % 3 === 0; this.C.texture.generateMipmaps = mips; if (this.whole) { this.pass(this.solid, this.C); this.whole = false; } else { const p = this.patch, s = f.A; p.n = 0; for (let i = 0; i < f.n; i++) { const ax = s.a.array[i * 4], az = s.a.array[i * 4 + 1], bx = s.b.array[i * 4], bz = s.b.array[i * 4 + 1], q = p.n++; p.A.a.setXYZW(q, (ax + bx) / 512, (az + bz) / 512, (Math.abs(ax - bx) / 2 + 11) / 256, (Math.abs(az - bz) / 2 + 11) / 256); if (p.n > 38) break; } this.row = (this.row + 1) % 64; p.A.a.setXYZW(p.n++, 0, (this.row + 0.5) / 32 - 1, 1, 1 / 64); this.put(p, this.C); } f.n = 0;
		// shadows: how high they reach over every place
		const [A, B, D] = this.H, d = U.sunDir.value, h = Math.hypot(d.x, d.z), k = d.y / h, step = PER / A.width, j = this.jump.uniforms; this.pass(this.copy, A); this.put(this.tops, A); let src = A, to = B, l = step; for (let i = 0; i < (A.width > 700 ? 4 : 4); i++) { j.t.value = src.texture; j.d.value.set(d.x / h, d.z / h).multiplyScalar(l / PER); j.k.value = k * l; j.l.value = l; this.pass(this.jump, to); src = to; to = to === B ? D : B; l *= i === 0 ? 3.6 : 3.8; } U.uS.value = src.texture;
		// lands
		if (this.land && this.seen !== this.land.v) { this.seen = this.land.v; const a = this.land.a, w = this.land.w, g = this.grid; for (let i = 0, e = 0; i < a.length; i++) { g[e++] = a[i]; g[e++] = w[i]; } this.gridT.needsUpdate = true; this.pass(this.edge, this.T); }
		// light
		U.uL.value = null; this.pass(this.shore, this.L); for (const b of this.lights ?? []) this.put(b, this.L); this.L.texture.generateMipmaps = true; this.put(this.spots, this.L); U.uL.value = this.L.texture; this.L.texture.generateMipmaps = false; r.setRenderTarget(null); r.autoClear = auto; void t;
	}
	/** How fine the shadows are: 1024, 768 or 512 points across */
	setFine(n) { if (this.H[0].width === n) return; for (const h of this.H) h.setSize(n, n); this.copy.defines.S = (MAP / n).toFixed(4); this.copy.needsUpdate = true; }
}
const ROWS8 = 16;
/** land(p, f): x: owner + 1 (0: nobody), y: when it changed hands, z: light of that moment; f: 0 at the border to 1 inside */
export const LAND = `uniform sampler2D uT,uN;
vec4 land(vec2 p,out float f){ f=0.; vec2 q=(p+${(G * CELL / 2).toFixed(1)})/${CELL.toFixed(2)}-.5; if(q.x<0.||q.y<0.||q.x>510.||q.y>510.) return vec4(0.); ivec2 i=ivec2(floor(q)); vec2 r=q-vec2(i); vec4 a=texelFetch(uT,i,0), b=texelFetch(uT,i+ivec2(1,0),0), c=texelFetch(uT,i+ivec2(0,1),0), d=texelFetch(uT,i+ivec2(1,1),0), w=vec4((1.-r.x)*(1.-r.y),r.x*(1.-r.y),(1.-r.x)*r.y,r.x*r.y), I=floor(vec4(a.r,b.r,c.r,d.r)*255.+.5), E=vec4(a.g,b.g,c.g,d.g); float o=0., no=0.; f=-1.;
for(int k=0;k<4;k++){ float g=dot(w,E*(vec4(equal(I,vec4(I[k])))*2.-1.)); if(g>f){ f=g; o=I[k]; no=(k==0?a:k==1?b:k==2?c:d).b; } } f=max(f,0.); vec4 n=texelFetch(uN,ivec2(int(no*255.+.5),0),0); float t=time-n.z; if(t>7.||n.z<-50.) return vec4(o,-9.,0.,1.); float s=distance(p,n.xy), v=62., e=t-s/v; return vec4(o,t,e<0.?0.:n.w*exp(-e*2.6),smoothstep(-.02,.10,e)); }`;
void CELL;
