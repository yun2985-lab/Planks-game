// Sun, air and clouds of the game's world, shared by the ground pictures (bake.c) and the view from the mountain (view.c).
// x right, y up (0 = 400 m above the sea), z ahead; metres. Light in the game's units: the sun outside the air gives 2.94 on a surface that faces it.
#include "noise.h"
#include <omp.h>
typedef struct { float x, y, z; } V;
static V v3(float x, float y, float z) { V r = {x, y, z}; return r; } static V add(V a, V b) { return v3(a.x + b.x, a.y + b.y, a.z + b.z); } static V mul(V a, float k) { return v3(a.x * k, a.y * k, a.z * k); } static V had(V a, V b) { return v3(a.x * b.x, a.y * b.y, a.z * b.z); } static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; } static V nrm(V a) { return mul(a, 1 / sqrtf(dot(a, a))); } static V mixv(V a, V b, float t) { return add(mul(a, 1 - t), mul(b, t)); }
static V ex(V t) { return v3(expf(-t.x), expf(-t.y), expf(-t.z)); }
#define E0 2.94f
#define RG 6371000.f
static V SUN = {-.267450f, .241922f, .932713f}; // 16 degrees to the left of straight ahead, 14 high
// ---------- air
static const V BR = {5.8e-6f, 13.5e-6f, 33.1e-6f}, OZ = {.65e-6f, 1.88e-6f, .085e-6f}; static const float BM = 8.0e-6f, RE = 6.36e6f, RT = 6.46e6f;
static V sig(float h, float dt) { float r = expf(-h / 8000) * dt, m = expf(-h / 1200) * dt * BM * 1.1f, o = fmaxf(0, 1 - fabsf(h - 25000) / 15000) * dt; return v3(BR.x * r + m + OZ.x * o, BR.y * r + m + OZ.y * o, BR.z * r + m + OZ.z * o); }
/** What stands between the place at height h (above the sea) and the sun; s: sine of the sun's height there. */
static V odepth(float h0, float s) { double R0 = RE + h0, b = R0 * s, c = R0 * R0 - (double)RT * RT, t = -b + sqrt(b * b - c); V S = {0, 0, 0}; float prev = 0; int n = 24; for (int i = 0; i < n; i++) { float q = powf((i + 1.f) / n, 1.6f) * t, dt = q - prev, m = (q + prev) / 2; prev = q; double x = m * sqrt(1 - s * s), y = R0 + m * s; float h = sqrt(x * x + y * y) - RE; if (h < -300) return v3(1e6f, 1e6f, 1e6f); S = add(S, sig(fmaxf(h, 0), dt)); } return S; }
static V Tsun[65][17]; // [sine -0.1 .. 1][height 0 .. 16 km]
static V sunT(float s, float h) { float u = cl((sqrtf(cl(s, -.1f, 1) + .1f)) / 1.0488f, 0, 1) * 63.99f, v = cl(h / 1000, 0, 15.99f); int i = u, j = v; u -= i; v -= j; return mixv(mixv(Tsun[i][j], Tsun[i + 1][j], u), mixv(Tsun[i][j + 1], Tsun[i + 1][j + 1], u), v); }
/** Light of the sky towards d as seen from height h; ss: sine of the sun's height, mu: cosine of the angle to the sun. */
static V skyAt(float h0, float dy, float mu, V d, V S) { double R0 = RE + h0; double b = R0 * dy, c = R0 * R0 - (double)RT * RT, t = -b + sqrt(b * b - c), g = b * b - (R0 * R0 - (double)RE * RE); if (b < 0 && g > 0) t = -b - sqrt(g); float pr = .0597f * (1 + mu * mu), k = .78f, pm = .1194f * ((1 - k * k) * (1 + mu * mu)) / ((2 + k * k) * powf(1 + k * k - 2 * k * mu, 1.5f)); V L = {0, 0, 0}, od = {0, 0, 0}; float prev = 0;
	for (int i = 0; i < 28; i++) { float s = powf((i + 1) / 28.f, 2.0f) * t, dt = s - prev, m = (s + prev) / 2; prev = s; double x = d.x * m, y = R0 + d.y * m, z = d.z * m, R = sqrt(x * x + y * y + z * z); float h = R - RE, ss = (x * S.x + y * S.y + z * S.z) / R, r = expf(-h / 8000) * dt, mi = expf(-h / 1200) * dt; V step = sig(h, dt); od = add(od, mul(step, .5f)); V T1 = ex(od), T = had(T1, sunT(ss, h)); od = add(od, mul(step, .5f)); L = add(L, add(had(had(BR, T), v3(pr * r, pr * r, pr * r)), mul(T, BM * mi * pm))); L = add(L, mul(had(BR, T1), r * .0165f * sst(-.12f, .2f, ss))); } return mul(L, E0); }
