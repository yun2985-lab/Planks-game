// Four puffs of powder snow, each lit from six sides: a.rgba = light from right, above, behind + how dense; b.rgb = from left, below, front. 256 x 256 each, 2 x 2.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define N 96
#define R 256
static float D[4][N][N][N], T[6][N][N][N];
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; } static float sst(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); } static float mix(float a, float b, float t) { return a + (b - a) * t; }
static unsigned hs(int x, int y, int z) { unsigned h = x * 374761393u + y * 668265263u + z * 2147483647u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static float f5(float t) { return t * t * t * (t * (t * 6 - 15) + 10); }
static float gr3(int x, int y, int z, float a, float b, float c) { unsigned h = hs(x, y, z) & 15; float u = h < 8 ? a : b, v = h < 4 ? b : (h == 12 || h == 14 ? a : c); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
static float pn(float x, float y, float z) { int X = floorf(x), Y = floorf(y), Z = floorf(z); x -= X; y -= Y; z -= Z; float u = f5(x), v = f5(y), w = f5(z); return mix(mix(mix(gr3(X, Y, Z, x, y, z), gr3(X + 1, Y, Z, x - 1, y, z), u), mix(gr3(X, Y + 1, Z, x, y - 1, z), gr3(X + 1, Y + 1, Z, x - 1, y - 1, z), u), v), mix(mix(gr3(X, Y, Z + 1, x, y, z - 1), gr3(X + 1, Y, Z + 1, x - 1, y, z - 1), u), mix(gr3(X, Y + 1, Z + 1, x, y - 1, z - 1), gr3(X + 1, Y + 1, Z + 1, x - 1, y - 1, z - 1), u), v), w); }
static float wo(float x, float y, float z) { int X = floorf(x), Y = floorf(y), Z = floorf(z); float m = 9; for (int c = -1; c < 2; c++) for (int b = -1; b < 2; b++) for (int a = -1; a < 2; a++) { unsigned h = hs(X + a, Y + b, Z + c); float dx = X + a + (h & 1023) / 1023.f - x, dy = Y + b + ((h >> 10) & 1023) / 1023.f - y, dz = Z + c + ((h >> 20) & 1023) / 1023.f - z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } return 1 - sqrtf(m); }
static float sm(float (*V)[N][N], float x, float y, float z) { x = cl(x * N - .5f, 0, N - 1.01f); y = cl(y * N - .5f, 0, N - 1.01f); z = cl(z * N - .5f, 0, N - 1.01f); int i = x, j = y, k = z; x -= i; y -= j; z -= k; return mix(mix(mix(V[k][j][i], V[k][j][i + 1], x), mix(V[k][j + 1][i], V[k][j + 1][i + 1], x), y), mix(mix(V[k + 1][j][i], V[k + 1][j][i + 1], x), mix(V[k + 1][j + 1][i], V[k + 1][j + 1][i + 1], x), y), z); }
int main(int c, char **a) { unsigned char *A = calloc(4 * R * R, 4), *B = calloc(4 * R * R, 4); for (int s = 0; s < 4; s++) {
		#pragma omp parallel for
		for (int k = 0; k < N; k++) for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = (i + .5f) / N * 2 - 1, y = (j + .5f) / N * 2 - 1, z = (k + .5f) / N * 2 - 1, o = s * 17.3f, r = sqrtf(x * x + y * y * 1.1f + z * z), n = 0, am = .5f, f = 2.1f; for (int q = 0; q < 5; q++) { n += am * pn(x * f + o, y * f + o * 2, z * f); f *= 2.05f; am *= .52f; } float w = wo(x * 2.6f + o, y * 2.6f, z * 2.6f + o) * .6f + wo(x * 5.8f, y * 5.8f + o, z * 5.8f) * .27f + wo(x * 12, y * 12 + o, z * 12) * .13f; float d = .86f - r * 1.12f + n * .62f + (w - .5f) * .95f; D[s][k][j][i] = sst(0, .42f, d) * sst(1, .82f, r); }
		const float ab = 7.5f; for (int q = 0; q < 6; q++) {
			#pragma omp parallel for
			for (int k = 0; k < N; k++) for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { static const int V[6][3] = {{1, 0, 0}, {0, 1, 0}, {0, 0, -1}, {-1, 0, 0}, {0, -1, 0}, {0, 0, 1}}; float od = 0, st = 2; float x = i, y = j, z = k; for (;;) { x += V[q][0] * st; y += V[q][1] * st; z += V[q][2] * st; if (x < 0 || y < 0 || z < 0 || x >= N || y >= N || z >= N) break; od += D[s][(int)z][(int)y][(int)x] * st * 2.f / N; } od *= ab; T[q][k][j][i] = .62f * expf(-od) + .26f * expf(-od * .32f) + .12f * expf(-od * .1f); } }
		#pragma omp parallel for
		for (int y = 0; y < R; y++) for (int x = 0; x < R; x++) { float u = (x + .5f) / R, v = 1 - (y + .5f) / R, tr = 1, L[6] = {0}; for (int k = 0; k < 120; k++) { float w = 1 - (k + .5f) / 120, d = sm(D[s], u, v, w); if (d < .002f) continue; float al = 1 - expf(-d * ab * 2.f / 120); for (int q = 0; q < 6; q++) L[q] += tr * al * sm(T[q], u, v, w); tr *= 1 - al; } float op = 1 - tr; int o = ((s / 2) * R + y) * 2 * R + (s % 2) * R + x; for (int q = 0; q < 3; q++) { A[o * 4 + q] = op > .002f ? cl(L[q] / op, 0, 1) * 255 : 128; B[o * 4 + q] = op > .002f ? cl(L[q + 3] / op, 0, 1) * 255 : 128; } A[o * 4 + 3] = cl(op, 0, 1) * 255; B[o * 4 + 3] = 255; } }
	FILE *f = fopen(a[1], "wb"); fwrite(A, 4, 4 * R * R, f); fwrite(B, 4, 4 * R * R, f); fclose(f); return 0; }
