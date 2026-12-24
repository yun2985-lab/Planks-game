# the lit grids -> one picture in rings around the landing place: every point of it is about 1/480 of its distance wide, near ones small, far ones large
import numpy as np, cv2, sys, os
sys.path.insert(0,'/home/claude/earth/gen'); sys.path.insert(0,'/home/claude/dh/gen'); from merge import G,put; from tone import forward; from inv import solve
R='/home/claude/earth/raw/'; OX,OZ=-46.,312.; R0,R1=500.,3.0e6; NU,NV=3072,4096
def load():
    L={n:np.fromfile(R+n+'_l.f32',np.float32).reshape(G[n][0],G[n][0],3) for n in G}; T={n:np.fromfile(R+n+'_t.f32',np.float32).reshape(G[n][0],G[n][0]) for n in G}; M={n:np.fromfile(R+n+'_m.u8',np.uint8).reshape(G[n][0],G[n][0],2).astype(np.float32) for n in G}
    for a,b,e in (('w1','w0',2500.),('w2','w1',14000.),('w3','w2',60000.)):
        for D in (L,T,M): put(D[a],G[a],D[b],G[b],e)
    return L,T,M
def pyr(a):
    P=[a]
    while min(P[-1].shape[:2])>64: h,w=P[-1].shape[:2]; P.append(cv2.resize(P[-1],(w//2,h//2),interpolation=cv2.INTER_AREA))
    return P
def rings(D,nu,nv,ch,blur=1.):
    """D: grid name -> array. nu x nv points in rings."""
    O=np.zeros((nv,nu,ch),np.float32); W=np.zeros((nv,nu,1),np.float32); an=((np.arange(nu)+.5)/nu-.5)*2*np.pi; lr=np.log(R0)+(np.arange(nv)+.5)/nv*np.log(R1/R0); rr=np.exp(lr); sx,cx=np.sin(an)[None,:],np.cos(an)[None,:]
    for n in ('w3','w2','w1','w0'):
        N,c,o=G[n]; half=-o; P=pyr(D[n]); j1=np.searchsorted(rr,half*.985 if n!='w3' else 1e12); 
        if j1<=0: continue
        r=rr[:j1,None]; x=OX+r*sx; z=OZ+r*cx; size=r[:,0]*2*np.pi/nu*blur/c; lod=np.clip(np.log2(np.maximum(size,1e-6)),0,len(P)-1); S=np.zeros((j1,nu,ch),np.float32)
        for l in range(len(P)):
            w=np.clip(1-np.abs(lod-l),0,1); k=np.nonzero(w>0)[0]
            if not len(k): continue
            a,b=k[0],k[-1]+1; q=2**l*c; u=((x[a:b]-o)/q-.5).astype(np.float32); v=((z[a:b]-o)/q-.5).astype(np.float32); s=cv2.remap(P[l],u,v,cv2.INTER_CUBIC if l==0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).reshape(b-a,nu,ch); S[a:b]+=s*w[a:b,None,None]
        e=np.maximum(np.abs(x),np.abs(z)); w=np.clip((half*.98-e)/(half*.16),0,1)[...,None] if n!='w3' else np.ones((j1,nu,1)); w=w*w*(3-2*w); O[:j1]=O[:j1]*(1-w)+S*w; del P,S
    return O
if __name__=='__main__':
    L,T,M=load(); a=rings(L,NU,NV,3,.9); np.save(R+'rings_l.npy',a.astype(np.float16)); m=rings(M,NU//2,NV//2,2); np.save(R+'rings_m.npy',m.clip(0,255).astype(np.uint8)); np.save(R+'rings_t.npy',np.dstack([rings(T,1024,2048,1,1.)[...,0]]).astype(np.float32)); print(a.shape,a.min(),a.max(),np.percentile(a,[1,50,99,99.9]))
