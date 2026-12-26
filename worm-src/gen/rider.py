# The rider: a cloaked figure that leans into two ropes, shaped from soft primitives, meshed, thinned out, with its own shading in the corners.
import numpy as np, struct, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
f=np.float32
def V(*a): return np.array(a,f)
def ln(p): return np.sqrt((p*p).sum(-1))
def cap(p,a,b,ra,rb):
    a,b=V(*a),V(*b); ab=b-a; h=np.clip(((p-a)@ab)/(ab@ab),0,1); return ln(p-a-h[...,None]*ab)-(ra+(rb-ra)*h)
def ell(p,c,r):
    r=V(*r); q=(p-V(*c)); k0=ln(q/r); k1=ln(q/(r*r)); return k0*(k0-1)/np.maximum(k1,1e-4)
def box(p,c,b,r,R=None):
    q=p-V(*c)
    if R is not None: q=q@R
    q=np.abs(q)-V(*b); return ln(np.maximum(q,0))+np.minimum(q.max(-1),0)-r
def tor(p,c,R,r,ax,sq=1.0):
    q=p-V(*c); ax=V(*ax); ax/=np.linalg.norm(ax); h=q@ax; d=ln(q-h[...,None]*ax); return np.sqrt((d-R)**2+(h*sq)**2)-r
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def ss(a,b,k): return -su(-a,b,k)
def rx(t): c,s=np.cos(t),np.sin(t); return np.array([[1,0,0],[0,c,-s],[0,s,c]],f)
# x right, y up, z forward; the soles stand at y=0; about 1.75 m tall while it crouches
HL,HR=(-.30,1.02,.62),(.30,1.02,.62)
def body(p):
    P=[]
    n=lambda s,a=0,b=0,c=0: np.sin(p[...,0]*s+a)*np.sin(p[...,1]*s*1.13+b+2.*np.sin(p[...,2]*s*.4))*np.sin(p[...,2]*s*.91+c)
    fold=.0055*np.sin(p[...,1]*41+9*np.sin(p[...,0]*7+p[...,2]*3)+6*np.sin(p[...,2]*9))*(.4+.6*np.sin(p[...,0]*13+p[...,1]*5)**2)+.007*n(19,1,2,3)+.004*n(41,2,1,0)
    # legs: wide stance, left foot ahead
    L=su(cap(p,(-.17,.92,-.10),(-.25,.52,.16),.125,.098),cap(p,(-.25,.52,.16),(-.27,.12,.02),.095,.066),.05); R=su(cap(p,(.17,.92,-.10),(.27,.50,.02),.125,.098),cap(p,(.27,.50,.02),(.30,.12,-.26),.095,.066),.05); P.append((su(L,R,.05)+fold*1.1,0))
    b=lambda x,z,a: su(cap(p,(x,.30,z+.01),(x,.09,z),.082,.078),su(ell(p,(x,.055,z+.075),(.070,.060,.165)),ell(p,(x,.045,z-.02),(.068,.055,.095)),.03),.03)
    P.append((np.minimum(b(-.27,.02,0),b(.30,-.26,0))+.004*np.sin(p[...,1]*90),1)); P.append((np.minimum(tor(p,(-.27,.30,.03),.080,.020,(0,1,.1)),tor(p,(.30,.30,-.25),.080,.020,(0,1,.1))),1))
    # trunk leans forward, coat flares over the hips
    T=su(ell(p,(0,1.20,.02),(.215,.30,.165)),ell(p,(0,.98,-.09),(.195,.19,.165)),.10); T=su(T,cap(p,(-.17,1.385,.10),(.17,1.385,.10),.095,.095),.09); coat=cap(p,(0,1.00,-.07),(0,.66,-.12),.19,.285); shell=np.maximum(np.abs(coat)-.016,-(p[...,1]-.62)); shell=np.maximum(shell,p[...,1]-1.02); front=np.maximum(shell,-(np.abs(p[...,0])-.07-.25*(1.0-p[...,1]))*np.where(p[...,2]>-.05,1,-1)*1.0); T=su(T,front,.03); P.append((T+fold*1.0,0))
    # arms along the ropes
    for s in(-1,1): P.append((su(cap(p,(s*.235,1.375,.09),(s*.375,1.14,.28),.082,.064),cap(p,(s*.375,1.14,.28),(s*.31,1.035,.56),.062,.046),.04)+fold*.8,0)); P.append((cap(p,(s*.325,1.05,.48),(s*.308,1.03,.565),.056,.050)+.003*np.sin(p[...,2]*120),1)); P.append((su(ell(p,(s*.30,1.02,.625),(.046,.050,.056)),cap(p,(s*.285,1.05,.655),(s*.325,1.0,.665),.022,.022),.02),2))
    # hood, scarf, face wrapped
    hood=su(ell(p,(0,1.63,.17),(.128,.150,.150)),ell(p,(0,1.60,.06),(.105,.115,.125)),.08); hole=ell(p,(0,1.605,.315),(.078,.100,.095)); hood=ss(hood,hole,.025); P.append((hood+fold*.55,0)); P.append((ell(p,(0,1.60,.205),(.085,.105,.085)),2)); sc=su(su(tor(p,(0,1.475,.125),.098,.056,(0,1,.35)),tor(p,(0,1.435,.12),.125,.046,(.1,1,.25)),.03),cap(p,(.05,1.45,.02),(.12,1.30,-.16),.045,.035),.04); P.append((sc+.007*np.sin(p[...,1]*85+6*p[...,0]*4),5))
    # goggles that shine, straps, belt, bag, lamp
    for s in(-1,1): P.append((np.maximum(ln(p-V(s*.038,1.632,.262))-.036,-(p[...,2]-.262)),4)); P.append((tor(p,(s*.038,1.632,.275),.034,.010,(0,0,1)),3))
    P.append((np.maximum(np.abs(ell(p,(0,1.20,.02),(.225,.31,.176)))-.010,np.abs(p[...,0]*.80+(p[...,1]-1.20)*.60)-.028),1)); P.append((np.maximum(np.abs(ell(p,(0,.98,-.09),(.215,.215,.185)))-.013,np.abs(p[...,1]-1.02)-.032),1)); P.append((box(p,(.215,.93,-.16),(.045,.065,.075),.020),1))
    P.append((np.minimum(np.minimum(tor(p,(.36,1.02,-.22),.042,.009,(0,1,0)),tor(p,(.36,.90,-.22),.042,.009,(0,1,0))),cap(p,(.19,1.05,-.14),(.36,1.07,-.22),.012,.010)),3)); P.append((cap(p,(.36,.93,-.22),(.36,.99,-.22),.034,.034),4))
    return P
