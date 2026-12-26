# Wind ripples: stripes that grow by themselves and fork (an anisotropic Swift-Hohenberg pattern). One tile, 512 x 512, 22 ripples wide, edges join.
import numpy as np, cv2
N=512; K=22; r=np.random.default_rng(4); k=np.fft.fftfreq(N,1/N)/K; kx,ky=np.meshgrid(k,k); k2=kx*kx+ky*ky
L=.34-(k2-1)**2*1.0-.55*ky*ky*(1+.4*ky*ky); u=r.standard_normal((N,N))*.05; dt=.35
for t in range(420):
    f=np.fft.fft2(u); g=np.fft.fft2(.35*u*u-u**3); u=np.fft.ifft2((f+dt*g)/(1-dt*L)).real
    if t<60: u+=r.standard_normal((N,N))*.02
u/=np.abs(u).max(); f=np.fft.fft2(u); u=np.fft.ifft2(f*np.exp(-k2*.02)).real
y,x=np.mgrid[0:N,0:N].astype(np.float32); lam=N/K; w=u.astype(np.float32)/np.abs(u).max()
q=np.pad(w,32,'wrap'); w=cv2.remap(q.astype(np.float32),(x+32+.17*lam*w).astype(np.float32),(y+32).astype(np.float32),cv2.INTER_CUBIC) # the lee side is steeper
def soft(a,s): p=int(s*4)+2; return cv2.GaussianBlur(np.pad(a,p,'wrap'),(0,0),s)[p:-p,p:-p]
n=soft(r.standard_normal((N,N)).astype(np.float32),2.2); n/=n.std(); m=soft(r.standard_normal((N,N)).astype(np.float32),30); m/=m.std(); amp=np.clip(.78+.22*m,.35,1.25)
h=w*amp+.055*n; h=(h-h.min())/(h.max()-h.min()); np.save('/tmp/rip.npy',h); im=(h*255+.5).astype(np.uint8); cv2.imwrite('../assets/ripple.webp',cv2.merge([im]*3),[cv2.IMWRITE_WEBP_QUALITY,90])
gx=(np.roll(h,-1,1)-np.roll(h,1,1))*5; print('ripple',h.mean(),h.std()); s=np.clip((-gx*.9+.35)/np.sqrt(1+gx*gx),0,1); cv2.imwrite('/tmp/v/a.jpg',np.hstack([im,(s*255).astype(np.uint8)]))
