// The ground near the landing: real radar heights made finer, with the game's own mountain set into them.
// near real8.f32 real2.f32 height.f32 ext.f32 w0_h.f32     8 m grid 3072 x 3072 from -12288; 2 m grid 768 x 960 from (-768,-1760); the strip 768 x 2600 from (-768,-160)
#include "noise.h"
#define N 3072
#define EX 768
#define EZ 960
static float A[N][N], B[EZ][EX], S[2600][EX], W[N][N];
static float smp(const float *p, int nx, int nz, float u, float v) { u = cl(u, 0, nx - 1.001f); v = cl(v, 0, nz - 1.001f); int i = u, j = v; u -= i; v -= j; const float *q = p + (size_t)j * nx + i; return mix(mix(q[0], q[1], u), mix(q[nx], q[nx + 1], u), v); }
static void rain(float *H, int nx, int nz, float c, int drops, int seed, const float *wt, float power) { srand(seed);
	for (int n = 0; n < drops; n++) { float px = (rand() / (float)RAND_MAX) * (nx - 4) + 1.5f, pz = (rand() / (float)RAND_MAX) * (nz - 4) + 1.5f, dx = 0, dz = 0, v = 1, water = 1, sed = 0;
		for (int k = 0; k < 60; k++) { int i = px, j = pz; if (i < 1 || j < 1 || i > nx - 3 || j > nz - 3) break; float u = px - i, q = pz - j, *r = H + (size_t)j * nx + i, a = r[0], b = r[1], d = r[nx], e = r[nx + 1], gx = ((b - a) * (1 - q) + (e - d) * q) / c, gz = ((d - a) * (1 - u) + (e - b) * u) / c, h = mix(mix(a, b, u), mix(d, e, u), q);
			dx = dx * .1f - gx; dz = dz * .1f - gz; float l = sqrtf(dx * dx + dz * dz); if (l < 1e-5f) break; dx /= l; dz /= l; float x = px + dx, z = pz + dz; if (x < 1 || z < 1 || x > nx - 3 || z > nz - 3) break; float dh = smp(H, nx, nz, x, z) - h, cap = fmaxf(-dh / c, .02f) * v * water * power * c, w = wt ? wt[(size_t)j * nx + i] : 1;
			if (sed > cap || dh > 0) { float t = (dh > 0 ? fminf(dh, sed) : (sed - cap) * .25f); sed -= t; t *= w; r[0] += t * (1 - u) * (1 - q); r[1] += t * u * (1 - q); r[nx] += t * (1 - u) * q; r[nx + 1] += t * u * q; }
			else { float t = fminf((cap - sed) * .26f, -dh) * w; sed += t; r[0] -= t * (1 - u) * (1 - q); r[1] -= t * u * (1 - q); r[nx] -= t * (1 - u) * q; r[nx + 1] -= t * u * q; }
			v = sqrtf(fmaxf(0, v * v - dh / c * 1.6f)); if (v > 6) v = 6; water *= .985f; px = x; pz = z; } } }
/** Snow fills the small hollows wherever it can lie. */
static void snowfill(float *H, int nx, int nz, float c, const float *wt) { float *T = malloc(sizeof(float) * nx * nz); for (int it = 0; it < 4; it++) { memcpy(T, H, sizeof(float) * nx * nz);
	#pragma omp parallel for
	for (int j = 1; j < nz - 1; j++) for (int i = 1; i < nx - 1; i++) { const float *r = T + (size_t)j * nx + i; float gx = (r[1] - r[-1]) / (2 * c), gz = (r[nx] - r[-nx]) / (2 * c), sl = sqrtf(gx * gx + gz * gz), m = (r[1] + r[-1] + r[nx] + r[-nx]) * .15f + (r[nx + 1] + r[nx - 1] + r[1 - nx] + r[-1 - nx]) * .1f, w = sst(1.3f, .65f, sl) * .8f * (wt ? wt[(size_t)j * nx + i] > 0 : 1); H[(size_t)j * nx + i] = mix(r[0], m, w); } } free(T); }
