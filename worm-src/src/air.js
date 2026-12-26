// Sun, moon and the dust in the air. The light goes from a golden evening over a red dusk to a night with a moon while a game lasts.
import * as THREE from 'three';
import { mix, sst } from './dunes.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), v = x => ({ value: x });
/** The eight colours of light. */
export const HUES = [[0.05, 0.78, 1.0], [1.0, 0.10, 0.05], [0.16, 1.0, 0.16], [0.52, 0.16, 1.0], [1.0, 0.13, 0.55], [0.06, 0.26, 1.0], [1.0, 0.76, 0.04], [0.62, 0.69, 0.80]], CSS = ['#35dcff', '#ff5b45', '#5dff6a', '#a978ff', '#ff62bd', '#5b86ff', '#ffdb45', '#eef4ff'], GOLD = [1.0, 0.50, 0.12];
export const U = { eye: v(V3()), sunDir: v(V3(0, 1, 0)), sunC: v(V3()), skyC: v(V3()), gndC: v(V3()), hazC: v(V3()), zenC: v(V3()), glC: v(V3()), dens: v(0.004), low: v(0.004), day: v(1), star: v(0), moonDir: v(V3(0, 1, 0)), time: v(0), uC: v(null), uS: v(null), uL: v(null), uT: v(null), uN: v(null), hue: v([...HUES.map(h => V3(...h)), V3()]), me: v(0), lit: v(1), arena: v(192) };
export const AIR = `precision highp float; precision highp sampler2D;
uniform vec3 eye,sunDir,sunC,skyC,gndC,hazC,zenC,glC,moonDir; uniform float dens,low,day,star,time,lit; uniform vec3 hue[9];
vec2 wuv(vec2 p){ return p*(1./512.)+.5; }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
/* light that the dusty air sends to the eye from far away */
vec3 glow(vec3 d){ float c=dot(d,sunDir); return hazC+glC*(hg(c,.42)*.55+hg(c,.80)*.12); }
float od(vec3 p){ vec3 r=p-eye; float L=length(r), a=max(eye.y,-2.), b=max(p.y,-2.), dy=b-a; float h1=abs(dy)<.3?exp(-a/42.):42.*(exp(-a/42.)-exp(-b/42.))/dy, h2=abs(dy)<.05?exp(-a/9.):9.*(exp(-a/9.)-exp(-b/9.))/dy; return L*(dens*h1+low*h2); }
vec3 airy(vec3 c,vec3 p){ float T=exp(-od(p)); return c*T+glow(normalize(p-eye))*(1.-T); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y); }`;
const K = [ // seconds, sun height (degrees), sun, sky light, light from below, haze, zenith, glow around the sun, thickness of the air
	[0, 14.5, [8.4, 6.05, 3.90], [0.54, 0.43, 0.36], [0.56, 0.37, 0.24], [0.345, 0.245, 0.172], [0.180, 0.142, 0.128], [0.60, 0.405, 0.245], 0.0023, 0.0036],
	[70, 9.5, [7.9, 4.95, 2.60], [0.49, 0.355, 0.310], [0.46, 0.28, 0.165], [0.315, 0.195, 0.128], [0.148, 0.112, 0.120], [0.64, 0.355, 0.165], 0.0024, 0.0042],
	[102, 5.6, [5.2, 2.05, 0.62], [0.46, 0.30, 0.34], [0.30, 0.15, 0.10], [0.29, 0.125, 0.095], [0.105, 0.085, 0.140], [0.72, 0.25, 0.08], 0.0031, 0.0050],
	[118, 3.6, [0.0, 0.0, 0.0], [0.235, 0.215, 0.350], [0.10, 0.07, 0.08], [0.105, 0.065, 0.095], [0.030, 0.036, 0.085], [0.26, 0.09, 0.05], 0.0029, 0.0050],
	[136, 30, [0.62, 0.90, 1.50], [0.110, 0.140, 0.255], [0.03, 0.036, 0.055], [0.026, 0.034, 0.060], [0.0070, 0.0110, 0.0300], [0.040, 0.058, 0.095], 0.0027, 0.0050],
	[400, 38, [0.68, 0.96, 1.58], [0.115, 0.145, 0.262], [0.03, 0.036, 0.055], [0.026, 0.034, 0.060], [0.0070, 0.0110, 0.0300], [0.040, 0.058, 0.095], 0.0027, 0.0050]];
const A0 = 2.45, AM = -0.85, set = (o, a, b, t) => o.value.set(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t));
/** t: seconds of the game */
export function setDay(t) { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], f = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))), s = f * f * (3 - 2 * f), night = t >= 118; let el = mix(a[1], b[1], f); if (t >= 102 && t < 118) el = mix(5.6, 3.6, f); if (night) el = mix(26, 36, sst(118, 400, t)); el *= Math.PI / 180; const az = night ? AM + (t - 118) * 0.0011 : A0 + t * 0.0016; U.sunDir.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); set(U.sunC, a[2], b[2], s); set(U.skyC, a[3], b[3], s); set(U.gndC, a[4], b[4], s); set(U.hazC, a[5], b[5], s); set(U.zenC, a[6], b[6], s); set(U.glC, a[7], b[7], s); U.dens.value = mix(a[8], b[8], s); U.low.value = mix(a[9], b[9], s); U.day.value = 1 - sst(84, 126, t); U.star.value = sst(112, 140, t); U.moonDir.value.set(Math.sin(AM), 0.52, Math.cos(AM)).normalize(); }
