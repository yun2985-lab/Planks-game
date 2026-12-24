# raw results -> files for the game
import numpy as np, cv2, gzip, os, sys
sys.path.insert(0,'/home/claude/dh/gen'); R='/home/claude/rally/raw/'; A='/home/claude/rally/assets/'
size=lambda f: print(f, os.path.getsize(A+f)//1024,'KB')
zz=lambda d: ((d<<1)^(d>>31)).astype(np.uint32)
def planes(d,n): z=zz(d.astype(np.int32)); assert z.max()<(1<<(8*n)),z.max(); return b''.join(((z>>(8*k))&255).astype(np.uint8).tobytes() for k in reversed(range(n)))
def stage():
    P=np.fromfile(R+'path.f32',np.float32).reshape(-1,8); n=len(P); out=[np.array([n],np.int32).tobytes()]
    for c,m in ((0,512),(1,512),(2,1024),(3,16384),(4,262144),(5,16),(6,16),(7,64)): q=np.round(P[:,c].astype(np.float64)*m).astype(np.int64); d=np.diff(np.diff(q,prepend=[0]),prepend=[0]); out.append(planes(d,4))
    g=np.fromfile(R+'grid.f32',np.float32).reshape(1536,384); q=np.round(g/.025).astype(np.int64); D=np.full(g.shape,1e9,np.float32); X=-768+4*np.arange(384); Z=-3072+4*np.arange(1536)
    for k in range(0,n,4):
        i0,i1=max(0,int((P[k,0]+768)/4)-90),min(384,int((P[k,0]+768)/4)+90); j0,j1=max(0,int((P[k,1]+3072)/4)-90),min(1536,int((P[k,1]+3072)/4)+90); D[j0:j1,i0:i1]=np.minimum(D[j0:j1,i0:i1],np.hypot(X[None,i0:i1]-P[k,0],Z[j0:j1,None]-P[k,1]))
    for lo,m in ((45,2),(110,6),(230,16)): w=D>lo; q[w]=np.round(q[w]/m).astype(np.int64)*m
    d=q.copy(); d[1:]-=q[:-1]; d[:,1:]-=(np.vstack([np.zeros((1,384),np.int64),q[:-1]])*0+q)[:,:-1]-np.vstack([np.zeros((1,384),np.int64),q[:-1]])[:,:-1]; d[0]=np.diff(q[0],prepend=[0]); out.append(planes(d,2))
    t=np.fromfile(R+'trees.bin',np.uint8).reshape(-1,6).astype(np.int32); x=(t[:,0]|t[:,1]<<8)//2; z=(t[:,2]|t[:,3]<<8)//2; h=t[:,4]//2; k=t[:,5]&7; o=np.lexsort((x,z//512)); x,z,h,k=x[o],z[o],h[o],k[o]; out+= [np.array([len(x)],np.int32).tobytes(),planes(np.diff(x,prepend=[0]),2),planes(np.diff(z,prepend=[0]),2),h.astype(np.uint8).tobytes(),k.astype(np.uint8).tobytes()]
    open(A+'stage.bin','wb').write(gzip.compress(b''.join(out),9)); size('stage.bin'); print(len(x),'trees')
def light():
    a=np.fromfile(R+'road.u8',np.uint8).reshape(-1,128); h=len(a)//4; assert len(a)==4*h; o=np.fromfile(R+'open.u8',np.uint8).reshape(-1,128); o=cv2.GaussianBlur(o,(0,0),1.1); o=cv2.resize(o,(128,len(a)),interpolation=cv2.INTER_LINEAR); cv2.imwrite(A+'road.webp',np.hstack([a[k*h:(k+1)*h] for k in range(4)]+[o[k*h:(k+1)*h] for k in range(4)]),[cv2.IMWRITE_WEBP_QUALITY,80]); size('road.webp')
    m=np.fromfile(R+'map.u8',np.uint8).reshape(3072,768,4); s=m[...,0]; P=np.fromfile(R+'path.f32',np.float32).reshape(-1,8); D=np.ones(s.shape,np.uint8)
    for x,z in P[::2,:2]: cv2.circle(D,(int((x+768)/2),int((z+3072)/2)),1,0,-1)
    d=cv2.distanceTransform(D,cv2.DIST_L2,5)*2; f=s.astype(np.float32); b1=cv2.GaussianBlur(f,(0,0),1.2); b2=cv2.GaussianBlur(f,(0,0),3); w1=np.clip((d-70)/60,0,1); w2=np.clip((d-190)/120,0,1); f=f*(1-w1)+b1*w1; f=f*(1-w2)+b2*w2
    q=lambda k: cv2.resize(m[...,k],(384,1536),interpolation=cv2.INTER_AREA); out=np.hstack([f.clip(0,255).astype(np.uint8),np.vstack([q(1),q(2)])]); cv2.imwrite(A+'map.webp',out,[cv2.IMWRITE_WEBP_QUALITY,68]); size('map.webp')
def bleed(c,al):
    w=al.copy(); c=c*al; o=c.copy(); ww=w.copy()
    for s in (1.5,4,12,40): g=cv2.GaussianBlur(np.dstack([c,w]),(0,0),s); f=np.clip(1-ww*50,0,1)*.02**(s/12); o+=g[...,:c.shape[2]]*f; ww=ww+g[...,-1:]*f
    return o/np.maximum(ww,1e-9)
def trees():
    T=[np.fromfile(R+f't{i}.rgba',np.uint8).reshape(2,1024,512,4) for i in range(6)]; c=np.hstack([t[0] for t in T]).astype(np.float32); n=np.hstack([t[1] for t in T]).astype(np.float32); al=c[...,3:]/255
    rgb=np.where(al>.02,c[...,:3],bleed(c[...,:3],al)).clip(0,255); cv2.imwrite(A+'trees.webp',np.dstack([rgb[...,::-1],c[...,3]]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,74]); size('trees.webp')
    m=np.where(al>.02,n,bleed(n,al)); m=cv2.resize(m,(1536,512),interpolation=cv2.INTER_AREA).clip(0,255).astype(np.uint8); cv2.imwrite(A+'treesn.webp',m[...,[2,1,0]],[cv2.IMWRITE_WEBP_QUALITY,80]); size('treesn.webp')
def sky(w=4096,h=820,ex=.62):
    from tone import forward; from inv import solve
    a=np.fromfile(R+'sky.f32',np.float32).reshape(h,w,3)*ex; T=np.zeros_like(a)
    for i in range(0,h,64): T[i:i+64]=solve(np.clip(forward(a[i:i+64]),0,1))
    cv2.imwrite(A+'sky.webp',(T[...,::-1]*255+.5).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]); size('sky.webp')
