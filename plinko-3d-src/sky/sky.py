# Milky Way backdrop from the NASA/Gaia star map + real nebula photographs at their real places (display-referred result).
import cv2, json, numpy as np, os
from nostar import nostar, P as perc
S='/home/claude/skysrc/'; F={0:'negz',90:'posx',180:'posz',270:'negx'}
G=np.array([[-0.0548755604,0.4941094279,-0.8676661490],[-0.8734370902,-0.4448296300,-0.1980763734],[-0.4838350155,0.7469822445,0.4559837762]])   # galactic -> equatorial (columns)
def rad(ra,de): ra,de=np.radians(ra),np.radians(de); return np.array([np.cos(de)*np.cos(ra),np.cos(de)*np.sin(ra),np.sin(de)])
L={}
def walk(n):
    if n.get('imageUrl'): L[n['imageUrl'][:-4]]=n
    for s in n.get('subTiles',[]): walk(s)
walk(json.loads(open('/tmp/st_textures.json').read(),strict=False))
rho=[L['rho-a00']['worldCoords'][0][0],L['rho-a10']['worldCoords'][0][1],L['rho-a11']['worldCoords'][0][2],L['rho-a01']['worldCoords'][0][3]]
def neb_img(name,stars):
    f=f'neb_{name}_{stars}.npy'
    if os.path.exists(f): return np.load(f)
    im=cv2.imread(S+f'neb/{name}.png',cv2.IMREAD_COLOR)
    if im.shape[0]<1024: im=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_CUBIC)
    lin=((im.astype(np.float32)/255)**2.0*255).astype(np.uint8)
    c=nostar(lin,1,quiet=(.02,.06,.08,.2),strong=.35,thr=6) if not stars else lin.astype(np.float32)/255
    np.save(f,c.astype(np.float32)); return c
def nebula(dirs,name,scale,gain,floor=0.02,sat=1.0,feather=0.10,at=None,stars=1,ppd=24.):
    """dirs: galactic unit vectors per pixel -> light to add. scale enlarges the picture about its centre; at=(l,b) moves it."""
    w=rho if name=='rho' else L[name]['worldCoords'][0]; C=np.array([rad(*c) for c in w])@G              # corners in the galactic frame (v@G = G^T v)
    c=C.sum(0); c/=np.linalg.norm(c); e=np.cross([0,0,1],c); e/=np.linalg.norm(e); n=np.cross(c,e); q=np.stack([C@e,C@n],-1)/(C@c)[:,None]*scale
    if at is not None: l,b=np.radians(at); c=np.array([np.cos(b)*np.cos(l),np.cos(b)*np.sin(l),np.sin(b)]); e=np.cross([0,0,1],c); e/=np.linalg.norm(e); n=np.cross(c,e)
    im=neb_img(name,stars); f=np.linalg.norm(q[1]-q[0])*57.3*ppd/im.shape[1]
    if f<1: im=cv2.resize(im,None,fx=f,fy=f,interpolation=cv2.INTER_AREA)
    h,wd=im.shape[:2]; im=np.maximum(im-floor,0); g=im.mean(-1,keepdims=True); im=np.maximum(g+(im-g)*sat,0)
    y,x=np.mgrid[0:h,0:wd]; r=np.hypot((x+.5)/wd-.5,(y+.5)/h-.5)*2; im=im*np.clip((1-r)/(feather*4),0,1)[...,None]**1.3
    M=cv2.getPerspectiveTransform(q.astype(np.float32),np.array([[0,h],[wd,h],[wd,0],[0,0]],np.float32))
    z=dirs@c.astype(np.float32); ok=z>0.3; z=np.where(ok,z,1); X=dirs@e.astype(np.float32)/z; Y=dirs@n.astype(np.float32)/z
    s=M[2,0]*X+M[2,1]*Y+M[2,2]; u=((M[0,0]*X+M[0,1]*Y+M[0,2])/s).astype(np.float32); v=((M[1,0]*X+M[1,1]*Y+M[1,2])/s).astype(np.float32); u[~ok]=-9
    return cv2.remap(im.astype(np.float32),u-.5,v-.5,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)*gain
