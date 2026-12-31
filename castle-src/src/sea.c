// Water that runs up a beach, and sand that gets wet, is carried off, settles and slides. The same numbers come out on every phone.
// Cells of 1/16 m, 184 across (11.5 m), 284 from the sea to the land (17.75 m). i: across, j: 1 is the farthest row at sea.
#define NX 184
#define NZ 284
#define W (NX + 2)
#define N (W * (NZ + 2))
#define D 0.0625f
#define G 9.81f
#define X __attribute__((visibility("default")))
#ifdef __wasm__
#define SQ __builtin_sqrtf
#else
#include <math.h>
#define SQ sqrtf
#endif
#define MIN(a, b) ((a) < (b) ? (a) : (b))
#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define CL(x, a, b) MIN(MAX(x, a), b)
#define A(n) static float n[N] __attribute__((aligned(16)));
A(b0) A(b) A(o) A(h) A(u) A(v) A(s) A(m) A(k) A(r) A(f) A(Z) A(e) A(P) A(Q) A(un) A(vn) A(L) A(ds) A(hit) A(tmp) A(sp) A(dr) A(ar) A(go) A(way) A(x1) A(x2)
/* b0: the beach as it was, b: sand, o: top of stones, planks, the castle (-9: nothing there), h: depth of water, u, v: speed across the borders i|i+1 and j|j+1, s: sand in the water, m: wet, k: firm, r: rough, f: foam, hit: where water strikes, sp: speed squared, dr: what slows the water (corals, tetrapods), ar: what holds the sand (pebbles, nets, roots), go: how high land can be heaped up here */
static float *const T[] = {b0, b, o, h, u, v, s, m, k, r, f, hit, sp, Z, e, P, Q, dr, ar, go, way};
static unsigned short half[N * 8];
X float *field(int i) { return T[i]; }
X unsigned short *halves(void) { return half; }
static float tide = -0.04f, in[W];
X float *shore(void) { return in; }
X void setTide(float t) { tide = t; }
/** wear: how hard the sea bites; the other numbers were found by trying (wear.test.mjs) */
static float C[12] = {1.f, 0.009f, 0.03f, 0.24f, 1.6f, 2.0f, 0.55f, 0.50f, 0.08f, 3.5f, 0.2f, 0.f}; /* the last one: how hard the ground trembles */
X void set(int i, float v) { C[i] = v; }

