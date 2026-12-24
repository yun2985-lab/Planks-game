import numpy as np, cv2, sys
sys.path.insert(0,'/home/claude/earth/gen'); from site_ import back
A=np.load('/home/claude/earth/raw/alps.npy',mmap_mode='r')
def real(n0,n1,cell,x0,z0,half):
    X=x0+(np.arange(n1)+half)*cell; Z=z0+(np.arange(n0)+half)*cell; xx,zz=np.meshgrid(X,Z); la,lo=back(xx,zz); u=(lo-6)*3600; v=(48-la)*3600; x0,y0=int(u.min())-4,int(v.min())-4; a=np.minimum(np.asarray(A[y0:int(v.max())+5,x0:int(u.max())+5]).astype(np.float32),4810); a=cv2.GaussianBlur(a,(0,0),.55); return cv2.remap(a,(u-x0).astype(np.float32),(v-y0).astype(np.float32),cv2.INTER_CUBIC)-400
R='/home/claude/earth/raw/'; real(3072,3072,8.,-12288.,-12288.,.5).astype(np.float32).tofile(R+'real8.f32'); real(960,768,2.,-768.,-1760.,0.).astype(np.float32).tofile(R+'real2.f32')