static V Esky[33]; // light of the whole sky on level ground / pi, by the sine of the sun's height 0 .. 0.64
static V skyE(float s) { float u = cl(s / .02f, 0, 31.99f); int i = u; return mixv(Esky[i], Esky[i + 1], u - i); }
static void airTables(void) {
	#pragma omp parallel for
	for (int i = 0; i < 65; i++) for (int j = 0; j < 17; j++) { float q = i / 64.f * 1.0488f; Tsun[i][j] = ex(odepth(j * 1000.f, q * q - .1f)); }
	#pragma omp parallel for
	for (int i = 0; i < 33; i++) { float s = i * .02f; V S = v3(0, s, sqrtf(1 - s * s)), E = {0, 0, 0}; int n = 96; for (int k = 0; k < n; k++) { float A = k * 2.39996f, y = sqrtf((k + .5f) / n), r = sqrtf(1 - y * y); V d = v3(sinf(A) * r, y, cosf(A) * r); E = add(E, mul(skyAt(1500, y, dot(d, S), d, S), 1.f / n)); } Esky[i] = E; } }
// ---------- noise in space for the clouds
#define VN 128
static unsigned hs(int x, int y, int z) { unsigned h = x * 374761393u + y * 668265263u + z * 2147483647u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static float gr3(int x, int y, int z, float a, float b, float c) { unsigned h = hs(x, y, z) & 15; float u = h < 8 ? a : b, v = h < 4 ? b : (h == 12 || h == 14 ? a : c); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
static float pn(float x, float y, float z, int p) { int X = floorf(x), Y = floorf(y), Z = floorf(z); x -= X; y -= Y; z -= Z; float u = f5(x), v = f5(y), w = f5(z);
	#define M(a) (((a) % p + p) % p)
	int a0 = M(X), a1 = M(X + 1), b0 = M(Y), b1 = M(Y + 1), c0 = M(Z), c1 = M(Z + 1);
	return mix(mix(mix(gr3(a0, b0, c0, x, y, z), gr3(a1, b0, c0, x - 1, y, z), u), mix(gr3(a0, b1, c0, x, y - 1, z), gr3(a1, b1, c0, x - 1, y - 1, z), u), v), mix(mix(gr3(a0, b0, c1, x, y, z - 1), gr3(a1, b0, c1, x - 1, y, z - 1), u), mix(gr3(a0, b1, c1, x, y - 1, z - 1), gr3(a1, b1, c1, x - 1, y - 1, z - 1), u), v), w); }
static float worley(float x, float y, float z, int p) { int X = floorf(x), Y = floorf(y), Z = floorf(z); float m = 9; for (int c = -1; c < 2; c++) for (int b = -1; b < 2; b++) for (int a = -1; a < 2; a++) { unsigned h = hs(M(X + a), M(Y + b), M(Z + c)); float dx = X + a + (h & 1023) / 1023.f - x, dy = Y + b + ((h >> 10) & 1023) / 1023.f - y, dz = Z + c + ((h >> 20) & 1023) / 1023.f - z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } return 1 - sqrtf(m); }
static float *vol[7], *vod[7];
static void mips(float **v) { for (int l = 1, n = VN / 2; l < 7; l++, n /= 2) { v[l] = malloc(4 * n * n * n); int m = n * 2; for (int k = 0; k < n; k++) for (int j = 0; j < n; j++) for (int i = 0; i < n; i++) { float s = 0; for (int q = 0; q < 8; q++) s += v[l - 1][((k * 2 + (q >> 2)) * m + j * 2 + ((q >> 1) & 1)) * m + i * 2 + (q & 1)]; v[l][(k * n + j) * n + i] = s / 8; } } }
/** size: how wide one picture point is, in turns of the noise: finer grain than that is left out */
static float samp(float **v, float x, float y, float z, float size) { int l = 0, N = VN; while (l < 6 && size * N > 1.1f) { l++; N /= 2; } const float *T = v[l]; x -= floorf(x); y -= floorf(y); z -= floorf(z); x *= N; y *= N; z *= N; int X = x, Y = y, Z = z; x -= X; y -= Y; z -= Z; int m = N - 1; X &= m; Y &= m; Z &= m; int A = (X + 1) & m, B = (Y + 1) & m, C = (Z + 1) & m;
	#define Q(a, b, c) T[((c) * N + (b)) * N + (a)]
	return mix(mix(mix(Q(X, Y, Z), Q(A, Y, Z), x), mix(Q(X, B, Z), Q(A, B, Z), x), y), mix(mix(Q(X, Y, C), Q(A, Y, C), x), mix(Q(X, B, C), Q(A, B, C), x), y), z); }
static void volumes(void) { vol[0] = malloc(4 * VN * VN * VN); vod[0] = malloc(4 * VN * VN * VN);
	#pragma omp parallel for
	for (int k = 0; k < VN; k++) for (int j = 0; j < VN; j++) for (int i = 0; i < VN; i++) { float x = i / (float)VN, y = j / (float)VN, z = k / (float)VN, p = 0, am = .55f; for (int o = 0, f = 4; o < 5; o++, f *= 2, am *= .52f) p += am * pn(x * f, y * f, z * f, f); float w = worley(x * 5, y * 5, z * 5, 5) * .58f + worley(x * 11, y * 11, z * 11, 11) * .28f + worley(x * 23, y * 23, z * 23, 23) * .14f; vol[0][(k * VN + j) * VN + i] = cl(.18f + .72f * w + .42f * p, 0, 1); vod[0][(k * VN + j) * VN + i] = cl(worley(x * 6, y * 6, z * 6, 6) * .55f + worley(x * 13, y * 13, z * 13, 13) * .30f + worley(x * 27, y * 27, z * 27, 27) * .15f + .12f, 0, 1); }
	mips(vol); mips(vod); }
// ---------- the sea of clouds. Its level is 922 near the game's mountain and sinks away from it; far off it has holes
typedef struct { float wx, wz, top, base, cover, cell, calm; } Deck;
static float level(float x, float z) { float r = sqrtf(x * x + z * z), n = noise(x / 90000 + 3, z / 90000 + 8); return -330 * sst(52000, 125000, r) - 190 * sst(120000, 260000, r) + 70 * n * sst(30000, 90000, r); }
static float cover(float x, float z) { float r = sqrtf(x * x + z * z), n = fbm(x / 120000 + 5.3f, z / 120000 + 1.7f, 4), m = fbm(x / 34000 + 2, z / 34000 + 11, 4), far = sst(80000, 235000, r + 40000 * n); return cl(1.45f - far * (2.35f - 1.5f * n - .9f * m), -.8f, 1); }
/** Everything that does not change with height is found once for every column. */
static Deck deckAt(float x, float z, float cell) { Deck D; D.cell = cell; float a = noise(x / 21000 + 1, z / 21000), b = noise(x / 21000 + 40, z / 21000 + 7), r = sqrtf(x * x + z * z), far = sst(14000, 60000, r); D.wx = x + 2900 * a + 700 * noise(x / 5200, z / 5200 + 9); D.wz = z + 2900 * b + 700 * noise(x / 5200 + 60, z / 5200); float q = samp(vol, D.wx / 9800 + .13f, .31f, D.wz / 9800 + .37f, cell / 9800) * .62f + .38f * samp(vol, D.wx / 3100, .67f, D.wz / 3100, cell / 3100), l = level(x, z);
	// from high above the sea of clouds is calmer: long swells, and here and there waves behind the mountains
	float sw = fbm(x / 14000 + 3, z / 14000, 4), wv = sinf((x * .55f + z * .83f) / 520 + 5 * noise(x / 9000, z / 9000 + 30)) * sst(.05f, .5f, noise(x / 17000 + 9, z / 17000)); D.calm = far; D.top = 930 + l + mix(-82, 92, sst(.30f, .86f, q)) * (1 - .72f * far) + far * (46 * sw + 15 * wv); D.base = 760 + l; D.cover = cover(x, z); return D; }
static float densIn(const Deck *D, float y, int fine) { if (y > D->top + 130 || y < D->base - 1100) return 0; float b = samp(vol, D->wx / 2300, y / 1500, D->wz / 2300, D->cell / 2300), k = sst(D->top + 25, D->top - 150, y) * 1.22f - .24f + (b - .5f) * 1.05f * (1 - .62f * D->calm) * (D->cell > 60 ? .5f : 1); if (y < D->base) k = 1; k -= (1 - D->cover) * 1.25f; if (k <= 0) return 0; if (fine) { float e = D->cell > 160 ? .62f : samp(vod, D->wx / 410, y / 360, D->wz / 410, D->cell / 410) * .65f + .35f * samp(vod, D->wx / 130, y / 120, D->wz / 130, D->cell / 130); k -= (1 - cl(k, 0, 1)) * (1 - e) * .72f * (1 - .45f * D->calm); } return cl(k * 1.9f, 0, 1); }
static float dens(V p, float cell, int fine) { Deck D = deckAt(p.x, p.z, cell); return densIn(&D, p.y, fine); }
static float hg(float mu, float g) { return .0796f * (1 - g * g) / powf(1 + g * g - 2 * g * mu, 1.5f); }
/** Light that a thick cloud sends on, the sun being od deep behind cloud; five rounds of scattering, each softer than the last. */
static float cloudPh(float mu, float od) { float ph = 0, e = 1, c = 1, q = 1; for (int m = 0; m < 5; m++) { ph += e * (.72f * hg(mu, .72f * c) + .28f * hg(mu, -.22f * c)) * expf(-od * q); e *= .50f; c *= .52f; q *= .34f; } return ph * 1.30f; }