static void rd(const char *f, void *p, size_t n) { FILE *F = fopen(f, "rb"); if (!F || fread(p, 4, n, F) != n) { printf("cannot read %s\n", f); exit(1); } fclose(F); }
static void wr(const char *f, const void *p, size_t n) { FILE *F = fopen(f, "wb"); fwrite(p, 4, n, F); fclose(F); }
int main(int c, char **a) {
	rd(a[1], A, (size_t)N * N); rd(a[2], B, EX * EZ); rd(a[3], S, 2600 * EX);
	// ---- the piece behind the summit, 2 m: real ground that runs into the first row of the strip
	static float R[EZ][EX], K[EZ][EX];
	#pragma omp parallel for
	for (int j = 0; j < EZ; j++) for (int i = 0; i < EX; i++) { float x = -768 + i * 2, z = -1760 + j * 2; int i0 = i > 6 ? i - 6 : 0, i1 = i < EX - 7 ? i + 6 : EX - 1, j0 = j > 6 ? j - 6 : 0, j1 = j < EZ - 7 ? j + 6 : EZ - 1; float gx = (B[j][i1] - B[j][i0]) / ((i1 - i0) * 2), gz = (B[j1][i] - B[j0][i]) / ((j1 - j0) * 2), sl = sqrtf(gx * gx + gz * gz), h = B[j][i]; h += finer(x, z, h, sl);
		// towards the summit: the ridge of the strip carried on backwards, slowly rising
		float back = fminf(0, z + 160), jj = cl(-z * .5f - 80, 0, 2599), wx = cl(i + sst(0, 260, -back) * (46 * noise(x / 210 + 3, z / 210) + 20 * noise(x / 80, z / 80 + 5) + (i - 400) * .10f), 0, EX - 1), first = smp(S[0], EX, 2600, wx, fminf(80, -back * .25f) * .35f) - back * .035f + (ridged(x / 150 + 11, z / 150, 5) - .45f) * 24 * sst(0, 160, -back) * sst(120, 420, fabsf(x)); (void)jj; float ou = sst(430, 610, fabsf(x)), t = sst(mix(-190, -158, ou) + 60 * noise(x / 200, 3) * (1 - ou), mix(-640, -330, ou) + 120 * noise(x / 300, 9) * (1 - .6f * ou), z); R[j][i] = mix(first, h, t); K[j][i] = sst(-164, -330, z) * (.35f + .65f * sst(60, 260, fabsf(x - 40))); if (z >= -160) R[j][i] = S[(int)((z + 160) / 2)][i]; }
	rain(R[0], EX, EZ, 2, 70000, 11, K[0], 1.5f); snowfill(R[0], EX, 800, 2, K[0]);
	for (int it = 0; it < 5; it++) for (int j = 1; j < 799; j++) for (int i = 1; i < EX - 1; i++) { float m = (R[j][i - 1] + R[j][i + 1] + R[j - 1][i] + R[j + 1][i]) * .25f - R[j][i]; if (fabsf(m) > 1.5f) R[j][i] += m * .35f; }
	for (int j = 800; j < EZ; j++) memcpy(R[j], S[j - 800], sizeof S[0]);
	wr(a[4], R, EX * EZ);
	// ---- everything around, 8 m
	#pragma omp parallel for
	for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = -12288 + (i + .5f) * 8, z = -12288 + (j + .5f) * 8; int i0 = i > 2 ? i - 2 : 0, i1 = i < N - 3 ? i + 2 : N - 1, j0 = j > 2 ? j - 2 : 0, j1 = j < N - 3 ? j + 2 : N - 1; float gx = (A[j][i1] - A[j][i0]) / ((i1 - i0) * 8), gz = (A[j1][i] - A[j0][i]) / ((j1 - j0) * 8), h = A[j][i]; h += finer(x, z, h, sqrtf(gx * gx + gz * gz));
		// no real shoulder may stand close beside the course: there the sea of clouds lies
		float dx = fmaxf(0, fabsf(x) - 768), dz = z < -160 ? -160 - z : z > 5040 ? z - 5040 : 0, d = sqrtf(dx * dx + dz * dz), near_ = sst(4600, 2300, sqrtf(x * x + fmaxf(0, z) * fmaxf(0, z))) * sst(-1150, -250, z); h = mix(h, fminf(h, 620 + 70 * noise(x / 400, z / 400)), near_);
		float inside = z >= -160 && z <= 5040 && fabsf(x) <= 768 ? 1 : 0, g; if (z < -160 && z > -1758 && fabsf(x) <= 768) h = smp(R[0], EX, EZ, (cl(x, -766, 766) + 768) / 2, (z + 1760) / 2); if (z < -160 && z > -1760 && fabsf(x) > 768) { float e = smp(R[0], EX, EZ, (cl(x, -766, 766) + 768) / 2, (z + 1760) / 2) + (ridged(x / 240 + 5, z / 240, 4) - .45f) * 60 * sst(0, 200, d), far = fabsf(x) - 768; h = mix(e, h, sst(0, 620, far)); } if (inside) g = smp(S[0], EX, 2600, (x + 768) / 2, (z + 160) / 2); else { float px = cl(x, -766, 766), pz = cl(z, -160, 5038); g = smp(S[0], EX, 2600, (px + 768) / 2, (pz + 160) / 2); if (z > -160) h = mix(fminf(g, 760), h, sst(0, 900, d)); g = h; } W[j][i] = inside ? g : h; }
	rain(W[0], N, N, 8, 900000, 5, NULL, 1.0f); snowfill(W[0], N, N, 8, NULL);
	for (int it = 0; it < 3; it++) for (int j = 1; j < N - 1; j++) for (int i = 1; i < N - 1; i++) { float m = (W[j][i - 1] + W[j][i + 1] + W[j - 1][i] + W[j + 1][i]) * .25f - W[j][i]; if (fabsf(m) > 7) W[j][i] += m * .3f; }
	#pragma omp parallel for
	for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = -12288 + (i + .5f) * 8, z = -12288 + (j + .5f) * 8; if (fabsf(x) > 764 || z < -1756 || z > 5036) continue; float m = 0; for (int q = 0; q < 4; q++) for (int p = 0; p < 4; p++) { float X = x + (p - 1.5f) * 2, Z = z + (q - 1.5f) * 2; m += Z < -160 ? smp(R[0], EX, EZ, (X + 768) / 2, (Z + 1760) / 2) : smp(S[0], EX, 2600, (X + 768) / 2, (Z + 160) / 2); } m /= 16; float e = sst(0, 80, fminf(764 - fabsf(x), fminf(z + 1756, 5036 - z))); W[j][i] = mix(W[j][i], m, e); }
	wr(a[5], W, (size_t)N * N); printf("done\n"); return 0; }
