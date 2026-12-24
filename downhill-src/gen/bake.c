// Light on the mountain: slope direction, sun shadows, how open the sky is. 768 x 2600, 4 bytes per cell (nx, ns, sun, sky).
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#define NX 768
#define NZ 3400
#define CELL 2.f
static float H[NZ][NX]; static unsigned char O[NZ][NX][4];
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static float hgt(float x, float z) { x = cl(x, 0, NX - 1.001f); z = cl(z, 0, NZ - 1.001f); int i = x, j = z; float u = x - i, v = z - j; float a = H[j][i] + (H[j][i + 1] - H[j][i]) * u, b = H[j + 1][i] + (H[j + 1][i + 1] - H[j + 1][i]) * u; return a + (b - a) * v; }
int main(int c, char **v) {
	FILE *f = fopen(v[1], "rb"); if (fread(H, 4, NX * NZ, f) != NX * NZ) return 1; fclose(f); float az = atof(v[3]) * M_PI / 180, el = atof(v[4]) * M_PI / 180, sx = sinf(az), sz = cosf(az), up = tanf(el); // az: right of downhill
	#pragma omp parallel for schedule(dynamic, 8)
	for (int j = 0; j < NZ; j++) for (int i = 0; i < NX; i++) {
		int a = i > 0 ? i - 1 : i, b = i < NX - 1 ? i + 1 : i, d = j > 0 ? j - 1 : j, e = j < NZ - 1 ? j + 1 : j; float gx = (H[j][b] - H[j][a]) / ((b - a) * CELL), gz = (H[e][i] - H[d][i]) / ((e - d) * CELL), n = 1 / sqrtf(1 + gx * gx + gz * gz), h = H[j][i] + .15f, vis = 1;
		for (float t = 2; t < 900; t *= 1.045f, t += .4f) { float q = (h + t * up - hgt(i + sx * t / CELL, j + sz * t / CELL)) / t; float k = q * 22 + .5f; if (k < vis) vis = k; if (vis <= 0) break; if (h + t * up > 2650) break; }
		float sky = 0; for (int k = 0; k < 16; k++) { float A = (k + .5f) / 16 * 6.2831853f, cx = cosf(A), cz = sinf(A), m = -9; for (float t = 3; t < 260; t *= 1.42f) { float q = (hgt(i + cx * t / CELL, j + cz * t / CELL) - h) / t; if (q > m) m = q; } float loc = gx * cx + gz * cz, s = m / sqrtf(1 + m * m), s0 = loc / sqrtf(1 + loc * loc); sky += 1 - cl(s - fminf(s0, 0) * .0f, 0, 1); }
		O[j][i][0] = cl((-gx * n * .5f + .5f) * 255 + .5f, 0, 255); O[j][i][1] = cl((-gz * n * .5f + .5f) * 255 + .5f, 0, 255); O[j][i][2] = cl(vis, 0, 1) * 255 + .5f; O[j][i][3] = cl(sky / 16, 0, 1) * 255 + .5f; }
	f = fopen(v[2], "wb"); fwrite(O, 1, sizeof O, f); fclose(f); return 0; }
