#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
static float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static float sst(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
static float mix(float a, float b, float t) { return a + (b - a) * t; }
static unsigned hs2(int x, int y) { unsigned h = x * 374761393u + y * 668265263u + 1274126177u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static float f5(float t) { return t * t * t * (t * (t * 6 - 15) + 10); }
static float gr2(int x, int y, float a, float b) { static const float G[16][2] = {{1,0},{.9239f,.3827f},{.7071f,.7071f},{.3827f,.9239f},{0,1},{-.3827f,.9239f},{-.7071f,.7071f},{-.9239f,.3827f},{-1,0},{-.9239f,-.3827f},{-.7071f,-.7071f},{-.3827f,-.9239f},{0,-1},{.3827f,-.9239f},{.7071f,-.7071f},{.9239f,-.3827f}}; const float *g = G[hs2(x, y) & 15]; return g[0] * a + g[1] * b; }
static float noise(float x, float y) { int X = (int)floorf(x), Y = (int)floorf(y); x -= X; y -= Y; float u = f5(x), v = f5(y); return 1.45f * mix(mix(gr2(X, Y, x, y), gr2(X + 1, Y, x - 1, y), u), mix(gr2(X, Y + 1, x, y - 1), gr2(X + 1, Y + 1, x - 1, y - 1), u), v); }
static float fbm(float x, float y, int o) { float s = 0, a = .5f; for (int i = 0; i < o; i++) { s += a * noise(x, y); float t = x * 1.63f - y * 1.21f + 13.7f; y = x * 1.21f + y * 1.63f + 4.1f; x = t; a *= .5f; } return s; }
static float ridged(float x, float y, int o) { float s = 0, a = .5f, w = 1; for (int i = 0; i < o; i++) { float n = 1 - fabsf(noise(x, y)) * 1.35f; n *= n; n *= w; w = cl(n * 1.9f, 0, 1); s += n * a; float t = x * 1.63f - y * 1.21f + 31.3f; y = x * 1.21f + y * 1.63f + 7.7f; x = t; a *= .5f; } return s; }
/** what the 30 m radar heights cannot show: ribs, gullies, ledges. h: height, sl: steepness of the coarse ground */
static float finer(float x, float z, float h, float sl) { float a = sst(.38f, 1.05f, sl), q = fbm(x / 160 + 5, z / 160, 2) * 40; float d = a * ((ridged((x + q) / 330 + 3, (z - q) / 330, 6) - .46f) * 62 + (ridged(x / 85, z / 85 + 9, 4) - .46f) * 15) + (1 - a) * (fbm(x / 130 + 2, z / 130, 4) * 6.5f + fbm(x / 24, z / 24 + 7, 3) * .9f); float hh = h + d; return d + a * (2.6f * sinf(hh * .165f + 3 * noise(x / 230, z / 230)) + 1.3f * sinf(hh * .41f + 4 * noise(x / 90, z / 90 + 3))); }