def sdf(p):
    P=body(p); D=P[0][0]
    for d,_ in P[1:]: D=np.where(np.minimum(D,d)<9,su(D,d,.012),np.minimum(D,d))
    return D
lo,hi,h=V(-.52,-.03,-.52),V(.52,1.86,.80),.0115; N=np.ceil((hi-lo)/h).astype(int); ax=[lo[i]+np.arange(N[i],dtype=f)*h for i in range(3)]; D=np.empty(N,f)
for i in range(0,N[0],8): D[i:i+8]=sdf(np.stack(np.meshgrid(ax[0][i:i+8],ax[1],ax[2],indexing='ij'),-1))
v,t,_,_=marching_cubes(D,0,spacing=(h,h,h)); v=(v+lo).astype(f); print('raw',len(v),len(t)); v,t=fs.simplify(v,t.astype(np.int32),target_count=15000,agg=5); v=v.astype(f)
e=.004; g=np.stack([sdf(v+V(*np.eye(3)[i]*e))-sdf(v-V(*np.eye(3)[i]*e)) for i in range(3)],-1); n=g/np.maximum(ln(g),1e-6)[:,None]
P=body(v); m=np.array([k for _,k in P])[np.argmin(np.stack([d for d,_ in P]),0)]; ao=np.zeros(len(v),f)
for d,w in((.02,.3),(.05,.3),(.11,.25),(.22,.15)): ao+=w*np.clip(sdf(v+n*d)/d,0,1)
# the winding of the triangles must agree with the normals
c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(c*n[t[:,0]]).sum(-1)<0
if bad.mean()>.5: t=t[:,::-1]
V_,I,X=[v],[t],[(n,ao,m)]; k=len(v)
def tube(a,b,r,mat,sag=0.,seg=10,q=6):
    global k; a,b=V(*a),V(*b); d=(b-a)/np.linalg.norm(b-a); s=np.cross(d,V(0,1,0) if abs(d[1])<.95 else V(1,0,0)); s/=np.linalg.norm(s); u=np.cross(s,d); pv,pn=[],[]
    for i in range(seg+1):
        f_=i/seg; c=a+(b-a)*f_-V(0,1,0)*sag*4*f_*(1-f_)
        for j in range(q): w=2*np.pi*j/q; w_=s*np.cos(w)+u*np.sin(w); pv.append(c+w_*r); pn.append(w_)
    T=[]
    for i in range(seg):
        for j in range(q): A=k+i*q+j; B=k+i*q+(j+1)%q; T+=[[A,B,A+q],[B,B+q,A+q]]
    V_.append(np.array(pv,f)); I.append(np.array(T)); X.append((np.array(pn,f),np.ones(len(pv),f),np.full(len(pv),mat))); k+=len(pv)
for s in(-1,1): tube((s*.30,1.02,.60),(s*.90,-.66,1.62),.016,1,.05); tube((s*.30,1.02,.62),(s*.22,.45,.30),.014,1,.04,6)
v=np.concatenate(V_); t=np.concatenate(I); n=np.concatenate([x[0] for x in X]); ao=np.concatenate([x[1] for x in X]); m=np.concatenate([x[2] for x in X]); print('kept',len(v),len(t),v.min(0),v.max(0),np.bincount(m))
b=struct.pack('<II',len(v),len(t))+np.round(v/2.2*32767).astype('<i2').tobytes()+np.round(n*127).astype('i1').tobytes()+np.round(np.clip(ao,0,1)*255).astype('u1').tobytes()+m.astype('u1').tobytes()
if len(b)%2: b+=b'\0'
b+=t.astype('<u2').tobytes(); import gzip; open('../assets/rider.bin','wb').write(gzip.compress(b,9)); print(len(gzip.compress(b,9)))
np.savez('/tmp/rider.npz',v=v,t=t,n=n,ao=ao,m=m)
