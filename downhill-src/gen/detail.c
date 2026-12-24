// Seamless close-up textures, 512 x 512 each, side by side: rock | snow | grass. r: tone, g b: slope of the surface.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define N 512
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; } static float sst(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); } static float mix(float a, float b, float t) { return a + (b - a) * t; }
static unsigned hs(int x, int y) { unsigned h = x * 374761393u + y * 668265263u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static float gr(int x, int y, float a, float b) { float t = (hs(x, y) & 1023) / 1023.f * 6.2831853f; return cosf(t) * a + sinf(t) * b; } static float f5(float t) { return t * t * t * (t * (t * 6 - 15) + 10); }
#define M(a, p) (((a) % (p) + (p)) % (p))
static float pn(float x, float y, int px, int py, int s) { int X = floorf(x), Y = floorf(y); x -= X; y -= Y; float u = f5(x), v = f5(y); int a = M(X, px) + s * 977, b = M(X + 1, px) + s * 977, c = M(Y, py), d = M(Y + 1, py); return 1.45f * mix(mix(gr(a, c, x, y), gr(b, c, x - 1, y), u), mix(gr(a, d, x, y - 1), gr(b, d, x - 1, y - 1), u), v); }
static float fb(float u, float v, int fx, int fy, int o, int s) { float r = 0, a = .5f; for (int i = 0; i < o; i++) { r += a * pn(u * fx, v * fy, fx, fy, s + i); fx *= 2; fy *= 2; a *= .5f; } return r; }
static float rg(float u, float v, int fx, int fy, int o, int s) { float r = 0, a = .5f; for (int i = 0; i < o; i++) { float n = 1 - fabsf(pn(u * fx, v * fy, fx, fy, s + i)) * 1.5f; r += a * n * fabsf(n); fx *= 2; fy *= 2; a *= .5f; } return r; }
static float wo(float u, float v, int f, int s, float *id) { u *= f; v *= f; int X = floorf(u), Y = floorf(v); float a = 9, b = 9; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { unsigned h = hs(M(X + i, f) + s * 131, M(Y + j, f)); float dx = X + i + (h & 1023) / 1023.f - u, dy = Y + j + ((h >> 10) & 1023) / 1023.f - v, d = sqrtf(dx * dx + dy * dy); if (d < a) { b = a; a = d; if (id) *id = (h >> 20) / 4096.f; } else if (d < b) b = d; } return b - a; }
static float H[3][N][N], T[3][N][N];
int main(int c, char **a) {
	for (int y = 0; y < N; y++) for (int x = 0; x < N; x++) { float u = (x + .5f) / N, v = (y + .5f) / N, id = 0, id2 = 0, wu = u + .035f * fb(u, v, 5, 5, 4, 3), wv = v + .035f * fb(u, v, 5, 5, 4, 9);
		float cr = wo(wu, wv, 4, 1, &id), c2 = wo(wu + .22f * wv, wv, 9, 2, &id2), st = rg(wu + .10f * wv, wv + .30f * wu, 3, 7, 6, 20), n = fb(u, v, 6, 6, 7, 40), big = rg(wu, wv, 3, 3, 6, 60), k1 = sst(.05f, .30f, fb(u, v, 5, 5, 3, 80)), k2 = sst(.0f, .3f, fb(u, v, 7, 7, 3, 84)), h = .95f * big + .62f * st + .50f * n + .34f * (id - .5f) + .20f * (id2 - .5f) - .34f * k1 * sst(.05f, 0, cr) - .16f * k2 * sst(.07f, 0, c2);
		H[0][y][x] = h * 30; T[0][y][x] = cl(.44f + .42f * (big - .42f) + .34f * n + .16f * (id - .5f) + .12f * (id2 - .5f) - .25f * k1 * sst(.06f, 0, cr) + .22f * (st - .35f) + .12f * fb(u, v, 70, 70, 2, 70), 0, 1);
		float w = v + .03f * fb(u, v, 3, 3, 3, 90), rip = rg(u + .05f * fb(u, v, 4, 4, 2, 91), w, 3, 11, 4, 95), so = fb(u, v, 5, 7, 5, 99), gn = fb(u, v, 96, 96, 2, 104); H[1][y][x] = 11.f * rip * rip + 9 * so + .75f * gn; T[1][y][x] = cl(.62f + .34f * so + .24f * (rip - .4f) + .10f * gn, 0, 1);
		float tu = fb(u, v, 22, 22, 4, 120), bl = rg(u + .02f * tu, v, 90, 46, 3, 130), pa = fb(u, v, 4, 4, 5, 140); H[2][y][x] = 5 * bl + 9 * tu; T[2][y][x] = cl(.46f + .30f * (bl - .35f) + .42f * tu + .28f * pa, 0, 1); }
	FILE *f = fopen(a[1], "wb"); for (int y = 0; y < N; y++) for (int k = 0; k < 3; k++) for (int x = 0; x < N; x++) { float gx = (H[k][y][(x + 1) % N] - H[k][y][(x + N - 1) % N]) * .5f, gy = (H[k][(y + 1) % N][x] - H[k][(y + N - 1) % N][x]) * .5f; fputc(T[k][y][x] * 255 + .5f, f); fputc(cl(gx * 60 + 128, 0, 255), f); fputc(cl(gy * 60 + 128, 0, 255), f); } fclose(f); return 0; }
