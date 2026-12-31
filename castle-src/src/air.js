// Sun, sky and haze. While a game lasts the light goes from a bright afternoon over a golden evening to a red dusk; after a win the first stars come out.
import * as THREE from 'three';
import { NX, NZ, D, X0, Z0 } from './game.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v = x => ({ value: x }), mix = (a, b, t) => a + (b - a) * t, cl = (x, a, b) => x < a ? a : x > b ? b : x;
export const sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }; export { mix, cl };
export const VER = globalThis.location?.search.includes('test') ? '' : '?v=30'; /* the sea is a file that changes more often */ export const SEA = VER && '?v=32';
/** the eight shovels */
export const HUES = [[0.020, 0.20, 0.78], [0.90, 0.055, 0.035], [0.96, 0.52, 0.015], [0.035, 0.46, 0.10], [0.80, 0.07, 0.36], [0.015, 0.50, 0.58], [0.34, 0.09, 0.62], [0.95, 0.23, 0.02]], CSS = ['#5aa2ff', '#ff5a4d', '#ffcf3a', '#5fd97a', '#ff7ac0', '#3fd9e6', '#b58aff', '#ff9a4a'];
export const U = { eye: v(V3()), sunDir: v(V3(0, 1, 0)), sunC: v(V3()), skyC: v(V3()), gndC: v(V3()), horC: v(V3()), zenC: v(V3()), glC: v(V3()), time: v(0), tide: v(0), eve: v(0), star: v(0), warm: v(0), night: v(0), litK: v(0), wind: v(0), fL: v(null), fG: v(null), fA: v(null), fB: v(null), fF: v(null), fW: v(null), fS: v(null), fI: v(null), inT: v(new THREE.Vector4()), gul: v([new THREE.Vector4(), new THREE.Vector4()]), fw: v([new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()]), fz: v(new THREE.Vector4()), fx: v(0), fy: v(16), /** clouds before the sun, as a pattern; */ clo: v(null), /** scratches; from which distance on the air counts, how thick it is, how fast it thins out upwards; what the wet ground mirrors: the picture, where a place lies in it, how much of it */ wear: v(null), haz: v(V3(24, 0.0042, 0.030)), fR: v(null), mR: v(new THREE.Matrix4()), kR: v(0), mL: v(0) };
/* fF: smooth sand (height, slopes, height with dents), fW: water (depth, slopes of its face, foam), fA: sand, wet (above 1: sand in the water, eight times as much), firm, rough, fB: water, speeds, foam, fS: shadows, fI: what will come in from the sea */
export const AIR = `precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,horC,zenC,glC; uniform float time,tide,eve,star,warm,night,wind; uniform vec3 haz;
const vec2 F0=vec2(${X0.toFixed(4)},${Z0.toFixed(4)}), FS=vec2(${(NX * D).toFixed(4)},${(NZ * D).toFixed(4)});
vec2 fuv(vec2 p){ return clamp((p-F0)/FS,.0035,.9965); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* clear sky; what the air sends from far away is its lowest part */
vec3 clear(vec3 d){ float y=max(d.y,0.), c=dot(d,sunDir), k=1.-exp(-y*4.6); vec3 a=mix(horC,zenC,k)+glC*(hg(c,.55)*.20+hg(c,.86)*.035)*(1.-.55*k); return a; }
/* The farther away, the more air lies between: first the colours fade, then light and dark come closer together, in the end only the air is left. The place one plays on stays clear */
vec3 airy(vec3 c,vec3 p){ vec3 r=p-eye; float L=length(r), F=max(0.,L-haz.x), lo=exp(-max(0.,p.y)*haz.z), T=exp(-L*.0011-F*haz.y*lo-max(0.,L-60.)*.0006); vec3 A=clear(normalize(vec3(r.x,max(r.y,.0),r.z))); float k=1.-T, l=dot(c,vec3(.25,.60,.15)); c=mix(c,vec3(l)*mix(vec3(1.),A/max(dot(A,vec3(.25,.60,.15)),1e-3),.5),min(.80,k*1.15)); return c*T+A*k; }
vec3 agr(vec3 c){ return c; }`;
const K = [ // share of the way, height of the sun, where along the horizon (0: straight out to sea, 180: over the island), sun, light of the sky, from below, horizon, zenith, glow
	[0.00, 34, 57, [4.62, 3.94, 3.02], [0.37, 0.49, 0.69], [0.46, 0.35, 0.23], [0.74, 0.82, 0.92], [0.150, 0.300, 0.600], [0.34, 0.30, 0.22]],
	[0.34, 28, 71, [4.86, 3.84, 2.63], [0.38, 0.45, 0.64], [0.38, 0.29, 0.21], [0.88, 0.84, 0.82], [0.150, 0.280, 0.540], [0.56, 0.45, 0.30]],
	[0.57, 21, 88, [4.95, 3.55, 2.10], [0.43, 0.42, 0.52], [0.36, 0.26, 0.18], [1.02, 0.84, 0.68], [0.165, 0.235, 0.440], [0.84, 0.58, 0.32]],
	[0.70, 11.5, 112, [5.40, 3.10, 1.36], [0.42, 0.36, 0.45], [0.31, 0.20, 0.14], [1.08, 0.70, 0.48], [0.175, 0.190, 0.360], [1.08, 0.58, 0.24]],
	[0.79, 5.6, 131, [5.00, 2.25, 0.74], [0.37, 0.28, 0.40], [0.25, 0.145, 0.11], [0.98, 0.48, 0.34], [0.145, 0.140, 0.310], [1.15, 0.45, 0.16]],
	[0.835, 2.6, 140, [1.90, 0.62, 0.18], [0.27, 0.225, 0.37], [0.14, 0.09, 0.09], [0.66, 0.31, 0.30], [0.085, 0.092, 0.240], [0.78, 0.27, 0.11]],
	[0.865, 1.6, 145, [0, 0, 0], [0.175, 0.180, 0.330], [0.075, 0.065, 0.08], [0.34, 0.200, 0.265], [0.038, 0.050, 0.150], [0.36, 0.14, 0.09]],
	[0.930, 38, -46, [0.50, 0.70, 1.16], [0.130, 0.165, 0.310], [0.045, 0.05, 0.075], [0.135, 0.150, 0.265], [0.016, 0.026, 0.080], [0.09, 0.10, 0.15]],
	[1.10, 44, -54, [0.62, 0.84, 1.36], [0.125, 0.165, 0.315], [0.040, 0.048, 0.075], [0.095, 0.130, 0.250], [0.011, 0.020, 0.066], [0.07, 0.10, 0.17]],
	[2.00, 50, -60, [0.64, 0.88, 1.42], [0.125, 0.165, 0.315], [0.040, 0.048, 0.075], [0.085, 0.125, 0.245], [0.010, 0.019, 0.064], [0.07, 0.10, 0.17], 1.00],
	/* the morning: the moon grows pale, the sun rises on the other side of the island. The last number: which hour of the evening is as dark */
	[2.07, 1.8, -146, [0, 0, 0], [0.165, 0.185, 0.345], [0.070, 0.066, 0.085], [0.32, 0.215, 0.300], [0.036, 0.055, 0.170], [0.32, 0.16, 0.13], 0.868],
	[2.12, 3.4, -140, [2.10, 0.86, 0.36], [0.26, 0.245, 0.39], [0.14, 0.10, 0.10], [0.66, 0.38, 0.36], [0.085, 0.110, 0.270], [0.74, 0.34, 0.18], 0.830],
	[2.19, 7.0, -131, [4.90, 2.60, 1.10], [0.36, 0.31, 0.43], [0.24, 0.16, 0.12], [0.96, 0.58, 0.44], [0.140, 0.170, 0.360], [1.00, 0.52, 0.25], 0.78],
	[2.31, 14, -114, [5.10, 3.40, 1.85], [0.41, 0.40, 0.50], [0.31, 0.22, 0.16], [1.02, 0.78, 0.60], [0.160, 0.225, 0.430], [0.92, 0.58, 0.34], 0.66],
	[2.48, 25, -88, [4.80, 3.75, 2.55], [0.40, 0.46, 0.62], [0.38, 0.28, 0.20], [0.90, 0.84, 0.80], [0.150, 0.275, 0.530], [0.58, 0.46, 0.32], 0.42],
	[2.70, 42, -48, [4.60, 3.95, 3.10], [0.36, 0.49, 0.70], [0.46, 0.35, 0.23], [0.72, 0.82, 0.93], [0.145, 0.300, 0.610], [0.32, 0.29, 0.22], 0.20],
	[2.86, 50, 10, [4.60, 4.00, 3.16], [0.36, 0.50, 0.71], [0.47, 0.36, 0.24], [0.70, 0.82, 0.94], [0.145, 0.305, 0.620], [0.30, 0.29, 0.22], 0.05],
	[3.00, 34, 57, [4.62, 3.94, 3.02], [0.37, 0.49, 0.69], [0.46, 0.35, 0.23], [0.74, 0.82, 0.92], [0.150, 0.300, 0.600], [0.34, 0.30, 0.22], 0.00]];
