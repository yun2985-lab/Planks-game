# Things on the beach: stones, shells, a starfish, a crab, a toy shovel and bucket, a fence of driftwood, a flag pole. Metres.
from sdf import *
L={}
# stones, worn round, with flat faces
def stone(seed,r):
    R=np.random.RandomState(seed); P=[(lambda n:(n/np.linalg.norm(n),R.uniform(.70,.95)))(R.normal(size=3)) for _ in range(9)]
    def s(p):
        d=ell(p,(0,0,0),r); m=min(r)
        for n,k in P: d=si(d,p@V(*n)-k*np.linalg.norm(n*V(*r)),.05*m/.2)
        return d+.016*noise(p,9,seed)+.007*noise(p,24,seed+3)+.003*noise(p,60,seed+7)
    return s
for i,(sd,r) in enumerate(((3,(.235,.215,.215)),(8,(.215,.235,.225)))): L[f'stone{i}']=mesh(stone(sd,r),(-.30,-.30,-.30),(.30,.30,.30),.009,2600)
# a scallop: a fan with ribs, both sides
def scallop():
    nu,nv=45,14; v,n,a,m,t=[],[],[],[],[]
    def P(u,w): th=(u-.5)*2.45; r=.055*w*(1-.10*abs(2*u-1)**3); k=.0022*w*np.cos((u-.5)*2*np.pi*11); y=.020*np.sin(np.clip(w*1.15,0,1)*np.pi*.5+.0)*(1-w**3*.75)*(1-.35*(2*u-1)**2)+k+.002; return np.array([r*np.sin(th),y,r*np.cos(th)-.026])
    e=1e-3
    for side in(0,1):
        k=len(v)
        for j in range(nv+1):
            for i in range(nu+1): u,w=i/nu,.06+.94*j/nv; p=P(u,w); N=np.cross(P(u,w+e)-P(u,w-e),P(u+e,w)-P(u-e,w)); N/=np.linalg.norm(N)+1e-9; N=N if N[1]>0 else -N; v.append(p-(0,.0025*side,0)); n.append(N*(1-2*side)); a.append(.65+.35*(np.cos((u-.5)*2*np.pi*11)*.5+.5)); m.append(0)
        for j in range(nv):
            for i in range(nu): A=k+j*(nu+1)+i; B=A+1; C=A+nu+1; D=C+1; t+=[[A,C,B],[B,C,D]] if side==0 else [[A,B,C],[B,D,C]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(c*n[t[:,0]]).sum(-1)<0; t[bad]=t[bad][:,::-1]; s=1.55; return v*s,n,np.array(a,f),np.zeros(len(v),np.uint8),t
L['scallop']=scallop()
# a sea snail: a tube wound round a cone
def snail():
    nt,ns=96,14; v,a=[],[]
    for i in range(nt+1):
        q=i/nt; ph=q*2*np.pi*4.6; k=np.exp(-2.35*(1-q)); R=.026*k; r=.0205*k+.0006; y=.092*(1-k)*.92; c=np.array([R*np.cos(ph),y,R*np.sin(ph)]); o=np.array([np.cos(ph),0,np.sin(ph)])
        for j in range(ns): w=2*np.pi*j/ns; v.append(c+o*r*np.cos(w)*(1+.10*np.cos(ph*6))+np.array([0,1,0])*r*1.05*np.sin(w)); a.append(.6+.4*max(0,np.cos(w)))
    t=[]; 
    for i in range(nt):
        for j in range(ns): A=i*ns+j; B=i*ns+(j+1)%ns; t+=[[A,B,A+ns],[B,B+ns,A+ns]]
    v=np.array(v,f); t=np.array(t); n=np.zeros_like(v); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); 
    for k in range(3): np.add.at(n,t[:,k],c)
    n/=ln(n)[:,None]+1e-9; ctr=np.repeat(np.stack([v[i*ns:(i+1)*ns].mean(0) for i in range(nt+1)]),ns,0)
    if ((v-ctr)*n).sum(-1).mean()<0: n=-n; t=t[:,::-1]
    M=np.array([[0,1,0],[1,0,0],[0,0,1]],f); v=v@M; n=n@M; t=t[:,::-1]; v[:,1]-=v[:,1].min()+.006; v[:,0]-=.045; return v*1.25,n,np.array(a,f),np.full(len(v),1,np.uint8),t
