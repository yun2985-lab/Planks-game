# soft shapes made of distances, meshed, thinned out, with normals and the shade in the corners
import numpy as np, struct, gzip
from skimage.measure import marching_cubes
import fast_simplification as fs
f=np.float32
def V(*a): return np.array(a,f)
def ln(p): return np.sqrt((p*p).sum(-1))
def ln2(x,y): return np.sqrt(x*x+y*y)
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def ss(a,b,k): return -su(-a,b,k)
def si(a,b,k): return -su(-a,-b,k)
def cap(p,a,b,ra,rb):
    a,b=V(*a),V(*b); ab=b-a; h=np.clip(((p-a)@ab)/(ab@ab),0,1); return ln(p-a-h[...,None]*ab)-(ra+(rb-ra)*h)
def ell(p,c,r): r=V(*r); q=p-V(*c); k0=ln(q/r); k1=ln(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-4)
def box(p,c,b,r=0.):
    q=np.abs(p-V(*c))-(V(*b)-r); return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def drum(p,c,y0,y1,r0,r1,rd=.01): # upright, r0 below, r1 above
    x=ln2(p[...,0]-c[0],p[...,2]-c[1]); t=np.clip((p[...,1]-y0)/(y1-y0),0,1); a=x-(r0+(r1-r0)*t)+rd; b=np.abs(p[...,1]-(y0+y1)/2)-(y1-y0)/2+rd; return ln2(np.maximum(a,0),np.maximum(b,0))+np.minimum(np.maximum(a,b),0)-rd
def ring(p,c,y,R,r,sq=1.): x=ln2(p[...,0]-c[0],p[...,2]-c[1])-R; return ln2(x,(p[...,1]-y)*sq)-r
_h=np.random.RandomState(5).rand(64,64,64).astype(f)
def noise(p,s,o=0): # smooth lumps
    q=p*s+o; i=np.floor(q).astype(np.int32); t=q-i; t=t*t*(3-2*t); r=0.
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): r=r+_h[(i[...,0]+a)&63,(i[...,1]+b)&63,(i[...,2]+c)&63]*(t[...,0] if a else 1-t[...,0])*(t[...,1] if b else 1-t[...,1])*(t[...,2] if c else 1-t[...,2])
    return r-.5
def grid(sdf,lo,hi,h,ch=10):
    lo,hi=V(*lo),V(*hi); N=np.ceil((hi-lo)/h).astype(int)+1; ax=[lo[i]+np.arange(N[i],dtype=f)*h for i in range(3)]; D=np.empty(N,f)
    for i in range(0,N[0],ch): D[i:i+ch]=sdf(np.stack(np.meshgrid(ax[0][i:i+ch],ax[1],ax[2],indexing='ij'),-1))
    v,t,_,_=marching_cubes(D,0,spacing=(h,h,h)); return (v+lo).astype(f),t.astype(np.int32)
def mesh(sdf,lo,hi,h,tri,ao=(.01,.03,.08,.18),mat=None,floor=None):
    v,t=grid(sdf,lo,hi,h); n0=len(v); v,t=fs.simplify(v,t,target_count=tri,agg=4); v=v.astype(f); e=h*.5; g=np.stack([sdf(v+V(*np.eye(3)[i]*e))-sdf(v-V(*np.eye(3)[i]*e)) for i in range(3)],-1); n=g/np.maximum(ln(g),1e-6)[:,None]
    a=np.zeros(len(v),f)
    for d,w in zip(ao,(.3,.3,.25,.15)):
        q=v+n*d; s=sdf(q)
        if floor is not None: s=np.minimum(s,q[:,1]-floor)
        a+=w*np.clip(s/d,0,1)
    c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    if ((c*n[t[:,0]]).sum(-1)<0).mean()>.5: t=t[:,::-1]
    m=np.zeros(len(v),np.uint8) if mat is None else mat(v).astype(np.uint8); print('  %d -> %d points, %d faces'%(n0,len(v),len(t))); return v,n,a,m,t
