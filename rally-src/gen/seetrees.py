import numpy as np,cv2
T=[np.fromfile(f'/home/claude/rally/raw/t{i}.rgba',np.uint8).reshape(2,1024,512,4) for i in range(6)]; out=[]
for k,t in enumerate(T):
    L=np.array([-.78,.28,-.05]) if k<3 else np.array([.55,.28,-.8]); L/=np.linalg.norm(L)
    c=(t[0,...,:3]/255.)**2; a=t[0,...,3:]/255.; n=t[1].astype(np.float32); N=np.dstack([n[...,0]/127.5-1,n[...,1]/127.5-1,n[...,3]/127.5-1]); ao=n[...,2:3]/255.
    d=np.clip((N@L)*.8+.2,0,1)[...,None]*ao; col=c*(d*np.array([3.2,2.2,1.25])*1.3+ao*(.6+.4*N[...,1:2])*np.array([.42,.44,.66])); bg=np.array([.45,.42,.55])*.6; col=col*a+bg*(1-a); out.append((np.clip(col,0,1)**(1/2.2)*255)[...,::-1].astype(np.uint8))
cv2.imwrite('/tmp/v.jpg',cv2.resize(np.hstack(out),None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA),[1,90])
