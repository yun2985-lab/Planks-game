import * as THREE from 'three';
import { fracture, Debris, PIECES } from './crumble.js';
import { Kit, G, merge } from './kit.js';
import { tex } from './space.js';
const NOISE = `float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const LEDF = `vec3 ledc(float x,float t,float alarm){ vec3 c=mix(vec3(.25,1.25,1.5),vec3(1.35,.45,1.45),.5-.5*cos(x/6.*3.14159-1.57)); float f=fract(x/42.-t*.55); c*=.75+2.6*smoothstep(.0,.25,f)*smoothstep(.45,.2,f); return mix(c,vec3(3.2,1.1,.15)*(.35+.65*step(.5,fract(t*4.))),alarm); }`;
const WOOD = { value: null };
/** Use marks: dust in patches, uneven polish, bare metal on worn edges. */
function weather(m, dirt = 0.6, wear = 0.8, scale = 1, railUv = false) {
	const u = m.userData.u = { uWood: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uDirt: { value: 1 }, uWoodT: WOOD };
	m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vWp=position;\n#ifdef USE_INSTANCING\n vWp*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vWp+=float(gl_InstanceID)*vec3(3.7,1.9,2.3);\n#endif');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform float uWood,uDirt; uniform vec3 uTint; uniform sampler2D uWoodT;' + NOISE).replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
			if(uWood>.5){ vec2 wu=${railUv ? 'vec2(vNormalMapUv.y*.9+.03,vNormalMapUv.x*.26)' : '(abs(vWp.x)+abs(vWp.y)>0.?vec2(vWp.y*.04+vWp.z*.04+.07,vWp.x*.021):vec2(0.))'}; vec3 wc=texture2D(uWoodT,wu).rgb*uTint;
			#ifdef USE_INSTANCING_COLOR
			wc*=vColor.rgb;
			#endif
			diffuseColor.rgb=wc; }
			{ vec3 q=vWp*${(1.5 * scale).toFixed(2)}; float a=vn(q)*.6+vn(q*2.7)*.3+vn(q*7.)*.1, fine=vn(q*vec3(3.,26.,26.))*.6+vn(q*22.)*.4;
			 float cu=length(fwidth(vNormal))/max(length(fwidth(vWp)),1e-4); float w=smoothstep(2.2,5.,cu)*smoothstep(.38,.62,a*.6+fine*.4)*${wear.toFixed(2)};
			 float d=smoothstep(.46,.74,a)*${dirt.toFixed(2)}*uDirt; w*=(1.-uWood)*mix(1.,uDirt,.5); diffuseColor.rgb*=mix(1.,.42,d)*(.86+.26*fine); roughnessFactor=clamp(roughnessFactor+(fine-.5)*.22+d*.34,.05,1.); metalnessFactor*=1.-d*.5;
			 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.60,.58),w); metalnessFactor=mix(metalnessFactor,1.,w); roughnessFactor=mix(roughnessFactor,.32,w); }`);
	}; return m;
}
const Std = o => new THREE.MeshStandardMaterial(o), Phy = o => new THREE.MeshPhysicalMaterial(o);
export function materials() {
	const panel = tex('panel', true, true), pn = tex('panel_n', false, true), pr = tex('panel_r', false, true), rn = tex('rock_n', false, true);
	const m = {
		floor: Std({ map: panel, normalMap: pn, roughnessMap: pr, metalnessMap: pr, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.92, metalness: 0.9, envMapIntensity: 1.25, color: 0x8d90a6, side: THREE.DoubleSide }),
		rail: Std({ color: 0x9599a8, metalness: 1, roughness: 0.62, roughnessMap: pr, normalMap: pn, normalScale: new THREE.Vector2(0.45, 0.45), envMapIntensity: 1.35, side: THREE.DoubleSide }),
		steel: Std({ color: 0xd3d7e2, metalness: 0.9, roughness: 0.27 }), bar: Phy({ color: 0xa98fe6, metalness: 0.85, roughness: 0.36, clearcoat: 0.35, clearcoatRoughness: 0.12 }), dark: Std({ color: 0x23252e, metalness: 0.9, roughness: 0.42 }),
		copper: Std({ color: 0xd98a5c, metalness: 1, roughness: 0.24 }), gold: Std({ color: 0xffc765, metalness: 1, roughness: 0.22 }),
		paint: Phy({ color: 0xf2a81d, metalness: 0.1, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.18, normalMap: rn, normalScale: new THREE.Vector2(0.05, 0.05) }),
		ceramic: Phy({ color: 0xc9ccd4, metalness: 0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }),
		rubber: Std({ color: 0x15161a, metalness: 0, roughness: 0.8 }), red: Phy({ color: 0xc3211d, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1 }),
		hullRed: Phy({ color: 0xb80d12, metalness: 0.35, roughness: 0.30, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide }), lamp: new THREE.MeshBasicMaterial({ color: 0xffffff }),
		amber: Phy({ color: 0xffa02e, emissive: 0xff6a00, emissiveIntensity: 1.1, roughness: 0.06, metalness: 0.1, clearcoat: 1, flatShading: true }),
		glass: Phy({ color: 0xbfe9ff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.28, clearcoat: 1, envMapIntensity: 2.2, depthWrite: false }),
		ice: Phy({ color: 0xd6f3ff, roughness: 0.12, metalness: 0, transparent: true, opacity: 0.5, clearcoat: 1, envMapIntensity: 2, flatShading: true, depthWrite: false }),
		cyanGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.6, 2.4) }), warmGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.9, 0.6) }), redGlow: new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.35, 0.2) }),
		shard: Phy({ color: 0xffffff, roughness: 0.15, clearcoat: 1, flatShading: true }),
		led: new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: 0 }, alarm: { value: 0 }, uPhoto: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
			fragmentShader: 'uniform float t,alarm; varying vec2 u; void main(){ float k=floor(u.x/6.); float d=step(.12,fract(u.x/6.))*step(fract(u.x/6.),.88); vec3 c=mod(k,2.)<.5?vec3(.25,1.25,1.5):vec3(1.35,.45,1.45); float run=smoothstep(.0,.25,fract(u.x/42.-t*.55))*smoothstep(.45,.2,fract(u.x/42.-t*.55)); c=c*(.75+run*2.6); c=mix(c,vec3(3.2,1.1,.15)*(.35+.65*step(.5,fract(t*4.))),alarm); float e=smoothstep(0.,.25,u.y)*smoothstep(1.,.75,u.y); gl_FragColor=vec4(c*d*e+vec3(.012),1.);}' }),
	};
	weather(m.steel, 0.45, 0.2); weather(m.dark, 0.5, 0.9); weather(m.copper, 0.6, 0.4); weather(m.gold, 0.5, 0.3); weather(m.paint, 0.55, 1); weather(m.ceramic, 0.38, 0.7); weather(m.bar, 0.6, 1); weather(m.red, 0.4, 0.8); weather(m.hullRed, 0.34, 0.35); weather(m.rail, 0.5, 0.0, 0.6, true);
	m.pin = weather(m.steel.clone(), 0.45, 0.2); m.truss = weather(m.dark.clone(), 0.5, 0.9); m.pipe = weather(m.steel.clone(), 0.45, 0.2); m.plinth = weather(m.dark.clone(), 0.5, 0.9); m.trim = m.warmGlow.clone();
	m.floor.onBeforeCompile = s => { s.uniforms.t = m.led.uniforms.t; s.uniforms.alarm = m.led.uniforms.alarm; s.uniforms.uPhoto = m.led.uniforms.uPhoto;
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aE; varying vec3 vE; varying vec2 vXY;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vE=aE; vXY=position.xy;');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float t,alarm,uPhoto; varying vec3 vE; varying vec2 vXY;' + NOISE + LEDF)
			.replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
			{ vec3 q=vec3(vXY*.16,3.); float a=vn(q)*.55+vn(q*2.6)*.3+vn(q*6.5)*.15; float oil=smoothstep(.62,.78,a); float dust=smoothstep(.52,.22,a)*.45; float worn=exp(-pow((min(vE.x,vE.y)-3.2)/2.2,2.))*.35; if(uPhoto<.5){ diffuseColor.rgb*=mix(1.,.80,oil)*(1.+dust*.35+worn); roughnessFactor=mix(roughnessFactor,.22,oil*.6); roughnessFactor=clamp(roughnessFactor+dust*.22-worn*.25,.08,1.); metalnessFactor*=1.-dust*.35; } else { diffuseColor.rgb*=.92+.2*a; roughnessFactor=clamp(roughnessFactor+(a-.5)*.12,.05,1.); }
			 float e=min(vE.x,vE.y); diffuseColor.rgb*=1.-.62*exp(-e*.95)-.2*exp(-e*.25); }`)
			.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n totalEmissiveRadiance+=(1.-uPhoto)*ledc(vE.z,t,alarm)*(exp(-vE.x*.42)+exp(-vE.y*.42))*(diffuseColor.rgb*.34+.004);`); };
	return m;
}
/** Balls: polished resin marbles. Their outline comes from the simulation, so every dent is real. */
export const SUN = new THREE.Vector3(-0.56, 0.52, 0.64).normalize();
export function makeBalls(scene, max, crumbKit) {
	const shape = new THREE.DataTexture(new Float32Array(64 * max).fill(1), 64, max, THREE.RedFormat, THREE.FloatType); shape.needsUpdate = true;
	const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 896; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 896); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
	for (let i = 0; i < 50; i++) { x.font = `800 ${i > 8 ? 78 : 96}px "Arial Black",Arial,sans-serif`; x.fillText(i + 1, (i % 8) * 128 + 64, (i >> 3) * 128 + 68); }
	const num = new THREE.CanvasTexture(cv); num.anisotropy = 8;
	const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.10, metalness: 0, ior: 1.5, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.25 });
	const u = { uSun: { value: SUN }, uShape: { value: shape }, uNum: { value: num } };
	const head = `uniform sampler2D uShape; varying vec3 vO; varying float vId; varying float vDmg; varying vec3 vV; varying vec2 vCS; attribute vec4 aC; attribute float aI; varying float vI; float prof(float a){ float f=a/6.2831853*32.+64.; int i=int(floor(f)); float r0=texelFetch(uShape,ivec2(i%32,gl_InstanceID),0).r, r1=texelFetch(uShape,ivec2((i+1)%32,gl_InstanceID),0).r; return mix(r0,r1,smoothstep(0.,1.,fract(f))); }`;
	const bv = `float k=length(position.xy); float an=atan(-position.y,position.x); float pr=prof(an); float mean=0.; for(int i=0;i<32;i+=4) mean+=texelFetch(uShape,ivec2(i,gl_InstanceID),0).r/8.; float w=smoothstep(.0,.95,k); float sc=mix(mean,pr,w); float on=texelFetch(uShape,ivec2(32+int(aC.w+.5),gl_InstanceID),0).r; float gone=step(on,.01); vI=aI; vO=position; vId=float(gl_InstanceID); vDmg=clamp((1.-mean)*3.4,0.,1.);`;
	mat.onBeforeCompile = s => {
		Object.assign(s.uniforms, u);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + head)
			.replace('#include <beginnormal_vertex>', `${bv} float dr=(prof(an+.12)-prof(an-.12))/.24/max(pr,.3); vec2 tg=k>1e-4?vec2(position.y,-position.x)/k:vec2(0.); vec3 objectNormal=normalize(normal-(1.-aI)*vec3(tg*-1.,0.)*-dr*w*k);`)
			.replace('#include <begin_vertex>', 'vec3 transformed=(aC.xyz+(position-aC.xyz)*mix(1.,.93,(1.-on)*4.)+aC.xyz*(1.-on)*.16)*sc*(1.-gone); { vec2 r=normalize(instanceMatrix[0].xy); vCS=vec2(r.x,r.y); vec3 w=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz-cameraPosition; vV=vec3(r.x*w.x+r.y*w.y,-r.y*w.x+r.x*w.y,w.z); }');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
			uniform sampler2D uNum; varying float vI; varying vec3 vO; varying float vId; varying float vDmg;
			vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
			float vor(vec3 p,out vec3 id){id=vec3(0.);vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)-f);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}return b-a;}
			float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=0.;for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){vec3 g=vec3(x,y,z);vec3 w=mix(1.-f,f,g);a+=w.x*w.y*w.z*h3(i+g).x;}return a;} float gCrack=0.,gGlass=0.; vec3 gFac=vec3(0.); varying vec3 vV; varying vec2 vCS; uniform vec3 uSun;`)
			.replace('#include <color_fragment>', `#include <color_fragment>
			{ vec3 o=normalize(vO), V=normalize(vV); vec3 base=pow(diffuseColor.rgb,vec3(1.35))*.92; float ph=vId*1.7;
			 vec3 d=refract(V,o,.66); float len=max(.02,-2.*dot(d,o)); vec3 acc=vec3(0.); float tr=1.;
			 for(int i=0;i<9;i++){ vec3 p=o+d*len*(float(i)+.5)/9.; float tw=p.z*2.4+ph; vec2 q=mat2(cos(tw),-sin(tw),sin(tw),cos(tw))*p.xy; float core=smoothstep(.80,.45,length(p.xy)); float v1=exp(-abs(q.y+.10*sin(q.x*6.))*11.)*core; float v2=exp(-abs(q.x+.08*sin(q.y*7.))*16.)*core; float v3=exp(-abs(length(q-vec2(.34,.30))-.10)*20.)*core;
			  float a=clamp(v1*.55+v2*.42+v3*.3,0.,.8); vec3 c=(mix(base*1.25+.04,vec3(.95,.93,.88),clamp(v2*1.4,0.,1.))*v1+vec3(.95,.93,.88)*v2+(base*.45+vec3(.25,.18,.05))*v3)/(v1+v2+v3+1e-3); acc+=tr*a*c; tr*=1.-a; tr*=.965; }
			 vec3 e=o+d*len; vec3 L=vec3(vCS.x*uSun.x+vCS.y*uSun.y,-vCS.y*uSun.x+vCS.x*uSun.y,uSun.z); gGlass=pow(max(dot(e,-L),0.),3.)*tr+pow(max(dot(o,-L)*.5+.5,0.),4.)*.35;
			 vec3 g=acc+tr*base*(.16+.30*pow(1.-abs(dot(V,o)),1.5)); float dd=length(vO.xy); float disc=smoothstep(.45,.43,dd)*step(0.,vO.z)*step(vI,.5); float tx=0.;
			 if(disc>0.){ vec2 q=vO.xy/.45*.5+.5; float id=vId; vec2 cell=vec2(mod(id,8.),floor(id/8.)); vec2 uvn=vec2((cell.x+clamp(q.x,.03,.97))/8.,1.-(cell.y+1.-clamp(q.y,.03,.97))/7.); tx=texture2D(uNum,uvn).r; float ring=smoothstep(.035,.0,abs(dd-.41)-.012); g=mix(g,mix(vec3(.90,.89,.85),vec3(.03),max(tx,ring*.7)),disc); gGlass*=1.-disc; }
			 vec3 vp=vO*2.6+vId*3.1; vec3 cid; float v=vor(vp,cid); float w=(.008+vDmg*.05)*(.35+1.3*h3(floor(vO*4.)+cid).y); float on=smoothstep(.0,.7,vDmg*1.6-h3(floor(vO*1.7)+vId).x*.5); gCrack=smoothstep(w,w*.2,v)*on; gFac=(h3(cid)-.5)*on*1.0*(1.-disc*.7); float haze=on*(.04+.42*pow(h3(cid+3.).x,2.2))*smoothstep(.0,.35,v);
			 g=mix(g,vec3(.80,.86,.90)*(.35+.65*base+.15),haze*.62); g=mix(g,vec3(.05,.05,.06)+base*.06,gCrack*.85); g+=vec3(.5,.55,.6)*smoothstep(w*2.2+.01,w,v)*(1.-gCrack)*on*.28; g=mix(g,g*.0+mix(vec3(.88,.87,.83),vec3(.03),tx),disc*.55*on); gGlass*=1.-gCrack; if(vI>.5){ float rp=sin(length(vO-vec3(.5,.3,.7))*46.+bn(vO*5.+vId)*7.); float fr=bn(vO*9.+vId*3.); gFac=vec3(rp*.16)*vec3(vO.y,-vO.x,.5)+(vec3(bn(vO*7.),bn(vO*7.+9.),bn(vO*7.+17.))-.5)*.9; vec3 mb=pow(vColor.rgb,vec3(1.2)); g=mix(mb*.95,vec3(.80,.86,.88)*(.25+mb*.75),.05+.34*fr*fr)+mb*.10*smoothstep(.7,1.,rp); gCrack=0.; gGlass=.10; } diffuseColor.rgb=g; }`)
			.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor+vDmg*.12,.9,gCrack);')
			.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal=normalize(normal+gFac*(1.-gCrack));')
			.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*gGlass*1.15;')
			.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n material.clearcoat*=(1.-gCrack)*(1.-vDmg*.75);');
	};
	const { G: geo, pieces } = fracture(), kit = new Kit(scene, max, [[geo, mat]]);
	const dep = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dep.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + head).replace('#include <begin_vertex>', bv + ' vec3 transformed=position*sc*(1.-gone);'); }; kit.meshes[0].customDepthMaterial = dep;
	const chunk = new THREE.MeshPhysicalMaterial({ roughness: 0.12, ior: 1.5, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.3 });
	chunk.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aI; varying float vI; varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vI=aI; vO=position;');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
			varying float vI; varying vec3 vO; float h1(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);} float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=0.;for(int x=0;x<2;x++)for(int y=0;y<2;y++)for(int z=0;z<2;z++){vec3 g=vec3(x,y,z);vec3 w=mix(1.-f,f,g);a+=w.x*w.y*w.z*h1(i+g);}return a;}`)
			.replace('#include <color_fragment>', `#include <color_fragment>\n { vec3 mb=pow(vColor.rgb,vec3(1.25)); float n=bn(vO*9.), v=exp(-abs(sin(vO.x*5.+vO.y*3.+n*2.))*7.); diffuseColor.rgb=vI>.5?mix(mb*.95,vec3(.80,.86,.88)*(.25+mb*.75),.05+.34*n*n):mix(mb*.8,vec3(.92,.90,.85),v*.55); }`)
			.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n if(vI>.5) normal=normalize(normal+(vec3(bn(vO*7.),bn(vO*7.+9.),bn(vO*7.+17.))-.5)*.9);')
			.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*.10;'); };
	kit.debris = new Debris(scene, pieces, chunk, crumbKit); kit.shape = shape; return kit;
}
/** Upright name plates. */
export function makeTags(scene, max) {
	const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 448; const x = cv.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
	const paint = N => { x.clearRect(0, 0, 1024, 448); for (let i = 0; i < 50; i++) { const X = (i % 8) * 128, Y = (i >> 3) * 64, w = N?.[i] ?? 'P' + (i + 1); let f = 46; do x.font = `800 ${f}px system-ui,"Noto Sans KR",Arial,sans-serif`; while (x.measureText(w).width > 98 && (f -= 2) > 14); x.fillStyle = '#fff'; x.fillText(w, X + 64, Y + 34); } }; paint();
	const map = new THREE.CanvasTexture(cv); map.anisotropy = 4; const q = new THREE.PlaneGeometry(2, 1), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
	const at = {}; for (const k of ['aP', 'aC']) g.setAttribute(k, at[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage));
	const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: map }, s: { value: 1 }, mn: { value: 0 } },
		vertexShader: 'attribute vec4 aP,aC; uniform float s,mn; varying vec2 u,q; varying vec4 c; void main(){ q=uv; float i=floor(aC.w); u=(vec2(mod(i,8.),6.-floor(i/8.))+uv)/vec2(8.,7.); c=vec4(aC.rgb,aP.w); vec4 m=viewMatrix*vec4(aP.xyz,1.); m.xy+=position.xy*clamp(-m.z*mn,s,9.)*vec2(1.05,1.15); gl_Position=projectionMatrix*m; }',
		fragmentShader: 'uniform sampler2D map; varying vec2 u,q; varying vec4 c; void main(){ vec2 p=(q-.5)*vec2(2.,1.); vec2 d=abs(p)-vec2(.88-.36,.0); float r=length(max(d,0.))-.36; float f=smoothstep(.03,.0,r); float b=smoothstep(.03,.0,abs(r+.02)-.022); float t=texture2D(map,u).a; vec3 k=mix(c.rgb*.42,vec3(1.),max(b*.8,t)); gl_FragColor=vec4(k,f*c.a*.93); }' }));
	mesh.frustumCulled = false; mesh.renderOrder = 30; scene.add(mesh); let n = 0;
	return { mesh, names(N) { paint(N); mesh.material.uniforms.mn.value = N ? 0.038 : 0; map.needsUpdate = true; }, begin() { n = 0; }, add(px, py, pz, col, id, a) { at.aP.array.set([px, py, pz, a], n * 4); at.aC.array.set([col.r, col.g, col.b, id + 0.01], n * 4); n++; }, end(scale) { g.instanceCount = n; at.aP.needsUpdate = at.aC.needsUpdate = true; mesh.material.uniforms.s.value = scale; mesh.visible = n > 0; } };
}
const barGeo = () => { const s = new THREE.Shape(); const p = [[-0.875, -0.35], [0.72, -0.35], [0.83, -0.31], [0.875, -0.22], [0.875, 0.22], [0.83, 0.31], [0.72, 0.35], [-0.875, 0.35]]; p.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5).rotateY(-Math.PI / 2); };
export function makeActors(scene, m) {
	const k = {};
	k.pegB = new Kit(scene, 420, [[barGeo(), m.bar]]);
	k.pegC = new Kit(scene, 840, [[G.lathe([[0, -0.85], [0.35, -0.85], [0.35, 0.72], [0.31, 0.83], [0.22, 0.875], [0, 0.875]], 'z', 20), m.pin]]);
	const blade = [0, 1, 2, 3].map(i => G.box(1.95, 0.66, 0.3, 1.2, 0, 0.25, 0, 0.09).rotateX(0.32).rotateZ(i * Math.PI / 2)), tip = [0, 1, 2, 3].map(i => G.box(0.34, 0.7, 0.34, 2.12, 0, 0.25, 0, 0.1).rotateX(0.32).rotateZ(i * Math.PI / 2));
	k.mill = new Kit(scene, 14, [[blade, m.paint], [tip, m.rubber], [[G.lathe([[0, -1.2], [0.85, -1.2], [0.8, -1.02], [0.36, -0.9], [0.3, -0.2], [0.55, -0.12], [0.6, 0.35], [0.46, 0.66], [0.2, 0.82], [0, 0.85]], 'z', 32), ...[0, 1, 2, 3, 4, 5].map(i => G.cyl(0.07, 0.07, 0.12, Math.cos(i * 1.047) * 0.42, Math.sin(i * 1.047) * 0.42, 0.62, 'z', 6))], m.pin]]);
	// guardian: ceramic turret with an amber hexagonal crystal emitter (barrel along +X)
	const ring = G.tor(0.98, 0.13, 0, 0, 0, 0, 0), fins = [-1, 1].map(s => G.box(1.15, 0.2, 0.7, -0.35, s * 0.86, 0.1, s * 0.5));
	const T = [[[G.sph(0.82, 0, 0, 0.2, 1.08, 0.9, 0.92, 32), ...fins], m.ceramic], [[ring, G.cyl(0.42, 0.52, 0.5, 0.75, 0, 0.2, 'x', 28), G.tor(0.47, 0.07, 1.0, 0, 0.2, 0, Math.PI / 2)], m.copper], [[G.cyl(0.72, 0.6, 0.9, 0, 0, -0.6), G.cyl(0.95, 0.95, 0.22, 0, 0, -1.05), G.box(0.5, 0.16, 0.5, -0.8, 0, 0.55)], m.dark], [[G.hex(0.26, 0.7, 0.36, 1.2, 0, 0.2), G.hex(0.15, 0.4, 0.3, -0.45, 0.32, 0.95, 'y').rotateX(0.5), G.hex(0.12, 0.3, 0.24, -0.15, -0.1, 0.98, 'y').rotateX(1.1)], m.amber]];
	k.turret = new Kit(scene, 20, T);
	k.boss = new Kit(scene, 2, [...T, [[-0.42, 0.42].map(z => G.tor(1.28, 0.055, 0, 0, z))].map(g => [g, m.gold])[0]]);
	k.orb = new Kit(scene, 16, [[G.hex(0.3, 0.9, 0.5, 0, 0, 0, 'y'), m.amber]]);
	k.gyro = new Kit(scene, 4, [[[G.tor(1, 0.035, 0, 0, 0, 0, 0, 72), ...[0, 1, 2, 3].map(i => G.box(0.22, 0.12, 0.16, Math.cos(i * 1.571), Math.sin(i * 1.571), 0, i * 1.571))], m.gold]]);
	// saucer
	const hull = G.lathe([[0, -0.32], [0.3, -0.34], [0.42, -0.26], [0.75, -0.2], [0.98, -0.05], [1.0, 0.0], [0.97, 0.05], [0.7, 0.16], [0.5, 0.21], [0.46, 0.26], [0, 0.26]], 'y', 72);
	const lamps = [...Array(14)].map((_, i) => G.sph(0.035, Math.cos(i * 0.4488) * 0.86, 0.075, Math.sin(i * 0.4488) * 0.86, 1, 0.7, 1, 8));
	// the big red saucer below the straight: radius 1, belly down (-y)
	{ const N = 32, ring = (r, n, f) => [...Array(n)].map((_, i) => f(Math.cos(i / n * Math.PI * 2) * r, Math.sin(i / n * Math.PI * 2) * r, i / n * Math.PI * 2));
		const top = G.lathe([[0.40, 0.33], [0.46, 0.30], [0.52, 0.245], [0.545, 0.243], [0.55, 0.234], [0.565, 0.232], [0.70, 0.175], [0.705, 0.165], [0.72, 0.163], [0.86, 0.10], [0.96, 0.045], [0.985, 0.03]], 'y', 128), low = G.lathe([[0, -0.30], [0.26, -0.30], [0.30, -0.29], [0.38, -0.235], [0.52, -0.20], [0.53, -0.19], [0.545, -0.19], [0.78, -0.12], [0.94, -0.055], [0.985, -0.03]], 'y', 128);
		const seams = ring(0.79, 16, (x, z, a) => G.box(0.13, 0.006, 0.007, 0, 0, 0, 0, 0.001).rotateZ(-0.46).rotateY(-a).translate(x, 0.137, z)), bolts = ring(0.60, 48, (x, z) => G.sph(0.0085, x, 0.219, z, 1, 0.7, 1, 6)), vents = ring(0.66, 16, (x, z, a) => G.box(0.075, 0.012, 0.05, 0, 0, 0, 0, 0.003).rotateZ(-0.40).rotateY(-a - 0.196).translate(x * Math.cos(0.196) - z * Math.sin(0.196), 0.192, z * Math.cos(0.196) + x * Math.sin(0.196)));
		const feet = ring(0.56, 3, (x, z) => G.sph(0.11, x, -0.215, z, 1, 0.8, 1, 24)), port = ring(0.487, 12, (x, z, a) => G.cyl(0.026, 0.026, 0.02, 0, 0, 0, 'x', 16).rotateZ(0.75).rotateY(-a).translate(x, 0.282, z));
		k.red = new Kit(scene, 1, [[[top, low], m.hullRed], [[G.lathe([[0.95, 0.05], [1.0, 0.032], [1.012, 0], [1.0, -0.032], [0.95, -0.05]], 'y', 128), G.tor(0.415, 0.018, 0, 0.335, 0, Math.PI / 2, 0, 90), ...bolts, ...feet, ...port.map(g => g.clone().scale(1, 1, 1))], m.steel], [[...seams, ...vents, G.lathe([[0, -0.305], [0.24, -0.31], [0.25, -0.28]], 'y', 64), G.cyl(0.39, 0.40, 0.03, 0, 0.32, 0, 'y', 64), G.cyl(0.05, 0.09, 0.12, 0, 0.38, 0, 'y', 24)], m.dark], [[G.tor(0.17, 0.012, 0, -0.312, 0, Math.PI / 2, 0, 60), G.cyl(0.10, 0.10, 0.012, 0, -0.312, 0, 'y', 40)], m.redGlow], [G.sph(0.40, 0, 0.32, 0, 1, 0.86, 1, 48), m.glass]]);
		k.redLamp = new Kit(scene, N, [[G.sph(1, 0, 0, 0, 1, 1, 1, 12), m.lamp]], { cast: false });
		k.gun = new Kit(scene, 1, [[[G.lathe([[0, -0.2], [0.5, -0.2], [0.55, 0], [0.5, 0.5], [0.34, 0.62], [0.34, 2.5], [0.42, 2.56], [0.42, 2.8], [0.3, 2.86], [0.24, 2.86], [0.22, 2.3], [0, 2.3]], 'y', 40)], m.steel], [[0.9, 1.25, 1.6, 1.95].map(y => G.tor(0.38, 0.075, 0, y, 0, Math.PI / 2, 0, 40)), m.copper], [G.sph(0.21, 0, 2.62, 0, 1, 1, 1, 20), m.redGlow]]); }
	k.ufo = new Kit(scene, 51, [[hull, m.steel], [[G.tor(0.72, 0.03, 0, 0.16, 0, Math.PI / 2), G.tor(0.99, 0.028, 0, 0, 0, Math.PI / 2), G.cyl(0.32, 0.36, 0.1, 0, -0.33, 0, 'y', 32)], m.dark], [[...lamps, G.cyl(0.25, 0.25, 0.03, 0, -0.385, 0, 'y', 32)], m.cyanGlow], [G.sph(0.44, 0, 0.2, 0, 1, 0.95, 1, 32), m.glass]]);
	// construction robots that shake the tube
	k.bot = new Kit(scene, 4, [[[G.box(1.7, 1.9, 1.3, 0, -0.2, 0, 0, 0.34), G.sph(0.78, 0, 1.45, 0, 1, 0.86, 0.9)], m.ceramic], [[G.sph(0.86, 0, 1.72, 0, 1, 0.72, 1), G.cyl(1.08, 1.08, 0.09, 0, 1.72, 0.05, 'y', 36), G.box(0.18, 0.5, 1.3, 0, 2.16, 0)], m.paint], [[G.box(0.96, 0.42, 0.3, 0, 1.4, 0.62, 0, 0.1), G.box(0.5, 0.9, 0.7, -0.45, -1.5, 0), G.box(0.5, 0.9, 0.7, 0.45, -1.5, 0), G.box(1.2, 0.5, 0.2, 0, 0.1, 0.62)], m.dark], [[-0.22, 0.22].map(a => G.sph(0.1, a, 1.42, 0.78, 1, 1.2, 0.5, 12)), m.cyanGlow]]);
	k.arm = new Kit(scene, 8, [[[G.cyl(0.16, 0.16, 1, 0, 0.5, 0, 'y', 14)], m.steel], [[G.cyl(0.27, 0.27, 0.45, 0, 0.22, 0, 'y', 16), G.sph(0.3, 0, 0, 0)], m.paint]]);
	k.bomb = new Kit(scene, 60, [[G.sph(0.72, 0, 0, 0), m.dark], [[G.cyl(0.26, 0.26, 0.2, 0, 0.74, 0, 'y', 16), G.tor(0.73, 0.05, 0, 0, 0, 0, Math.PI / 2)], m.gold], [G.sph(0.13, 0, 0.98, 0, 1, 1, 1, 8), m.redGlow]]);
	k.walker = new Kit(scene, 3, [[[G.box(0.95, 0.8, 0.85, 0, 0.35, 0, 0, 0.2)], m.paint], [[G.box(1.2, 0.4, 1, 0, -0.25, 0, 0, 0.17), G.box(0.5, 0.28, 0.2, 0.18, 0.42, 0.44)], m.rubber], [G.sph(0.09, 0.2, 0.42, 0.55, 1, 1, 1, 8), m.cyanGlow]]);
	k.medic = new Kit(scene, 1, [[[G.sph(0.72, 0, 0, 0, 1, 0.8, 1), G.cyl(0.95, 0.95, 0.1, 0, 0.55, 0, 'y')], m.ceramic], [[G.box(0.62, 0.2, 0.14, 0, 0, 0.7), G.box(0.2, 0.62, 0.14, 0, 0, 0.7)], m.red]]);
	k.mole = new Kit(scene, 1, [[[G.sph(0.66, 0, -0.1, 0)], m.paint], [[new THREE.ConeGeometry(0.42, 1, 18, 5).translate(0, 0.8, 0), G.tor(0.42, 0.09, 0, 0.34, 0, Math.PI / 2)], m.steel]]);
	k.rocket = new Kit(scene, 32, [[[G.lathe([[0, 0.75], [0.12, 0.62], [0.22, 0.35], [0.24, -0.4], [0.17, -0.55], [0, -0.55]], 'y', 20)], m.ceramic], [[0, 1, 2].map(i => G.box(0.32, 0.36, 0.05, 0.3, -0.38, 0).rotateY(i * 2.09)), m.red]]);
	k.ice = new Kit(scene, 50, [[new THREE.DodecahedronGeometry(1, 0), m.ice]], { cast: false });
	k.shard = new Kit(scene, 800, [[new THREE.TetrahedronGeometry(1, 0), m.shard]]);
	k.clamp = new Kit(scene, 260, [[[G.box(0.55, 1.65, 0.62, 0, 0, 1.05, 0, 0.12)], m.dark], [[-0.5, 0.5].map(y => G.cyl(0.12, 0.12, 0.12, 0, y, 1.4, 'z', 6)), m.pin]]);
	k.cap = new Kit(scene, 1, [[[G.box(0.7, 10.9, 2.9, 0.2, 0, -0.25, 0, 0.16)], m.plinth], [[G.box(0.2, 8.6, 0.2, -0.1, 0, 1.25, 0, 0.04)], m.trim]]);
	k.post = new Kit(scene, 4, [[[G.box(0.9, 0.9, 5.4, 0, 0, 1.0, 0, 0.14)], m.plinth], [[G.box(1.02, 1.02, 0.18, 0, 0, 2.6), G.box(1.02, 1.02, 0.18, 0, 0, 3.2)], m.trim]]);
	// back structure: long pipes and trusses under the track
	const pipe = []; for (const [x, r] of [[13, 0.7], [15.2, 0.4], [31, 0.7], [33.2, 0.4], [23, 1.1]]) pipe.push(G.cyl(r, r, 168, x, -76, -5.4 - r, 'y', 16)); for (const [y, r] of [[-147.5, 0.7], [-158, 0.5], [-153, 1.0]]) pipe.push(G.cyl(r, r, 170, 113, y, -5.2 - r, 'x', 16));
	const truss = []; for (let i = 0; i < 28; i++) { const y = 4 - i * 5.8; truss.push(G.box(26, 0.5, 0.5, 23, y, -3.6), G.box(0.5, 0.5, 2, 16, y, -2.7), G.box(0.5, 0.5, 2, 30, y, -2.7)); } for (let i = 0; i < 27; i++) { const x = 36 + i * 5.9; truss.push(G.box(0.5, 14, 0.5, x, -153, -4.4), G.box(0.5, 0.5, 2.4, x, -150, -3.2), G.box(0.5, 0.5, 2.4, x, -156, -3.2)); }
	for (const [g, mt] of [[pipe, m.pipe], [truss, m.truss]]) { const q = new THREE.Mesh(merge(g), mt); q.receiveShadow = true; scene.add(q); }
	return k;
}
export function makeFinish(scene) {
	const c = document.createElement('canvas'); c.width = 1024; c.height = 192; const x = c.getContext('2d'); x.fillStyle = '#120a02'; x.fillRect(0, 0, 1024, 192); x.fillStyle = '#ffb648'; x.font = '900 150px "Arial Black",Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FINISH', 512, 104);
	const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const g = new THREE.Group();
	const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 1.76), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(2.1, 2.1, 2.1), side: THREE.DoubleSide })); sign.position.set(0, 0, 4.25);
	const chk = document.createElement('canvas'); chk.width = 32; chk.height = 256; const y = chk.getContext('2d'); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { y.fillStyle = (i + j) % 2 ? '#f4f4f4' : '#0c0c10'; y.fillRect(j * 16, i * 16, 16, 16); } const ct = new THREE.CanvasTexture(chk); ct.colorSpace = THREE.SRGBColorSpace; ct.magFilter = THREE.NearestFilter;
	const line = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 8.4), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.4, metalness: 0.1 })); line.position.z = -1.17; line.receiveShadow = true; g.add(line); scene.add(g, sign); return { g, sign, line };
}