NEB=[('rho',1.8,.42,.012,.85,.10,None,1),('m8',4.4,.46,.03,.9),('m17',5.0,.36,.03,.85),('n6334',4.0,.36,.03,.8),('n6357',3.6,.40,.03,.8),('ic4628',3.6,.34,.05,.8),('n6188',3.6,.28,.05,.9),('n6726',3.2,.55,.03,1.0)]
BAND=[('m42',2.6,.8,.02,1.0),('ic434',2.2,.6,.03,1.0),('n2264',2.4,.9,.02,1.0),('ic1805',2.4,.7,.02,1.0),('ic1848',2.4,.7,.02,1.0),('n3603',4.0,.8,.02,1.0),('ic2944',3.4,.6,.04,1.0)]
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def wide(l,s):
    k=max(1,int(s/6)); h,w=l.shape; q=cv2.resize(l,(max(1,w//k),max(1,h//k)),interpolation=cv2.INTER_AREA); return cv2.resize(cv2.GaussianBlur(q,(0,0),s/k),(w,h),interpolation=cv2.INTER_CUBIC)
def look(a, neb=0, ppd=24.):
    """linear light -> what should be seen on the screen"""
    a=np.maximum(a-0.010,0); l=a@np.array([.0722,.7152,.2126],np.float32); s=wide(l,ppd*3.2); g=l[...,None]
    cool=(1-smooth(.02,.26,s))[...,None]; tint=np.array([1.42,1.0,.76],np.float32)
    a=a*(1-.74*cool)+g*tint*.74*cool; a=np.maximum(g+(a-g)*1.12,0)*np.array([.97,1.,1.02],np.float32)        # outskirts blue, heart golden
    lc=np.clip(l/np.maximum(wide(l,ppd*.8),1e-4),.35,1.6)[...,None]; a=a*lc**.35+neb                             # a little local contrast brings the dust out
    m=a.max(-1,keepdims=True); t=(1-np.exp(-m*1.65))**(1/1.55); return a/np.maximum(m,1e-5)*t*.95
def dirs_hero(N,R=.75):
    y,x=np.mgrid[0:N,0:N].astype(np.float32); X=((x+.5)/N*2-1)*R; Y=-((y+.5)/N*2-1)*R; k=1/np.sqrt(1+X*X+Y*Y); return np.stack([k,-X*k,Y*k],-1)
def stars(orig, cloud, k=1.0, floor=.035):
    """what is left of the photograph when the clouds are taken away: the stars, in their own colours"""
    r=orig-cloud*1.10; l=r.max(-1,keepdims=True); f=np.clip(l-floor*(1+4*cloud.max(-1,keepdims=True)),0,None); r=np.maximum(r,0); g=r.mean(-1,keepdims=True); r=np.maximum(g+(r-g)*1.25,0)
    return r/np.maximum(l,1e-4)*np.where(l>0,(1-np.exp(-f*k*2.2))**(1/1.5),0)
FACE=('posx','negx','posy','negy','posz','negz')
def cube_uv(d):
    """galactic direction -> face number and picture position (0..1)"""
    X,Y,Z=d[...,1],d[...,2],-d[...,0]; ax,ay,az=abs(X),abs(Y),abs(Z)
    f=np.where((ax>=ay)&(ax>=az),np.where(X>0,0,1),np.where(ay>=az,np.where(Y>0,2,3),np.where(Z>0,4,5))); m=np.maximum(np.maximum(ax,ay),az)
    sc=np.choose(f,[-Z,Z,X,X,X,-X]); tc=np.choose(f,[-Y,-Y,Z,-Z,-Y,-Y]); return f,(sc/m+1)/2,(tc/m+1)/2
def cube_dir(f,u,v):
    s,t=u*2-1,v*2-1; o=np.ones_like(s); X,Y,Z=[(o,-t,-s),(-o,-t,s),(s,o,t),(s,-o,-t),(s,-t,o),(-s,-t,-o)][f]; d=np.stack([-Z,X,Y],-1); return d/np.linalg.norm(d,axis=-1,keepdims=True)
def warm(h):
    """a little more gold, a little less brick red in the heart"""
    h=h.copy(); r,g,b=h[...,2],h[...,1],h[...,0]; w=np.clip((r-b)*1.6,0,1); h[...,1]=np.minimum(g+w*r*.075,1); h[...,0]=np.clip(b+w*r*.02,0,1); return h
if __name__=='__main__':
    import sys; from inv import solve
    A='/home/claude/g3d/assets/'; u8=lambda h:(np.clip(h,0,1)*255+.5).astype(np.uint8); rgb=lambda h:h[...,::-1]
    if 'hero' in sys.argv:
        im=cv2.imread(S+'pic/cube16/negz.jpg'); N=2560; R=N/4096; i0=(4096-N)//2; o=im[i0:i0+N,i0:i0+N]
        if not os.path.exists('hero_c.npy'): np.save('hero_c.npy',nostar(o,1.25))
        a=cv2.resize(np.load('hero_c.npy'),(N,N),interpolation=cv2.INTER_CUBIC); d=dirs_hero(N,R); n=sum(nebula(d,*x,ppd=35.) for x in NEB)
        h=warm(look(a,n,35.)); st=stars(o.astype(np.float32)/255,np.maximum(a,0)); h=np.maximum(h,np.array([.030,.023,.019],np.float32)); h=1-(1-h)*(1-np.clip(st,0,1)*.85); h=cv2.resize(h.astype(np.float32),(2048,2048),interpolation=cv2.INTER_AREA)
        np.save('hero.npy',h); s=rgb(solve(rgb(h))); 
        for q in (45,52,60): cv2.imwrite(A+'sky_core.webp',u8(s),[cv2.IMWRITE_WEBP_QUALITY,q]); print('core',q,os.path.getsize(A+'sky_core.webp')//1024,'KB')
        cv2.imwrite(A+'sky_core.webp',u8(s),[cv2.IMWRITE_WEBP_QUALITY,50]); cv2.imwrite('/tmp/hero_s.jpg',cv2.resize(u8(h),(1400,1400),interpolation=cv2.INTER_AREA),[1,92])
    if 'band' in sys.argv:
        C=[]; RAW=[cv2.imread(S+f'pic/cube16/{f}.jpg') for f in FACE]
        for f in FACE:
            p=f'c_{f}.npy'
            if not os.path.exists(p):                                         # a margin from the neighbours, so that no seam shows
                M=200; n=4096+2*M; y,x=np.mgrid[0:n,0:n].astype(np.float32); ff,uu,vv=cube_uv(cube_dir(FACE.index(f),(x+.5-M)/4096,(y+.5-M)/4096).astype(np.float32)); big=np.zeros((n,n,3),np.uint8)
                for i in np.unique(ff): r=cv2.remap(RAW[i],(uu*4096-.5).astype(np.float32),(vv*4096-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); big[ff==i]=r[ff==i]
                np.save(p,nostar(big,2.5).astype(np.float32))
            C.append(np.load(p))
        W,H,B=4096,960,42.1875; y,x=np.mgrid[0:H,0:W].astype(np.float32); l=-((x+.5)/W*2-1)*np.pi; b=np.radians(B)*(1-(y+.5)/H*2); d=np.stack([np.cos(b)*np.cos(l),np.cos(b)*np.sin(l),np.sin(b)],-1)   # l=0 in the middle, growing to the left
        f,u,v=cube_uv(d); q=C[0].shape[0]/4496; a=np.zeros((H,W,3),np.float32)
        for i in range(6): r=cv2.remap(C[i],((u*4096+200)*q-.5).astype(np.float32),((v*4096+200)*q-.5).astype(np.float32),cv2.INTER_LINEAR); a[f==i]=r[f==i]
        w3=np.hstack([a[:,-256:],a,a[:,:256]]); dd=np.concatenate([d[:,-256:],d,d[:,:256]],1)
        n=sum(nebula(dd,*x,ppd=11.4) for x in NEB+BAND); h=warm(look(w3,n,11.4))[:,256:-256]; h=np.maximum(h,np.array([.030,.023,.019],np.float32)); np.save('band.npy',h.astype(np.float32)); s=rgb(solve(rgb(h)))
        cv2.imwrite(A+'sky_band.webp',u8(s),[cv2.IMWRITE_WEBP_QUALITY,80]); print('band',os.path.getsize(A+'sky_band.webp')//1024,'KB'); print('poles', h[:20].mean((0,1)), h[-20:].mean((0,1)))
        k=u8(h); cv2.imwrite('/tmp/band.jpg',np.vstack([k[:,:2048],k[:,2048:]]),[1,92])