/** in which rows there is any water at all: where there is none nothing can flow, and half of the beach is dry most of the time */
static unsigned char wr[NZ + 2];
#define ANY(j) (wr[(j) - 1] | wr[j] | wr[(j) + 1])
/** The sea's far rows follow what comes in from outside; the rest of the step is plain shallow water that keeps its momentum. */
X void water(float dt) {
	const float c1 = dt / D, g = dt * G / D;
	for (int j = 0; j < NZ + 2; j++) { b[j * W] = b[j * W + 1]; b[j * W + NX + 1] = b[j * W + NX]; h[j * W] = h[j * W + 1]; h[j * W + NX + 1] = h[j * W + NX]; o[j * W] = o[j * W + 1]; o[j * W + NX + 1] = o[j * W + NX]; }
	for (int i = 0; i < W; i++) { b[i] = b[W + i]; o[i] = -9.f; b[(NZ + 1) * W + i] = b[NZ * W + i]; o[(NZ + 1) * W + i] = -9.f; h[(NZ + 1) * W + i] = h[NZ * W + i]; h[i] = h[W + i]; }
	for (int n = 0; n < N; n++) { Z[n] = MAX(b[n], o[n]); e[n] = Z[n] + h[n]; }
	for (int j = 0; j < NZ + 2; j++) { const float *H = h + j * W; float m = 0.f; for (int i = 0; i < W; i++) m = MAX(m, H[i]); wr[j] = m > 0.f; }
	for (int j = 1; j <= NZ; j++) { // speed across
		if (!wr[j]) { float *O = un + j * W; for (int i = 0; i < W; i++) O[i] = 0.f; continue; }
		const float *E = e + j * W, *z = Z + j * W, *H = h + j * W, *U = u + j * W, *V = v + j * W, *Px = P + j * W, *Qz = Q + j * W; float *O = un + j * W;
		for (int i = 1; i < NX; i++) { float hf = MAX(E[i], E[i + 1]) - MAX(z[i], z[i + 1]); if (hf <= 0.0006f) { O[i] = 0.f; continue; } float hb = MAX(0.5f * (H[i] + H[i + 1]), 0.004f), c = c1 / hb; float a1 = MAX(0.5f * (Px[i - 1] + Px[i]), 0.f), a2 = MAX(-0.5f * (Px[i] + Px[i + 1]), 0.f), a3 = MAX(0.5f * (Qz[i - W] + Qz[i + 1 - W]), 0.f), a4 = MAX(-0.5f * (Qz[i] + Qz[i + 1]), 0.f); float w = 0.25f * (V[i] + V[i + 1] + V[i - W] + V[i + 1 - W]), q = SQ(U[i] * U[i] + w * w), dg = 0.5f * (dr[j * W + i] + dr[j * W + i + 1]); float x = (U[i] - g * (E[i + 1] - E[i]) + c * (a1 * U[i - 1] + a2 * U[i + 1] + a3 * U[i - W] + a4 * U[i + W])) / (1.f + c * (a1 + a2 + a3 + a4) + dt * (0.011f + dg) * q / hb + dt * dg * 1.6f); O[i] = CL(x, -2.6f, 2.6f); }
		O[0] = MIN(O[1], 0.f) * 0.85f; O[NX] = MAX(O[NX - 1], 0.f) * 0.85f; O[NX + 1] = 0.f; }
	for (int j = 1; j < NZ; j++) { // speed towards the land
		if (!(wr[j] | wr[j + 1])) { float *O = vn + j * W; for (int i = 1; i <= NX; i++) O[i] = 0.f; continue; }
		const float *E = e + j * W, *z = Z + j * W, *H = h + j * W, *U = u + j * W, *V = v + j * W, *Px = P + j * W, *Qz = Q + j * W; float *O = vn + j * W;
		for (int i = 1; i <= NX; i++) { float hf = MAX(E[i], E[i + W]) - MAX(z[i], z[i + W]); if (hf <= 0.0006f) { O[i] = 0.f; continue; } float hb = MAX(0.5f * (H[i] + H[i + W]), 0.004f), c = c1 / hb; float a1 = MAX(0.5f * (Qz[i - W] + Qz[i]), 0.f), a2 = MAX(-0.5f * (Qz[i] + Qz[i + W]), 0.f), a3 = MAX(0.5f * (Px[i - 1] + Px[i - 1 + W]), 0.f), a4 = MAX(-0.5f * (Px[i] + Px[i + W]), 0.f); float w = 0.25f * (U[i] + U[i - 1] + U[i + W] + U[i - 1 + W]), q = SQ(V[i] * V[i] + w * w), dg = 0.5f * (dr[j * W + i] + dr[(j + 1) * W + i]); float x = (V[i] - g * (E[i + W] - E[i]) + c * (a1 * V[i - W] + a2 * V[i + W] + a3 * V[i - 1] + a4 * V[i + 1])) / (1.f + c * (a1 + a2 + a3 + a4) + dt * (0.011f + dg) * q / hb + dt * dg * 1.6f); O[i] = CL(x, -2.6f, 2.6f); } }
	for (int i = 0; i < W; i++) { vn[i] = vn[W + i]; vn[NZ * W + i] = 0.f; }
	for (int n = 0; n < N; n++) { u[n] = un[n]; v[n] = vn[n]; }
	for (int j = 1; j <= NZ; j++) if (!wr[j]) for (int i = 0; i <= NX; i++) P[j * W + i] = 0.f; else for (int i = 0; i <= NX; i++) { int n = j * W + i; float t = MAX(Z[n], Z[n + 1]), p = MAX(e[n] - t, 0.f), q = MAX(e[n + 1] - t, 0.f); P[n] = u[n] > 0.f ? p * u[n] : q * u[n]; }
	for (int j = 0; j <= NZ; j++) if (!(wr[j] | wr[j + 1])) for (int i = 1; i <= NX; i++) Q[j * W + i] = 0.f; else for (int i = 1; i <= NX; i++) { int n = j * W + i; float t = MAX(Z[n], Z[n + W]), p = MAX(e[n] - t, 0.f), q = MAX(e[n + W] - t, 0.f); Q[n] = v[n] > 0.f ? p * v[n] : q * v[n]; }
	for (int j = 1; j <= NZ; j++) if (!wr[j]) for (int i = 1; i <= NX; i++) L[j * W + i] = 0.f; else for (int i = 1; i <= NX; i++) { int n = j * W + i; float q = MAX(P[n], 0.f) + MAX(-P[n - 1], 0.f) + MAX(Q[n], 0.f) + MAX(-Q[n - W], 0.f); L[n] = MIN(1.f, h[n] / (c1 * q + 1e-9f)); }
	for (int j = 1; j <= NZ; j++) { L[j * W] = 1.f; L[j * W + NX + 1] = 1.f; } for (int i = 0; i < W; i++) { L[i] = 1.f; L[(NZ + 1) * W + i] = 1.f; }
	for (int j = 1; j <= NZ; j++) if (wr[j]) for (int i = 0; i <= NX; i++) { int n = j * W + i; P[n] *= P[n] > 0.f ? L[n] : L[n + 1]; }
	for (int j = 0; j <= NZ; j++) if (wr[j] | wr[j + 1]) for (int i = 1; i <= NX; i++) { int n = j * W + i; Q[n] *= Q[n] > 0.f ? L[n] : L[n + W]; }
	for (int j = 0; j < NZ + 2; j++) if (j == 0 || j > NZ || ANY(j)) for (int n = j * W; n < (j + 1) * W; n++) tmp[n] = s[n] / MAX(h[n], 0.002f); // sand goes with the water
	for (int j = 1; j <= NZ; j++) if (ANY(j)) for (int i = 1; i <= NX; i++) { int n = j * W + i; float a = P[n] * (P[n] > 0.f ? tmp[n] : tmp[n + 1]), c = P[n - 1] * (P[n - 1] > 0.f ? tmp[n - 1] : tmp[n]), d = Q[n] * (Q[n] > 0.f ? tmp[n] : tmp[n + W]), q = Q[n - W] * (Q[n - W] > 0.f ? tmp[n - W] : tmp[n]); ds[n] = c1 * (c - a + q - d); }
	for (int j = 1; j <= NZ; j++) if (ANY(j)) for (int i = 1; i <= NX; i++) { int n = j * W + i; s[n] = MAX(0.f, s[n] + ds[n]); h[n] = CL(h[n] + c1 * (P[n - 1] - P[n] + Q[n - W] - Q[n]), 0.f, 1.6f); }
	// what comes in from the open sea; what goes out there is let go
	for (int j = 1; j <= 10; j++) { float w = (11 - j) / 10.f; w *= w * 0.5f; for (int i = 1; i <= NX; i++) { int n = j * W + i; float a = in[i], d = MAX(tide + a - Z[n], 0.02f); h[n] += w * (d - h[n]); v[n] += w * (a * SQ(G / MAX(tide - Z[n], 0.05f)) - v[n]); s[n] *= 1.f - w; } }
}