L['snail']=snail()
def star(p):
    d=ell(p,(0,.004,0),(.024,.0135,.024))
    for i in range(5): w=2*np.pi*i/5+.2; b=w+.18*(1 if i%2 else -1); d=su(d,cap(p*V(1,1.25,1),(0,.006,0),(.066*np.cos(b),.002,.066*np.sin(b)),.0165,.0055),.016)
    a=np.arctan2(p[...,2],p[...,0]); return d-.0014*np.maximum(0,np.sin(p[...,0]*620)*np.sin(p[...,2]*620))
L['star']=mesh(star,(-.09,-.02,-.09),(.09,.03,.09),.0022,3000,(.004,.01,.02,.04))
# crab: body and claws; legs of three pieces each, their number in the kind (2..9), so that they can walk
def crabbody(p):
    q=p.copy(); d=ell(q,(0,.048,0),(.074,.031,.055)); d=su(d,ell(q,(0,.040,.012),(.060,.026,.046)),.012); 
    for s in(-1,1):
        d=su(d,cap(p,(s*.045,.044,.034),(s*.080,.050,.066),.0105,.0125),.007); d=su(d,cap(p,(s*.080,.050,.066),(s*.060,.054,.094),.0125,.0145),.006); c=ell(p,(s*.049,.056,.112),(.0165,.0145,.026)); c=ss(c,box(p,(s*.044,.057,.132),(.004,.02,.020)),.003); d=su(d,c,.006); d=np.minimum(d,cap(p,(s*.016,.062,.040),(s*.019,.078,.046),.0032,.0032)); d=np.minimum(d,ell(p,(s*.019,.081,.047),(.0062,.0062,.0062)))
    return d+.0016*noise(p,90,2)
def cm(v): e=np.minimum(ln(v-V(.019,.081,.047)),ln(v-V(-.019,.081,.047))); return np.where(e<.0085,1,0)
C=[mesh(crabbody,(-.12,.0,-.07),(.12,.10,.15),.0030,5200,(.005,.012,.03,.06),mat=cm)]
for s in(0,1):
    for i in range(4):
        x=1 if s else -1; z=.018-.020*i; w=np.radians(28-24*i); h=np.array([x*.056,.044,z*1.1]); k=h+np.array([x*np.cos(w)*.036,.020,np.sin(w)*.036]); e=k+np.array([x*np.cos(w)*.030,-.030,np.sin(w)*.030]); g=e+np.array([x*np.cos(w)*.010,-.034,np.sin(w)*.010]); C.append(tube([h,(h+k)/2,k,(k+e)/2,e,(e+g)/2,g],[.0100,.0115,.0095,.0090,.0070,.0054,.0018],6,2+s*4+i))
L['crab']=join(*C)
# toy shovel: blade down at the front, grip behind; the blade's tip is at the origin
def shovel(p):
    q=p.copy(); y=p[...,1]; x=p[...,0]; z=p[...,2]; w=.052+.018*np.clip(y/.16,0,1); w=w*np.sqrt(np.clip(y/.045+.18,0,1)); bow=.020*(x/.07)**2; d=np.maximum(np.abs(x)-w,np.maximum(np.abs(z+bow-.012)-.0036,np.maximum(-y,y-.170))); d=d*.8; d=su(d,cap(p,(0,.150,.010),(0,.200,.010),.022,.0125),.022); d=su(d,cap(p,(0,.19,.010),(0,.40,.010),.0115,.0105),.01); a=ln2(x*1.,(y-.436)*1.); h=np.maximum(np.abs(ln2(np.maximum(np.abs(x)-.012,0),y-.442)-.036)-.0095,np.abs(z-.010)-.0105); h=h*.9; d=su(d,h,.012); d=su(d,cap(p,(0,.03,.0075),(0,.16,.0075),.0035,.0050),.006); return d
L['shovel']=mesh(shovel,(-.085,-.01,-.03),(.085,.50,.045),.0032,5200,(.006,.015,.04,.08))
# bucket with a rim, ribs and a handle
def bucket(p):
    y=p[...,1]; r=ln2(p[...,0],p[...,2]); R=.095+.030*np.clip(y/.20,0,1); a=np.arctan2(p[...,2],p[...,0]); d=np.maximum(np.abs(r-R)-.004,np.maximum(-y,y-.20)); d=np.minimum(d,np.maximum(r-R,np.abs(y-.004)-.005)); d=su(d,ring(p,(0,0),.198,.127,.0075),.004); d=su(d,ring(p,(0,0),.165,.1225,.0045),.004); d=d-.0016*np.clip(np.cos(a*24),0,1)*np.clip(np.minimum(y-.02,.145-y)*60,0,1); return d*.9
