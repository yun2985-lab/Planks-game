# raw results -> files for the game
import numpy as np, cv2, gzip, os, sys
R='/home/claude/dh/raw/'; A='/home/claude/dh/assets/'
size=lambda f: print(f, os.path.getsize(A+f)//1024,'KB')
def height():
    h=np.fromfile(R+'height.f32',np.float32).reshape(2600,768); Y,C,W=np.fromfile(R+'course.f32',np.float32).reshape(3,2600)
    k=cv2.sepFilter2D(h,-1,np.array([.25,.5,.25]),np.array([.25,.5,.25]),borderType=cv2.BORDER_REPLICATE)[::2,::2]; y=Y[::2]; q=np.round((k-y[:,None]+1000)/.025).clip(0,65535).astype(np.int32); print('range',(k-y[:,None]).min(),(k-y[:,None]).max(),k.shape)
    d=q.copy(); d[1:]-=q[:-1]; d[:,1:]-=(np.vstack([np.zeros((1,384),np.int32),q[:-1]])*0+q)[:,:-1]-np.vstack([np.zeros((1,384),np.int32),q[:-1]])[:,:-1]      # what is left after guessing from left + above - corner
    z=((d<<1)^(d>>31)).astype(np.uint32); z=np.minimum(z,65535).astype(np.uint16); b=np.concatenate([(z>>8).astype(np.uint8).ravel(),(z&255).astype(np.uint8).ravel()]).tobytes()
    open(A+'mountain.bin','wb').write(gzip.compress(np.concatenate([y,C[::2],W[::2]]).astype(np.float32).tobytes()+b,9)); size('mountain.bin')
def light():
    a=np.fromfile(R+'light.rgba',np.uint8).reshape(2600,768,4); m=np.vstack([np.hstack([a[...,0],a[...,1]]),np.hstack([a[...,2],a[...,3]])]); cv2.imwrite(A+'light.webp',m,[cv2.IMWRITE_WEBP_QUALITY,78]); size('light.webp')
def detail():
    a=np.fromfile(R+'detail.rgb',np.uint8).reshape(512,1536,3); m=np.vstack([a[...,k] for k in range(3)]); cv2.imwrite(A+'detail.webp',m,[cv2.IMWRITE_WEBP_QUALITY,84]); size('detail.webp')
def trees():
    t=np.hstack([np.fromfile(R+f't{i}.rgba',np.uint8).reshape(512,256,4) for i in range(8)]).astype(np.float32); al=t[...,3:]/255; c=t[...,:3]*al; w=al.copy(); o=c.copy(); ww=w.copy()
    for s in (1.5,4,10,30): g=cv2.GaussianBlur(np.dstack([c,w]),(0,0),s); f=np.clip(1-ww*50,0,1); o+=g[...,:3]*f*.02**(s/10); ww=np.maximum(ww,0)+g[...,3:]*f*.02**(s/10)
    rgb=np.where(al>.02,t[...,:3],o/np.maximum(ww,1e-9)).clip(0,255); im=np.dstack([rgb[...,::-1],t[...,3]]).astype(np.uint8); cv2.imwrite(A+'trees.webp',im,[cv2.IMWRITE_WEBP_QUALITY,82]); size('trees.webp')
HOLES={'below':[(.4505,.4640,.388,.452)]}
def pano(name,src,w,h,ex):
    from tone import forward; from inv import solve
    a=np.fromfile(R+src,np.float32).reshape(h,w,3)*ex; T=np.zeros_like(a)
    for u0,u1,v0,v1 in HOLES.get(name,[]):      # one odd scrap of cloud: painted over with the sky left and right of it
        x0,x1,y0,y1=int(u0*w),int(u1*w),int(v0*h),int(v1*h); m=np.zeros((h,w),np.float32); m[y0:y1,x0:x1]=1; m=cv2.GaussianBlur(m,(0,0),w/900)[...,None]; k=np.linspace(0,1,x1-x0+40)[None,:,None]
        L=cv2.GaussianBlur(a[:,x0-26:x0-20].mean(1,keepdims=True),(1,31),0).reshape(h,1,3); Q=cv2.GaussianBlur(a[:,x1+20:x1+26].mean(1,keepdims=True),(1,31),0).reshape(h,1,3); f=a.copy(); f[:,x0-20:x1+20]=L*(1-k)+Q*k; a=a*(1-m)+f*m
    for i in range(0,h,64): T[i:i+64]=solve(np.clip(forward(a[i:i+64]),0,1))
    cv2.imwrite(A+name+'.webp',(T[...,::-1]*255+.5).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,82]); size(name+'.webp')
if __name__=='__main__':
    for f in sys.argv[1:]:
        if f.startswith('pano'): _,n,s,w,h,e=f.split(':'); pano(n,s,int(w),int(h),float(e))
        else: globals()[f]()