/** rows in which there is water, or sand that it has left */
static unsigned char lv[NZ + 2];
#define DRY(j) (!(lv[(j) - 1] | lv[j] | lv[(j) + 1]))
static void speeds(void) { for (int j = 1; j <= NZ; j++) { float a = 0.f; for (int n = j * W + 1; n <= j * W + NX; n++) a = MAX(a, MAX(h[n], s[n])); lv[j] = a > 0.f; } lv[0] = 1; lv[NZ + 1] = 0;
	for (int j = 1; j <= NZ; j++) if (!lv[j]) for (int n = j * W + 1; n <= j * W + NX; n++) sp[n] = 0.f; else for (int i = 1; i <= NX; i++) { int n = j * W + i; float x = 0.5f * (u[n] + u[n - 1]), y = 0.5f * (v[n] + v[n - W]); sp[n] = h[n] > 0.004f ? x * x + y * y : 0.f; } }
static void foam(float dt);
/** For a beach that is only looked at: foam and spray, but no sand is moved. */
X void froth(float dt) { speeds(); foam(dt); }
/** Slower things: wetness, sand taken and left by the water, slopes that slide, foam. */
X void sand(float dt) {
	speeds();
	for (int j = 1; j <= NZ; j++) if (DRY(j)) /* dry sand only dries on */ for (int n = j * W + 1; n <= j * W + NX; n++) { float M = m[n]; M += dt * (0.22f * (0.25f * (m[n - 1] + m[n + 1] + m[n - W] + m[n + W]) - M) - MAX(M - 0.62f, 0.f) * 0.30f - MAX(M - 0.10f, 0.f) * 0.006f); tmp[n] = CL(M, 0.f, 1.f); }
	else for (int i = 1; i <= NX; i++) { int n = j * W + i;
		float wet = h[n] > 0.003f ? 1.f : 0.f, M = m[n], q = 0.25f * (m[n - 1] + m[n + 1] + m[n - W] + m[n + W]) - M; M += dt * (wet * (1.f - M) * 5.f + (1.f - wet) * (-MAX(M - 0.62f, 0.f) * 0.30f - MAX(M - 0.10f, 0.f) * 0.006f) + 0.22f * q); tmp[n] = CL(M, 0.f, 1.f);
		// water sinks into sand that is not full yet
		float a = dt * (0.0050f * (1.f - M) + 0.0032f), hole = b0[n] > tide ? b0[n] - b[n] - 0.10f : 0.f; h[n] = b[n] > tide + 0.02f || hole > 0.f ? MAX(0.f, h[n] - a - (hole > 0.f ? dt * C[8] * MIN(hole, 0.6f) : 0.f)) : h[n]; /* the deeper a hole, the faster its walls drink it empty */
		// taking and leaving
		float K = k[n], lim = 0.12f + 0.85f * K * K + 0.6f * ar[n], deep = MIN(1.f, h[n] * 40.f), E = C[0] * C[1] * MAX(0.f, sp[n] - lim) * (1.f - 0.86f * K) * (1.f - 0.92f * ar[n]) * deep, B = s[n] * 1.5f * MAX(0.f, 1.f - sp[n] * 3.2f), free = o[n] > b[n] ? 0.f : 1.f; float t = dt * free * MIN(E, 0.05f); t = MIN(t, MAX(0.f, b[n] - b0[n] + 0.40f)); float g = MIN(s[n], dt * B * free + (h[n] < 0.002f ? s[n] * free : 0.f)); b[n] += g - t; s[n] += t - g; k[n] = CL(K - t * C[4] - g * C[4] * 0.6f, 0.f, 1.f); r[n] += wet * dt * (0.10f - r[n]) * MIN(3.f, 0.5f + sp[n] * 4.f); }
	for (int j = 1; j <= NZ; j++) for (int i = 1; i <= NX; i++) m[j * W + i] = tmp[j * W + i];
	// slopes: dry sand runs, damp sand stands almost upright, soaked sand sinks into itself; water gnaws at what stands in it
	for (int n = 0; n < N; n++) { float M = m[n], a = M < 0.30f ? 0.60f + 11.f * MAX(0.f, M - 0.03f) : M < 0.70f ? 3.6f : 3.6f - 10.5f * (M - 0.70f); L[n] = (MAX(a, 0.52f) + 1.6f * k[n] * MIN(1.f, 3.4f * (1.f - M) + C[6]) + 1.5f * ar[n] + (b[n] < b0[n] + 0.03f ? C[9] : 0.f)) * D * (1.f - C[11] * (b[n] < b0[n] + 0.03f ? 0.45f : 1.f) * (1.f - 0.72f * ar[n]) * (1.f - 0.30f * k[n])); ds[n] = 0.f; tmp[n] = 0.f; } /* the old ground, which nobody has heaped up, stands more steeply: a ditch keeps its sides */
	for (int d = 0; d < 2; d++) { const int q = d ? W : 1; for (int j = 1; j <= NZ - d; j++) { const int a = j * W + 1, z = j * W + NX - 1 + d, dry = DRY(j) && DRY(j + d); float *A = un + j * W, *B = vn + j * W, *R0 = x1 + j * W, *R1 = x2 + j * W; const int o0 = j * W;
			/* what runs over every border, all of a row at once; a (from the one before it), b (to the one behind it): sand that goes from one to the other */
			if (dry) for (int n = a; n <= z; n++) { int p = n + q; float y = b[n] - b[p], u_ = y > 0.f ? y : -y, l = y > 0.f ? L[n] : L[p], e_ = MAX(0.f, u_ - l) * 0.20f, t = MIN(e_, 0.012f) * (o[n] > b[n] ? 0.f : 1.f) * (o[p] > b[p] ? 0.f : 1.f); A[n - o0] = y > 0.f ? t : -t; }
			else for (int n = a; n <= z; n++) { int p = n + q; float y = b[n] - b[p], up = y > 0.f ? 1.f : 0.f, u_ = y > 0.f ? y : -y, l = y > 0.f ? L[n] : L[p], free = (o[n] > b[n] ? 0.f : 1.f) * (o[p] > b[p] ? 0.f : 1.f), t = MIN(MAX(0.f, u_ - l) * 0.20f, 0.012f) * free;
				// the side of a wall that stands in the water
				float eL = y > 0.f ? e[p] : e[n], bL = y > 0.f ? b[p] : b[n], bH = y > 0.f ? b[n] : b[p], hL = y > 0.f ? h[p] : h[n], sL = y > 0.f ? sp[p] : sp[n], K = y > 0.f ? k[n] : k[p], aH = y > 0.f ? ar[n] : ar[p], oH = y > 0.f ? b0[n] : b0[p], c = MIN(eL, bH) - bL, w = hL > 0.006f ? MAX(0.f, c) * free : 0.f; float g = dt * w * C[0] * (C[2] + C[3] * MIN(sL, 2.f)) * (1.f - 0.86f * K) * (1.f - 0.92f * aH) * (bH < oH + 0.03f ? C[10] : 1.f); g = MIN(g, 0.008f);
				float ts = y > 0.f ? t : -t; A[n - o0] = ts + g * up; B[n - o0] = ts - g * (1.f - up); R0[n - o0] = g * (1.f - up); R1[n - o0] = g * up; }
			if (dry) { for (int n = a; n <= z; n++) ds[n] -= A[n - o0]; for (int n = a; n <= z; n++) ds[n + q] += A[n - o0]; }
			else { for (int n = a; n <= z; n++) { ds[n] -= A[n - o0]; tmp[n] += R0[n - o0]; } for (int n = a; n <= z; n++) { ds[n + q] += B[n - o0]; tmp[n + q] += R1[n - o0]; } } } }
	for (int j = 1; j <= NZ; j++) for (int i = 1; i <= NX; i++) { int n = j * W + i; b[n] = MAX(b[n] + ds[n], b0[n] - 1.15f); s[n] += tmp[n]; float a = ds[n] > 0.f ? ds[n] : -ds[n]; k[n] = MAX(0.f, k[n] - a * C[5]); r[n] = MIN(1.f, r[n] + a * 9.f * (1.f - MIN(1.f, h[n] * 60.f))); }
	foam(dt);
}
/** foam: where water runs together and breaks; it drifts, bursts, and stays a while on the wet sand */
static void foam(float dt) {
	for (int j = 1; j <= NZ; j++) if (DRY(j)) for (int n = j * W + 1; n <= j * W + NX; n++) { hit[n] = 0.f; tmp[n] = f[n]; } else for (int i = 1; i <= NX; i++) { int n = j * W + i; float c = -(u[n] - u[n - 1] + v[n] - v[n - W]) / D, gx = e[n + 1] - e[n - 1], gz = e[n + W] - e[n - W], st = (gx * gx + gz * gz) / (4.f * D * D), wall = MAX(0.f, MAX(MAX(Z[n - 1], Z[n + 1]), MAX(Z[n - W], Z[n + W])) - e[n] - 0.03f); float a = h[n] > 0.004f ? MAX(0.f, c - 1.1f) * 1.7f + MAX(0.f, st - 0.045f) * 22.f + MAX(0.f, sp[n] - 1.7f) * 0.8f + dr[n] * MAX(0.f, sp[n] - 0.10f) * 7.f : 0.f; hit[n] = h[n] > 0.02f ? MIN(1.f, wall * 5.f) * MAX(0.f, sp[n] - 0.25f) + MAX(0.f, c - 4.f) * 0.06f : 0.f; tmp[n] = MIN(1.35f, f[n] + dt * (a + hit[n] * 5.f)); }
	for (int n = 0; n < W; n++) { tmp[n] = tmp[W + n]; tmp[(NZ + 1) * W + n] = 0.f; } for (int j = 0; j < NZ + 2; j++) { tmp[j * W] = tmp[j * W + 1]; tmp[j * W + NX + 1] = tmp[j * W + NX]; }
	for (int j = 1; j <= NZ; j++) if (DRY(j)) for (int n = j * W + 1; n <= j * W + NX; n++) f[n] = MAX(0.f, tmp[n] - dt * tmp[n] * 0.85f - dt * 0.012f); else for (int i = 1; i <= NX; i++) { int n = j * W + i; float a = u[n], c = u[n - 1], d = v[n], q = v[n - W], F = tmp[n] + dt / D * ((c > 0.f ? c * tmp[n - 1] : c * tmp[n]) - (a > 0.f ? a * tmp[n] : a * tmp[n + 1]) + (q > 0.f ? q * tmp[n - W] : q * tmp[n]) - (d > 0.f ? d * tmp[n] : d * tmp[n + W])); F += h[n] > 0.03f ? 0.045f * (0.25f * (tmp[n - 1] + tmp[n + 1] + tmp[n - W] + tmp[n + W]) - tmp[n]) : 0.f; f[n] = MAX(0.f, F - dt * F * (h[n] > 0.004f ? 0.46f : 0.85f) - dt * 0.012f); }
}

