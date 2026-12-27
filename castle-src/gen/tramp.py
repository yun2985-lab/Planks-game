import numpy as np,cv2
from PIL import Image
N=1024;T=3.0; a=np.fromfile('/tmp/tramp.raw',np.float32).reshape(3,N,N); h,idd,c=a; R=np.random.RandomState(3); h=h+R.normal(size=h.shape).astype(np.float32)*.00022
d=T/N; gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*d); gz=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*d); print('slope',np.percentile(np.hypot(gx,gz),[50,90,99])); lo,hi=np.percentile(h,[.2,99.8]); H=np.clip((h-lo)/(hi-lo),0,1); print('height',lo,hi)
def bl(x,s): return cv2.GaussianBlur(np.pad(x,64,mode='wrap'),(0,0),s)[64:-64,64:-64]
Image.fromarray(np.stack([np.clip(gx/1.6*.5+.5,0,1),np.clip(gz/1.6*.5+.5,0,1),H],-1).__mul__(255).round().astype(np.uint8)).save('../assets/sandn.webp',quality=82,method=6)
cav=np.clip((bl(h,9)-h)/.012,-1,1); mot=bl(R.normal(size=h.shape).astype(np.float32),38); mot/=mot.std(); mo2=bl(R.normal(size=h.shape).astype(np.float32),7); mo2/=mo2.std(); base=np.array([.640,.520,.385]); A=base*(1+.045*mot[...,None]*np.array([1,1.02,1.08])+.018*mo2[...,None])*(1-.17*np.clip(cav,0,1)+.05*np.clip(-cav,0,1))[...,None]; g=R.rand(N,N); A=A*np.where(g<.030,.50,np.where(g>.968,1.42,1+.16*(R.rand(N,N)-.5)))[...,None]
K=np.array([[0,0,0],[.80,.74,.66],[.30,.25,.21],[.62,.40,.30],[.88,.85,.80],[.45,.42,.40]]); m=idd.astype(int); A=np.where((m>0)[...,None],K[m]*(.8+.3*c[...,None]),A); A=np.clip(A,0,1); S=np.where(A<.0031308,A*12.92,1.055*A**(1/2.4)-.055); Image.fromarray((S*255).round().astype(np.uint8)).save('../assets/sandc.webp',quality=80,method=6)
l=np.clip((-gx*.6-gz*.25+.75)/np.sqrt(1+gx*gx+gz*gz),0,1.5); P=np.clip(A*l[...,None]*1.15,0,1); P=np.where(P<.0031308,P*12.92,1.055*P**(1/2.4)-.055); cv2.imwrite('/tmp/w/tramp.jpg',(P[...,::-1]*255).astype(np.uint8))
