# Things as they lie on a real beach: a wooden water wheel, a life ring, an ice box, a pump on floats, a spade, concrete, rocks, a sea turtle, an octopus, a natural sponge, dune grass. Metres, feet at y=0, looking along +z.
from sdf import *
import numpy as np
L={}; R=np.random.RandomState(21)
def rot(p,ax,w,c=(0,0,0)):
    q=p-V(*c); s,k=np.sin(w),np.cos(w); i,j={'x':(1,2),'y':(2,0),'z':(0,1)}[ax]; o=q.copy(); o[...,i]=k*q[...,i]+s*q[...,j]; o[...,j]=-s*q[...,i]+k*q[...,j]; return o+V(*c)
def mir(p): q=p.copy(); q[...,0]=np.abs(q[...,0]); return q
def near(*S): return lambda v: np.argmin(np.stack([s(v) for s in S]),0)
unit=lambda a: np.array(a,float)/np.linalg.norm(a)
# ---------- beams with broken edges; the light in the corners is reckoned from all of them together
class Frame:
    def __init__(s): s.B=[]; s.M=[]
    def beam(s,a,b,w,h,k=0,up=(0,1,0),bv=.0035):
        a,b=np.array(a,float),np.array(b,float); T=unit(b-a); S=np.cross(T,np.array(up,float)); S=unit(S) if np.linalg.norm(S)>1e-3 else unit(np.cross(T,[1,0,0])); U=np.cross(S,T); c=(a+b)/2; e=np.array([np.linalg.norm(b-a)/2,w/2,h/2]); s.B.append((c,np.stack([T,S,U]),e)); X=np.stack([T,S,U]); v,n=[],[]
        ix={}
        for ax in range(3):
            for sg in(-1,1):
                for i in(-1,1):
                    for j in(-1,1):
                        q=np.zeros(3); q[ax]=sg*e[ax]; o=[(ax+1)%3,(ax+2)%3]; q[o[0]]=i*(e[o[0]]-bv); q[o[1]]=j*(e[o[1]]-bv); m=np.zeros(3); m[ax]=sg; sx=[0,0,0]; sx[ax]=sg; sx[o[0]]=i; sx[o[1]]=j; ix[(ax,tuple(sx))]=len(v); v.append(c+q@X); n.append(m@X)
        t=[]
        def tri(*q):
            A,B_,C=[np.array(v[i]) for i in q]; N=np.cross(B_-A,C-A); t.append(q if N@(n[q[0]]+n[q[1]]+n[q[2]])>0 else (q[0],q[2],q[1]))
        for ax in range(3):
            o=[(ax+1)%3,(ax+2)%3]
            for sg in(-1,1):
                def g(i,j): sx=[0,0,0]; sx[ax]=sg; sx[o[0]]=i; sx[o[1]]=j; return ix[(ax,tuple(sx))]
                tri(g(-1,-1),g(1,-1),g(1,1)); tri(g(-1,-1),g(1,1),g(-1,1))
        for ax in range(3): # edges along ax: between the faces of the two others
            o=[(ax+1)%3,(ax+2)%3]
            for i in(-1,1):
                for j in(-1,1):
                    def g(f_,l): sx=[0,0,0]; sx[ax]=l; sx[o[0]]=i; sx[o[1]]=j; return ix[(f_,tuple(sx))]
                    tri(g(o[0],-1),g(o[0],1),g(o[1],1)); tri(g(o[0],-1),g(o[1],1),g(o[1],-1))
        for i in(-1,1):
            for j in(-1,1):
                for k_ in(-1,1): tri(ix[(0,(i,j,k_))],ix[(1,(i,j,k_))],ix[(2,(i,j,k_))])
        s.M.append((np.array(v,f),np.array(n,f),np.ones(len(v),f),np.full(len(v),k,np.uint8),np.array(t)))
    def add(s,m): s.M.append(m)
    def sdf(s,p):
        d=np.full(p.shape[:-1],9.)
        for c,X,e in s.B: q=np.abs((p-c)@X.T)-e; d=np.minimum(d,ln(np.maximum(q,0))+np.minimum(q.max(-1),0))
        return d
    def done(s,ao=(.01,.03,.07,.14),floor=None):
        v,n,a,m,t=join(*s.M); a=np.zeros(len(v),f)
        for d,w in zip(ao,(.25,.3,.25,.2)):
            q=v+n*d; g=s.sdf(q)
            if floor is not None: g=np.minimum(g,q[:,1]-floor)
            a+=w*np.clip(g/d,0,1)
        return v,n,np.clip(a*1.1,0,1),m,t
