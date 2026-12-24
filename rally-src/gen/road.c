// Where the low sun falls on the road and its banks, seen through every single tree. Kept in road space: along the road (0.5 m) and across it (fine in the middle).
// road rawdir -> road.u8: 7504 rows x 128 columns
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define NX 384
#define NZ 1024
#define C 4.f
#define X0 (-768.f)
#define Z0 (-2048.f)
#define PI 3.14159265f
#define COLS 128
static float G[NZ][NX], P[4096][8]; static int N; typedef struct { float x, z, h, y; int k; } Tree; static Tree T[90000]; static int nt; static unsigned char *AL[6];
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; } static float sst(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); } static float mix(float a, float b, float t) { return a + (b - a) * t; }
static float hb(float x, float z) { x = (x - X0) / C; z = (z - Z0) / C; int i = floorf(x), j = floorf(z); float f = x - i, g = z - j, X[4] = {(1 - f) * (1 - f) * (1 - f) / 6, (3 * f * f * f - 6 * f * f + 4) / 6, (-3 * f * f * f + 3 * f * f + 3 * f + 1) / 6, f * f * f / 6}, Y[4] = {(1 - g) * (1 - g) * (1 - g) / 6, (3 * g * g * g - 6 * g * g + 4) / 6, (-3 * g * g * g + 3 * g * g + 3 * g + 1) / 6, g * g * g / 6}, h = 0; for (int b = 0; b < 4; b++) { int J = j + b - 1; J = J < 0 ? 0 : J >= NZ ? NZ - 1 : J; float s = 0; for (int a = 0; a < 4; a++) { int I = i + a - 1; I = I < 0 ? 0 : I >= NX ? NX - 1 : I; s += G[J][I] * X[a]; } h += s * Y[b]; } return h; }
static float hash(int i, int k) { unsigned h = i * 374761393u + k * 668265263u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; h ^= h >> 16; return (h & 65535) / 65535.f; }
static float vn(float x, int k) { float i = floorf(x), f = x - i; f = f * f * (3 - 2 * f); return mix(hash((int)i, k), hash((int)i + 1, k), f); }
static float row(float u, int c) { u = cl(u / 2, 0, N - 1.001f); int k = u; return mix(P[k][c], P[k + 1][c], u - k); }
static float cross_(float u, float d) { int s = d > 0; float t = fabsf(d), n = .5f * vn(u / 21, s) + .27f * vn(u / 6.3f, s + 2) + .23f * vn(u / 1.7f, s + 4), w = 4.7f + 1.5f * fminf(1, fabsf(row(u, 4)) * 45), c = w + 1.25f + .55f * n, am = 1 - .5f * sst(40, 70, row(u, s ? 6 : 5)), h = (.42f + .62f * n) * am, y; if (t < c) { float a = sst(w - .35f, c, t); y = mix(-.12f + .05f * t * t / (w * w), h, a); } else y = mix(h, .26f, sst(c, c + 3.2f, t)); return y * (1 - sst(18, 26, t)); }
int main(int c, char **a) {
	char fn[256]; const char *dir = a[1]; sprintf(fn, "%s/path.f32", dir); FILE *f = fopen(fn, "rb"); N = fread(P, 32, 4096, f); fclose(f); sprintf(fn, "%s/grid.f32", dir); f = fopen(fn, "rb"); if (fread(G, 4, NX * NZ, f) != NX * NZ) return 1; fclose(f);
	sprintf(fn, "%s/trees.bin", dir); f = fopen(fn, "rb"); unsigned char q[6]; while (fread(q, 6, 1, f) == 1) { Tree *t = T + nt++; t->x = (q[0] | q[1] << 8) / 16.f + X0; t->z = (q[2] | q[3] << 8) / 16.f + Z0; t->h = q[4] / 10.f; t->k = q[5] & 7; t->y = hb(t->x, t->z); } fclose(f);
	for (int k = 0; k < 6; k++) { sprintf(fn, "%s/t%d.rgba", dir, k); f = fopen(fn, "rb"); unsigned char *b = malloc(512 * 1024 * 4); if (fread(b, 4, 512 * 1024, f) != 512 * 1024) return 1; fclose(f); AL[k] = malloc(128 * 256); for (int y = 0; y < 256; y++) for (int x = 0; x < 128; x++) { int s = 0; for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) s += b[((y * 4 + j) * 512 + x * 4 + i) * 4 + 3]; AL[k][y * 128 + x] = s / 16; } free(b); }
	const float az = -50 * PI / 180, el = 16 * PI / 180, sx = sinf(az), sz = -cosf(az); int rows = N * 4; unsigned char *O = malloc(rows * COLS); double sum = 0;
	#pragma omp parallel for schedule(dynamic, 4) reduction(+ : sum)
	for (int b = 0; b < rows / 8; b++) { static __thread int L[20000]; int n = 0; float um = b * 4 + 2, cx = row(um, 0), cz = row(um, 1); for (int k = 0; k < nt; k++) { float dx = T[k].x - cx, dz = T[k].z - cz, al = dx * sx + dz * sz, pe = dx * -sz + dz * sx; if (al > -40 && al < 125 && fabsf(pe) < 38) L[n++] = k; }
		for (int r = b * 8; r < b * 8 + 8; r++) { float u = r * .5f + .25f, px = row(u, 0), pz = row(u, 1), he = row(u, 3), fx = sinf(he), fz = -cosf(he); for (int i = 0; i < COLS; i++) { float s = (i + .5f) / COLS * 2 - 1, d = 6 * sinhf(2.2455f * s), x = px - fz * d, z = pz + fx * d, y = hb(x, z) + cross_(u, d) + .06f, land = 1, te = tanf(el); float su = (sx * fx + sz * fz), sd = sx * -fz + sz * fx;
			for (float t = .35f; t < 9; t += .35f) { float g = hb(x + sx * t, z + sz * t) + cross_(u + su * t, d + sd * t), v = .5f + (y + t * te - g) / (t * .02f + .05f); if (v < land) land = v; } for (float t = 9; t < 900 && land > 0; t *= 1.035f) { float X = x + sx * t, Z = z + sz * t; if (X < X0 + 9 || Z < Z0 + 9 || X > X0 + NX * C - 9 || Z > Z0 + NZ * C - 9) break; float v = .5f + (y + t * te - hb(X, Z)) / (t * .02f + .05f); if (v < land) land = v; } land = cl(land, 0, 1); float v = 0;
			if (land > 0) for (int m = 0; m < 9; m++) { float A = m * 2.4f, R = sqrtf((m + .5f) / 9) * .0085f, da = cosf(A) * R, tt = tanf(el + sinf(A) * R), v1 = 1; for (int k = 0; k < n && v1 > .01f; k++) { Tree *t = T + L[k]; float dx = t->x - x, dz = t->z - z, al = dx * sx + dz * sz; float pe = dx * -sz + dz * sx + da * al, Hq = t->h / .955f; { float rr = sqrtf(al * al + pe * pe) / (t->h * .19f); if (rr < 1) v1 *= sst(.45f, 1, rr); } if (al < .2f) continue; if (fabsf(pe) > Hq * .25f) continue; float yy = (y + al * tt - t->y) / Hq + .015f; if (yy > 1 || yy < 0) continue; int q = (.5f - pe / (Hq * .5f)) * 128, w = (1 - yy) * 256; q = q < 0 ? 0 : q > 127 ? 127 : q; w = w < 0 ? 0 : w > 255 ? 255 : w; v1 *= 1 - AL[t->k][w * 128 + q] / 255.f; } v += v1 / 9; }
			O[r * COLS + i] = cl(v * land, 0, 1) * 255 + .5f; if (fabsf(d) < 5) sum += v * land; } } }
	// how much of the sky is open: rays through the forest, every 2 m along the road
	unsigned char *Q = malloc(rows / 4 * COLS);
	#pragma omp parallel for schedule(dynamic, 4)
	for (int r = 0; r < rows / 4; r++) { static __thread int L[20000]; int n = 0; float u = r * 2 + 1, px = row(u, 0), pz = row(u, 1), he = row(u, 3), fx = sinf(he), fz = -cosf(he); for (int k = 0; k < nt; k++) if (fabsf(T[k].x - px) < 62 && fabsf(T[k].z - pz) < 62) L[n++] = k;
		for (int i = 0; i < COLS; i++) { float s = (i + .5f) / COLS * 2 - 1, d = 6 * sinhf(2.2455f * s), x = px - fz * d, z = pz + fx * d, y = hb(x, z) + cross_(u, d), op = 0, near_ = 1; for (int k = 0; k < n; k++) { Tree *t = T + L[k]; float rr = hypotf(t->x - x, t->z - z) / (t->h * .17f + .5f); near_ *= 1 - .72f * expf(-rr * rr * 1.4f); }
			for (int m = 0; m < 40; m++) { float A = m * 2.39996f + (r * 7 + i * 3) * .13f, se = (m + .5f) / 40, sn = sqrtf(se), te = sn / sqrtf(1 - se), dx = cosf(A), dz = sinf(A), v = 1; for (int k = 0; k < n && v > .02f; k++) { Tree *t = T + L[k]; float ex = t->x - x, ez = t->z - z, al = ex * dx + ez * dz; if (al < 0) continue; float pe = fabsf(ex * dz - ez * dx), R = t->h * .17f, yy = (y + al * te - t->y) / t->h; if (yy > 1 || pe > R) continue; if (pe < R * (1 - yy) * .95f) v *= .22f; } op += v / 40; }
			Q[r * COLS + i] = cl(op * near_, 0, 1) * 255 + .5f; } }
	sprintf(fn, "%s/open.u8", dir); f = fopen(fn, "wb"); fwrite(Q, 1, rows / 4 * COLS, f); fclose(f);
	sprintf(fn, "%s/road.u8", dir); f = fopen(fn, "wb"); fwrite(O, 1, rows * COLS, f); fclose(f); printf("%d trees, %d rows, light on the road %.2f\n", nt, rows, sum / rows / COLS); return 0; }
