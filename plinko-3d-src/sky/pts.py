# the brightest stars of the NASA/Gaia map: place, colour, brightness -> stars.bin (x,y,z int16, r,g,b,m uint8, spare 2)
import cv2, numpy as np
from sky import cube_dir, FACE, S
P=[]
for i,f in enumerate(FACE):
    im=cv2.imread(S+f'pic/cube16/{f}.jpg').astype(np.float32); g=im.max(-1); bg=cv2.blur(cv2.erode(cv2.GaussianBlur(g,(0,0),1),np.ones((9,9))),(41,41)); d=np.maximum(g-bg*1.1-6,0)/(1+bg/45)
    best=np.zeros_like(g); 
    for s in (1.3,2.2,3.6,5.5): best=np.maximum(best,cv2.GaussianBlur(d,(0,0),s)*s**1.55)
    mx=cv2.dilate(best,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(21,21))); y,x=np.where((best>=mx)&(best>28)); bc=np.dstack([cv2.blur(cv2.erode(cv2.GaussianBlur(im[...,k],(0,0),1),np.ones((9,9))),(41,41)) for k in range(3)]); w=((g<238)&(g>26)).astype(np.float32)[...,None]; c=((cv2.GaussianBlur(im*w,(0,0),3.0)+im*w*1e-3)/(cv2.GaussianBlur(w,(0,0),3.0)[...,None]+1e-4))[y,x][:,::-1]+1e-3
    P.append(np.concatenate([cube_dir(i,(x+.5)/4096,(y+.5)/4096),c,best[y,x][:,None]],1)); print(f,len(y))
P=np.concatenate(P); P=P[np.argsort(-P[:,6])][:7000]; m=P[:,6]; print('flux',m[[0,10,50,200,1000,3000,-1]])
c=P[:,3:6]/P[:,3:6].max(1,keepdims=True); c=np.clip(1-(1-c)*1.0,.30,1); mag=np.clip(np.log(m/m[-1])/np.log(m[0]/m[-1]),0,1)
o=np.zeros((len(P),6),np.int16); o[:,:3]=np.round(P[:,:3]*32767); b=o.view(np.uint8).reshape(len(P),12); b[:,6:9]=np.round(c*255); b[:,9]=np.round(mag*255); b.tofile('/home/claude/g3d/assets/stars.bin'); print(len(P),b.nbytes)
print(np.c_[np.degrees(np.arctan2(P[:12,1],P[:12,0]))%360,np.degrees(np.arcsin(P[:12,2])),c[:12]].round(2))