const set = (o, a, b, t) => o.value.set(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t));
export { hourOf } from './hour.js';
/** p: 0 the afternoon, 0.83 the sun is gone, 1 the great wave under the moon, 2 to 3 the morning; at: [height, where along the horizon] of the sun in degrees, when it is to stand somewhere else */
export function setDay(p, at = null) { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= p) i++; const a = K[i], b = K[i + 1], f = cl((p - a[0]) / (b[0] - a[0]), 0, 1), moon = p >= 0.865 && p < 2, pale = p > 2 && b[1] < 2, el = (moon && a[1] < 10 ? b[1] - 5 * (1 - f) : pale ? a[1] : mix(a[1], b[1], f)) * Math.PI / 180, az = (moon && a[1] < 10 ? b[2] : pale ? a[2] : mix(a[2], b[2], f)) * Math.PI / 180; U.sunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); if (at) { const e = at[0] * Math.PI / 180, a = at[1] * Math.PI / 180; U.sunDir.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); } set(U.sunC, a[3], b[3], f); set(U.skyC, a[4], b[4], f); set(U.gndC, a[5], b[5], f); set(U.horC, a[6], b[6], f); set(U.zenC, a[7], b[7], f); set(U.glC, a[8], b[8], f); if (p > 2) p = mix(a[9], b[9], f); U.eve.value = sst(0.40, 0.78, p) * (1 - 0.6 * sst(0.84, 0.93, p)); U.night.value = U.star.value = sst(0.835, 0.93, p); U.warm.value = sst(0.74, 0.87, p); }
