# The hide of a sandworm: plates of old leather, torn along the body, fibres, cracks, sand in the hollows. One tile 1024 x 1024 (5 m), edges join. x: around the body, y: along it.
import numpy as np, cv2
from scipy.spatial import cKDTree
N=1024; r=np.random.default_rng(11); yy,xx=np.mgrid[0:N,0:N].astype(np.float32)/N
def noise(fx,fy,seed,oct=5,gain=.5,ridge=False):
    q=np.random.default_rng(seed); o=np.zeros((N,N),np.float32); a=1.
    for k in range(oct):
        gx,gy=int(fx*2**k),int(fy*2**k)
        if gx>N//2 or gy>N//2: break
        g=q.standard_normal((gy,gx)).astype(np.float32); p=4; s=cv2.resize(np.pad(g,p,'wrap'),None,fx=N/gx,fy=N/gy,interpolation=cv2.INTER_CUBIC); ox,oy=int(round(p*N/gx)),int(round(p*N/gy)); s=s[oy:oy+N,ox:ox+N]
        o+=a*(1-np.abs(s)*1.3 if ridge else s); a*=gain
    return (o-o.mean())/o.std()
def cells(n,sx,sy,seed,warp):
    q=np.random.default_rng(seed); P=q.random((n*6,2)); keep=[]
    for p in P: # blue noise
        if all((min(abs(p[0]-k[0]),1-abs(p[0]-k[0]))*sx)**2+(min(abs(p[1]-k[1]),1-abs(p[1]-k[1]))*sy)**2>.42*sx*sy/n for k in keep[-400:]): keep.append(p)
        if len(keep)>=n: break
    K=np.array(keep); A=np.concatenate([K+[i,j] for i in(-1,0,1) for j in(-1,0,1)]); ids=np.tile(np.arange(len(K)),9); t=cKDTree(A*[sx,sy]); X=np.stack([(xx+warp[0])*sx,(yy+warp[1])*sy],-1).reshape(-1,2); d,i=t.query(X,k=3,workers=2); a=A[i[:,0]]*[sx,sy]; b=A[i[:,1]]*[sx,sy]; m=(a+b)/2; e=b-a; e/=np.linalg.norm(e,axis=1,keepdims=True)+1e-9; edge=np.abs(((m-X)*e).sum(1)); return edge.reshape(N,N).astype(np.float32),ids[i[:,0]].reshape(N,N),K
w1,w2=noise(5,3,1)*.020,noise(5,3,2)*.030; w3,w4=noise(22,12,3)*.0045,noise(22,12,4)*.0060
E1,I1,K1=cells(62,2.1,1.,7,(w1+w3,w2+w4)); E2,I2,K2=cells(520,1.5,1.,8,(w1*.6+w3,w2*.6+w4)); ws=noise(9,7,5)
g1=E1/ E1.mean(); g2=E2/E2.mean(); q=np.random.default_rng(3); off=q.random(len(K1))[I1]; tx,ty=(q.standard_normal(len(K1))*.5)[I1],(q.standard_normal(len(K1))*.5)[I1]
dx=(xx-K1[I1][...,0]+.5)%1-.5; dy=(yy-K1[I1][...,1]+.5)%1-.5
plate=np.clip(g1/ (.34+.10*ws*.5),0,1); plate=plate*plate*(3-2*plate); torn=np.exp(-(g1/.13)**2)
fib=noise(34,5,6,4,.55,True); fib2=noise(80,9,12,3,.5,True); lump=noise(9,9,13,5,.5); pit=noise(60,60,14,3,.55)
fine=np.exp(-(g2/.16)**2)*np.clip(.55+.6*noise(7,7,15),0,1)
H=.62*plate+.30*off*plate+(tx*dx+ty*dy)*1.1*plate-.34*torn+.085*fib*plate+.040*fib2*plate+.10*lump-.13*fine+.028*pit
H=H.astype(np.float32)
def soft(a,s): p=int(s*4)+2; return cv2.GaussianBlur(np.pad(a,p,'wrap'),(0,0),s)[p:-p,p:-p]
H=soft(H,.7); H=(H-H.min())/(H.max()-H.min()); mm=.36 # height of the relief in metres over a tile of 5 m
k=mm*N/5; gx=(np.roll(H,-1,1)-np.roll(H,1,1))*k/2; gy=(np.roll(H,-1,0)-np.roll(H,1,0))*k/2; l=1/np.sqrt(gx*gx+gy*gy+1)
cav=np.clip((soft(H,9)-H)*3.2+(soft(H,30)-H)*1.4,-1,1) # + hollow, - ridge
ao=np.clip(1-np.maximum(cav,0)*1.25,.12,1); worn=np.clip(-cav*1.3,0,1); tone=.52+.13*noise(4,4,20,5)*.6+.09*(off-.5)+.10*fib*.35; alb=np.clip(tone*(.55+.45*ao)+.30*worn-.10*torn,.05,1)
nx=np.clip((-gx*l)*.5+.5,0,1); ny=np.clip((-gy*l)*.5+.5,0,1); U=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8)
cv2.imwrite('../assets/hide.webp',cv2.merge([U(H),U(ny),U(nx)]),[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite('../assets/hidec.webp',cv2.merge([U(np.maximum(torn,fine*.7)),U(ao),U(alb)]),[cv2.IMWRITE_WEBP_QUALITY,84])
L=np.array([-.75,-.35,.45]); L/=np.linalg.norm(L); s=np.clip(-gx*l*L[0]-gy*l*L[1]+l*L[2],0,1); im=alb*(s*1.1+.16*ao); cv2.imwrite('/tmp/v/b.jpg',np.hstack([U(im*1.3)[:800,:800],U(alb)[:400,:400].repeat(2,0).repeat(2,1)]))