# ---------- the wheel: turns about z, water runs along x. 0 what stands, 1 what turns (wood), 2 what turns (iron)
CY=.265; W=Frame(); N=12; RO=.235
for e in(-1,1):
    z=e*.150; W.beam((-.150,-.07,z),(.012,CY+.045,z),.026,.030,0); W.beam((.150,-.07,z),(-.012,CY+.045,z),.026,.030,0); W.beam((-.105,.075,z+e*.006),(.105,.075,z+e*.006),.018,.024,0); W.beam((-.045,CY+.030,z),(.045,CY+.030,z),.034,.026,0)
for x in(-.118,.118): W.beam((x,.012,-.165),(x,.012,.165),.022,.022,0)
for e in(-1,1):
    z=e*.088
    for i in range(N):
        a,b=2*np.pi*i/N,2*np.pi*(i+1)/N; q=lambda w,r: (np.cos(w)*r,CY+np.sin(w)*r,z); W.beam(q(a,RO-.028),q(b,RO-.028),.014,.030,1,up=(np.cos((a+b)/2),np.sin((a+b)/2),0),bv=.0025)
    for i in range(6): a=2*np.pi*i/6+.26; W.beam((np.cos(a)*.018,CY+np.sin(a)*.018,z*.97),(np.cos(a)*(RO-.03),CY+np.sin(a)*(RO-.03),z*.97),.016,.020,1,up=(-np.sin(a),np.cos(a),0),bv=.0025)
for i in range(N):
    a=2*np.pi*(i+.5)/N; d=np.array([np.cos(a),np.sin(a),0]); s_=np.array([-np.sin(a),np.cos(a),0]); c=np.array([0,CY,0]); W.beam(c+d*(RO-.012)+[0,0,-.106],c+d*(RO-.012)+[0,0,.106],.011,.082,1,up=tuple(d*.96+s_*.28),bv=.0025)
W.add(tube([(0,CY,-.185),(0,CY,-.10),(0,CY,.10),(0,CY,.185)],[.0135]*4,10,2)); W.add(tube([(0,CY,-.110),(0,CY,-.109),(0,CY,.109),(0,CY,.110)],[.001,.030,.030,.001],12,2))
L['mill']=W.done(floor=-.05)
# ---------- a life ring: 0 the ring, 1 its line
T=np.linspace(0,2*np.pi,45); ringm=tube([(np.sin(a)*.178,.058,np.cos(a)*.178) for a in T],.060,14,0); rope=[]
for i in range(4):
    w0=i*np.pi/2+.30; rope.append(tube([(np.sin(w0+(np.pi/2-.60)*k/12)*(.243+.018*np.sin(k/12*np.pi)),.060-.030*np.sin(k/12*np.pi),np.cos(w0+(np.pi/2-.60)*k/12)*(.243+.018*np.sin(k/12*np.pi))) for k in range(13)],.0065,6,1))
for i in range(4):
    w0=i*np.pi/2; c=np.array([np.sin(w0)*.178,.058,np.cos(w0)*.178]); d=np.array([np.sin(w0),0,np.cos(w0)]); s_=np.array([np.cos(w0),0,-np.sin(w0)])
    for e in(-.055,.055): rope.append(tube([c+s_*e+d*np.cos(b)*.0645+np.array([0,np.sin(b)*.0645,0]) for b in np.linspace(0,2*np.pi,15)],.0050,5,1))