/** Worn paint on the deck: sector numbers, arrows, hazard bands. */
export function makeDecals(scene) {
	const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
	const T = [['SECTOR 01', 0], ['SECTOR 02', 1], ['SECTOR 03', 2], ['DROP ZONE', 3], ['KEEP ROLLING', 4]]; x.font = '900 92px "Arial Black",Arial,sans-serif'; for (const [t, i] of T) x.fillText(t, 512, 64 + i * 128, 980);
	x.save(); x.beginPath(); x.rect(0, 640, 1024, 128); x.clip(); for (let i = -2; i < 14; i++) { x.beginPath(); x.moveTo(i * 96, 768); x.lineTo(i * 96 + 48, 768); x.lineTo(i * 96 + 176, 640); x.lineTo(i * 96 + 128, 640); x.fill(); } x.restore();
	for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(40 + i * 0, 800 + i * 70); x.lineTo(128, 860 + i * 70); x.lineTo(216, 800 + i * 70); x.lineTo(216, 832 + i * 70); x.lineTo(128, 892 + i * 70); x.lineTo(40, 832 + i * 70); x.fill(); }
	x.lineWidth = 16; x.strokeStyle = '#fff'; x.beginPath(); x.arc(512, 896, 104, 0, 7); x.stroke(); x.lineWidth = 6; x.beginPath(); x.arc(512, 896, 78, 0, 7); x.stroke(); for (let i = 0; i < 4; i++) { x.save(); x.translate(512, 896); x.rotate(i * Math.PI / 2); x.fillRect(-7, -124, 14, 46); x.restore(); }
	const map = new THREE.CanvasTexture(c); map.anisotropy = 8; const list = [], P = (x0, y0, w, h, u0, v0, u1, v1, col, o = {}) => { const g = new THREE.PlaneGeometry(w, h), u = g.attributes.uv; [[u0, v0], [u1, v0], [u0, v1], [u1, v1]].forEach((p, i) => u.setXY(i, p[0], 1 - p[1])); const m = new THREE.MeshStandardMaterial({ color: col, alphaMap: map, transparent: true, depthWrite: false, roughness: 0.62, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2 });
		m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vXY;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vXY=(modelMatrix*vec4(position,1.)).xy;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vXY;' + NOISE).replace('#include <alphamap_fragment>', '#include <alphamap_fragment>\n { float a=vn(vec3(vXY*.9,1.))*.42+vn(vec3(vXY*5.1,2.))*.33+vn(vec3(vXY*17.,5.))*.25; diffuseColor.a*=smoothstep(.30,.50,a)*.62; }'); };
		const q = new THREE.Mesh(g, m); q.position.set(x0, y0, -1.17); q.rotation.z = o.r ?? 0; q.receiveShadow = true; q.renderOrder = 1; q.userData = o; scene.add(q); list.push(q); };
	const row = i => [0, i * 0.125, 1, (i + 1) * 0.125], W = 0xd9d6cc, Y = 0xe0a21c;
	P(23, -6.2, 20, 2.5, ...row(3), W); P(23, -9.2, 24, 1.3, 0, 0.625, 1, 0.75, Y); P(23, -38.5, 15, 1.9, ...row(0), W); P(23, -76, 11, 11, 0.38, 0.76, 0.62, 1, Y); P(23, -98, 13, 1.6, ...row(1), W); for (const y of [-28, -58, -112, -132]) P(23, y, 3.4, 4.2, 0.03, 0.77, 0.22, 0.98, W);
	for (const [x0, w, h, u, col, r] of [[62, 15, 1.9, row(2), W, 0], [98, 3.4, 4.2, [0.03, 0.77, 0.22, 0.98], W, Math.PI / 2], [128, 17, 2.1, row(4), W, 0], [158, 3.4, 4.2, [0.03, 0.77, 0.22, 0.98], W, Math.PI / 2], [180.5, 8, 1.3, [0, 0.625, 0.4, 0.75], Y, Math.PI / 2]]) P(x0, -153, w, h, ...u, col, { r, wave: x0 * 10 });
	return list;
}