def tube(P,R,q=8,mat=0,flat=1.): # along points P with thickness R
    P=np.array(P,f); R=np.broadcast_to(np.array(R,f),(len(P),)); v,n,t=[],[],[]; T=np.gradient(P,axis=0); T/=np.maximum(ln(T),1e-6)[:,None]; up=V(0,1,0) if abs(T[0][1])<.9 else V(1,0,0); s=np.cross(T[0],up); s/=np.linalg.norm(s)
    for i in range(len(P)):
        s=s-T[i]*(s@T[i]); s/=np.linalg.norm(s); u=np.cross(s,T[i])
        for j in range(q): w=2*np.pi*j/q; d=s*np.cos(w)+u*np.sin(w)*flat; v.append(P[i]+d*R[i]); n.append(s*np.cos(w)*flat+u*np.sin(w))
        if i: 
            for j in range(q): A=(i-1)*q+j; B=(i-1)*q+(j+1)%q; t+=[[A,A+q,B],[B,A+q,B+q]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); n/=ln(n)[:,None]; c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    if ((c*n[t[:,0]]).sum(-1)<0).mean()>.5: t=t[:,::-1]
    return v,n,np.ones(len(v),f),np.full(len(v),mat,np.uint8),t
def join(*L):
    k=0; o=[[],[],[],[],[]]
    for v,n,a,m,t in L: o[0].append(v); o[1].append(n); o[2].append(a); o[3].append(m); o[4].append(t+k); k+=len(v)
    return tuple(np.concatenate(x) for x in o)
def pack(path,L): # L: name -> mesh; sizes first, then each: scale, points, normals+shade, kind, faces
    b=struct.pack('<I',len(L))
    for k,(v,n,a,m,t) in L.items(): assert len(v)<65536,(k,len(v)); s=float(np.abs(v).max()); b+=struct.pack('<IIf',len(v),len(t),s)
    for k,(v,n,a,m,t) in L.items():
        s=float(np.abs(v).max()); b+=np.round(v/s*32767).astype('<i2').tobytes(); b+=b'\0'*(-len(b)%4); b+=np.concatenate([np.round(n*127).astype('i1').view('u1'),np.round(np.clip(a,0,1)*255).astype('u1')[:,None]],1).tobytes(); b+=m.astype('u1').tobytes(); b+=b'\0'*(-len(b)%4); b+=t.astype('<u2').tobytes(); b+=b'\0'*(-len(b)%4)
    z=gzip.compress(b,9); open(path,'wb').write(z); print(path,len(b),'->',len(z))
def look(path,L,yaw=.6,pitch=.35,W=420,H=420,cols=4,C=None): # quick picture with shading
    import cv2; I=[]
    for k,(v,n,a,m,t) in L.items():
        c=(v.max(0)+v.min(0))/2; S=.86*min(W,H)/np.linalg.norm(v.max(0)-v.min(0)); cy,sy,cp,sp=np.cos(yaw),np.sin(yaw),np.cos(pitch),np.sin(pitch); R=np.array([[cy,0,-sy],[-sp*sy,cp,-sp*cy],[cp*sy,sp,cp*cy]]); q=(v-c)@R.T; p=np.stack([W/2+q[:,0]*S,H/2-q[:,1]*S],-1); l=np.array([.55,.60,.35]); l/=np.linalg.norm(l); J=np.full((H,W,3),(96,84,70),np.uint8); T=t[np.argsort(q[t].mean(1)[:,2])]; Z=np.cross(q[T[:,1]]-q[T[:,0]],q[T[:,2]]-q[T[:,0]])[:,2]; N=n[T].mean(1); O=a[T].mean(1); L_=np.clip(N@l,0,None)*1.05+.42*(.55+.45*N[:,1])*O; K=(np.array([[205,176,136]]) if C is None else np.array(C))[m[T[:,0]]*(0 if C is None else 1)]; col=np.clip(K*L_[:,None],0,255)
        for i in np.nonzero(Z>0)[0]: cv2.fillConvexPoly(J,np.round(p[T[i]]*8).astype(np.int32),col[i][::-1].tolist(),cv2.LINE_8,3)
        cv2.putText(J,f'{k} {len(v)}',(8,20),0,.5,(255,255,255),1); I.append(J)
    while len(I)%cols: I.append(np.zeros_like(I[0]))
    cv2.imwrite(path,np.vstack([np.hstack(I[i:i+cols]) for i in range(0,len(I),cols)]))
