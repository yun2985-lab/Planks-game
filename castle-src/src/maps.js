// Maps of the beach from above that the graphics chip makes anew for every picture: smooth sand, smooth water, how high the shadows reach.
import * as THREE from 'three';
import { NX, NZ, D, W } from './game.js';
import { U, AIR } from './air.js';
const FULL = 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }', V = x => ({ value: x }), HF = THREE.HalfFloatType, IW = 64, IH = 256;
export const IN = { W: IW, H: IH, dt: 1 / 14 };
const rt = (w, h, o = {}) => { const { mips = false, ...q } = o, t = new THREE.WebGLRenderTarget(w, h, { type: HF, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false, generateMipmaps: mips, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, ...q }); return t; };
export class Maps {
	constructor(r, tex) {
		this.r = r; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.quad); this.cam = new THREE.Camera();
		const M = (u, f, o = {}) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: FULL, fragmentShader: 'precision highp float; precision highp sampler2D; varying vec2 u;' + f, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, ...o });
		const dt = (w, h) => { const t = new THREE.DataTexture(new Uint16Array(w * h * 4), w, h, THREE.RGBAFormat, HF); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; }; this.A = dt(NX, NZ); this.B = dt(NX, NZ); this.I = dt(IW, IH); this.I.wrapT = THREE.RepeatWrapping; this.row = -1; this.line = new Float32Array(W);
		const w = NX * 4, h = NZ * 4; this.F = rt(w, h, { count: 2 }); for (const t of this.F.textures) { t.minFilter = t.magFilter = THREE.LinearFilter; } this.H = [rt(w, h, { format: THREE.RGFormat }), rt(w, h, { format: THREE.RGFormat }), rt(w, h, { format: THREE.RGFormat })]; this.T = rt(w, h, { format: THREE.RGFormat }); this.C = rt(NX, NZ, { format: THREE.RGFormat, mips: true });
		// ---------- soft shapes from the coarse cells; the water's face is carried on under the sand beside it, so the water's edge follows the sand
		this.soft = M({ ...U, tn: V(tex.sandn), rub: V(tex.rub), px: V(new THREE.Vector2()) }, `${AIR} uniform sampler2D fA,fB,tn,rub; layout(location=1) out highp vec4 o2; float ht(vec2 p){ return texture2D(tn,p/3.).b*.0630-.0393; }
			void main(){ vec2 q=u*vec2(${NX}.,${NZ}.)-.5, i=floor(q), f=q-i; vec4 a=vec4(1.-f.x,2.-f.x,1.+f.x,f.x), X=vec4(a.x*a.x*a.x,(4.-6.*f.x*f.x+3.*f.x*f.x*f.x),(4.-6.*(1.-f.x)*(1.-f.x)+3.*(1.-f.x)*(1.-f.x)*(1.-f.x)),f.x*f.x*f.x)/6., Y=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),(4.-6.*f.y*f.y+3.*f.y*f.y*f.y),(4.-6.*(1.-f.y)*(1.-f.y)+3.*(1.-f.y)*(1.-f.y)*(1.-f.y)),f.y*f.y*f.y)/6.;
			vec4 dX=vec4(-.5*(1.-f.x)*(1.-f.x),-2.*f.x+1.5*f.x*f.x,2.*(1.-f.x)-1.5*(1.-f.x)*(1.-f.x),.5*f.x*f.x), dY=vec4(-.5*(1.-f.y)*(1.-f.y),-2.*f.y+1.5*f.y*f.y,2.*(1.-f.y)-1.5*(1.-f.y)*(1.-f.y),.5*f.y*f.y);
			vec3 b=vec3(0.), e=vec3(0.), w=vec3(0.); float fo=0., r=0., k=0., m=0.; for(int y=0;y<4;y++) for(int x=0;x<4;x++){ ivec2 p=clamp(ivec2(i)+ivec2(x-1,y-1),ivec2(0),ivec2(${NX - 1},${NZ - 1})); vec4 s=texelFetch(fA,p,0), t=texelFetch(fB,p,0); float W=X[x]*Y[y]; vec3 g=vec3(W,dX[x]*Y[y],X[x]*dY[y]); b+=s.r*g; float wt=smoothstep(.0008,.004,t.r); e+=(s.r+t.r)*wt*g; w+=wt*g; fo+=t.a*W; r+=s.a*W; k+=max(s.b,0.)*W; m+=s.g*W; }
			vec2 P=F0+u*FS; float fr=1.-smoothstep(.22,.56,k), am=r*(1.-.85*smoothstep(.62,.95,m)), dn=ht(P)*am*(1.-fr*.75)+(texture2D(rub,P*.62).b-.42)*.050*am*fr+(texture2D(rub,P.yx*1.9).b-.42)*.014*am;
			gl_FragColor=vec4(b.x,b.yz/${D},b.x+dn); float E=w.x>.004?e.x/w.x:-9.; vec2 s=w.x>.004?(e.yz-E*w.yz)/w.x/${D}:vec2(0.); float d=w.x>.004?E-b.x-smoothstep(.35,.0,w.x)*.05:-1.; o2=vec4(d,s,fo); }`.replace('precision highp float; precision highp sampler2D;\n', '\n'), { glslVersion: null });
		this.copy = M({ t: V(this.F.textures[0]) }, 'uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).a,0.,0.,1.); }');
		this.none = M({}, 'void main(){ gl_FragColor=vec4(-9.,0.,0.,1.); }');
		this.tone = M({ t: V(null) }, 'uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,u).r,0.,0.,1.); }');
		this.jump = M({ t: V(null), d: V(new THREE.Vector2()), k: V(0), l: V(0) }, 'uniform sampler2D t; uniform vec2 d; uniform float k,l; void main(){ vec2 m=texture2D(t,u).xy; for(int j=1;j<4;j++){ float f=float(j); vec2 q=u+d*f; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) break; vec2 a=texture2D(t,q).xy; a.x-=k*f; a.y+=l*f; if(a.x>m.x) m=a; } gl_FragColor=vec4(m,0.,1.); }');
		// what stands on the beach, from above: the highest counts
		this.tops = new THREE.Scene(); this.still = rt(w, h, { format: THREE.RGFormat }); this.old = true; this.tick = 0; this.fresh = true;
		U.fA.value = this.A; U.fB.value = this.B; U.fF.value = this.F.textures[0]; U.fW.value = this.F.textures[1]; U.fS.value = this.H[0].texture; U.fI.value = this.I; U.fC = V(this.C.texture); this.max = { blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide };
	}
	pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
	/** The state of the beach goes to the graphics chip. */
	load(game) { const s = game.s; s.x.pack(); const n = NX * NZ * 4; this.A.image.data.set(s.half.subarray(0, n)); this.B.image.data.set(s.half.subarray(n, 2 * n)); this.A.needsUpdate = this.B.needsUpdate = true; this.coming(game); }
	/** What will come in from the open sea within the next seconds, as rows of a map that goes round. */
	coming(game) { const t = game.t, last = Math.floor((t + IH * IN.dt * 0.92) / IN.dt); if (this.game !== game || this.row < 0) { this.game = game; this.row = Math.floor(t / IN.dt) - 8; } if (this.row >= last) { U.inT.value.set(t, 1 / (IH * IN.dt), 0, 0); return; } const keep = this.line, I = game.s.in, d = this.I.image.data; keep.set(I); let n = 0; while (this.row < last && n++ < 300) { this.row++; game.sea(this.row * IN.dt); const y = ((this.row % IH) + IH) % IH; for (let i = 0; i < IW; i++) { const v = I[1 + Math.round(i / (IW - 1) * (NX - 1))]; d[(y * IW + i) * 4] = THREE.DataUtils.toHalfFloat(v); } } I.set(keep); this.I.needsUpdate = true; U.inT.value.set(t, 1 / (IH * IN.dt), 0, 0); }
	update() {
		const r = this.r, auto = r.autoClear; r.autoClear = false; this.pass(this.soft, this.F); if (this.old) { this.old = false; this.pass(this.none, this.still); r.render(this.tops, this.cam); }
		const [A, B, C] = this.H; this.pass(this.copy, A); this.tone.uniforms.t.value = this.still.texture; Object.assign(this.tone, this.max); this.pass(this.tone, A); this.tone.blending = THREE.NoBlending; if (this.quick?.children.length) { r.setRenderTarget(A); r.render(this.quick, this.cam); } this.tone.uniforms.t.value = A.texture; this.pass(this.tone, this.C);
		if (this.tick++ & 1 && !this.fresh) { r.setRenderTarget(null); r.autoClear = auto; return; } this.fresh = false; const d = U.sunDir.value, h = Math.hypot(d.x, d.z), k = d.y / h, j = this.jump.uniforms, step = NX * D / A.width * 1.15; let src = A, to = B, l = step; for (let i = 0; i < 5; i++) { j.t.value = src.texture; j.d.value.set(d.x / h * l / (NX * D), d.z / h * l / (NZ * D)); j.k.value = k * l; j.l.value = l; this.pass(this.jump, to); src = to; to = to === B ? C : B; l *= i === 0 ? 3.4 : 3.6; } U.fS.value = src.texture; r.setRenderTarget(null); r.autoClear = auto;
	}
	/** 4: finest; 3, 2: lighter */
	setFine(f) { const w = NX * f, h = NZ * f; if (this.F.width === w) return; for (const t of [this.F, ...this.H, this.still]) t.setSize(w, h); this.old = true; }
}
/** Draws something onto the map of heights: the vertex code sets gl_Position with this and puts the height into hy. */
export const TOP = { VS: 'varying float hy; vec4 onto(vec3 p){ hy=p.y; return vec4((p.xz-F0)/FS*2.-1.,0.,1.); }', FS: 'precision highp float; varying float hy; void main(){ gl_FragColor=vec4(hy,0.,0.,1.); }' };
/** shadows and hollows for whatever stands on the beach */
export const SHADE = 'uniform sampler2D fS,fC,fF; float sunny(vec3 p,float soft){ vec2 d=sunDir.xz/max(length(sunDir.xz),.01), a=(p.xz-F0-FS)/min(d,-.001)*-1., b=(F0-p.xz)/max(d,.001); float t=max(max(max(a.x*step(d.x,0.),a.y*step(d.y,0.)),max(b.x*step(0.,d.x),b.y*step(0.,d.y))),0.); vec2 q=(p.xz+d*(t+.02*step(.0001,t))-F0)/FS; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; vec2 s=texture2D(fS,q).xy; s.x-=t*sunDir.y/max(length(sunDir.xz),.01); s.y+=t; return 1.-smoothstep(.004,.018+.055*s.y*1.+soft,s.x-p.y); }';