L['ring']=join(ringm,*rope)
# ---------- an ice box: 0 body, 1 lid (hinge at y .205, z -.115), 2 metal, 3 ice
def ibody(p): d=box(p,(0,.105,0),(.172,.105,.118),.022); d=ss(d,box(p,(0,.150,0),(.148,.110,.094),.014),.004); return np.minimum(d,box(p,(0,.012,0),(.176,.012,.122),.008))
def ilid(p): d=box(p,(0,.226,0),(.180,.022,.126),.016); d=su(d,box(p,(0,.246,0),(.140,.008,.090),.006),.006); return d
def imet(p): q=mir(p); d=box(q,(.0,.196,.121),(.020,.026,.006),.003); return np.minimum(d,np.minimum(cap(q,(.176,.120,.070),(.190,.150,.0),.0060,.0060),cap(q,(.190,.150,0),(.176,.120,-.070),.0060,.0060)))
def iice(p): return p[...,1]-.176+.030*noise(p,26,3)+np.maximum(0,np.maximum(np.abs(p[...,0])-.146,np.abs(p[...,2])-.092))*9
S=(ibody,imet,iice); km=np.array([0,2,3]); A_=mesh(lambda p:np.minimum(ibody(p),np.minimum(imet(p),iice(p))),(-.21,-.01,-.15),(.21,.24,.15),.0056,3200,(.008,.02,.05,.10),mat=lambda v:km[near(*S)(v)],floor=0); B_=mesh(ilid,(-.20,.19,-.14),(.20,.27,.14),.0056,900,(.008,.02,.05,.10),mat=lambda v:np.full(len(v),1)); L['icebox']=join(A_,B_)
# ---------- a pump that swims: 0 floats, 1 deck of planks, 2 painted iron, 3 bare iron, 4 hose
def pfl(p): q=mir(p); d=box(q,(.170,-.005,0),(.062,.062,.300),.055); a=np.abs(((q[...,2]+.6)%.15)-.075); return d-.004*np.clip(1-np.abs(a-.0)*60,0,1)
def pdk(p): d=box(p,(0,.066,0),(.215,.010,.235),.004); a=np.abs(((p[...,2]+.6)%.094)-.047); return np.maximum(d,.0035-(.047-a))
def ppt(p): d=cap(p,(-.070,.150,-.020),(.085,.150,-.020),.066,.066); d=np.minimum(d,ring(rot(p,'z',np.pi/2,(.098,.150,-.020)),(.098,-.020),.150,.050,.020)); d=np.minimum(d,box(p,(-.055,.230,-.020),(.045,.022,.040),.008)); return np.minimum(d,box(p,(.0,.088,-.020),(.080,.016,.055),.004))
def pme(p): d=cap(p,(.030,.150,.060),(.0,.150,.100),.024,.024); d=su(d,cap(p,(0,.140,.100),(0,.268,.100),.022,.017),.01); d=np.minimum(d,drum(p,(0,.100),.205,.217,.036,.036,.003)); d=np.minimum(d,drum(p,(0,.100),.262,.276,.026,.024,.003)); q=p-V(-.150,0,-.020); return np.minimum(d,cap(p,(-.128,.150,-.020),(-.150,.150,-.020),.030,.030))
def pho(p): d=ring(p,(-.110,.150),.092,.055,.017); d=np.minimum(d,ring(p,(-.110,.150),.122,.052,.017)); return np.minimum(d,cap(p,(.120,.145,-.02),(.185,-.080,-.02),.024,.024))
S=(pfl,pdk,ppt,pme,pho); L['pump']=mesh(lambda p:np.minimum(np.minimum(np.minimum(pfl(p),pdk(p)),np.minimum(ppt(p),pme(p))),pho(p)),(-.25,-.10,-.32),(.25,.29,.32),.0082,7000,(.012,.03,.07,.14),mat=near(*S))
# ---------- a spade: 0 steel, 1 wood, 2 the grip
def sbl(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; w=.056+.004*np.clip(y/.17,0,1); w=w*np.sqrt(np.clip(y/.040+.10,0,1)); bow=.016*(x/.06)**2-.010*np.clip(y/.17,0,1); d=np.maximum(np.abs(x)-w,np.maximum(np.abs(z+bow-.004)-.0024,np.maximum(-y,y-.172))); d=d*.8; d=su(d,cap(p,(0,.105,.004),(0,.225,.006),.0045,.0125),.014); return np.minimum(d,box(mir(p),(.040,.171,.004),(.018,.003,.008),.002))
def swd(p): return cap(p,(0,.215,.006),(0,.420,.006),.0100,.0092)
def sgr(p):
    q=mir(p); d=cap(q,(.0,.418,.006),(.036,.456,.006),.0072,.0062); d=np.minimum(d,cap(q,(.036,.456,.006),(.040,.478,.006),.0062,.0062)); return np.minimum(d,cap(p,(-.043,.484,.006),(.043,.484,.006),.0092,.0092))
S=(sbl,swd,sgr); L['spade']=mesh(lambda p:np.minimum(np.minimum(sbl(p),swd(p)),sgr(p)),(-.075,-.01,-.035),(.075,.51,.035),.0030,4200,(.005,.012,.03,.06),mat=near(*S))
# ---------- concrete with four legs
def tetra(p):
    c=V(0,.205,0); D=[(0,1,0)]+[(np.sin(a)*.943,-.333,np.cos(a)*.943) for a in(.5,.5+2.094,.5+4.189)]; d=ell(p,(0,.205,0),(.088,.088,.088))
    for a in D: a=np.array(a,f); q=p-c; t=q@a; r=ln(q-t[...,None]*a); k=np.maximum((r-(.092-.150*t))*.985,np.maximum(t-.222,-t)); k=-su(-k,-(t+(r-(.092-.150*t))-.216)*.707,.004); d=su(d,k,.016)
    return d+.0035*noise(p,34,2)+.0022*noise(p,85,5)
L['tetra2']=mesh(tetra,(-.34,-.02,-.34),(.34,.46,.34),.0088,2600,(.02,.05,.1,.2),floor=0)
# ---------- rocks: broken faces, worn edges
def rock(seed,r):
    Q=np.random.RandomState(seed); C=[(unit(Q.normal(size=3)),Q.uniform(.70,.97)) for _ in range(15)]
    def s(p):
        d=ell(p,(0,0,0),r)*1.0
        for a,k in C: a=np.array(a,f); d=-su(-d,-((p@a)-k*np.sqrt(((a*V(*r))**2).sum())),.010)
        return d+.012*noise(p,13,seed)+.006*noise(p,34,seed+3)+.003*noise(p,80,seed+5)
    return s
L['rock0']=mesh(rock(4,(.185,.135,.155)),(-.24,-.19,-.22),(.24,.19,.22),.0085,2600,(.01,.03,.07,.14)); L['rock1']=mesh(rock(9,(.165,.150,.180)),(-.22,-.20,-.24),(.22,.20,.24),.0085,2600,(.01,.03,.07,.14))
# ---------- a natural sponge
LB=[((0,.085,0),(.150,.095,.130)),((.085,.110,.050),(.085,.085,.080)),((-.090,.120,-.030),(.085,.095,.085)),((.010,.160,-.050),(.090,.080,.080)),((-.030,.100,.090),(.085,.075,.060))]; H=[]
for _ in range(210): (c,r)=LB[R.randint(5)]; d=unit(R.normal(size=3)); d[1]=abs(d[1]) if R.uniform()<.85 else d[1]; H.append((np.array(c)+d*np.array(r)*1.0,R.uniform(.006,.019)))
def sponge(p):
    d=9.
    for c,r in LB: d=su(d,ell(p,c,r),.030) if not np.isscalar(d) else ell(p,c,r)
    d=d+.020*noise(p,15,5)+.008*noise(p,42,9)
    for c,r in H: d=ss(d,ln(p-V(*c))-r,.006)
    return d
L['sponge2']=mesh(sponge,(-.22,-.03,-.19),(.22,.28,.19),.0060,5200,(.006,.015,.035,.08),floor=0)
# ---------- a sea turtle: 0 shell, 1 eye, 2 head and tail, 3..6 flippers
def tsh(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; w=.205*(1-.34*np.clip(-(z+.02)/.26,0,1)**1.6)+.004*np.cos(z*70)*np.clip((-z)*8,0,1); q=p.copy(); q[...,0]=x*.205/w; d=ell(q,(0,.060,-.01),(.200,.092,.262)); d=np.maximum(d,-(y-.040)); d=su(d,ell(q,(0,.046,-.01),(.212,.016,.274)),.010); r=np.abs(((z+.52)%.092)-.046); return d-.0055*np.clip(1-np.abs(x)/.030,0,1)*np.clip(1-r*18,0,1)
def tey(p): return ell(mir(p),(.030,.084,.338),(.0075,.0085,.0085))
def thd(p): d=ell(p,(0,.074,.330),(.040,.036,.056)); d=su(d,ell(p,(0,.066,.378),(.022,.022,.022)),.018); d=su(d,cap(p,(0,.052,.21),(0,.068,.30),.040,.031),.02); d=su(d,ell(p,(0,.034,0),(.165,.022,.22)),.02); return np.minimum(d,cap(p,(0,.034,-.24),(0,.024,-.320),.014,.004))
def tfr(p,sg):
    q=p.copy(); q[...,0]=q[...,0]*sg; a=q-V(.145,.040,.165); u=np.clip(a[...,0]/.27,0,1); cz=.045*np.sin(u*2.2)-.170*u**2; w=.044*np.sqrt(np.clip(1-u**2.2,0,1))*(.75+.6*u*(1-u))+.003; th=.0095*(1-.6*u)+.0015; return np.maximum(np.maximum(np.abs(a[...,2]-cz)-w,np.abs(a[...,1]+.012*u)-th),np.maximum(-a[...,0]-.03,a[...,0]-.27))*.72
def tba(p,sg): q=p.copy(); q[...,0]=q[...,0]*sg; return ell(rot(q,'y',.95,(.115,.036,-.195)),(.190,.034,-.195),(.082,.0095,.036))
S=(tsh,tey,thd,lambda p:np.where(p[...,0]>0,tfr(p,1),9),lambda p:np.where(p[...,0]<=0,tfr(p,-1),9),lambda p:np.where(p[...,0]>0,tba(p,1),9),lambda p:np.where(p[...,0]<=0,tba(p,-1),9))
L['turtle2']=mesh(lambda p:np.minimum(np.minimum(tsh(p),tey(p)),np.minimum(thd(p),np.minimum(np.minimum(tfr(p,1),tfr(p,-1)),np.minimum(tba(p,1),tba(p,-1))))),(-.44,-.01,-.42),(.44,.17,.43),.0070,6200,(.01,.025,.05,.1),mat=near(*S),floor=0)
# ---------- an octopus on the sand: 0 body, 1 eye, 3..10 arms
def ohd(p): d=ell(rot(p,'x',-.50,(0,.13,-.09)),(0,.135,-.125),(.088,.074,.145)); d=su(d,ell(p,(0,.105,.010),(.068,.060,.066)),.045); d=su(d,ell(mir(p),(.040,.142,.030),(.026,.027,.026)),.014); d=su(d,ell(p,(0,.040,.0),(.108,.040,.105)),.040); return d+.006*noise(p,30,4)+.003*noise(p,75,8)
def oey(p): return ell(mir(p),(.0575,.150,.038),(.0105,.0095,.0125))
O=[mesh(lambda p:np.minimum(ohd(p),oey(p)),(-.16,-.01,-.32),(.16,.27,.16),.0056,3200,(.008,.02,.05,.1),mat=near(ohd,oey),floor=0)]
for i in range(8):
    w=i*np.pi/4+.39; P=[]; K=16; sg=1 if i%2 else -1; cu=1.1+.35*np.sin(i*2.3)
    for k in range(K+1): s=k/K; r=.055+.40*s-.13*s**3; a=w+sg*(.30*np.sin(s*3.4)+cu*np.clip(s-.55,0,1)**1.7*2.6); y=.052*(1-s)**1.6+.012+.012*np.sin(s*9+i)**2*s; P.append((np.sin(a)*r,y,np.cos(a)*r))
    O.append(tube(P,[.040*(1-k/K)**.9+.0035 for k in range(K+1)],8,3+i,.82))
L['octo']=join(*O)
# ---------- a shore crab: 0 body and claws, 1 eye, 2..9 legs
def cbd(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; ax=np.abs(x); w=.079-.030*np.clip(-(z-.004)/.050,0,1)**1.2-.022*np.clip((z-.022)/.034,0,1)**2; q=p.copy(); q[...,0]=x*.079/np.maximum(w,.02); d=ell(q,(0,.045,.0),(.079,.0265,.050))*.9; d=d-.0022*np.clip(np.sin(np.arctan2(z+.02,ax)*17),0,1)*np.clip((ax-.045)*40,0,1)*np.clip((z+.004)*60,0,1); d=np.maximum(d,-(y-.022)); d=su(d,ell(p,(0,.034,.010),(.056,.020,.040)),.010); d=d-.0018*np.exp(-((ax-.022)/.006)**2)*np.clip((y-.05)*80,0,1)
    for s in(-1,1):
        k=1.0 if s>0 else .86; d=su(d,cap(p,(s*.048,.036,.030),(s*.086,.040,.058),.0105,.0130*k),.006); d=su(d,cap(p,(s*.086,.040,.058),(s*.070,.042,.088),.0135*k,.0150*k),.005); c=ell(p,(s*.052,.042,.110),(.0205*k,.0165*k,.034*k)); f_=cap(p,(s*.058,.044,.128),(s*.030,.041,.158),.0082*k,.0026); g_=cap(p,(s*.044,.050,.120),(s*.020,.050,.146),.0072*k,.0022); d=su(d,su(c,np.minimum(f_,g_),.004),.005); d=np.minimum(d,cap(p,(s*.015,.050,.044),(s*.0185,.058,.052),.0036,.0032))
    return d+.0022*noise(p,120,2)+.0014*noise(p,260,5)
def cey(p): return ln(mir(p)-V(.0190,.0600,.0535))-.0046
C_=[mesh(lambda p:np.minimum(cbd(p),cey(p)),(-.13,.0,-.07),(.13,.09,.18),.0030,5200,(.005,.012,.03,.06),mat=near(cbd,cey))]
for s in(0,1):
    for i in range(4):
        x=1 if s else -1; z=.016-.019*i; w=np.radians(30-27*i); h=np.array([x*.054,.036,z*1.05]); k=h+np.array([x*np.cos(w)*.046,.020,np.sin(w)*.046]); e=k+np.array([x*np.cos(w)*.038,-.026,np.sin(w)*.038]); g=e+np.array([x*np.cos(w)*.018,-.031,np.sin(w)*.018]); C_.append(tube([h,(h+k)/2,k,(k+e)/2,e,(e+g)/2,g],[.0085,.0098,.0078,.0072,.0056,.0042,.0012],6,2+s*4+i,.75))
L['crab2']=join(*C_)
# ---------- dune grass: long thin blades, a few dry ones, some seed heads
v,n,a,m,t=[],[],[],[],[]
for i in range(44):
    w=R.uniform(0,6.28); r=.085*np.sqrt(R.uniform()); h=R.uniform(.30,.62); b_=R.uniform(.05,.34)*(h/.5); d=np.array([np.sin(w),0,np.cos(w)]); s=np.array([d[2],0,-d[0]]); o=d*r; b=len(v); dry=1 if R.uniform()<.30 else 0; K=5
    for k in range(K+1):
        f_=k/K; c=o+d*b_*f_**2.2+np.array([0,h*(f_-.20*f_**2.6),0]); wd=.0042*(1-f_)**.6+.0004
        for e in(-1,1): v.append(tuple(c+s*wd*e)); nn=np.array([0,.85,0])+d*-.25+s*e*.35; n.append(tuple(nn/np.linalg.norm(nn))); a.append(.25+.75*f_); m.append(1+dry)
        if k: A=b+(k-1)*2; t.extend([[A,A+1,A+2],[A+1,A+3,A+2]])
L['marram']=(np.array(v,f),np.array(n,f),np.array(a,f),np.array(m,np.uint8),np.array(t))
print({k:(len(m[0]),len(m[4])) for k,m in L.items()}); pack('../assets/real.bin',L)
look('/tmp/w/real.jpg',L,.6,.45,330,330,5,[[200,170,130],[90,70,55],[170,60,50],[150,150,155],[60,60,65]]+[[190,120,90]]*8)
