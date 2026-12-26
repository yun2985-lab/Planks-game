# The ground as heights: big dunes, small dunes on their backs, long swells. Repeats every 512 m; 1024 x 1024 heights, half a metre apart.
import numpy as np, cv2, sys
def load(f,n): return np.fromfile(f,np.int16).reshape(n,n).astype(np.float32)/8
def pad(f,p=24): return lambda a: f(np.pad(a,p,'wrap'))[p:-p,p:-p]
def up(a,k): n=a.shape[0]; p=8; b=cv2.resize(np.pad(a,p,'wrap'),None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC); return b[p*k:-p*k,p*k:-p*k]
def soft(a,s): p=int(s*4)+2; return cv2.GaussianBlur(np.pad(a,p,'wrap'),(0,0),s)[p:-p,p:-p]
def smooth(a): # calm the packets' steps, keep the edges of the crests
    p=24; b=np.pad(a,p,'wrap'); b=cv2.GaussianBlur(b,(0,0),.8)
    for _ in range(3): b=cv2.bilateralFilter(b,9,.55,2.2)
    return b[p:-p,p:-p]
def swell(n,seed,lo=1,hi=4):
    r=np.random.default_rng(seed); y,x=np.mgrid[0:n,0:n]/n*2*np.pi; o=np.zeros((n,n),np.float32)
    for _ in range(14):
        a,b=r.integers(-hi,hi+1,2)
        if abs(a)+abs(b)<lo: continue
        o+=np.cos(a*x+b*y+r.random()*6.28)/np.hypot(a,b)
    return o/o.std()
big=smooth(load(sys.argv[1],256)); H=up(big,4); H=soft(H,1.25)*.60
sm=soft(up(smooth(load('/tmp/d1.raw',512)),2),5.0); sm-=soft(sm,60); q=np.clip(swell(1024,5)*.5+.5,0,1); H+=.13*sm*(.25+.75*q*q*(3-2*q))
H+=1.1*swell(1024,9); H-=H.min(); H*=float(sys.argv[2])/H.max()
if __name__=='__main__':
    gx=(np.roll(H,-1,1)-np.roll(H,1,1)); gy=(np.roll(H,-1,0)-np.roll(H,1,0)); print('height',H.min(),H.max(),'steep 50/95/99.9%',*np.round(np.degrees(np.arctan(np.percentile(np.hypot(gx,gy),[50,95,99.9]))),1))
    np.save('/tmp/H.npy',H.astype(np.float32)); import gzip; h=np.round(H[::2,::2]*200).astype(np.int32); q=np.pad(h,((1,0),(1,0))); d=(q[1:,1:]-q[1:,:-1]-q[:-1,1:]+q[:-1,:-1]); assert np.abs(d).max()<32000; d=d.astype(np.int16).view(np.uint8).reshape(-1,2); b=gzip.compress(d[:,0].tobytes()+d[:,1].tobytes(),9,mtime=0); open('../assets/dunes.bin','wb').write(b); print('dunes.bin',len(b)); L=np.array([-.92,-.25,.24]); L/=np.linalg.norm(L); n=1/np.sqrt(gx**2+gy**2+1); s=np.clip((-gx*L[0]-gy*L[1]+L[2])*n,0,1)
    # long shadows
    S=H.copy(); t=np.tan(np.radians(11)); d=np.array([-.965,-.262])
    for k in range(9):
        st=2**k*.5; M=np.float32([[1,0,-d[0]*st*2],[0,1,-d[1]*st*2]]); q=np.pad(S,300,'wrap'); q=cv2.warpAffine(q,M,q.shape[::-1])[300:-300,300:-300]-st*t; S=np.maximum(S,q)
    lit=(H>=S-.05); im=(np.where(lit,s*235+20,26)).astype(np.uint8); cv2.imwrite('/tmp/v/a.jpg',cv2.resize(im,(800,800),interpolation=cv2.INTER_AREA))
