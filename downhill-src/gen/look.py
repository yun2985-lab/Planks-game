# hillshade for looking at the strip
import numpy as np,cv2
h=np.fromfile('/home/claude/dh/raw/height.f32',np.float32).reshape(2600,768); gz,gx=np.gradient(h,2.0); n=np.dstack([-gx,np.ones_like(h),-gz]); n/=np.linalg.norm(n,axis=-1,keepdims=True)
L=np.array([-.62,.55,.55]); L/=np.linalg.norm(L); s=np.clip(n@L,0,1); c=np.dstack([s*255]*3).astype(np.uint8); rock=np.degrees(np.arccos(n[...,1]))>44; c[rock]=(c[rock]*np.array([.55,.6,.68])).astype(np.uint8)
co=np.fromfile('/home/claude/dh/raw/course.f32',np.float32).reshape(3,2600)
for j in range(0,2600,2):
    for k in (-1,1):
        i=int(384+(co[1,j]+k*co[2,j])/2)
        if 0<=i<768: c[j,i]=(c[j,i]*.6+np.array([40,40,100])).clip(0,255)
p=np.hstack([c[i*650:(i+1)*650,130:640] for i in range(4)]); cv2.imwrite('/tmp/v.jpg',cv2.resize(p,None,fx=.9,fy=.9,interpolation=cv2.INTER_AREA),[1,90])
