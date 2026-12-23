// Oiled walnut boards: growth rings cut lengthwise, fibres, pores, bevelled joints. Tileable.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef float f; typedef unsigned char u8;
static unsigned h(int x,int y,int z,int s){unsigned n=x*374761393u+y*668265263u+z*2147483647u+s*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;n*=2654435769u;return n^(n>>15);}
static f hf(int x,int y,int z,int s){return (h(x,y,z,s)&0xffffff)/16777216.f;}
static f sm(f t){return t*t*(3-2*t);} static f mix(f a,f b,f t){return a+(b-a)*t;} static f cl(f x){return x<0?0:x>1?1:x;} static f ss(f a,f b,f x){return sm(cl((x-a)/(b-a)));}
static f no(f x,f y,f z,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);f a=sm(x-X),b=sm(y-Y),c=sm(z-Z);
#define H(i,j,k) hf(X+i,Y+j,Z+k,s)
 return mix(mix(mix(H(0,0,0),H(1,0,0),a),mix(H(0,1,0),H(1,1,0),a),b),mix(mix(H(0,0,1),H(1,0,1),a),mix(H(0,1,1),H(1,1,1),a),b),c);}
static f noY(f x,f y,int per,int s){int X=floorf(x),Y=floorf(y);f a=sm(x-X),b=sm(y-Y);
#define P(i,j) hf(X+i,((Y+j)%per+per)%per,0,s)
 return mix(mix(P(0,0),P(1,0),a),mix(P(0,1),P(1,1),a),b);}
static void save(const char*n,int w,int hh,u8*d){FILE*o=fopen(n,"wb");fprintf(o,"P6 %d %d 255\n",w,hh);fwrite(d,3,(size_t)w*hh,o);fclose(o);}
static u8 q(f x){return (u8)(cl(x)*255+.5f);} static f g(f x){return powf(x<0?0:x,.4545f);}
int main(){int W=1536,HH=3072,PW=384;f*H=malloc(W*HH*4);u8*A=malloc(W*HH*3),*N=malloc(W*HH*3),*R=malloc(W*HH*3);f*rr=malloc(W*HH*4);
 for(int y=0;y<HH;y++)for(int x=0;x<W;x++){int p=x/PW;int joint=(int)(hf(p,1,0,7)*HH);int yy=(y-joint+HH)%HH;int brd=p*3+(yy>HH*(.42f+.2f*hf(p,2,0,7)));f jy=HH*(.42f+.2f*hf(p,2,0,7));
  f X=(x%PW+.5f)/PW-.5f,Y=(f)y/HH*8;f cx=(hf(brd,3,0,7)-.5f)*1.1f,dep=.10f+hf(brd,4,0,7)*.55f,den=15+hf(brd,5,0,7)*9;
  f wx=(noY(X*.7f+brd*5,Y*.5f,4,11)-.5f)*.50f+(noY(X*2+brd*3,Y,8,12)-.5f)*.10f,wz=(noY(X*.5f+brd*7,Y*.5f,4,13)-.5f)*.60f+(noY(X*1.5f+brd,Y*2,16,15)-.5f)*.03f;
  f dx=X-cx+wx,dz=dep+wz;f r=sqrtf(dx*dx+dz*dz)*den+(noY(X*26+brd,Y*3,24,14)-.5f)*.16f;f ring=floorf(r),fr=r-ring;f str=.35f+.65f*hf((int)ring,brd,0,17);
  f late=powf(fr,2.6f)*str*ss(1,.93f,fr);f fib=noY(X*170+brd*9,Y*7,56,21)*.6f+noY(X*340,Y*19,152,22)*.4f;f broad=noY(X*3+brd*4,Y*1,8,23);
  int cxp=(x%PW)/2,cyp=(y+(int)(hf(cxp,brd,1,31)*70))/44;f pore=0;if(hf(cxp,cyp%70,brd,32)<.13f*(1.25f-late)){f t=((y+(int)(hf(cxp,brd,1,31)*70))%44)/44.f;pore=ss(0,.15f,t)*ss(1,.8f,t)*(.5f+.5f*hf(cxp,cyp%70,brd,33));}
  f v=cl(.30f+late*.75f+(fib-.5f)*.42f+(broad-.5f)*.30f);f tone=.82f+.38f*hf(brd,6,0,7);f red=hf(brd,8,0,7);
  f c0=mix(.335f,.105f,v)*tone,c1=mix(.190f,.050f,v)*tone*mix(1.04f,.94f,red),c2=mix(.100f,.026f,v)*tone*mix(1.08f,.86f,red);f pk=1-pore*.42f;c0*=pk;c1*=pk;c2*=pk;
  int px=x%PW,e=px<PW-1-px?px:PW-1-px;int ey=(int)fminf(fminf(yy,HH-yy),fabsf(yy-jy));if(ey<e)e=ey;f ed=ss(0,5,e);f gap=ss(3,1,e);
  c0*=mix(1,.12f,gap);c1*=mix(1,.10f,gap);c2*=mix(1,.09f,gap);
  int i=y*W+x;H[i]=ed*2.2f-late*.10f+(fib-.5f)*.16f-pore*.55f+(noY(X*1.6f+brd,Y*2,16,41)-.5f)*2.5f;A[i*3]=q(g(c0));A[i*3+1]=q(g(c1));A[i*3+2]=q(g(c2));f sc=noY(x*.012f,y*.02f*1.041667f,64,51);
  rr[i]=.34f+pore*.35f+(fib-.5f)*.12f+gap*.4f+(sc-.5f)*.16f;}
 for(int y=0;y<HH;y++)for(int x=0;x<W;x++){int i=y*W+x;f gx=(H[y*W+(x+1)%W]-H[y*W+(x+W-1)%W])*.5f,gy=(H[((y+1)%HH)*W+x]-H[((y+HH-1)%HH)*W+x])*.5f,l=1/sqrtf(gx*gx+gy*gy+1);N[i*3]=q(-gx*l*.5f+.5f);N[i*3+1]=q(gy*l*.5f+.5f);N[i*3+2]=q(l*.5f+.5f);R[i*3]=255;R[i*3+1]=q(rr[i]);R[i*3+2]=0;}
 save("wood.ppm",W,HH,A);save("wood_n.ppm",W,HH,N);save("wood_r.ppm",W,HH,R);}