/** Brushes. x, z in cells; q: how much sand (volume in cubic metres); gives back what was really used. */
X float pile(float x, float z, float R, float q, float top) { int i0 = MAX(1, (int)(x - R)), i1 = MIN(NX, (int)(x + R) + 1), j0 = MAX(13, (int)(z - R)), j1 = MIN(NZ, (int)(z + R) + 1); float S = 0.f, U = 0.f; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float d = ((i - x) * (i - x) + (j - z) * (j - z)) / (R * R), w = d < 1.f && o[n] < b[n] ? (1.f - d) * (1.f - d) : 0.f; w *= CL((b0[n] + top - b[n]) * 9.f, 0.f, 1.f); tmp[n] = w; S += w; } if (S < 0.6f) return 0.f; q /= S * D * D; q = MIN(q, 0.05f); for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float a = q * tmp[n], w = MIN(1.f, a * 26.f); if (a <= 0.f) continue; b[n] += a; m[n] += w * ((h[n] > 0.01f ? 0.92f : 0.44f) - m[n]); k[n] += w * (C[7] - k[n]); r[n] += w * (1.f - r[n]); U += a; } return U * D * D; }
/** Sand that is poured into the sea becomes ground: the old beach itself rises and lifts all that lies on it. q: how much higher at most, fall: how much lower the ground may be at the rim, back: how much farther it reaches towards the land; gives back how much sand it was. */
X float fill(float x, float z, float R, float q, float fall, float back) { int i0 = MAX(1, (int)(x - R)), i1 = MIN(NX, (int)(x + R) + 1), j0 = MAX(40, (int)(z - R)), j1 = MIN(NZ, (int)(z + R * back) + 1); float U = 0.f; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float dz = j > z ? (j - z) / back : j - z, d = ((i - x) * (i - x) + dz * dz) / (R * R); if (d >= 1.f) continue; float e = MAX(0.f, d - 0.20f) * 1.25f, a = MIN(q * MIN(1.f, 2.2f * (1.f - d)), go[n] - fall * e * (2.f - e) - b0[n]); if (a <= 0.f) continue; float w = MIN(1.f, a * 30.f), low = b0[n] - b[n]; b0[n] += a; b[n] += a + (low > 0.f ? MIN(low, 1.5f * a) : 0.f); h[n] = MAX(0.f, h[n] - a); k[n] += w * (0.66f - k[n]); m[n] += w * ((b[n] > tide + 0.05f ? 0.37f : 0.80f) - m[n]); r[n] += w * (0.62f - r[n]); U += a; } return U * D * D; }
X float dig(float x, float z, float R, float q, float deep) { int i0 = MAX(1, (int)(x - R)), i1 = MIN(NX, (int)(x + R) + 1), j0 = MAX(13, (int)(z - R)), j1 = MIN(NZ, (int)(z + R) + 1); float S = 0.f, U = 0.f; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float d = ((i - x) * (i - x) + (j - z) * (j - z)) / (R * R), w = d < 1.f && o[n] < b[n] ? (1.f - d) * (1.f - d) : 0.f; w *= CL((b[n] - b0[n] + deep) * 9.f, 0.f, 1.f); tmp[n] = w; S += w; } if (S < 0.6f) return 0.f; q /= S * D * D; q = MIN(q, 0.05f); for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float a = q * tmp[n], w = MIN(1.f, a * 20.f); if (a <= 0.f) continue; b[n] -= a; k[n] += w * (0.50f - k[n]); m[n] = MAX(m[n], MIN(0.60f, m[n] + a * 2.2f)); r[n] += w * (1.f - r[n]); U += a; } return U * D * D; }
/** Takes water away (cubic metres) and draws what is round about towards the middle, turning; gives back how much it was. */
X float suck(float x, float z, float R, float q, float turn) { int i0 = MAX(2, (int)(x - R)), i1 = MIN(NX - 1, (int)(x + R) + 1), j0 = MAX(12, (int)(z - R)), j1 = MIN(NZ - 1, (int)(z + R) + 1); float S = 0.f, U = 0.f; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float d = ((i - x) * (i - x) + (j - z) * (j - z)) / (R * R), w = d < 1.f ? (1.f - d) * MIN(h[n], 0.25f) : 0.f; tmp[n] = w; S += w; } if (S < 1e-5f) return 0.f; q /= S * D * D; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float a = MIN(h[n] * 0.5f, q * tmp[n]), k = tmp[n] * 0.30f, dx = (x - i) / R, dz = (z - j) / R; if (a <= 0.f) continue; h[n] -= a; s[n] *= 0.98f; U += a; u[n] = CL(u[n] + k * (dx - turn * dz), -2.6f, 2.6f); v[n] = CL(v[n] + k * (dz + turn * dx), -2.6f, 2.6f); } return U * D * D; }
/** Time makes a wall hard: firmness goes towards `to`, standing free of water also dries it. */
X void cure(float x, float z, float R, float q, float to) { int i0 = MAX(1, (int)(x - R)), i1 = MIN(NX, (int)(x + R) + 1), j0 = MAX(13, (int)(z - R)), j1 = MIN(NZ, (int)(z + R) + 1); for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float d = ((i - x) * (i - x) + (j - z) * (j - z)) / (R * R); if (d >= 1.f || o[n] > b[n]) continue; float w = MIN(1.f, 1.6f * (1.f - d)) * q; k[n] += w * MAX(0.f, to - k[n]); if (h[n] < 0.003f) m[n] += w * (0.46f - m[n]); } }
/** Rain: the sand gets wet and soft; pebbles, nets and roots still hold it. k: how hard it rains */
X void rain(float dt, float K) { for (int j = 13; j <= NZ; j++) for (int i = 1; i <= NX; i++) { int n = j * W + i; m[n] += dt * K * 0.34f * MAX(0.f, 0.90f - m[n]); k[n] -= dt * K * 0.040f * MAX(0.f, k[n] - 0.22f) * (1.f - 0.8f * ar[n]) * 2.f; r[n] -= dt * K * 0.10f * r[n]; if (b[n] > b0[n] + 0.12f && o[n] < b[n]) b[n] -= dt * K * 0.011f * (1.f - 0.85f * ar[n]) * (1.f - 0.55f * k[n]); if (b[n] > tide + 0.02f && o[n] < b[n]) h[n] += dt * K * 0.0035f; } }
/** Patting makes sand firm and smooth. */
X float pat(float x, float z, float R, float q) { int i0 = MAX(1, (int)(x - R)), i1 = MIN(NX, (int)(x + R) + 1), j0 = MAX(13, (int)(z - R)), j1 = MIN(NZ, (int)(z + R) + 1); float U = 0.f; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; tmp[n] = 0.25f * (b[n - 1] + b[n + 1] + b[n - W] + b[n + W]); } for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { int n = j * W + i; float d = ((i - x) * (i - x) + (j - z) * (j - z)) / (R * R); if (d >= 1.f || o[n] > b[n]) continue; float w = (1.f - d) * q, a = w * (1.f - k[n]) * (h[n] > 0.03f ? 0.3f : 1.f); k[n] += a; U += a; b[n] += MIN(1.f, w * 1.5f) * 0.35f * (tmp[n] - b[n]) - a * 0.05f * MAX(0.f, b[n] - b0[n]); m[n] += w * (0.50f - m[n]) * 0.5f; r[n] -= r[n] * MIN(1.f, w * 1.6f); } return U; }

