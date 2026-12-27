// Sun, sky and haze. While a game lasts the light goes from a bright afternoon over a golden evening to a red dusk; after a win the first stars come out.
import * as THREE from 'three';
import { NX, NZ, D, X0, Z0 } from './game.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v = x => ({ value: x }), mix = (a, b, t) => a + (b - a) * t, cl = (x, a, b) => x < a ? a : x > b ? b : x;
export const sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }; export { mix, cl };
export const VER = globalThis.location?.search.includes('test') ? '' : '?v=1';
/** the eight shovels */
export const HUES = [[0.90, 0.055, 0.035], [0.020, 0.20, 0.78], [0.96, 0.52, 0.015], [0.035, 0.46, 0.10], [0.80, 0.07, 0.36], [0.015, 0.50, 0.58], [0.34, 0.09, 0.62], [0.95, 0.23, 0.02]], CSS = ['#ff5a4d', '#5aa2ff', '#ffcf3a', '#5fd97a', '#ff7ac0', '#3fd9e6', '#b58aff', '#ff9a4a'];
export const U = { eye: v(V3()), sunDir: v(V3(0, 1, 0)), sunC: v(V3()), skyC: v(V3()), gndC: v(V3()), horC: v(V3()), zenC: v(V3()), glC: v(V3()), time: v(0), tide: v(0), eve: v(0), star: v(0), warm: v(0), fA: v(null), fB: v(null), fF: v(null), fW: v(null), fS: v(null), fI: v(null), inT: v(new THREE.Vector4()), gul: v([new THREE.Vector4(), new THREE.Vector4()]) };
/* fF: smooth sand (height, slopes, height with dents), fW: water (depth, slopes of its face, foam), fA: sand, wet, firm (below 0: sand in the water), rough, fB: water, speeds, foam, fS: shadows, fI: what will come in from the sea */
export const AIR = `precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm;
const vec2 F0=vec2(${X0.toFixed(1)},${Z0.toFixed(1)}), FS=vec2(${(NX * D).toFixed(1)},${(NZ * D).toFixed(1)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), T=exp(-L*.0011-max(0.,L-60.)*.0010); return c*T+clear(normalize(vec3(r.x,max(r.y,.0),r.z)))*(1.-T); }
vec3 agr(vec3 c){ return c; }`;
const K = [ // share of the way, sun height, where along the horizon (0: straight out to sea), sun, light of the sky, from below, horizon, zenith, glow
	[0.00, 37, -70, [4.05, 3.66, 3.10], [0.40, 0.50, 0.66], [0.36, 0.29, 0.21], [0.62, 0.79, 0.95], [0.090, 0.240, 0.580], [0.30, 0.27, 0.21]],
	[0.42, 30, -60, [4.45, 3.74, 2.78], [0.39, 0.46, 0.60], [0.35, 0.27, 0.19], [0.74, 0.79, 0.82], [0.095, 0.225, 0.520], [0.52, 0.43, 0.30]],
	[0.72, 20.5, -47, [5.00, 3.62, 2.16], [0.37, 0.39, 0.50], [0.32, 0.23, 0.15], [0.95, 0.76, 0.56], [0.115, 0.190, 0.39], [0.80, 0.55, 0.30]],
	[0.91, 12, -34, [5.40, 3.10, 1.35], [0.35, 0.32, 0.41], [0.27, 0.175, 0.11], [1.02, 0.62, 0.36], [0.125, 0.155, 0.31], [1.05, 0.55, 0.21]],
	[1.00, 7.0, -27, [5.30, 2.35, 0.75], [0.31, 0.255, 0.35], [0.22, 0.13, 0.085], [0.95, 0.44, 0.23], [0.110, 0.120, 0.265], [1.15, 0.44, 0.13]],
	[1.10, 3.0, -23, [1.9, 0.62, 0.17], [0.215, 0.19, 0.31], [0.12, 0.075, 0.07], [0.60, 0.26, 0.20], [0.060, 0.072, 0.19], [0.75, 0.24, 0.08]],
	[1.22, 1.8, -21, [0, 0, 0], [0.105, 0.125, 0.235], [0.055, 0.05, 0.065], [0.235, 0.135, 0.165], [0.020, 0.030, 0.088], [0.26, 0.09, 0.05]],
	[2.00, 1.8, -21, [0, 0, 0], [0.080, 0.105, 0.205], [0.045, 0.045, 0.06], [0.150, 0.110, 0.165], [0.012, 0.020, 0.062], [0.12, 0.05, 0.04]]];
const set = (o, a, b, t) => o.value.set(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t));
/** p: 0 the afternoon, 1 the last great wave, more: after it */
export function setDay(p) { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= p) i++; const a = K[i], b = K[i + 1], f = cl((p - a[0]) / (b[0] - a[0]), 0, 1), el = mix(a[1], b[1], f) * Math.PI / 180, az = mix(a[2], b[2], f) * Math.PI / 180; U.sunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); set(U.sunC, a[3], b[3], f); set(U.skyC, a[4], b[4], f); set(U.gndC, a[5], b[5], f); set(U.horC, a[6], b[6], f); set(U.zenC, a[7], b[7], f); set(U.glC, a[8], b[8], f); U.eve.value = sst(0.45, 1.0, p); U.star.value = sst(1.06, 1.24, p); U.warm.value = sst(1.03, 1.16, p); }