/** Swap every surface between the space set and the photographed wooden toy. */
export function makeTheme(m, decals, fin) {
	const L = n => { const t = tex(n, n === 'wood', true); return t; }; let W = null; const base = new Map(), all = Object.entries(m).filter(([, v]) => v.isMeshStandardMaterial);
	for (const [k, v] of all) base.set(k, { color: v.color.clone(), metalness: v.metalness, roughness: v.roughness, env: v.envMapIntensity, ei: v.emissiveIntensity, map: v.map, normalMap: v.normalMap, roughnessMap: v.roughnessMap, metalnessMap: v.metalnessMap, ns: v.normalScale?.clone(), cc: v.clearcoat });
	const B = { color: 0xd9a441, metalness: 1, roughness: 0.24, env: 1.15, dirt: 0.45 }, P = {
		rail: { wood: 1, tint: [1.55, 1.42, 1.2], metalness: 0, roughness: 0.42, env: 0.8, ns: 0.0, rm: null }, bar: { wood: 1, tint: [1.35, 1.12, 0.95], metalness: 0, roughness: 0.38, env: 0.9, cc: 0.35 }, pin: B, gold: B, copper: { ...B, color: 0xc9824f },
		truss: { wood: 1, tint: [1.0, 0.92, 0.85], metalness: 0, roughness: 0.6, env: 0.6 }, pipe: { wood: 1, tint: [1.8, 1.75, 1.65], metalness: 0, roughness: 0.5, env: 0.7 }, plinth: { wood: 1, tint: [0.75, 0.68, 0.62], metalness: 0, roughness: 0.35, env: 0.9 },
		dark: { color: 0x2a2826, metalness: 0.85, roughness: 0.45, dirt: 0.4 }, steel: { color: 0xc9c8c4, metalness: 1, roughness: 0.25, dirt: 0.35 }, paint: { color: 0xd8921c, dirt: 0.5 }, ceramic: { color: 0xe4dfd4, dirt: 0.3 }, red: { dirt: 0.4 }, amber: { color: 0xd9822a, ei: 0.12 },
		floor: { color: 0xffffff, metalness: 0, roughness: 1, env: 0.75, tex: 1, ns: 0.9 } };
	const led = m.led, brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 1, roughness: 0.22, side: THREE.DoubleSide }), deco = decals.map(d => d.material.color.clone());
	return (photo, sweeps) => {
		if (photo && !W) { W = { map: L('wood'), n: L('wood_n'), r: L('wood_r') }; for (const t of Object.values(W)) t.repeat.set(25.6 / 24, 25.6 / 48); WOOD.value = W.map; }
		led.uniforms.uPhoto.value = photo ? 1 : 0; for (const w of sweeps) w.m[2].material = photo ? brass : led;
		for (const [k, v] of all) { const b = base.get(k), p = photo ? P[k] ?? {} : {}; v.color.set(p.color ?? b.color); v.metalness = p.metalness ?? b.metalness; v.roughness = p.roughness ?? b.roughness; v.envMapIntensity = p.env ?? b.env; if ('ei' in p || b.ei !== undefined) v.emissiveIntensity = p.ei ?? b.ei; if (b.cc !== undefined) v.clearcoat = p.cc ?? b.cc; if (b.ns) p.ns !== undefined ? v.normalScale.setScalar(p.ns) : v.normalScale.copy(b.ns);
			if (p.tex) { v.map = W.map; v.normalMap = W.n; v.roughnessMap = W.r; v.metalnessMap = W.r; } else { v.map = b.map; v.normalMap = b.normalMap; v.roughnessMap = b.roughnessMap; v.metalnessMap = b.metalnessMap; }
			const u = v.userData.u; if (u) { u.uWood.value = p.wood ?? 0; u.uTint.value.setRGB(...(p.tint ?? [1, 1, 1])); u.uDirt.value = p.dirt ?? (photo ? 0.5 : 1); } }
		m.trim.color.setRGB(...(photo ? [0.55, 0.36, 0.14] : [3.4, 1.9, 0.6])); m.cyanGlow.color.setRGB(...(photo ? [0.45, 1.3, 1.2] : [0.6, 2.6, 2.4]));
		decals.forEach((d, i) => { d.material.color.set(photo ? 0x1d110a : deco[i]); d.material.roughness = photo ? 0.5 : 0.62; }); fin.sign.material.color.setScalar(photo ? 0.75 : 2.1);
	};
}
