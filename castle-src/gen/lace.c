// Foam: a net of white threads round holes of many sizes; bubbles; the net of light under water. All repeat.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 1024
#define M (N - 1)
static unsigned s = 777; static float R(void) { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return (s & 0xffffff) / 16777216.f; }
static float v[N * N], bu[N * N], ca[N * N], hh[N * N], g[64 * 64 * 4];
static float vn(float x, float y, int p, int o) { int i = floorf(x), j = floorf(y); float a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); i = ((i % p) + p) % p; j = ((j % p) + p) % p; int k = (i + 1) % p, l = (j + 1) % p; float *G = g + (o & 3) * 4096; return (G[j * 64 + i] * (1 - a) + G[j * 64 + k] * a) * (1 - b) + (G[l * 64 + i] * (1 - a) + G[l * 64 + k] * a) * b; }
static float px[4][160 * 160], py[4][160 * 160], pw[4][160 * 160];
static void cells(int o, int n) { for (int i = 0; i < n * n; i++) { px[o][i] = R(); py[o][i] = R(); pw[o][i] = R(); } }
/* distance to the next border between cells, in cell widths; f1: to the middle */
static float worley(int o, int n, float x, float y, float *f1, float *who) { x *= n; y *= n; int I = floorf(x), J = floorf(y); float a = 9, b = 9; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { int u = ((I + i) % n + n) % n, w = ((J + j) % n + n) % n, k = w * n + u; float dx = I + i + px[o][k] - x, dy = J + j + py[o][k] - y, d = sqrtf(dx * dx + dy * dy) - .30f * pw[o][k]; if (d < a) { b = a; a = d; *who = pw[o][k]; } else if (d < b) b = d; } *f1 = a; return b - a; }
int main(void) { for (int i = 0; i < 64 * 64 * 4; i++) g[i] = R(); int S[3] = {9, 21, 47}; for (int i = 0; i < 3; i++) cells(i, S[i]); cells(3, 120);
	for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = i / (float)N, y = j / (float)N, wx = (vn(x * 6, y * 6, 6, 0) - .5f) * .080f + (vn(x * 17, y * 17, 17, 1) - .5f) * .030f + (vn(x * 41, y * 41, 41, 0) - .5f) * .010f, wy = (vn(x * 6, y * 6, 6, 2) - .5f) * .080f + (vn(x * 17, y * 17, 17, 3) - .5f) * .030f + (vn(x * 41, y * 41, 41, 2) - .5f) * .010f, f, w; float X = x + wx + 1, Y = y + wy + 1; float a = worley(0, S[0], X, Y, &f, &w) * (.75f + .5f * w), b = worley(1, S[1], X, Y, &f, &w) * (.7f + .7f * w), c = worley(2, S[2], X, Y, &f, &w) * (.7f + .8f * w); float t = .55f + .9f * vn(x * 9 + 3, y * 9, 9, 1); a = a / t; b = b / t; c = c / t; float q = fminf(a * .95f, fminf(b * .85f + .20f, c * .75f + .42f)); v[j * N + i] = q; float e = worley(3, 120, X, Y, &f, &w); bu[j * N + i] = fmaxf(0, 1 - f * 1.5f) * (.5f + .5f * w) + .0f * e; }
	/* light through a wavy surface */
	for (int k = 0; k < 90; k++) { int a = (int)(R() * 27) - 13, b = (int)(R() * 27) - 13; float q = sqrtf(a * a + b * b); if (q < 3 || q > 13) { k--; continue; } float p = R() * 6.2832f, A = powf(q, -1.6f); for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) hh[j * N + i] += A * sinf(6.2832f * (a * i + b * j) / (float)N + p); }
	float sd = 0; for (int i = 0; i < N * N; i++) sd += hh[i] * hh[i]; sd = sqrtf(sd / N / N); const int Q = 3; for (int j = 0; j < N * Q; j++) for (int i = 0; i < N * Q; i++) { float x = i / (float)Q, y = j / (float)Q; int I = x, J = y; float a = x - I, b = y - J;
#define H(p, q) hh[((q) & M) * N + ((p) & M)]
		float gx = ((H(I + 1, J) - H(I - 1, J)) * (1 - a) + (H(I + 2, J) - H(I, J)) * a) * (1 - b) + ((H(I + 1, J + 1) - H(I - 1, J + 1)) * (1 - a) + (H(I + 2, J + 1) - H(I, J + 1)) * a) * b, gy = ((H(I, J + 1) - H(I, J - 1)) * (1 - a) + (H(I + 1, J + 1) - H(I + 1, J - 1)) * a) * (1 - b) + ((H(I, J + 2) - H(I, J)) * (1 - a) + (H(I + 1, J + 2) - H(I + 1, J)) * a) * b; float k = 560.f / sd; float X = x - gx * k, Y = y - gy * k; int U = floorf(X), W = floorf(Y); a = X - U; b = Y - W; ca[(W & M) * N + (U & M)] += (1 - a) * (1 - b); ca[(W & M) * N + ((U + 1) & M)] += a * (1 - b); ca[((W + 1) & M) * N + (U & M)] += (1 - a) * b; ca[((W + 1) & M) * N + ((U + 1) & M)] += a * b; }
	for (int i = 0; i < N * N; i++) ca[i] /= Q * Q; FILE *f = fopen("/tmp/lace.raw", "wb"); fwrite(v, 4, N * N, f); fwrite(bu, 4, N * N, f); fwrite(ca, 4, N * N, f); fclose(f); return 0; }