def detail():
    a=np.fromfile('/home/claude/dh/raw/detail.rgb',np.uint8).reshape(512,1536,3)[:,512:1024]; cv2.imwrite(A+'snow.webp',np.vstack([a[...,k] for k in range(3)]),[cv2.IMWRITE_WEBP_QUALITY,84]); size('snow.webp')
def car(names=('s0','s1','s2','v0','v1'),file='car.bin'):
    out=[]
    for n in names:
        b=open(R+n+'.bin','rb').read(); nv,nq=np.frombuffer(b,np.int32,2); P=np.frombuffer(b,np.float32,nv*4,8).reshape(-1,4); I=np.frombuffer(b,np.uint32,nq,8+nv*16).astype(np.int32); O=np.fromfile(R+n+'n.bin',np.float32).reshape(-1,4); N=O[:,:3]/np.abs(O[:,:3]).sum(1,keepdims=True); o=np.where(N[:,2:3]>=0,N[:,:2],(1-np.abs(N[:,[1,0]]))*np.where(N[:,:2]>=0,1,-1))
        out+= [np.array([nv,nq],np.int32).tobytes()]+[planes(np.diff(np.round(P[:,k]*6000).astype(np.int64),prepend=[0]),2) for k in range(3)]+[planes(np.diff(np.round(o[:,k]*8000).astype(np.int64),prepend=[0]),2) for k in range(2)]+[(O[:,3].clip(0,1)*255).astype(np.uint8).tobytes(),P[:,3].astype(np.uint8).tobytes(),planes(np.diff(I,prepend=[0]),2)]
    open(A+file,'wb').write(gzip.compress(b''.join(out),9)); size(file)
    if file!='car.bin': return
    a=np.fromfile(R+'shade.u8',np.uint8).reshape(1024,512); a[198:396]=a[:198,::-1]; cv2.imwrite(A+'carshade.webp',cv2.GaussianBlur(a,(0,0),.7),[cv2.IMWRITE_WEBP_QUALITY,82]); size('carshade.webp')
def puff():
    p=np.fromfile(R+'puff.rgba',np.uint8).reshape(2,512,512,4); al=p[0,...,3:].astype(np.float32)/255; out=[]
    for k in (0,1): c=p[k,...,:3].astype(np.float32); out.append(np.where(al>.03,c,bleed(c,al)).clip(0,255))
    im=np.vstack([out[0],out[1]]); a=np.vstack([p[0,...,3:],np.full((512,512,1),255,np.uint8)]); g=np.hstack([im[...,0],im[...,1],im[...,2],a[...,0].astype(np.float32)]).astype(np.uint8); cv2.imwrite(A+'puff.webp',g,[cv2.IMWRITE_WEBP_QUALITY,80]); size('puff.webp')
def cabin(): car(('c','h'),'cabin.bin')
if __name__=='__main__':
    for f in sys.argv[1:]: globals()[f]()