/** The way of those who come out of the sea, on a grid twice as coarse: way[0..] how far it is from every place to the castle, way[GN..] what each place costs to walk over. Whole numbers only.
    What stands in the way (walls, things) can be broken through, but that costs as much as a long way round: so they go round as long as there is a gap somewhere. */
#define GX (NX / 2)
#define GZ (NZ / 2)
#define GN (GX * GZ)
static int goal[1200]; X int *goals(void) { return goal; }
static unsigned heap[GN * 9]; static int hn;
static void put(unsigned v) { int i = hn++; while (i > 0) { int p = (i - 1) >> 1; if (heap[p] <= v) break; heap[i] = heap[p]; i = p; } heap[i] = v; }
static unsigned get(void) { unsigned r = heap[0], v = heap[--hn]; int i = 0; for (;;) { int c = 2 * i + 1; if (c >= hn) break; if (c + 1 < hn && heap[c + 1] < heap[c]) c++; if (heap[c] >= v) break; heap[i] = heap[c]; i = c; } heap[i] = v; return r; }
/** m: how many goals (pairs in goal: the place, what it costs to begin there), edge: so many places at either side are shut, steep: from this height on sand is a wall */
X void ways(int m, int edge, float steep) {
	static int K[GN], F[GN]; static const int DX[8] = {1, -1, 0, 0, 1, 1, -1, -1}, DZ[8] = {0, 0, 1, -1, 1, -1, 1, -1};
	for (int z = 0; z < GZ; z++) for (int x = 0; x < GX; x++) { int c = z * GX + x, k = 10, things = 0; float hi = -9.f, lo = 0.f, wet = 0.f; for (int q = 0; q < 4; q++) { int n = (2 * z + 1 + (q >> 1)) * W + 2 * x + 1 + (q & 1); float y = b[n] - b0[n]; hi = MAX(hi, y); lo += 0.25f * y; wet += 0.25f * h[n]; if (o[n] > b[n] + 0.05f) things++; }
		if (things) k = things > 1 ? 2700 : 1400; else if (hi > steep) k = 210 + (int)(1280.f * MIN(hi, 1.1f)); else if (lo < -0.10f) k = 10 + (int)(60.f * MIN(-lo, 0.45f)); if (wet > 0.08f) k += 3; if (x < edge || x >= GX - edge) k = 60000; K[c] = k; F[c] = (1 << 18) - 1; }
	hn = 0; for (int i = 0; i < m; i++) { int c = goal[2 * i], f = goal[2 * i + 1]; if (c < 0 || c >= GN || f >= F[c]) continue; if (K[c] >= 100 && K[c] < 60000) K[c] = 20; F[c] = f; put((unsigned)f << 14 | c); }
	while (hn > 0) { unsigned e = get(); int c = e & 16383, f = e >> 14; if (f > F[c]) continue; int x = c % GX, z = c / GX; for (int q = 0; q < 8; q++) { int u = x + DX[q], v = z + DZ[q], d = v * GX + u; if (u < 0 || v < 0 || u >= GX || v >= GZ || K[d] >= 60000) continue; if (q > 3 && K[c] < 100 && K[d] < 100 && (K[z * GX + u] >= 100 || K[v * GX + x] >= 100)) continue; int g = f + (K[c] + K[d]) * (q > 3 ? 7 : 5) / 10; if (g < F[d] && g < (1 << 18) - 1) { F[d] = g; put((unsigned)g << 14 | d); } } }
	for (int c = 0; c < GN; c++) { way[c] = (float)F[c]; way[GN + c] = (float)K[c]; }
}

