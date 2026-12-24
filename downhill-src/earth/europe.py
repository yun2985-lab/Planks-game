# raw/dem_eu.npy: the coarse heights of Europe cut out of two squares of the world map, and a check of their scale against the fine heights of the Alps
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
import numpy as np, cv2
P='/home/claude/earth/src/pic/'
t2=np.asarray(Image.open(P+'t2.png')); t3=np.asarray(Image.open(P+'t3.png')); D=8192/90
# Europe: lon -40..62, lat 18..75
l0,l1,b0,b1=-40,62,18,75
E=np.hstack([t2[:, int((l0+90)*D):], t3[:, :int(l1*D)]])[int((90-b1)*D):int((90-b0)*D)]; print(E.shape,E.max())
np.save('/home/claude/earth/raw/dem_eu.npy',E); v=E.astype(np.float32); cv2.imwrite('/tmp/deu.jpg',cv2.resize((np.clip(v/36000,0,1)**.5*255).astype(np.uint8),None,fx=.18,fy=.18,interpolation=cv2.INTER_AREA))
A=np.load('/home/claude/earth/raw/alps.npy',mmap_mode='r'); a=cv2.resize(np.minimum(np.asarray(A[:10800,:21600]).astype(np.float32),4810),(int(6*D),int(3*D)),interpolation=cv2.INTER_AREA)
x0=int((6-l0)*D); y0=int((b1-48)*D); e=v[y0:y0+a.shape[0],x0:x0+a.shape[1]]; print(a.shape,e.shape); best=None
for dy in range(-3,4):
    for dx in range(-3,4):
        e=v[y0+dy:y0+dy+a.shape[0],x0+dx:x0+dx+a.shape[1]]; c=np.corrcoef(a.ravel(),e.ravel())[0,1]
        if best is None or c>best[0]: best=(c,dy,dx,np.polyfit(e.ravel(),a.ravel(),1))
print(best)
