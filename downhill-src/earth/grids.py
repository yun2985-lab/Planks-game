# real maps -> square grids around the landing place, in the game's directions. W3: 1 km, W2: 120 m, W1: 30 m (heights above the sea, colours as light, water)
import numpy as np, cv2, sys
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
sys.path.insert(0,'/home/claude/earth/gen'); from site_ import back, SITE
R='/home/claude/earth/raw/'; P='/home/claude/earth/src/pic/'; L0,L1,B0,B1=-40,62,18,75; D=8192/90
def europe():
    """colour map of Europe, 91 points a degree, as light (0..1), and the coarse heights in metres"""
    C=16384/180; e=Image.open(P+'ce.jpg'); w=Image.open(P+'cw.jpg'); x0,x1=int((L0+180)*C),int((L1+180)*C); y0,y1=int((90-B1)*C),int((90-B0)*C)
    o=Image.new('RGB',(x1-x0,y1-y0)); o.paste(w.crop((x0,y0,16384,y1)),(0,0)); o.paste(e.crop((0,y0,x1-16384,y1)),(16384-x0,0)); c=np.asarray(o)
    h=np.load(R+'dem_eu.npy').astype(np.float32); h=np.roll(3423*(h/39417)**1.72,0,0); return c,h
def warp(a,la,lo,interp=cv2.INTER_CUBIC,shift=0.): return cv2.remap(a,((lo-L0)*D-.5).astype(np.float32),((B1-la)*D-.5+shift).astype(np.float32),interp,borderMode=cv2.BORDER_REPLICATE)
def make(name,n,cell,x0,z0,fine):
    c,h=europe(); X=x0+(np.arange(n)+.5)*cell; H=np.zeros((n,n),np.float32); C=np.zeros((n,n,3),np.uint8); F=np.zeros((n,n),np.float32)
    if fine:
        A=np.load(R+'alps.npy',mmap_mode='r'); k=max(1,int(round(cell/31))); a=np.minimum(np.asarray(A[:10800,:21600]).astype(np.float32),4810); a=cv2.resize(a,(21600//k,10800//k),interpolation=cv2.INTER_AREA) if k>1 else a
    for j in range(0,n,512):
        z=z0+(np.arange(j,min(n,j+512))+.5)*cell; xx,zz=np.meshgrid(X,z); la,lo=back(xx,zz); C[j:j+512]=warp(c,la,lo); g=warp(h,la,lo,shift=1.)
        if fine:
            u=((lo-6)*3600/k-.5+.5/k).astype(np.float32); v=((48-la)*3600/k-.5+.5/k).astype(np.float32); f=cv2.remap(a,u,v,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
            w=np.minimum(np.minimum(lo-6,12-lo)*76,np.minimum(la-45,48-la)*111)/14.; w=np.clip(w,0,1); w=w*w*(3-2*w); g=g*(1-w)+f*w; F[j:j+512]=w
        H[j:j+512]=g
    np.save(R+name+'_h.npy',H); np.save(R+name+'_c.npy',C); np.save(R+name+'_f.npy',(F*255).astype(np.uint8)); print(name,H.shape,H.min(),H.max(),C.mean())
GR={'w3':(6144,1000.,-3072000.,-3072000.,False),'w2':(4096,120.,-245760.,-245760.,True),'w1':(4096,30.,-61440.,-61440.,True)}
if __name__=='__main__':
    for n in sys.argv[1:]: make(n,*GR[n])
