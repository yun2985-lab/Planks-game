// Surface of the sun, prominences, corona and the streaks of the black hole's disk: 1024 x 1024 grey picture (all wrap around in x).
// rows 0-511 sun surface (longitude, latitude) | 512-639 prominences (angle, height) | 640-767 corona (angle, height) | 768-1023 disk (angle, radius)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define N 1024
static float img[N][N]; typedef struct { float x, y, z; } V;
static unsigned hs(int x, int y, int z) { unsigned h = x * 374761393u + y * 668265263u + z * 2147483647u + 1013904223u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static inline float gr(int x, int y, int z, float a, float b, float c) { unsigned h = hs(x, y, z) & 15; float u = h < 8 ? a : b, v = h < 4 ? b : (h == 12 || h == 14 ? a : c); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
static inline float f5(float t) { return t * t * t * (t * (t * 6 - 15) + 10); } static inline float mix(float a, float b, float t) { return a + (b - a) * t; }
static float noise(V p) { int X = floorf(p.x), Y = floorf(p.y), Z = floorf(p.z); float x = p.x - X, y = p.y - Y, z = p.z - Z, u = f5(x), v = f5(y), w = f5(z);
	return mix(mix(mix(gr(X, Y, Z, x, y, z), gr(X + 1, Y, Z, x - 1, y, z), u), mix(gr(X, Y + 1, Z, x, y - 1, z), gr(X + 1, Y + 1, Z, x - 1, y - 1, z), u), v), mix(mix(gr(X, Y, Z + 1, x, y, z - 1), gr(X + 1, Y, Z + 1, x - 1, y, z - 1), u), mix(gr(X, Y + 1, Z + 1, x, y - 1, z - 1), gr(X + 1, Y + 1, Z + 1, x - 1, y - 1, z - 1), u), v), w); }
static V mul(V p, float k) { return (V){p.x * k, p.y * k, p.z * k}; } static V off(V p, float a, float b, float c) { return (V){p.x + a, p.y + b, p.z + c}; }
static float fbm(V p, int o) { float s = 0, a = .5; for (int i = 0; i < o; i++) { s += a * noise(p); p = off(mul(p, 2.03f), 17.1f, 3.7f, 9.2f); a *= .5; } return s; }
static float ridge(V p, int o) { float s = 0, a = .5, m = 0; for (int i = 0; i < o; i++) { float r = 1 - fabsf(noise(p)) * 1.9f; s += a * r * r; m += a; p = off(mul(p, 2.07f), 5.3f, 11.9f, 1.7f); a *= .55; } return s / m; }
static float sst(float a, float b, float x) { float t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
static float rnd(void) { return rand() / (float)RAND_MAX; } static float cl(float x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
int main(int c, char **v) {
	srand(11); struct { V c; float r, s; } A[16]; struct { V c; float r; } P[40]; int np = 0;
	for (int i = 0; i < 16; i++) { float lo = (i + rnd() * .8f) / 16 * 6.2832f * 1.0f, la = (i & 1 ? 1 : -1) * (.16f + rnd() * .34f); A[i].c = (V){cosf(la) * cosf(lo), sinf(la), cosf(la) * sinf(lo)}; A[i].r = .07f + rnd() * .13f; A[i].s = .45f + rnd() * .55f; if (A[i].s > .62f) for (int k = 0; k < 2 && np < 40; k++) { float a = rnd() * 6.28f, d = A[i].r * .45f * rnd(); P[np].c = off(A[i].c, cosf(a) * d, sinf(a) * d, sinf(a * 2) * d); P[np++].r = .010f + rnd() * .016f; } }
	#pragma omp parallel for
	for (int y = 0; y < 512; y++) for (int x = 0; x < N; x++) {
		float lo = (x + .5f) / N * 6.2831853f, la = (.5f - (y + .5f) / 512) * 3.14159265f; V p = {cosf(la) * cosf(lo), sinf(la), cosf(la) * sinf(lo)};
		V w = {fbm(mul(p, 5), 4), fbm(off(mul(p, 5), 31, 7, 2), 4), fbm(off(mul(p, 5), 3, 53, 19), 4)}, q = off(p, w.x * .10f, w.y * .10f, w.z * .10f); V w2 = {fbm(mul(p, 26), 3), fbm(off(mul(p, 26), 9, 7, 5), 3), fbm(off(mul(p, 26), 1, 2, 30), 3)}, g = off(q, w2.x * .022f, w2.y * .022f, w2.z * .022f);
		float big = fbm(mul(q, 2.6f), 5), net = ridge(mul(g, 21), 4), fine = ridge(mul(g, 62), 3), act = 0; for (int i = 0; i < 16; i++) { float d = (q.x - A[i].c.x) * (q.x - A[i].c.x) + (q.y - A[i].c.y) * (q.y - A[i].c.y) * 1.8f + (q.z - A[i].c.z) * (q.z - A[i].c.z); act += A[i].s * expf(-d / (A[i].r * A[i].r)); } act = 1 - expf(-act * 1.3f);
		float loops = ridge(off(mul(q, 34), w.y * 9, w.z * 9, w.x * 9), 3), fil = sst(.030f, .006f, fabsf(noise(off(mul(q, 4.2f), 40, 40, 40)))) * sst(-.05f, .12f, noise(off(mul(p, 6), 7, 7, 7))) * (1 - act);
		float h = .34f + big * .34f + (net - .55f) * .26f + (fine - .55f) * .20f + act * (.13f + .50f * loops * loops); h -= fil * .17f; for (int i = 0; i < np; i++) { float d = sqrtf((p.x - P[i].c.x) * (p.x - P[i].c.x) + (p.y - P[i].c.y) * (p.y - P[i].c.y) + (p.z - P[i].c.z) * (p.z - P[i].c.z)) + w2.x * .006f; h -= .22f * sst(P[i].r * 1.2f, P[i].r * .7f, d) + .30f * sst(P[i].r * .66f, P[i].r * .34f, d); }
		img[y][x] = cl((h - .05f) / .56f); }
	struct { float a, w, h, s, t; } L[15]; for (int i = 0; i < 15; i++) { L[i].a = (i + rnd() * .85f) / 15 * 6.2832f; L[i].w = .035f + powf(rnd(), 1.6f) * .15f; L[i].h = .10f + rnd() * .62f; L[i].s = .35f + rnd() * .65f; L[i].t = (rnd() - .5f) * 1.2f; }
	#pragma omp parallel for
	for (int y = 0; y < 128; y++) for (int x = 0; x < N; x++) {
		float a = (x + .5f) / N * 6.2831853f, h = (y + .5f) / 128; V p = {cosf(a) * 9, sinf(a) * 9, h * 3.2f}; float s = 0, tx = fbm(mul(p, 1.6f), 4), ty = fbm(off(mul(p, 1.6f), 9, 9, 9), 4);
		for (int i = 0; i < 15; i++) for (int k = -1; k < 2; k++) { float d = a - L[i].a + k * 6.2831853f; if (fabsf(d) > .5f) continue; float u = (d + tx * .035f + L[i].t * h * .10f) / L[i].w, z = (h + ty * .07f) / L[i].h, r = sqrtf(u * u + z * z), st = ridge((V){u * 1.3f + i * 7, r * 7, z * .8f + i}, 3); s += L[i].s * (expf(-powf((r - .90f) / .19f, 2)) * (.45f + 1.1f * st * st) + .42f * sst(1, .2f, r) * st) * sst(1.2f, .2f, z) * 1.25f; }
		float grass = ridge((V){cosf(a) * 60, sinf(a) * 60, h * 5}, 3); s += expf(-h / (.022f + .030f * grass)) * (.45f + .55f * grass); img[512 + y][x] = cl(s * sst(1, .72f, h)); }
	#pragma omp parallel for
	for (int y = 0; y < 128; y++) for (int x = 0; x < N; x++) { float a = (x + .5f) / N * 6.2831853f, h = (y + .5f) / 128, b = a + .10f * h * sinf(a * 3 + 1); V p = {cosf(b) * 2.2f, sinf(b) * 2.2f, h * .35f}; float s = .5f + fbm(p, 3) * .85f, r = ridge((V){cosf(b) * 11, sinf(b) * 11, h * .5f + 4}, 3), f = ridge((V){cosf(b) * 34, sinf(b) * 34, h * .6f + 9}, 2); img[640 + y][x] = cl(s * (.45f + .75f * r * r) * (.72f + .38f * f)); }
	#pragma omp parallel for
	for (int y = 0; y < 256; y++) for (int x = 0; x < N; x++) {
		float a = (x + .5f) / N * 6.2831853f, r = (y + .5f) / 256, b = a + 2.6f * logf(.35f + r); V p = {cosf(b), sinf(b), r}; float w = fbm((V){p.x * 2.4f, p.y * 2.4f, r * 7}, 4);
		float s1 = noise((V){p.x * 1.6f, p.y * 1.6f, r * 13 + w * 2.2f}), s2 = noise((V){p.x * 3.4f + 9, p.y * 3.4f, r * 34 + w * 3.5f}), s3 = noise((V){p.x * 7 + 3, p.y * 7, r * 78 + w * 5}), s4 = noise((V){p.x * 14, p.y * 14 + 5, r * 150 + w * 8}), cl2 = fbm((V){p.x * 5 + 20, p.y * 5, r * 16 + w * 3}, 4);
		float s = .50f + s1 * .42f + s2 * .40f + s3 * .32f + s4 * .22f + cl2 * .55f; img[768 + y][x] = cl(s); }
	FILE *f = fopen(v[1], "wb"); for (int y = 0; y < N; y++) for (int x = 0; x < N; x++) fputc((int)(cl(img[y][x]) * 255 + .5f), f); fclose(f); return 0; }