static unsigned bits(float x) { union { float f; unsigned u; } a; a.f = x; return a.u; }
static unsigned short hf(float x) { unsigned a = bits(x), sg = (a >> 16) & 0x8000u; int ex = (int)((a >> 23) & 255) - 112; unsigned mn = (a >> 13) & 0x3ffu; if (ex <= 0) return sg; if (ex > 30) return sg | 0x7bffu; return sg | (ex << 10) | mn; }
/** For the pictures: two maps of four numbers each, half as long. */
X void pack(void) { for (int j = 0; j < NZ; j++) for (int i = 0; i < NX; i++) { int n = (j + 1) * W + i + 1, q = (j * NX + i) * 4; half[q] = hf(b[n]); float mud = h[n] > 0.006f ? s[n] / h[n] - 0.016f : 0.f; /* wet, and above 1: sand in the water, eight times as much. How firm the sand is stays known beneath it */ half[q + 1] = hf(mud > 0.f ? m[n] + 8.f * MIN(mud * 0.8f, 0.06f) : m[n]); half[q + 2] = hf(k[n]); half[q + 3] = hf(r[n]); q += NX * NZ * 4; half[q] = hf(h[n]); half[q + 1] = hf(0.5f * (u[n] + u[n - 1])); half[q + 2] = hf(0.5f * (v[n] + v[n - W])); half[q + 3] = hf(f[n]); } }
/** One number for the whole state, to see whether two phones have the same sea. */
X unsigned sum(void) { unsigned a = 2166136261u; for (int q = 1; q < 11; q++) { const float *p = T[q]; for (int n = 0; n < N; n += 3) a = (a ^ bits(p[n])) * 16777619u; } return a; }
