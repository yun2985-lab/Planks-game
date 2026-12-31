# The photographs of photos.py on one sheet: 8 across, 14 down, 160 px each -> assets/icons.webp
import cv2, numpy as np, os
D='/tmp/w4/ph'; Z=160; A=np.zeros((14*Z,8*Z,3),np.uint8)
def gold(a,b):
    """the shell, and only the shell, turns to gold: b is the same place without it"""
    d=np.abs(a.astype(np.float32)-b.astype(np.float32)).max(2); m=((d>9)*255).astype(np.uint8); m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((15,15))); m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),2)[...,None]; f=a.astype(np.float32)/255; y=f.mean(2,keepdims=True); g=np.concatenate([np.interp(y,[0,.30,.62,.92],v) for v in ([.005,.03,.20,.62],[.03,.27,.66,.95],[.08,.60,.97,1.])],2); return ((f*(1-m)+g*m)*255).astype(np.uint8)
for n in range(112):
    p=f'{D}/{n}.png'
    if not os.path.exists(p): p=f'{D}/22.png' if n else p
    a=cv2.imread(p)
    if n==88: a=gold(a,cv2.imread(f'{D}/188.png'))
    a=cv2.resize(a,(Z-2,Z-2),interpolation=cv2.INTER_AREA).astype(np.float32); b=cv2.GaussianBlur(a,(0,0),1.1); a=a+(a-b)*.55; a=(a-118)*1.07+122; g=a.mean(2,keepdims=True); a=g+(a-g)*1.08
    a=cv2.copyMakeBorder(np.clip(a,0,255).astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE); y,x=n//8*Z,n%8*Z; A[y:y+Z,x:x+Z]=a
cv2.imwrite('/home/claude/world/assets/icons.webp',A,[cv2.IMWRITE_WEBP_QUALITY,84]); print(os.path.getsize('/home/claude/world/assets/icons.webp')); cv2.imwrite('/tmp/w4/atlas.jpg',A,[1,80])
