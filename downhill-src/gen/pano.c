// The view around the mountain, computed once: air, sun, a sea of clouds and far peaks.
// pano out.f32 mode(0 above the clouds, 1 below) W H  -> front half circle (azimuth -90..90 from downhill), elevation E0..E1, linear light
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef struct { float x, y, z; } V; // x right, y up, z downhill
static V v3(float x, float y, float z) { V r = {x, y, z}; return r; } static V add(V a, V b) { return v3(a.x + b.x, a.y + b.y, a.z + b.z); } static V mul(V a, float k) { return v3(a.x * k, a.y * k, a.z * k); } static V had(V a, V b) { return v3(a.x * b.x, a.y * b.y, a.z * b.z); } static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; } static V nrm(V a) { return mul(a, 1 / sqrtf(dot(a, a))); } static V mixv(V a, V b, float t) { return add(mul(a, 1 - t), mul(b, t)); }
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; } static float sst(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); } static float mix(float a, float b, float t) { return a + (b - a) * t; }
static unsigned hs(int x, int y, int z) { unsigned h = x * 374761393u + y * 668265263u + z * 2147483647u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static float f5(float t) { return t * t * t * (t * (t * 6 - 15) + 10); }
static float gr3(int x, int y, int z, float a, float b, float c) { unsigned h = hs(x, y, z) & 15; float u = h < 8 ? a : b, v = h < 4 ? b : (h == 12 || h == 14 ? a : c); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
static float pn(float x, float y, float z, int p) { int X = floorf(x), Y = floorf(y), Z = floorf(z); x -= X; y -= Y; z -= Z; float u = f5(x), v = f5(y), w = f5(z);
	#define M(a) (((a) % p + p) % p)
	int a0 = M(X), a1 = M(X + 1), b0 = M(Y), b1 = M(Y + 1), c0 = M(Z), c1 = M(Z + 1);
	return mix(mix(mix(gr3(a0, b0, c0, x, y, z), gr3(a1, b0, c0, x - 1, y, z), u), mix(gr3(a0, b1, c0, x, y - 1, z), gr3(a1, b1, c0, x - 1, y - 1, z), u), v), mix(mix(gr3(a0, b0, c1, x, y, z - 1), gr3(a1, b0, c1, x - 1, y, z - 1), u), mix(gr3(a0, b1, c1, x, y - 1, z - 1), gr3(a1, b1, c1, x - 1, y - 1, z - 1), u), v), w); }
static float worley(float x, float y, float z, int p) { int X = floorf(x), Y = floorf(y), Z = floorf(z); float m = 9; for (int c = -1; c < 2; c++) for (int b = -1; b < 2; b++) for (int a = -1; a < 2; a++) { unsigned h = hs(M(X + a), M(Y + b), M(Z + c)); float dx = X + a + (h & 1023) / 1023.f - x, dy = Y + b + ((h >> 10) & 1023) / 1023.f - y, dz = Z + c + ((h >> 20) & 1023) / 1023.f - z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } return 1 - sqrtf(m); }
#define VN 128
static float vol[VN][VN][VN], vod[VN][VN][VN];
static float samp(float (*T)[VN][VN], float x, float y, float z) { x -= floorf(x); y -= floorf(y); z -= floorf(z); x *= VN; y *= VN; z *= VN; int X = x, Y = y, Z = z; x -= X; y -= Y; z -= Z; X &= VN - 1; Y &= VN - 1; Z &= VN - 1; int A = (X + 1) & (VN - 1), B = (Y + 1) & (VN - 1), C = (Z + 1) & (VN - 1); return mix(mix(mix(T[Z][Y][X], T[Z][Y][A], x), mix(T[Z][B][X], T[Z][B][A], x), y), mix(mix(T[C][Y][X], T[C][Y][A], x), mix(T[C][B][X], T[C][B][A], x), y), z); }
// ---------- far mountains
#define FN 2048
#define FS 60.f
static float F[FN][FN];
static float n2(float x, float y) { return pn(x, y, 7.3f, 4096) * 1.35f; }
static float ridged(float x, float y, int o) { float s = 0, a = .5f, w = 1; for (int i = 0; i < o; i++) { float n = 1 - fabsf(n2(x, y)) * 1.25f; n *= n; n *= w; w = cl(n * 1.8f, 0, 1); s += n * a; float t = x * 1.63f - y * 1.21f + 31.3f; y = x * 1.21f + y * 1.63f + 7.7f; x = t; a *= .5f; } return s; }
static float far_h(float x, float z) { x = x / FS + FN / 2; z = z / FS + 80; if (x < 0 || z < 0 || x > FN - 2 || z > FN - 2) return -500; int i = x, j = z; float u = x - i, v = z - j; return mix(mix(F[j][i], F[j][i + 1], u), mix(F[j + 1][i], F[j + 1][i + 1], u), v); }
static int mode; static V SUN; static float Y0, Y1; // cloud deck
static void make_far(void) {
	#pragma omp parallel for schedule(dynamic, 8)
	for (int j = 0; j < FN; j++) for (int i = 0; i < FN; i++) { float x = (i - FN / 2) * FS, z = (j - 80) * FS, r = sqrtf(x * x + z * z), e = ridged(x / 15500 + 5.2f, z / 15500 + 2.9f, 8), rg = sst(.10f, .62f, n2(x / 26000 + 1.7f, z / 26000 + 4.1f) * .9f + .42f);
		float h = mode == 0 ? -160 + e * 2900 * (.34f + .95f * rg) : -190 + e * 4300 * (.45f + .8f * rg) * sst(3200, 12000, fabsf(x + 700) * 1.35f + r * .26f); if (mode == 0) h = mix(-300, h, sst(3000, 7800, r) * sst(-.2f, .5f, fabsf(x + 1500) / (r + 1) + sst(16000, 30000, r))); F[j][i] = h; }
	srand(3); for (int n = 0; n < 2600000; n++) { float px = (rand() / (float)RAND_MAX) * (FN - 4) + 1, pz = (rand() / (float)RAND_MAX) * (FN - 4) + 1, dx = 0, dz = 0, v = 1, sed = 0; for (int k = 0; k < 40; k++) { int i = px, j = pz; if (i < 1 || j < 1 || i > FN - 3 || j > FN - 3) break; float u = px - i, q = pz - j, a = F[j][i], b = F[j][i + 1], c = F[j + 1][i], d = F[j + 1][i + 1], gx = ((b - a) * (1 - q) + (d - c) * q) / FS, gz = ((c - a) * (1 - u) + (d - b) * u) / FS, h = mix(mix(a, b, u), mix(c, d, u), q); dx = dx * .1f - gx; dz = dz * .1f - gz; float l = sqrtf(dx * dx + dz * dz); if (l < 1e-6f) break; dx /= l; dz /= l; float nx = px + dx, nz = pz + dz; if (nx < 1 || nz < 1 || nx > FN - 3 || nz > FN - 3) break; int I = nx, J = nz; float U = nx - I, Q = nz - J, dh = mix(mix(F[J][I], F[J][I + 1], U), mix(F[J + 1][I], F[J + 1][I + 1], U), Q) - h, cap = fmaxf(-dh / FS, .01f) * v * 60;
			if (sed > cap || dh > 0) { float e = dh > 0 ? fminf(dh, sed) : (sed - cap) * .3f; sed -= e; F[j][i] += e * (1 - u) * (1 - q); F[j][i + 1] += e * u * (1 - q); F[j + 1][i] += e * (1 - u) * q; F[j + 1][i + 1] += e * u * q; } else { float e = fminf((cap - sed) * .3f, -dh * .7f); sed += e; F[j][i] -= e * (1 - u) * (1 - q); F[j][i + 1] -= e * u * (1 - q); F[j + 1][i] -= e * (1 - u) * q; F[j + 1][i + 1] -= e * u * q; } v = cl(sqrtf(fmaxf(0, v * v - dh * .01f)), 0, 5); px = nx; pz = nz; } } }
// ---------- air
static V BR = {5.8e-6f, 13.5e-6f, 33.1e-6f}, OZ = {.65e-6f, 1.88e-6f, .085e-6f}; static const float BM = 8.0e-6f, RE = 6.36e6f, ALT0 = 1200;
static V odepth(V p, V d) { float R = 6.42e6f, b = dot(p, d), c = dot(p, p) - R * R, t = -b + sqrtf(fmaxf(0, b * b - c)), dt = t / 12, r = 0, m = 0, o = 0; for (int i = 0; i < 12; i++) { V q = add(p, mul(d, (i + .5f) * dt)); float h = sqrtf(dot(q, q)) - RE; if (h < -200) return v3(1e9f, 1e9f, 1e9f); r += expf(-h / 8000) * dt; m += expf(-h / 1200) * dt; o += fmaxf(0, 1 - fabsf(h - 25000) / 15000) * dt; } return add(add(mul(BR, r), v3(BM * 1.1f * m, BM * 1.1f * m, BM * 1.1f * m)), mul(OZ, o)); }
static V ex(V t) { return v3(expf(-t.x), expf(-t.y), expf(-t.z)); }
static V air(V d, float alt, float *tr) { V p = v3(0, RE + ALT0 + alt, 0); float R = 6.42e6f, b = dot(p, d), c = dot(p, p) - R * R, t = -b + sqrtf(fmaxf(0, b * b - c)), g = b * b - (dot(p, p) - RE * RE); if (b < 0 && g > 0) t = -b - sqrtf(g); float mu = dot(d, SUN), pr = .0597f * (1 + mu * mu), k = .78f, pm = .1194f * ((1 - k * k) * (1 + mu * mu)) / ((2 + k * k) * powf(1 + k * k - 2 * k * mu, 1.5f)); V L = {0, 0, 0}, od = {0, 0, 0}; float prev = 0;
	for (int i = 0; i < 28; i++) { float s = powf((i + 1) / 28.f, 2.2f) * t, dt = s - prev, m = (s + prev) / 2; prev = s; V q = add(p, mul(d, m)); float h = sqrtf(dot(q, q)) - RE, r = expf(-h / 8000) * dt, mi = expf(-h / 1200) * dt, oz = fmaxf(0, 1 - fabsf(h - 25000) / 15000) * dt; od = add(od, add(add(mul(BR, r), v3(BM * 1.1f * mi, BM * 1.1f * mi, BM * 1.1f * mi)), mul(OZ, oz))); V T = ex(add(od, odepth(q, SUN))), T1 = ex(od); L = add(L, add(had(had(BR, T), v3(pr * r, pr * r, pr * r)), mul(T, BM * mi * pm))); L = add(L, mul(had(BR, T1), r * .0165f)); }
	return mul(L, 21); }
static V sunlight; // colour of the direct light at the mountain
// ---------- clouds
static float top_at(float x, float z) { return mix(Y1 - 95, Y1 + 95, sst(.30f, .86f, samp(vol, x / 9800 + .13f, .31f, z / 9800 + .37f) * .62f + .38f * samp(vol, x / 3100, .67f, z / 3100))); }
static float dens(V p, int fine) { if (p.y < Y0 - 60 || p.y > Y1 + 130) return 0; float b, k; if (mode == 0) { b = samp(vol, p.x / 2300, p.y / 1500, p.z / 2300); float t = top_at(p.x, p.z); k = sst(t + 25, t - 150, p.y) * 1.22f - .24f + (b - .5f) * 1.05f; if (p.y < Y0) k = 1; }
	else { b = samp(vol, p.x / 3000 + .55f, p.y / 1500, p.z / 3000 + .15f) * .66f + .34f * samp(vol, p.x / 1100, p.y / 900, p.z / 1100); float edge = sst(9000, 1500, p.z) + .8f * (samp(vol, p.x / 9000 + .6f, .2f, p.z / 9000) - .5f), h = (p.y - Y0) / (Y1 - Y0); { float hx = (p.x + 700) / 1700 , hz = (p.z - 2500) / 2100, rr = hx * hx + hz * hz + 1.3f * (samp(vol, p.x / 2300, .7f, p.z / 2300) - .5f); edge -= 2.6f * sst(1.15f, .35f, rr); } k = (b - .545f + .17f * edge) * 3.0f * sst(-.10f, .12f, h + (b - .5f) * .25f) * sst(1.2f, .35f, h); }
	if (k <= 0) return 0; if (fine) { float e = samp(vod, p.x / 410, p.y / 360, p.z / 410) * .65f + .35f * samp(vod, p.x / 130, p.y / 120, p.z / 130); k -= (1 - cl(k, 0, 1)) * (1 - e) * .72f; } return cl(k * 1.9f, 0, 1); }
static float hg(float mu, float g) { return .0796f * (1 - g * g) / powf(1 + g * g - 2 * g * mu, 1.5f); }
static float ign(int x, int y) { float f = .06711056f * x + .00583715f * y; f -= floorf(f); f *= 52.9829189f; return f - floorf(f); }
int main(int c, char **a) {
	mode = atoi(a[2]); int W = atoi(a[3]), HH = atoi(a[4]); float E0 = atof(a[5]), E1 = atof(a[6]); float az = -16 * M_PI / 180, el = 14 * M_PI / 180; SUN = v3(sinf(az) * cosf(el), sinf(el), cosf(az) * cosf(el)); float cy = mode == 0 ? 1560 : 330; Y0 = 800; Y1 = 985; if (mode == 1) { Y0 = 760; Y1 = 1150; }
	#pragma omp parallel for
	for (int k = 0; k < VN; k++) for (int j = 0; j < VN; j++) for (int i = 0; i < VN; i++) { float x = i / (float)VN, y = j / (float)VN, z = k / (float)VN, p = 0, am = .55f; for (int o = 0, f = 4; o < 5; o++, f *= 2, am *= .52f) p += am * pn(x * f, y * f, z * f, f); float w = worley(x * 5, y * 5, z * 5, 5) * .58f + worley(x * 11, y * 11, z * 11, 11) * .28f + worley(x * 23, y * 23, z * 23, 23) * .14f; vol[k][j][i] = cl(.18f + .72f * w + .42f * p, 0, 1); vod[k][j][i] = cl(worley(x * 6, y * 6, z * 6, 6) * .55f + worley(x * 13, y * 13, z * 13, 13) * .30f + worley(x * 27, y * 27, z * 27, 27) * .15f + .12f, 0, 1); }
	make_far(); { V p = v3(0, RE + ALT0 + 1500, 0); sunlight = mul(ex(odepth(p, SUN)), 21); } printf("sun colour %.2f %.2f %.2f\n", sunlight.x, sunlight.y, sunlight.z);
	V *hor = malloc(sizeof(V) * W); V zen = air(v3(0, 1, 0), cy, 0), skyamb = {0, 0, 0}; for (int i = 0; i < 64; i++) { float A = i * 2.399f, e = asinf((i + .5f) / 64); skyamb = add(skyamb, mul(air(v3(sinf(A) * cosf(e), sinf(e), cosf(A) * cosf(e)), cy, 0), 1 / 64.f)); } printf("sky %.3f %.3f %.3f zenith %.3f %.3f %.3f\n", skyamb.x, skyamb.y, skyamb.z, zen.x, zen.y, zen.z);
	for (int i = 0; i < W; i++) { float A = ((i + .5f) / W - .5f) * M_PI; hor[i] = air(nrm(v3(sinf(A), .035f, cosf(A))), cy, 0); }
	float *O = malloc(sizeof(float) * 3 * W * HH); int done = 0;
	#pragma omp parallel for schedule(dynamic, 4)
	for (int j = 0; j < HH; j++) { V *sky = malloc(sizeof(V) * (W / 8 + 2)); float e = (E1 + (E0 - E1) * (j + .5f) / HH) * M_PI / 180; for (int i = 0; i <= W / 8 + 1; i++) { float A = (i * 8.f / W - .5f) * M_PI; sky[i] = air(v3(sinf(A) * cosf(e), sinf(fmaxf(e, .004f)), cosf(A) * cosf(e)), cy, 0); }
		for (int i = 0; i < W; i++) { float A = ((i + .5f) / W - .5f) * M_PI, q = (i + .5f) / 8; int I = q; V d = v3(sinf(A) * cosf(e), sinf(e), cosf(A) * cosf(e)), L = mixv(sky[I], sky[I + 1], q - I), o = v3(0, cy, 0); float mu = dot(d, SUN), tmax = 1e9f;
			// thin high clouds
			if (d.y > .01f) { float t = 7000 / (d.y + .04f), x = d.x * t, z = d.z * t; float s = samp(vol, (x * .8f + z * .5f) / 52000, .4f, (z * .8f - x * .5f) / 15000) * .62f + samp(vol, (x * .8f + z * .5f) / 16000 + .3f, .1f, (z * .8f - x * .5f) / 5200) * .38f, k = sst(.50f, .86f, s) * (mode ? .5f : .62f) * sst(.02f, .14f, d.y); V cc = add(mul(sunlight, .012f + .10f * hg(mu, .70f)), mul(skyamb, .75f)); L = mixv(L, cc, k); }
			// far peaks
			{ float t = 900; if (d.y < .22f) for (int k = 0; k < 900 && t < 95000; k++) { float y = cy + d.y * t + t * t / (2 * RE) * 0, h = far_h(d.x * t, d.z * t); if (y > 3200 && d.y > 0) break; if (y < h) { float lo = t - (t * .0035f + 6), hi = t; for (int b = 0; b < 8; b++) { float m = (lo + hi) / 2; if (cy + d.y * m < far_h(d.x * m, d.z * m)) hi = m; else lo = m; } t = hi; float x = d.x * t, z = d.z * t, E = 45, gx = (far_h(x + E, z) - far_h(x - E, z)) / (2 * E), gz = (far_h(x, z + E) - far_h(x, z - E)) / (2 * E); gx += .32f * n2(x / 170, z / 170) + .22f * n2(x / 70, z / 70); gz += .32f * n2(x / 170 + 9, z / 170) + .22f * n2(x / 70 + 9, z / 70); V n = nrm(v3(-gx, 1, -gz)); float hh = cy + d.y * t, vis = 1; for (float s = 90; s < 9000; s *= 1.28f) { float k2 = (hh + SUN.y * s - far_h(x + SUN.x * s, z + SUN.z * s)) / s * 16 + .5f; if (k2 < vis) vis = k2; } vis = cl(vis, 0, 1); if (mode) vis *= .35f + .65f * sst(.40f, .62f, samp(vol, x / 7000, .3f, z / 7000));
					float nn = n2(x / 330, z / 330) * .5f + n2(x / 120, z / 120) * .35f, sn = sst(.60f, .74f, n.y + nn * .22f) * (mode ? sst(330, 760, hh + nn * 240) : 1); V rock = v3(.105f, .092f, .083f), alb = mixv(mode ? mixv(v3(.040f, .056f, .036f), rock, sst(250, 620, hh + nn * 200)) : rock, v3(.80f, .82f, .86f), sn); V col = had(alb, add(mul(sunlight, fmaxf(0, dot(n, SUN)) * vis / M_PI), mul(skyamb, .5f + .5f * n.y)));
					float ext = mode ? 2.9e-5f : 1.75e-5f; V T = v3(expf(-t * ext * .82f), expf(-t * ext), expf(-t * ext * 1.32f)); V hz = mul(hor[i], mode ? .85f : .9f); L = add(had(col, T), v3(hz.x * (1 - T.x), hz.y * (1 - T.y), hz.z * (1 - T.z))); tmax = t; break; } t += t * .0035f + 6; } }
			// ground haze below the horizon where nothing was hit
			if (tmax > 1e8f && d.y < 0) { L = hor[i]; if (mode) L = mul(L, .8f); }
			// the deck of clouds
			{ float lo = mode ? Y0 - 60 : Y0 - 60, hi = Y1 + 130, t0, t1; int go = 0; if (cy > hi) { if (d.y < -.0008f) { t0 = (hi - cy) / d.y; t1 = (lo - cy) / d.y; go = 1; } } else if (cy < lo && d.y > .003f) { t0 = (lo - cy) / d.y; t1 = (hi - cy) / d.y; go = 1; }
				if (go) { if (t1 > 70000) t1 = 70000; if (t1 > tmax) t1 = tmax; float t = t0, T = 1; V S = {0, 0, 0}; float jit = ign(i, j); t += jit * (t * .004f + 5); int n = 0;
					while (t < t1 && T > .012f && n++ < 420) { V p = add(o, mul(d, t)); float k = dens(p, t < 26000), st = t * (mode ? .0065f : .0042f) + 5; if (k > .004f) { float sg = k * (mode ? .020f : .034f), od = 0, s = 0; for (int m = 0; m < 7; m++) { float ds = 9 * powf(1.95f, m); s += ds; od += dens(add(p, mul(SUN, s - ds / 2)), m < 3) * ds * (mode ? .020f : .034f); }
							float ph = 0, E_ = 1, C_ = 1, Q = 1; for (int m = 0; m < 5; m++) { ph += E_ * (.72f * hg(mu, .72f * C_) + .28f * hg(mu, -.22f * C_)) * expf(-od * Q); E_ *= .50f; C_ *= .52f; Q *= .34f; } float hgt = cl((p.y - Y0) / (Y1 - Y0), 0, 1.2f); V amb = mode ? mul(skyamb, .34f + .45f * hgt) : mul(skyamb, .34f + 1.05f * hgt * hgt); V in = add(mul(sunlight, ph * (mode ? 1.15f : 1.30f)), amb); float tr = expf(-sg * st); S = add(S, mul(in, T * (1 - tr))); T *= tr; } t += k > .004f ? st : st * 1.5f; }
					float dd = fminf(t, t1), ext = mode ? 2.6e-5f : 1.75e-5f; V TT = v3(expf(-dd * ext * .8f), expf(-dd * ext), expf(-dd * ext * 1.3f)); float op = 1 - T; V hz = hor[i]; V cl_ = add(had(S, TT), v3(hz.x * (1 - TT.x) * op, hz.y * (1 - TT.y) * op, hz.z * (1 - TT.z) * op)); L = add(mul(L, T), cl_); } }
			float *P = O + 3 * (j * (size_t)W + i); P[0] = L.x; P[1] = L.y; P[2] = L.z; }
		free(sky);
		#pragma omp atomic
		done++; }
	FILE *f = fopen(a[1], "wb"); fwrite(O, 12, W * (size_t)HH, f); fclose(f); return 0; }
