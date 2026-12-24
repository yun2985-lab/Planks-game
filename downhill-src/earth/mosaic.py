# the 18 one-degree tiles of the Alps -> one array, 1 arc second, 45..48 N, 6..12 E (row 0 = north)
import numpy as np, cv2, sys
S='/home/claude/earth/src/hgt/'; R='/home/claude/earth/raw/'
A=np.zeros((10801,21601),np.int16)
for la in (45,46,47):
    for lo in range(6,12):
        t=np.fromfile(f'{S}N{la}E{lo:03d}.hgt','>i2').reshape(3601,3601); y=(47-la)*3600; x=(lo-6)*3600; A[y:y+3601,x:x+3601]=t
bad=A<-400; print('holes',bad.sum(), 'min',A[~bad].min(),'max',A.max())
if bad.any():
    f=A.astype(np.float32); n,l,st,_=cv2.connectedComponentsWithStats(bad.astype(np.uint8),connectivity=8); print('groups',n-1,'largest',st[1:,4].max() if n>1 else 0)
    for i in range(1,n):
        x,y,w,h,_=st[i]; x0,y0,x1,y1=max(0,x-6),max(0,y-6),min(21601,x+w+6),min(10801,y+h+6); p=f[y0:y1,x0:x1].copy(); m=l[y0:y1,x0:x1]>0; ok=~m
        if not ok.any(): continue
        p[m]=p[ok].mean()
        for k in range(400 if max(w,h)<200 else 1500):
            b=cv2.blur(p,(3,3)); p[m]=b[m]
        f[y0:y1,x0:x1]=p
    A=np.round(f).astype(np.int16)
np.save(R+'alps.npy',A); print(A.shape)
