# The little people of sand, their boat, what is built against them. Metres, feet at y=0, the front looks along +z.
from sdf import *
import sys
R=np.random.RandomState(7)
def mir(p,k=0): q=p.copy(); q[...,k]=np.abs(q[...,k]); return q
def rot(p,ax,w,c=(0,0,0)): # turned about an axis through c
    q=p-V(*c); s,k=np.sin(w),np.cos(w); o=q.copy(); a,b={'x':(1,2),'y':(2,0),'z':(0,1)}[ax]; o[...,a]=k*q[...,a]+s*q[...,b]; o[...,b]=-s*q[...,a]+k*q[...,b]; return o+V(*c)
def near(*S): return lambda v: np.argmin(np.stack([s(v) for s in S]),0)
def pick(kinds,*S):
    k=np.array(kinds); g=near(*S); return lambda v: k[g(v)]
def allof(*S): return lambda p: np.min(np.stack([s(p) for s in S]),0)
def rough(p,d,k=1.): return d+k*(.0040*noise(p,16,3)+.0022*noise(p,42,11))
def fan(s,at,tilt,yaw=0.,nu=33,nv=9,mat=1): # a scallop: s: how large, tilted about its hinge
    v,n,a,m,t=[],[],[],[],[]
    def P(u,w): th=(u-.5)*2.45; r=.055*w*(1-.10*abs(2*u-1)**3); k=.0022*w*np.cos((u-.5)*2*np.pi*11); y=.020*np.sin(np.clip(w*1.15,0,1)*np.pi*.5+.0)*(1-w**3*.75)*(1-.35*(2*u-1)**2)+k+.002; return np.array([r*np.sin(th),y,r*np.cos(th)-.026])
    e=1e-3
    for side in(0,1):
        k=len(v)
        for j in range(nv+1):
            for i in range(nu+1): u,w=i/nu,.06+.94*j/nv; p=P(u,w); N=np.cross(P(u,w+e)-P(u,w-e),P(u+e,w)-P(u-e,w)); N/=np.linalg.norm(N)+1e-9; N=N if N[1]>0 else -N; v.append(p-(0,.0025*side,0)); n.append(N*(1-2*side)); a.append(.65+.35*(np.cos((u-.5)*2*np.pi*11)*.5+.5)); m.append(0)
        for j in range(nv):
            for i in range(nu): A=k+j*(nu+1)+i; B=A+1; C=A+nu+1; D=C+1; t+=[[A,C,B],[B,C,D]] if side==0 else [[A,B,C],[B,D,C]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(c*n[t[:,0]]).sum(-1)<0; t[bad]=t[bad][:,::-1]; M=np.array([[np.cos(yaw),0,np.sin(yaw)],[0,1,0],[-np.sin(yaw),0,np.cos(yaw)]])@np.array([[1,0,0],[0,np.cos(tilt),-np.sin(tilt)],[0,np.sin(tilt),np.cos(tilt)]]); v=(v+np.array([0,0,.026]))*s; return (v@M.T+np.array(at)).astype(f),(n@M.T).astype(f),np.array(a,f),np.full(len(v),mat,np.uint8),t
def cloth(P,N,mat,nu=8,nv=4,two=True): # a flat piece; P(u,w) -> point
    v,n,t=[],[],[]
    for j in range(nv+1):
        for i in range(nu+1): v.append(P(i/nu,j/nv)); n.append(N)
    for j in range(nv):
        for i in range(nu): A=j*(nu+1)+i; B=A+1; C=A+nu+1; D=C+1; t+=[[A,C,B],[B,C,D]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(c*n[t[:,0]]).sum(-1)<0; t[bad]=t[bad][:,::-1]
    if two: k=len(v); v=np.concatenate([v,v-np.array(N,f)*.002]); n=np.concatenate([n,-n]); t=np.concatenate([t,t[:,::-1]+k])
    return v,n,np.ones(len(v),f),np.full(len(v),mat,np.uint8),t
L={}
# ---- one of them. 0 body, 1 hat, 2 eyes and mouth, 3 right arm, 4 left arm, 5 right leg, 6 left leg, 7 spade, 8 wooden sword, 9 shell shield, 10 metal of the spade
def body(p):
    d=ell(p,(0,.150,0),(.092,.122,.086)); d=su(d,ell(p,(0,.106,.012),(.104,.082,.096)),.035); return rough(p,d,.8)
def hat(p):
    p=rot(p,'x',-.30,(0,.235,-.01)); y=p[...,1]-.016; x=ln2(p[...,0],(p[...,2]+.012)*1.03); dome=np.maximum(ell(p,(0,.212,-.004),(.086,.074,.083)),.214-y); t=np.clip((x-.080)/.052,0,1); yb=.219-.030*t**1.25; brim=np.maximum(np.abs(y-yb)*.90-.0052,np.maximum(x-.130,.070-x)); band=np.maximum(np.abs(y-.223)-.010,np.abs(x-.0855)-.0050); return np.minimum(su(dome,brim,.010),band)
def face(p):
    q=mir(p); d=ell(q,(.033,.163,.0850),(.0135,.0180,.0085)); z=.0985-(p[...,0]**2)*2.2; m=np.maximum(np.abs(ln2(p[...,0],p[...,1]-.142)-.0165)-.0030,np.maximum(p[...,1]-.1345,np.abs(p[...,2]-z)-.0055)); return np.minimum(d,m)
def arm(s):
    def g(p): q=p*V(s,1,1); d=cap(q,(.080,.152,.004),(.116,.108,.030),.0255,.0215); d=su(d,ell(q,(.119,.102,.036),(.0235,.0235,.0235)),.012); return np.where(q[...,0]>0,rough(p,d,.6),9)
    return g
def leg(s):
    def g(p): q=p*V(s,1,1); d=cap(q,(.040,.062,.0),(.042,.022,.004),.029,.0255); d=su(d,ell(q,(.043,.0165,.018),(.029,.0175,.040)),.014); d=np.maximum(d,-p[...,1]); return np.where(q[...,0]>0,rough(p,d,.6),9)
    return g
S=(body,hat,arm(1),arm(-1),leg(1),leg(-1)); m0=mesh(allof(*S),(-.16,-.012,-.17),(.16,.34,.15),.0056,1500,(.008,.02,.045,.09),mat=pick((0,1,3,4,5,6),*S),floor=-.01) # eyes and mouth are painted on later
# the spade lies in the right hand and points forward; the sword points upwards
def hnd(p): d=cap(p,(.122,.128,-.085),(.122,.080,.125),.0072,.0072); return np.minimum(d,cap(p,(.100,.131,-.088),(.144,.131,-.088),.0085,.0085))
def bld(p): q=rot(p,'x',.225,(.122,.075,.150)); x=q[...,0]-.122; z=q[...,2]-.170; w=.036*np.where(z>.0,np.sqrt(np.clip(1-(z/.050)**2,0,1)),1.); d=np.maximum(np.maximum(np.abs(x)-w,np.abs(z)-.050),np.abs(q[...,1]-.075+x*x*5.-.004)-.0045); return d*.8
m1=mesh(hnd,(.08,.05,-.11),(.17,.15,.15),.0045,130,(.01,.02,.04,.08),mat=lambda v:np.full(len(v),7)); m2=mesh(bld,(.07,.02,.08),(.18,.11,.26),.0045,150,(.01,.02,.04,.08),mat=lambda v:np.full(len(v),10))
def swd(p): q=rot(p,'x',-.30,(.121,.10,.040)); x,y,z=q[...,0]-.121,q[...,1],q[...,2]-.040; w=.0165*np.clip((.300-y)/.030,0,1); d=np.maximum(np.maximum(np.abs(x)-w,np.abs(z)-.0065),np.maximum(.120-y,y-.300))*.85; d=np.minimum(d,box(q,(.121,.126,.040),(.030,.0070,.010),.004)); return np.minimum(d,cap(q,(.121,.074,.040),(.121,.125,.040),.0085,.0085))
m3=mesh(swd,(.08,.05,-.0),(.17,.31,.13),.0045,190,(.01,.02,.04,.08),mat=lambda v:np.full(len(v),8))
m4=fan(2.75,(-.128,.030,.082),-1.50,-.12,22,5,9)
L['mini']=join(m0,m1,m2,m3,m4)
# ---- the rowing boat. 0 wood, 1 cloth of the flag, 2 shell on its side, 3 right oar, 4 left oar, 5 the mast
def hull(p):
    x,y,z=np.abs(p[...,0]),p[...,1],p[...,2]; t=np.clip(np.abs(z)/.49,0,1); W=.182*np.sqrt(np.clip(1-t**2.6,0,1))+.002; H=.150+.060*t**2.4; B=.012+.085*t**3; k=np.clip((y-B)/(H-B),0,1); w=W*(.56+.44*k**.65); o=np.maximum(np.maximum(x-w,y-H),B-y); i=np.maximum(x-w+.019,B+.026-y); d=np.maximum(o*.8,-i*.8); d=np.maximum(d,np.abs(z)-.488)
    for a in(.30,.62): d=d+.0030*np.exp(-((k-a)/.05)**2)
    d=np.minimum(d,np.maximum(np.maximum(np.abs(x-W)-.011,np.abs(y-H)-.009),np.abs(z)-.47)); return d
def seat(p): d=9.
def seats(p):
    d=np.full(p.shape[:-1],9.,f)
    for z in(-.27,-.07,.13,.31): d=np.minimum(d,box(p,(0,.102,z),(.150 if abs(z)<.2 else .118,.008,.030),.004))
    return d
def mast(p): return np.minimum(cap(p,(0,.03,-.405),(0,.74,-.405),.0105,.0080),ell(p,(0,.750,-.405),(.016,.016,.016)))
def oar(s):
    def g(p): q=p*V(s,1,1); d=cap(q,(.10,.200,.02),(.40,.055,.02),.0075,.0065); r=rot(q,'z',-.45,(.40,.055,.02)); return np.where(q[...,0]>0,np.minimum(d,ell(r,(.435,.055,.02),(.062,.0075,.030))),9)
    return g
S=(hull,seats,mast,oar(1),oar(-1)); b0=mesh(allof(*S),(-.56,-.03,-.54),(.56,.80,.54),.0088,2100,(.015,.035,.08,.16),mat=pick((0,0,5,3,4),*S),floor=-.05)
b1=cloth(lambda u,w:(0,.735-.250*w+.125*u*(2*w-1),-.415-.38*u),(1,0,0),1,12,4)
L['boat2']=join(b0,b1,fan(2.0,(.150,.060,.02),-1.50+.20,np.pi/2,18,4,2),fan(2.0,(-.150,.060,.02),-1.50+.20,-np.pi/2,18,4,2))
# ---- the tower with the water gun. 0 wood, 1 rope, 2 the gun (a conch), 3 cloth with a shell, 4 shell on it, 5 the dark of the muzzle
def scaf(p):
    q=mir(mir(p),2); d=cap(q,(.200,-.10,.200),(.150,.500,.150),.0175,.0145)
    for y0,y1 in((.03,.27),(.27,.03)):
        a=lambda y:.200-.083*(y+.10)/1.0
    r=mir(p,2); r2=mir(p,0)
    d=np.minimum(d,cap(r,(-.190,.05,.198),(.170,.385,.170),.0105,.0095)); d=np.minimum(d,cap(r,(.190,.05,.206),(-.170,.385,.178),.0105,.0095)); d=np.minimum(d,cap(r2,(.198,.05,-.190),(.170,.385,.170),.0105,.0095))
    d=np.minimum(d,cap(r,(-.200,.265,.180),(.200,.265,.180),.0115,.0115)); d=np.minimum(d,cap(r2,(.180,.265,-.200),(.180,.265,.200),.0115,.0115)); return d
def deck(p):
    d=box(p,(0,.505,0),(.215,.013,.205),.004); q=mir(mir(p),2); d=np.minimum(d,cap(q,(.200,.50,.190),(.200,.640,.190),.0110,.0095)); r2=mir(p,0); r=p
    d=np.minimum(d,cap(r2,(.200,.622,-.200),(.200,.622,.200),.0090,.0090)); d=np.minimum(d,cap(p,(-.200,.622,-.190),(.200,.622,-.190),.0090,.0090)); return d
def post(p): return np.minimum(cap(p,(0,.50,0),(0,.640,0),.026,.020),box(p,(0,.650,0),(.034,.014,.040),.006))
def rope(p): q=mir(mir(p),2); d=9.; 
def ropes(p):
    q=mir(mir(p),2); return np.minimum(ring(q,(.168,.168),.262,.020,.0072),ring(q,(.168,.168),.276,.020,.0070))
def conch(p): # a spiral that opens forward
    q=rot(p,'x',.0,(0,.715,0)); z=q[...,2]; r=ln2(q[...,0],q[...,1]-.715); t=np.clip((z+.250)/.470,0,1); w=.012+.098*np.sin(np.clip(t*1.15,0,1)*np.pi*.5)**1.25*(1-.42*np.clip((t-.62)/.38,0,1)**1.4); a=np.arctan2(q[...,1]-.715,q[...,0]); tw=.0085*np.sin(t*30-a)*np.clip((1-t)*2.2,0,1); d=np.maximum(np.maximum(r-w-tw,-.250-z),z-.222); lip=np.maximum(np.abs(r-.062)-.013,np.abs(z-.214)-.014); d=su(d*.75,lip,.012); return np.maximum(d,-np.maximum(r-.044,.13-z))
def muz(p): z=p[...,2]; r=ln2(p[...,0],p[...,1]-.715); return np.maximum(r-.050,np.abs(z-.135)-.006)
S=(scaf,deck,post,ropes,conch,muz); c0=mesh(allof(*S),(-.25,-.12,-.29),(.25,.86,.26),.0082,3300,(.015,.035,.08,.16),mat=pick((0,0,0,1,2,5),*S),floor=-.02)
c1=cloth(lambda u,w:(-.082+.164*u,.470-(.235+.055*(1-abs(2*u-1)))*w,.206+.012*w),(0,.08,.997),3,6,5); L['cannon']=join(c0,c1,fan(1.75,(0,.290,.222),-1.52,0.,18,4,4))
# ---- stakes against whoever lands. 0 wood, 1 where it is cut, 2 rope
def stakes(p):
    d=cap(p,(-.40,.115,0),(.40,.108,.005),.0265,.0235)
    for i,x in enumerate(np.linspace(-.33,.33,6)):
        s=1 if i%2 else -1; h=.285+.03*((i*7)%3); a=(x+.012*s,-.05,-.155*s); b=(x-.010*s,h,.185*s); d=np.minimum(d,cap(p,a,b,.0205,.0170)); e=V(*b)-V(*a); e/=np.linalg.norm(e); c=V(*b); d=np.minimum(d,cap(p,tuple(c),tuple(c+e*.062),.0170,.0018))
    return d+.0035*noise(p*V(1,1,1),26,4)
def srope(p):
    d=np.full(p.shape[:-1],9.,f)
    for x in np.linspace(-.33,.33,6): q=p-V(x,.118,0); d=np.minimum(d,np.minimum(ln2(q[...,0]-.010,ln2(q[...,1],q[...,2])-.030)-.0075,ln2(q[...,0]+.010,ln2(q[...,1],q[...,2])-.030)-.0075))
    return d
def smat(v): # the bare tips
    g=near(stakes,srope)(v); y=v[:,1]; return np.where(g==1,2,np.where(y>.262,1,0))
L['spike']=mesh(allof(stakes,srope),(-.46,-.07,-.25),(.46,.42,.26),.0074,2000,(.012,.03,.07,.14),mat=smat,floor=0)
# ---- a flag on a pole that is hoisted in front of the gate. pole; cloth hangs from y=0 downwards
L['pole']=mesh(lambda p:np.minimum(np.minimum(cap(p,(0,-.10,0),(0,1.02,0),.0150,.0105),ell(p,(0,1.035,0),(.024,.024,.024))),su(ell(p,(0,.0,0),(.12,.050,.12))+.01*noise(p,18,2),cap(p,(0,-.1,0),(0,.05,0),.05,.03),.03)),(-.16,-.06,-.16),(.16,1.08,.16),.0105,420,(.015,.04,.09,.2),mat=lambda v:np.where((ln2(v[:,0],v[:,2])>.026)&(v[:,1]<.2),1,0),floor=0)
L['bann']=join(cloth(lambda u,w:(.012+.40*u,-.25*w,0),(0,0,1),0,14,6),fan(1.75,(.185,-.178,.005),-1.555,0.,18,4,1),fan(1.75,(.185,-.178,-.005),-1.555,np.pi,18,4,1))
print({k:(len(m[0]),len(m[4])) for k,m in L.items()})
if len(sys.argv)<2: pack('../assets/army.bin',L)
C=[[214,184,140],[50,110,210],[40,36,40],[205,176,136],[205,176,136],[195,166,126],[195,166,126],[150,110,70],[170,130,84],[238,226,205],[180,184,190]]
look('/tmp/w/army.jpg',L,.25,.42,620,560,3,C)