B=mesh(bucket,(-.15,-.02,-.15),(.15,.22,.15),.0050,5200,(.01,.03,.06,.12)); w=np.linspace(0,np.pi,20); L['bucket']=join(B,tube([(np.cos(a)*.136,.192-np.sin(a)*.045+.0*a,np.sin(a)*.150) for a in w],.0042,6,1))
# driftwood fence, a metre long: four weathered planks on two posts, bound with rope
R=np.random.RandomState(4); K=[(-.02+.118*i,R.uniform(-.02,.02),R.uniform(.488,.53),R.uniform(-.025,.025)) for i in range(4)]
def fence(p):
    d=9.
    for i,(y,o,l,tl) in enumerate(K):
        q=p-V(o,y+.055,0); yy=q[...,1]-tl*q[...,0]*1.2-.010*np.sin(q[...,0]*5+i*2); e=np.maximum(np.abs(q[...,0])-l-.02*np.sin(yy*60+i),np.maximum(np.abs(yy)-.052-.006*np.sin(q[...,0]*9+i),np.abs(q[...,2])-.0155)); gr=noise(q*V(.12,1,1),70,i*9)*.0065+noise(q*V(.10,1,1),160,i*5)*.0030; d=np.minimum(d,e*.85+gr)
    for s in(-.36,.34): d=np.minimum(d,cap(p,(s,-.22,.030),(s+.012,.50,.034),.026,.021)+.006*noise(p*V(1,.2,1),60,3))
    return d
F=[mesh(fence,(-.58,-.12,-.05),(.58,.54,.08),.0068,9000,(.01,.03,.06,.12))]
for s in(-.36,.34):
    for y in(.095,.33): F.append(tube([(s+.006+.036*np.cos(a),y+.010*a/6.28-.02,.012+.044*np.sin(a)) for a in np.linspace(0,6*np.pi,46)],.0052,5,1))
L['fence']=join(*F)
# a gull: body, head, beak, tail; wings stretched out, the page makes them beat. kind 1: beak, 2: wing
def gull(p):
    a=p.copy(); a[...,0]=np.abs(a[...,0]); d=ell(a,(0,0,0),(.058,.056,.165)); d=su(d,ell(a,(0,.030,.150),(.038,.038,.048)),.045); d=su(d,cap(a,(0,.024,.185),(0,.016,.232),.0125,.0045),.008); t=box(a,(0,.006,-.200),(.052,.0055,.070),.004); d=su(d,t,.05)
    x=a[...,0]; y=a[...,1]; z=a[...,2]; s=np.clip((x-.03)/.58,0,1); lead=.055+.060*np.sin(np.clip(s*2.1,0,1)*np.pi*.5)-.165*np.clip(s-.42,0,1)**1.35*1.9; ch=.150*(1-s**2.2)**.6*(1-.25*s)+.004; mid=lead-ch*.5; yy=y-(.018+.055*np.sin(np.clip(s/.45,0,1)*np.pi*.5)-.075*np.clip(s-.4,0,1)**1.2+.018*(1-((z-mid)/(ch*.5+1e-3))**2)*(1-s)); th=.0040+.0125*np.clip(1-np.abs((z-lead)/ch+.30)*1.1,0,1)*(1-.6*s); w=np.maximum(np.maximum(np.abs(z-mid)-ch*.5,np.abs(yy)-th),x-.605); w=np.maximum(w,.01-x)*.7
    return su(d,w,.018)
def gm(v): return np.where(v[:,2]>.196,1,np.where((np.abs(v[:,0])>.062),2,0))
L['gull']=mesh(gull,(-.63,-.09,-.29),(.63,.13,.26),.0058,5200,(.01,.03,.06,.12),mat=gm)
print({k:(len(m[0]),len(m[4])) for k,m in L.items()}); pack('../assets/props.bin',L)
look('/tmp/w/props.jpg',L,.6,.5,330,330,5,[[190,175,155],[60,50,45]]+[[205,110,80]]*8)
