// Procedural textures: nebula sky, two planets, brushed panel (albedo/normal/rough), rock.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef float f; typedef unsigned char u8;
static unsigned h(int x,int y,int z,int s){unsigned n=x*374761393u+y*668265263u+z*2147483647u+s*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;n*=2654435769u;return n^(n>>15);}
static f hf(int x,int y,int z,int s){return (h(x,y,z,s)&0xffffff)/16777216.f;}
static f sm(f t){return t*t*t*(t*(t*6-15)+10);}
static f mix(f a,f b,f t){return a+(b-a)*t;}
static f cl(f x){return x<0?0:x>1?1:x;}
static f ss(f a,f b,f x){f t=cl((x-a)/(b-a));return t*t*(3-2*t);}
static f no(f x,f y,f z,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);f a=sm(x-X),b=sm(y-Y),c=sm(z-Z);
 #define H(i,j,k) hf(X+i,Y+j,Z+k,s)
 return mix(mix(mix(H(0,0,0),H(1,0,0),a),mix(H(0,1,0),H(1,1,0),a),b),mix(mix(H(0,0,1),H(1,0,1),a),mix(H(0,1,1),H(1,1,1),a),b),c);}
static f fbm(f x,f y,f z,int o,int s){f v=0,a=.5,t=0;for(int i=0;i<o;i++){v+=a*no(x,y,z,s+i);t+=a;a*=.5;f nx=x*2.03f+1.7f,ny=y*2.03f+9.2f;z=z*2.03f+3.1f;x=nx;y=ny;}return v/t;}
static f ridge(f x,f y,f z,int o,int s){f v=0,a=.5,t=0;for(int i=0;i<o;i++){f n=1-fabsf(2*no(x,y,z,s+i)-1);v+=a*n*n;t+=a;a*=.5;x=x*2.1f+3.1f;y=y*2.1f+1.3f;z=z*2.1f+7.7f;}return v/t;}
static void save(const char*n,int w,int hh,u8*d){FILE*o=fopen(n,"wb");fprintf(o,"P6 %d %d 255\n",w,hh);fwrite(d,3,(size_t)w*hh,o);fclose(o);}
static u8 q(f x){return (u8)(cl(x)*255+.5f);}
static void sph(int x,int y,int w,int hh,f*p){f u=(x+.5f)/w*6.2831853f,v=(y+.5f)/hh*3.14159265f;p[0]=sinf(v)*cosf(u);p[1]=cosf(v);p[2]=sinf(v)*sinf(u);}
int main(){
 {int W=2560,HH=1280;u8*d=malloc(W*HH*3);for(int y=0;y<HH;y++)for(int x=0;x<W;x++){f p[3];sph(x,y,W,HH,p);
  f wx=fbm(p[0]*2,p[1]*2,p[2]*2,4,11)-.5f,wy=fbm(p[0]*2+5,p[1]*2,p[2]*2,4,21)-.5f;
  f X=p[0]*2.2f+wx*2.2f,Y=p[1]*2.2f+wy*2.2f,Z=p[2]*2.2f;
  f a=fbm(X,Y,Z,7,31),r=ridge(X*1.1f,Y*1.1f,Z*1.1f,6,51),dk=fbm(X*1.7f+4,Y*1.7f,Z*1.7f,6,71);
  f m=ss(.46f,.78f,a),lane=ss(.38f,.62f,dk);f fil=powf(r,3.2f)*m;
  f R=.007f+m*.17f*lane+fil*.75f*lane,G=.009f+m*.045f*lane+fil*.28f*lane,B=.022f+m*.30f*lane+fil*.62f*lane;
  f t=ss(.4f,.65f,fbm(X*.6f+9,Y*.6f,Z*.6f,4,91));R=mix(R*.35f,R*1.15f,t);G=mix(G*1.7f,G*.9f,t);
  d[(y*W+x)*3]=q(powf(R,.4545f));d[(y*W+x)*3+1]=q(powf(G,.4545f));d[(y*W+x)*3+2]=q(powf(B,.4545f));}
  // stars, size-corrected near poles
  for(int i=0;i<0;i++){f z=2*hf(i,1,0,5)-1,ph=hf(i,2,0,5)*W;int y=acosf(z)/3.14159265f*HH;f b=powf(hf(i,3,0,5),9)*1.5f+.12f;f c=hf(i,4,0,5);f rad=b>.8f?1.6f:.7f;
   for(int dy=-3;dy<=3;dy++)for(int dx=-3;dx<=3;dx++){int X=((int)ph+dx+W)%W,Y=y+dy;if(Y<0||Y>=HH)continue;f e=b*expf(-(dx*dx+dy*dy)/(rad*rad));u8*o=d+(Y*W+X)*3;
    f k[3]={mix(1,.7f,c),mix(.88f,.85f,c),mix(.75f,1,c)};for(int j=0;j<3;j++){int v=o[j]+255*e*k[j];o[j]=v>255?255:v;}}}
  save("sky.ppm",W,HH,d);free(d);}
 {int W=2048,HH=1024;u8*d=malloc(W*HH*3),*c2=malloc(W*HH*3);for(int y=0;y<HH;y++)for(int x=0;x<W;x++){f p[3];sph(x,y,W,HH,p);
  f w=fbm(p[0]*2,p[1]*2,p[2]*2,4,101)-.5f;f e=fbm(p[0]*1.9f+w,p[1]*1.9f+w,p[2]*1.9f,9,111);f land=ss(.515f,.53f,e);
  f dt=fbm(p[0]*14,p[1]*14,p[2]*14,5,131);f lat=fabsf(p[1]);
  f oc=ss(.36f,.52f,e);f R=mix(.004f,.02f,oc),G=mix(.018f,.13f,oc),B=mix(.075f,.24f,oc);
  f dry=ss(.42f,.6f,fbm(p[0]*3+7,p[1]*3,p[2]*3,5,141)-lat*.12f);f mt=ss(.6f,.7f,e+dt*.05f);
  f lr=mix(.045f,.32f,dry)*(.6f+dt*.8f),lg=mix(.085f,.21f,dry)*(.6f+dt*.8f),lb=mix(.03f,.11f,dry)*(.6f+dt*.8f);
  lr=mix(lr,.42f,mt);lg=mix(lg,.40f,mt);lb=mix(lb,.38f,mt);
  R=mix(R,lr,land);G=mix(G,lg,land);B=mix(B,lb,land);f ice=ss(.80f,.88f,lat+(dt-.5f)*.12f);R=mix(R,.8f,ice);G=mix(G,.85f,ice);B=mix(B,.9f,ice);
  f sw=fbm(p[0]*2.5f+3,p[1]*4,p[2]*2.5f,4,151)-.5f;f cc=fbm(p[0]*3.2f+sw*2.6f,p[1]*5.5f+sw*1.4f,p[2]*3.2f,9,161);f cloud=ss(.5f,.72f,cc);cloud=powf(cloud,.8f)*.95f;
  R=mix(R,.92f,cloud);G=mix(G,.94f,cloud);B=mix(B,.97f,cloud);
  u8*o=d+(y*W+x)*3;o[0]=q(powf(R,.4545f));o[1]=q(powf(G,.4545f));o[2]=q(powf(B,.4545f));u8 ro=q(mix(mix(.28f,.9f,land),1,cloud));o=c2+(y*W+x)*3;o[0]=o[1]=o[2]=ro;}
  save("ocean.ppm",W,HH,d);save("ocean_r.ppm",W,HH,c2);
  for(int y=0;y<HH;y++)for(int x=0;x<W;x++){f p[3];sph(x,y,W,HH,p);
   f w1=fbm(p[0]*3,p[1]*9,p[2]*3,5,201)-.5f,w2=fbm(p[0]*9,p[1]*26,p[2]*9,5,221)-.5f;f la=p[1]+w1*.10f+w2*.030f;
   f b=no(la*9,.5f,.5f,231)*.6f+no(la*23,.5f,.5f,241)*.3f+no(la*60,.5f,.5f,251)*.1f;f st=fbm(p[0]*5+w1*3,la*50,p[2]*5,5,261);b=b*.8f+st*.2f;
   f R=mix(.30f,.86f,ss(.2f,.8f,b)),G=mix(.13f,.62f,ss(.25f,.85f,b)),B=mix(.07f,.40f,ss(.3f,.9f,b));
   f dx=atan2f(p[2],p[0])-1.2f,dy=p[1]+.33f;f sp=ss(1,.55f,sqrtf(dx*dx*7+dy*dy*70)+w2*.5f);R=mix(R,.62f,sp);G=mix(G,.2f,sp);B=mix(B,.09f,sp);
   u8*o=d+(y*W+x)*3;o[0]=q(powf(R,.4545f));o[1]=q(powf(G,.4545f));o[2]=q(powf(B,.4545f));}
  save("gas.ppm",W,HH,d);}
 {int N=1024;f*H=calloc(N*N,4),*A=malloc(N*N*4),*Rr=malloc(N*N*4);
  // machined panels: 4x4 staggered plates, grooves, bolts, scratches (tileable)
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){int P=512;int row=y/P;int xx=(x+(row%2)*256)%N;int col=xx/P;int px=xx%P,py=y%P;int e=px;if(P-1-px<e)e=P-1-px;if(py<e)e=py;if(P-1-py<e)e=P-1-py;
   f g=ss(1,4,e);f v=H[y*N+x]=g*.9f;f var=hf(col,row,0,301);
   f br=0;for(int o=1;o<=4;o*=2){int Y=y*o;br+=(no(x*.006f*o+var*9,Y*.9f,o,311)-.5f)/o;}
   f a=.34f+var*.035f+br*.05f;f ru=.36f+var*.05f+br*.16f;
   f cx=fabsf(px-256.f)-238,cy=fabsf(py-256.f)-238;f ins=fmaxf(fabsf(px-256.f)-190,fabsf(py-256.f)-190);H[y*N+x]=v-=ss(-3,0,ins)*ss(9,6,ins)*.35f;f r=sqrtf(cx*cx+cy*cy);if(r<9){H[y*N+x]=v+ss(9,6,r)*.5f-((r<3.4f)?.45f:0);a+=.10f;ru-=.12f;}
   f u=(f)x/N*6.2831853f,w=(f)y/N*6.2831853f;f gr=fbm(cosf(u)*2+5,sinf(u)*2+cosf(w)*2,sinf(w)*2,6,331);f dirt=ss(.5f,.75f,gr);a*=mix(1,.86f,dirt);ru+=dirt*.14f;a*=mix(.35f,1,g);
   A[y*N+x]=a;Rr[y*N+x]=ru;}
  for(int i=0;i<240;i++){f x=hf(i,0,1,341)*N,y=hf(i,1,1,341)*N,an=hf(i,2,1,341)*6.28f,l=20+hf(i,3,1,341)*110;f cu=(hf(i,4,1,341)-.5f)*.02f;for(f t=0;t<l;t+=.5f){int X=((int)x%N+N)%N,Y=((int)y%N+N)%N;H[Y*N+X]-=.035f;A[Y*N+X]+=.025f;Rr[Y*N+X]-=.05f;x+=cosf(an)*.5f;y+=sinf(an)*.5f;an+=cu*.5f;}}
  u8*a=malloc(N*N*3),*n=malloc(N*N*3),*r=malloc(N*N*3);
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){int i=y*N+x;f gx=(H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N])*1.6f,gy=(H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x])*1.6f;f l=1/sqrtf(gx*gx+gy*gy+1);
   a[i*3]=q(powf(A[i]*.92f,.4545f)*.9f);a[i*3+1]=q(powf(A[i]*.95f,.4545f)*.9f);a[i*3+2]=q(powf(A[i]*1.18f,.4545f)*.9f);n[i*3]=q(-gx*l*.5f+.5f);n[i*3+1]=q(gy*l*.5f+.5f);n[i*3+2]=q(l*.5f+.5f);r[i*3]=255;r[i*3+1]=q(Rr[i]);r[i*3+2]=q(.85f);}
  save("panel.ppm",N,N,a);save("panel_n.ppm",N,N,n);save("panel_r.ppm",N,N,r);
  N=512;for(int y=0;y<N;y++)for(int x=0;x<N;x++){f u=(f)x/N*6.2831853f,w=(f)y/N*6.2831853f;H[y*N+x]=fbm(cosf(u)*3+5,sinf(u)*3+cosf(w)*3,sinf(w)*3,8,401)*1.0f+ridge(cosf(u)*2,sinf(u)*2+cosf(w)*2+9,sinf(w)*2,5,421)*.5f;}
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){int i=y*N+x;f gx=(H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N])*9,gy=(H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x])*9;f l=1/sqrtf(gx*gx+gy*gy+1);f c=.08f+.2f*ss(.45f,1.05f,H[i]);
   a[i*3]=q(powf(c*1.12f,.4545f));a[i*3+1]=q(powf(c*.98f,.4545f));a[i*3+2]=q(powf(c*.88f,.4545f));n[i*3]=q(-gx*l*.5f+.5f);n[i*3+1]=q(gy*l*.5f+.5f);n[i*3+2]=q(l*.5f+.5f);}
  save("rock.ppm",N,N,a);save("rock_n.ppm",N,N,n);}
}
