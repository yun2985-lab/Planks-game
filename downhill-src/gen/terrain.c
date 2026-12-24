// The mountain: a 1536 x 5200 m strip from the summit down to the finish. x: sideways, s: down the course. 2 m grid.
// ridge line -> bowl -> canyon -> open slope (above a sea of clouds) -> forest -> meadow -> flat finish. Rain is simulated to carve gullies.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define NX 768
#define NZ 2600
#define CELL 2.f
#define S0 (-160.f)
#define PI 3.14159265f
static float H[NZ][NX], W[NZ][NX], B[NZ][NX]; static float Y[NZ], C[NZ], HW[NZ];
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static float sst(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
static float mix(float a, float b, float t) { return a + (b - a) * t; }
static unsigned hs(int x, int y) { unsigned h = x * 374761393u + y * 668265263u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static float gr(int x, int y, float a, float b) { float t = (hs(x, y) & 1023) / 1023.f * 2 * PI; return cosf(t) * a + sinf(t) * b; }
static float f5(float t) { return t * t * t * (t * (t * 6 - 15) + 10); }
static float noise(float x, float y) { int X = floorf(x), Y_ = floorf(y); x -= X; y -= Y_; float u = f5(x), v = f5(y); return 1.45f * mix(mix(gr(X, Y_, x, y), gr(X + 1, Y_, x - 1, y), u), mix(gr(X, Y_ + 1, x, y - 1), gr(X + 1, Y_ + 1, x - 1, y - 1), u), v); }
static float fbm(float x, float y, int o) { float s = 0, a = .5f; for (int i = 0; i < o; i++) { s += a * noise(x, y); float t = x * 1.63f - y * 1.21f + 13.7f; y = x * 1.21f + y * 1.63f + 4.1f; x = t; a *= .5f; } return s; }
static float ridged(float x, float y, int o) { float s = 0, a = .5f, w = 1; for (int i = 0; i < o; i++) { float n = 1 - fabsf(noise(x, y)) * 1.35f; n *= n; n *= w; w = cl(n * 1.9f, 0, 1); s += n * a; float t = x * 1.63f - y * 1.21f + 31.3f; y = x * 1.21f + y * 1.63f + 7.7f; x = t; a *= .5f; } return s; }
// smooth interpolation through control points
typedef struct { float s, v; } K; static float key(const K *k, int n, float s) { if (s <= k[0].s) return k[0].v; for (int i = 1; i < n; i++) if (s < k[i].s) { float t = (s - k[i - 1].s) / (k[i].s - k[i - 1].s); t = t * t * (3 - 2 * t); return mix(k[i - 1].v, k[i].v, t); } return k[n - 1].v; }
#define KEY(a, s) key(a, sizeof(a) / sizeof(K), s)
static const K slope[] = {{0, 5}, {50, 9}, {120, 35}, {420, 35}, {620, 27}, {900, 27}, {1000, 31}, {1240, 30}, {1330, 20}, {1500, 19}, {1620, 29}, {1950, 27}, {2150, 21}, {2600, 23}, {2800, 17}, {3300, 18}, {3500, 13}, {3900, 14}, {4100, 8}, {4350, 3}, {4480, .6f}};
static const K width[] = {{0, 16}, {120, 24}, {420, 70}, {720, 66}, {930, 30}, {1010, 22}, {1190, 22}, {1290, 50}, {1420, 110}, {1650, 100}, {1950, 74}, {2300, 60}, {2700, 72}, {3050, 52}, {3400, 80}, {3900, 96}, {4300, 120}, {4600, 140}};
static const K wall[] = {{0, -38}, {140, -36}, {330, 6}, {480, 30}, {820, 33}, {940, 66}, {1200, 70}, {1300, 26}, {1450, 16}, {1700, 22}, {2100, 29}, {3000, 30}, {3400, 24}, {3900, 17}, {4400, 13}};
static const K high[] = {{0, 240}, {330, 60}, {520, 190}, {900, 210}, {1200, 230}, {1350, 130}, {1500, 110}, {1800, 170}, {2300, 260}, {3300, 300}, {4000, 240}, {4600, 190}};
static float hgt(float x, float z) { x = cl(x, 0, NX - 1.001f); z = cl(z, 0, NZ - 1.001f); int i = x, j = z; float u = x - i, v = z - j; return mix(mix(H[j][i], H[j][i + 1], u), mix(H[j + 1][i], H[j + 1][i + 1], u), v); }
int main(int argc, char **argv) {
	const char *out = argv[1]; float y = 0; char fn[256];
	for (int j = 0; j < NZ; j++) { float s = S0 + j * CELL, r = sst(60, 420, s) * (1 - sst(4150, 4500, s)); C[j] = r * (96 * sinf(2 * PI * s / 1720 + 2.6f) + 26 * sinf(2 * PI * s / 610 + 1.2f) + 9 * sinf(2 * PI * s / 257)); HW[j] = KEY(width, s); Y[j] = y; y -= tanf(KEY(slope, s) * PI / 180) * CELL; }
	float end = Y[NZ - 1]; for (int j = 0; j < NZ; j++) Y[j] -= end;
	// kickers: natural lips you fly off. place, height
	const float kick[][2] = {{560, 2.6f}, {820, 3.4f}, {1455, 6.5f}, {1770, 3.2f}, {2230, 3.6f}, {2660, 4.8f}, {3010, 3.2f}, {3420, 4.6f}, {3760, 4.2f}};
	#pragma omp parallel for schedule(dynamic, 16)
	for (int j = 0; j < NZ; j++) for (int i = 0; i < NX; i++) {
		float s = S0 + j * CELL, x = (i - NX / 2) * CELL, wob = fbm(x / 70 + 9, s / 70, 3) * 14, d = x - C[j], w = HW[j] + wob * sst(5, 60, HW[j]), a = fabsf(d), u = a / w, e = a - w, ph = KEY(wall, s) * PI / 180, R = KEY(high, s), h = Y[j];
		h += .040f * w * fminf(u * u, 1.4f) * sst(200, 480, s);
		if (e > 0) { float soft = mix(74, 5, sst(.62f, 1.0f, ph)), r = tanf(ph) * (e - soft * (1 - expf(-e / soft))); h += r > 0 ? R * (1 - expf(-r / R)) : r * (.45f + .55f * expf(-e / 260)); }
		float cany = sst(.75f, 1.1f, ph), far = sst(mix(30, 0, cany), mix(400, 200, cany), e), near = sst(mix(-45, -4, cany), mix(190, 40, cany), e), sharp = ridged(x / 460 + 3.1f, s / 460 + 1.7f, 7), mid = ridged(x / 150 + 11, s / 150, 6);
		h += far * (sharp - .36f) * mix(230, 170, sst(1300, 2400, s)) * mix(1, .5f, sst(3000, 4300, s)) + near * (mid - .40f) * mix(40, 28, sst(1300, 2400, s)) * mix(1, .4f, sst(3300, 4300, s)) * (s < 200 ? .5f : 1);
		if (cany > 0) { float c = cany * sst(-1, 10, e) * (1 - sst(60, 120, e)); h += c * ((ridged(x / 38, s / 60 + 5, 4) - .45f) * 17 + 5 * sinf(h * .42f + fbm(x / 40, s / 40, 3) * 9)); }  // ledges in the canyon
		float run = 1 - sst(-10, 150, e), calm = sst(150, 330, s) * (1 - sst(4150, 4330, s)); { float q = fbm(x / 120 + 7, s / 260, 2) * 60, open = 1 - .75f * cany; h += run * calm * (1.35f * sinf(s * 2 * PI / 118 + d * .016f + 2.6f * fbm(x / 160, s / 210, 2)) + open * (4.6f * (ridged((x + q) / 74 + 40, s / 330, 3) - .45f) + 5.5f * fbm(x / 96 + 40, s / 120, 3)) + .8f * fbm(x / 22, s / 22 + 80, 3)); }
		for (int k = 0; k < 9; k++) { float q = s - kick[k][0] - 11 * fbm(x / 60 + k * 7, k * 3.3f, 2) * 2 - fabsf(d) * .12f; if (q > -46 && q < 16) h += run * kick[k][1] * (q < 0 ? powf((q + 46) / 46, 2.1f) : 1 - sst(0, 15, q)) * sst(1.25f, .55f, u + .25f * noise(x / 21 + k, k)); }
		{ float top = 1 - sst(1150, 1650, s), ed = sst(300, 740, fabsf(x - C[j] * .6f)); if (top > 0) { float lim = mix(h, 640 + 130 * (mid - .4f) + 60 * sharp, ed); h = mix(h, fminf(h, lim), top); } float shore = 4690 + 190 * sst(160, 700, fabsf(x + 60)) + 70 * fbm(x / 150 + 2, 3.3f, 4), lake = sst(shore - 150, shore + 60, s); h = mix(h, -9, lake * lake * (3 - 2 * lake)); }
		H[j][i] = h; W[j][i] = (.028f + .97f * sst(-10, 190, e)) * (1 - .6f * cany * (1 - sst(30, 80, e))) * sst(-150, 60, s + 60); B[j][i] = Y[j]; }
	// ---------- rain: droplets run down, pick up and drop material
	srand(5); static float hx[NZ][NX]; memcpy(hx, H, sizeof H); int drops = argc > 2 ? atoi(argv[2]) : 900000;
	for (int n = 0; n < drops; n++) {
		float px = (rand() / (float)RAND_MAX) * (NX - 3) + 1, pz = (rand() / (float)RAND_MAX) * (NZ - 3) + 1, dx = 0, dz = 0, v = 1, water = 1, sed = 0;
		for (int k = 0; k < 64; k++) { int i = px, j = pz; if (i < 1 || j < 1 || i > NX - 3 || j > NZ - 3) break; float u = px - i, q = pz - j, h00 = H[j][i], h10 = H[j][i + 1], h01 = H[j + 1][i], h11 = H[j + 1][i + 1], gx = (h10 - h00) * (1 - q) + (h11 - h01) * q, gz = (h01 - h00) * (1 - u) + (h11 - h10) * u, h = mix(mix(h00, h10, u), mix(h01, h11, u), q);
			dx = dx * .12f - gx * .88f; dz = dz * .12f - gz * .88f; float l = sqrtf(dx * dx + dz * dz); if (l < 1e-5f) break; dx /= l; dz /= l; float nx = px + dx, nz = pz + dz; if (nx < 1 || nz < 1 || nx > NX - 3 || nz > NZ - 3) break; float dh = hgt(nx, nz) - h, cap = fmaxf(-dh / CELL, .02f) * v * water * 2.6f, w = W[j][i];
			if (sed > cap || dh > 0) { float dep = dh > 0 ? fminf(dh, sed) : (sed - cap) * .25f; sed -= dep; dep *= mix(.25f, 1, w); H[j][i] += dep * (1 - u) * (1 - q); H[j][i + 1] += dep * u * (1 - q); H[j + 1][i] += dep * (1 - u) * q; H[j + 1][i + 1] += dep * u * q; }
			else { float er = fminf((cap - sed) * .26f, -dh) * w; sed += er; for (int b = -1; b <= 2; b++) for (int a = -1; a <= 2; a++) { static const float g[4] = {.09f, .41f, .41f, .09f}; H[j + b][i + a] -= er * g[a + 1] * g[b + 1]; } }
			v = sqrtf(fmaxf(0, v * v - dh * .8f)); if (v > 6) v = 6; water *= .985f; px = nx; pz = nz; } }
	// slopes too steep for loose ground slide, except cliffs
	for (int it = 0; it < 6; it++) for (int j = 1; j < NZ - 1; j++) for (int i = 1; i < NX - 1; i++) { float m = 0; m = (H[j][i - 1] + H[j][i + 1] + H[j - 1][i] + H[j + 1][i]) * .25f - H[j][i]; float k = fabsf(m); if (k > 1.6f) H[j][i] += m * .35f; else if (W[j][i] < .5f) H[j][i] += m * .5f; }
	sprintf(fn, "%s/height.f32", out); FILE *f = fopen(fn, "wb"); fwrite(H, 4, NX * NZ, f); fclose(f);
	sprintf(fn, "%s/course.f32", out); f = fopen(fn, "wb"); fwrite(Y, 4, NZ, f); fwrite(C, 4, NZ, f); fwrite(HW, 4, NZ, f); fclose(f);
	printf("drop %.0f m, start %.0f\n", Y[80], Y[80]); for (int j = 80; j < NZ; j += 250) printf("s %.0f y %.0f c %.0f w %.0f\n", S0 + j * CELL, Y[j], C[j], HW[j]);
	return 0; }
