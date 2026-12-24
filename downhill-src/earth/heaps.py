import numpy as np, cv2, sys, os
sys.path.insert(0,'/home/claude/dh/gen'); from tone import forward; from inv import solve
o=np.fromfile('/home/claude/earth/raw/heaps.f32',np.float32).reshape(1024,1024,4); al=o[...,3:].clip(0,1); c=o[...,:3]; n=c.copy(); w=al.copy()
for s in (2,6,18,50): n+=cv2.GaussianBlur(c,(0,0),s)*.004; w+=cv2.GaussianBlur(al,(0,0),s)[...,None]*.004
rgb=n/np.maximum(w,1e-6); im=np.dstack([(solve(np.clip(forward(rgb),0,1))*255+.5).clip(0,255)[...,::-1],(al**.8*255+.5)]).astype(np.uint8); A='/home/claude/dh/assets/heaps.webp'; cv2.imwrite(A,im,[cv2.IMWRITE_WEBP_QUALITY,80]); print('heaps.webp',os.path.getsize(A)//1024,'KB')
bg=np.array([.10,.17,.30],np.float32); v=c+bg*(1-al); cv2.imwrite('/tmp/v/heaps.jpg',(forward(v)[...,::-1]*255).clip(0,255).astype(np.uint8),[1,90])
