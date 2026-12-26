// Sand carried by the wind, grain packet by grain packet (after Werner 1995): packets hop downwind, rest more easily on sand, always in the lee, and slide when it gets too steep. Edges join, so the piece repeats.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#define N 256
#define M (N-1)
static int16_t h[N][N]; static uint64_t s=88172645463325252ull;
static inline uint64_t rn(void){ s^=s<<13; s^=s>>7; s^=s<<17; return s; }
static inline double rf(void){ return (rn()>>11)*(1.0/9007199254740992.0); }
#define REP 5
// is the place in the wind shadow (15 degrees) of something upwind? packets are 1/8 m high, cells 1 m wide
static inline int lee(int y,int x,int dx,int dy){ int h0=h[y][x]; for(int d=1;d<70;d++){ int q=h[(y-dy*d)&M][(x-dx*d)&M]-h0; if(q>d*2.144) return 1; if(d>8&&q<-40) {} } return 0; }
static const int nx[8]={1,-1,0,0,1,1,-1,-1}, ny[8]={0,0,1,-1,1,-1,1,-1};
static void settle(int y,int x){ for(int k=0;k<60;k++){ int b=-1; double m=REP; int o=rn()&7; for(int i=0;i<8;i++){ int j=(i+o)&7; double d=(h[y][x]-h[(y+ny[j])&M][(x+nx[j])&M])/(j<4?1.0:1.41421); if(d>m){ m=d; b=j; } } if(b<0) break; y=(y+ny[b])&M; x=(x+nx[b])&M; } h[y][x]++; }
static void take(int y,int x){ for(int k=0;k<60;k++){ int b=-1; double m=REP; int o=rn()&7; for(int i=0;i<8;i++){ int j=(i+o)&7; double d=(h[(y+ny[j])&M][(x+nx[j])&M]-h[y][x])/(j<4?1.0:1.41421); if(d>m){ m=d; b=j; } } if(b<0) break; y=(y+ny[b])&M; x=(x+nx[b])&M; } h[y][x]--; }
int main(int c,char**v){ int sweeps=c>1?atoi(v[1]):600, mean=c>2?atoi(v[2]):56; double turn=c>3?atof(v[3]):0.22; for(int y=0;y<N;y++) for(int x=0;x<N;x++) h[y][x]=mean+(int)(rf()*7)-3;
 for(int t=0;t<sweeps;t++){ int side=(t/18)%5; int dy0=side==1?1:side==3?-1:0; for(int i=0;i<N*N;i++){ int y=rn()&M, x=(rn()>>9)&M; if(h[y][x]<=0) continue; int dy=rf()<turn?dy0:0; if(lee(y,x,1,0)) continue; take(y,x); int yy=y, xx=x; for(int k=0;k<40;k++){ xx=(xx+5)&M; yy=(yy+dy*3)&M; if(lee(yy,xx,1,0)||rf()<(h[yy][xx]>0?0.6:0.4)) break; } settle(yy,xx); } if(t%100==0){ int lo=9999,hi=0; for(int y=0;y<N;y++) for(int x=0;x<N;x++){ if(h[y][x]<lo) lo=h[y][x]; if(h[y][x]>hi) hi=h[y][x]; } fprintf(stderr,"%d: %.1f .. %.1f m\n",t,lo/8.,hi/8.); } }
 fwrite(h,2,N*N,stdout); }
