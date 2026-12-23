# photographs of galaxies and the Orion nebula, cut out softly on one sheet
import cv2, numpy as np, os
from inv import solve
S='/home/claude/skysrc/neb/'; A='/home/claude/g3d/assets/'; W,H=1536,896; sheet=np.zeros((H,W,3),np.float32)
def cut(name,cx,cy,w,h,out,rx,ry,ang=0,soft=.45,gain=1.,gam=1.,floor=.03,sat=1.12):
    """centre and size in the source picture; rx, ry: ellipse (share of the half size) that is kept"""
    im=cv2.imread(S+name+'.png').astype(np.float32)/255; M=cv2.getRotationMatrix2D((cx,cy),ang,out[0]/w); M[0,2]+=out[0]/2-cx; M[1,2]+=out[1]/2-cy
    f=out[0]/w
    if f<.75: im=cv2.GaussianBlur(im,(0,0),.42/f)
    a=np.maximum(cv2.warpAffine(im,M,out,flags=cv2.INTER_CUBIC),0); a=np.clip((a-floor)/(1-floor),0,1)**gam*gain; g=a.mean(-1,keepdims=True); a=np.clip(g+(a-g)*sat,0,1)
    y,x=np.mgrid[0:out[1],0:out[0]]; r=np.hypot((x+.5-out[0]/2)/(out[0]/2*rx),(y+.5-out[1]/2)/(out[1]/2*ry)); t=np.clip((1+soft-r)/(2*soft),0,1); return a*(t*t*(3-2*t))[...,None]
def put(x,y,a): sheet[y:y+a.shape[0],x:x+a.shape[1]]=a
put(0,0,cut('m31',512,482,1010,505,(1024,512),.86,.52,47.5,.22,1.0,.92,.05))
put(1024,0,cut('n1566',488,486,860,860,(512,512),.74,.72,0,.20,1.05,.95,.05))if cv2.imread(S+'n1566.png').shape[0]>600 else put(1024,0,cut('n1566',244,250,440,440,(512,512),.76,.74,0,.16,1.05,.95,.05))
put(0,512,cut('m83',272,246,330,330,(384,384),.80,.86,0,.20,1.08,.9,.05)); put(384,512,cut('n1232',262,254,270,270,(384,384),.80,.76,0,.20,1.15,.9,.02)); put(768,512,cut('n1365',125,128,252,252,(384,384),.86,.90,0,.16,1.1,.92,.03)); put(1152,512,cut('m42',660,300,560,560,(384,384),.70,.78,0,.42,1.25,.85,.035,1.2))
s=solve(sheet[...,::-1])[...,::-1]; s=np.where(sheet.max(-1,keepdims=True)<.012,0,s); u=(np.clip(s,0,1)*255+.5).astype(np.uint8); cv2.imwrite(A+'sky_deep.webp',u,[cv2.IMWRITE_WEBP_QUALITY,86]); print(os.path.getsize(A+'sky_deep.webp')//1024,'KB'); cv2.imwrite('/tmp/v.jpg',(np.clip(sheet,0,1)*255).astype(np.uint8),[1,92])
a=np.fromfile('/tmp/cosmos.raw',np.uint8).reshape(1024,1024); cv2.imwrite(A+'sky_fire.webp',a,[cv2.IMWRITE_WEBP_QUALITY,76]); print('fire',os.path.getsize(A+'sky_fire.webp')//1024,'KB')
