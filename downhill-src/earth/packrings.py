# ring pictures -> files for the game: earth.webp (light, written so that the game's camera shows it as it is), earthm.webp (water, cloud), earth.bin (heights), sun.bin (what the air lets through)
import numpy as np, cv2, sys, os, gzip
sys.path.insert(0,'/home/claude/earth/gen'); sys.path.insert(0,'/home/claude/dh/gen'); from tone import forward; from inv import solve; from polar import R0,R1,OX,OZ
R='/home/claude/earth/raw/'; A='/home/claude/dh/assets/'; size=lambda f: print(f,os.path.getsize(A+f)//1024,'KB'); NC,NRI=512,640
def light(q=80):
    a=np.load(R+'rings_l.npy').astype(np.float32); o=np.zeros(a.shape,np.uint8)
    for j in range(0,a.shape[0],128): o[j:j+128]=(solve(np.clip(forward(np.maximum(a[j:j+128],0)),0,1))*255+.5).clip(0,255)
    np.save(R+'rings_8.npy',o); cv2.imwrite(A+'earth.webp',o[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,q]); size('earth.webp')
def mask():
    m=np.load(R+'rings_m.npy'); m=cv2.resize(m,(1024,1365),interpolation=cv2.INTER_AREA); z=np.zeros_like(m[...,:1]); cv2.imwrite(A+'earthm.webp',np.dstack([m[...,1],m[...,1],m[...,0]]),[cv2.IMWRITE_WEBP_QUALITY,72]); size('earthm.webp')
def heights():
    t=np.load(R+'rings_t.npy'); t=t.reshape(t.shape[0],-1); n,w=t.shape; v=(np.arange(NRI+1)/NRI)*n-.5; u=(np.arange(NC)/NC)*w-.5; uu,vv=np.meshgrid(u.astype(np.float32),v.astype(np.float32)); t2=np.hstack([t[:,-4:],t,t[:,:4]]); g=cv2.GaussianBlur(t2,(0,0),.6); h=cv2.remap(g,uu+4,np.clip(vv,0,n-1),cv2.INTER_LINEAR)
    r=R0*(R1/R0)**(np.arange(NRI+1)/NRI); st=np.maximum(r/1800,.25)[:,None]; q=np.round(h/st).astype(np.int32); d=q.copy(); d[:,1:]-=q[:,:-1]; d[1:,0]-=q[:-1,0]; z=((d<<1)^(d>>31)).astype(np.uint32).clip(0,65535).astype(np.uint16); open(A+'earth.bin','wb').write(gzip.compress((z>>8).astype(np.uint8).tobytes()+(z&255).astype(np.uint8).tobytes(),9)); size('earth.bin'); print('heights',h.min(),h.max())
if __name__=='__main__':
    for f in sys.argv[1:]: globals()[f]()
