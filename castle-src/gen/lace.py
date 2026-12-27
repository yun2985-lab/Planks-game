import numpy as np, cv2
from PIL import Image
N=1024; v,b,c=np.fromfile('/tmp/lace.raw',np.float32).reshape(3,N,N); print('lace',np.percentile(v,[1,10,50,90,99]),'bub',np.percentile(b,[10,50,90]),'caus',np.percentile(c,[1,50,90,99]))
v=cv2.GaussianBlur(np.pad(v,64,mode='wrap'),(0,0),2.6)[64:-64,64:-64]*.8+.2*v; q=np.sort(v.ravel()); r=np.searchsorted(q,v)/v.size # evenly spread, so that a share x of foam covers a share x of the place
def bl(x,s): return cv2.GaussianBlur(np.pad(x,64,mode='wrap'),(0,0),s)[64:-64,64:-64]
c=bl(c,1.1); C=np.clip(c/6.,0,1)**.5
o=np.stack([r,np.clip(bl(b,.8),0,1),C],-1); Image.fromarray((o*255).round().astype(np.uint8)).resize((768,768),Image.LANCZOS).save('../assets/foam.webp',quality=80,method=6)
W=[]
for d in(.12,.3,.55,.85): W.append(np.clip((d-r)/.10+.5,0,1))
W.append(C); W.append(np.clip(b,0,1)); cv2.imwrite('/tmp/w/lace.jpg',(np.vstack([np.hstack(W[:3]),np.hstack(W[3:])])[::2,::2]*255).astype(np.uint8))
# small ripples on the water
R=np.random.RandomState(8); n=512; k=np.fft.fftfreq(n)*n; kx,ky=np.meshgrid(k,k); q=np.hypot(kx,ky); q[0,0]=1; A=q**-2.1*np.exp(-(q/90)**2)*(q>2.5)*(.35+.65*(np.abs(ky)/q)**2); S=A*np.exp(1j*R.uniform(0,2*np.pi,(n,n))); h=np.fft.ifft2(S).real; gx=np.fft.ifft2(S*1j*kx).real; gy=np.fft.ifft2(S*1j*ky).real; s=np.sqrt((gx**2+gy**2).mean()/2); h/=h.std(); gx/=s; gy/=s
o=np.stack([gx/7+.5,gy/7+.5,h/7+.5],-1); Image.fromarray((np.clip(o,0,1)*255).round().astype(np.uint8)).save('../assets/rip.webp',quality=88,method=6); cv2.imwrite('/tmp/w/rip.jpg',(np.clip(np.hstack([gx/7+.5,h/7+.5]),0,1)*255).astype(np.uint8))
