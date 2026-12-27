# Animals and things that help against sea and crabs, a block of a wall, palms and grass. Metres, feet at y=0, looking along +z.
from sdf import *
import numpy as np
L={}; R=np.random.RandomState(11)
def rot(p,ax,w,c=(0,0,0)): # turn the space round an axis through c
    q=p-V(*c); s,k=np.sin(w),np.cos(w); i,j={'x':(1,2),'y':(2,0),'z':(0,1)}[ax]; o=q.copy(); o[...,i]=k*q[...,i]+s*q[...,j]; o[...,j]=-s*q[...,i]+k*q[...,j]; return o+V(*c)
def mir(p): q=p.copy(); q[...,0]=np.abs(q[...,0]); return q
def near(*S): return lambda v: np.argmin(np.stack([s(v) for s in S]),0) # which piece a point belongs to
# ---- a block of sand wall with two teeth
def block(p): # below, sand is heaped against it on all sides, as steep as sand lies
    x,y,z=p[...,0],p[...,1],p[...,2]; f_=np.clip(.150-y,0,.40); f_=f_*f_/(f_+.05)*.95; d=(box(p,(0,.0,0),(.141,.292,.078),.016)-f_)*.72; q=p.copy(); q[...,0]=np.abs(x)-.071; d=np.minimum(d,box(q,(0,.325,0),(.044,.050,.074),.011)); d=su(d,box(p,(0,.262,0),(.142,.014,.092),.008),.010); return d+.006*noise(p,9,3)+.004*noise(p,24,11)
L['block']=mesh(block,(-.52,-.24,-.46),(.52,.39,.46),.0105,900,(.012,.03,.07,.14),floor=-.30)
# ---- tetrapod
def tetra(p):
    D=[(0,1,0)]+[(np.sin(a)*.943,-.333,np.cos(a)*.943) for a in(.5,.5+2.094,.5+4.189)]; d=ell(p,(0,.205,0),(.085,.085,.085))
    for a in D: a=np.array(a); d=su(d,cap(p,(0,.205,0),tuple(np.array([0,.205,0])+a*.205),.082,.060),.035)
    return d+.004*noise(p,16,2)
L['tetra']=mesh(tetra,(-.34,-.02,-.34),(.34,.50,.34),.0095,1500,(.02,.05,.1,.2),floor=0)
# ---- corals: a bush of branches, a fan, a round one on a stone
B=[]
def grow(a,d,r,n):
    b=a+d*R.uniform(.075,.115); B.append((a,b,r,r*.86)); 
    if n==0: return
    for _ in range(2 if n<3 else 3): e=d+R.normal(size=3)*.52; e[1]=abs(e[1])*.8+.38; grow(b,e/np.linalg.norm(e),r*.84,n-1)
for k in range(4): w=k*1.57+.4; grow(np.array([np.sin(w)*.05,.05,np.cos(w)*.05]),np.array([np.sin(w)*.55,.8,np.cos(w)*.55]),.0215,3)
def coral(p):
    d=ell(p,(0,.0,0),(.20,.075,.17))+.02*noise(p,14,4)
    for a,b,r0,r1 in B: d=su(d,cap(p,tuple(a),tuple(b),r0,r1),.014)
    return d
def brain(p): r=np.sqrt(((p-V(.21,.05,.06))**2).sum(-1)); return ell(p,(.21,.05,.06),(.105,.085,.10))-.006*np.sin(noise(p,26,7)*26)
def cm(v): return np.where(brain(v)<coral(v),2,0)
L['coral']=mesh(lambda p:np.minimum(coral(p),brain(p)),(-.40,-.04,-.40),(.40,.52,.40),.0078,5200,(.01,.025,.06,.12),mat=cm,floor=0)
# ---- sponge
H=[(R.uniform(-.17,.17),R.uniform(.02,.30),R.uniform(-.13,.13),R.uniform(.012,.030)) for _ in range(150)]
def sponge(p):
    d=box(p,(0,.145,0),(.17,.135,.125),.07)+.03*noise(p,8,5)
    for x,y,z,r in H:
        c=np.array([x,y,z]); m=max(abs(x)/.17,abs(y-.145)/.135,abs(z)/.125,.3); c=np.array([x/m,.145+(y-.145)/m,z/m])*.985; d=ss(d,ln(p-V(*c))-r,.008)
    return d
L['sponge']=mesh(sponge,(-.24,-.04,-.20),(.24,.36,.20),.0066,3600,(.008,.02,.04,.09),floor=0)
# ---- swimming ring with a duck's head
def dring(p): return ring(p,(0,-.02),.085,.175,.078)
def dhead(p): d=ell(p,(0,.245,.165),(.086,.084,.088)); d=su(d,cap(p,(0,.12,.165),(0,.21,.165),.070,.060),.03); d=su(d,cap(p,(0,.12,-.22),(0,.185,-.275),.040,.016),.03); q=mir(p); return su(d,ell(q,(.235,.125,-.05),(.030,.045,.085)),.02)
def dbeak(p): return np.minimum(ell(p,(0,.236,.262),(.042,.012,.040)),ell(p,(0,.222,.255),(.034,.010,.032)))
def deye(p): q=mir(p); return ell(q,(.046,.268,.232),(.018,.021,.016))
S=(lambda p:su(dring(p),dhead(p),.015),deye,dbeak); L['duck']=mesh(lambda p:np.minimum(np.minimum(S[0](p),S[1](p)),S[2](p)),(-.30,-.02,-.34),(.30,.36,.33),.0072,3800,(.012,.03,.07,.14),mat=near(*S))
# ---- penguin. 0 body, 1 eye, 2 wing, 3 beak and feet
def pbody(p): d=ell(p,(0,.185,0),(.118,.170,.108)); d=su(d,ell(p,(0,.345,.012),(.078,.080,.080)),.05); return su(d,cap(p,(0,.05,-.09),(0,.022,-.155),.040,.012),.04)
def peye(p): q=mir(p); return ell(q,(.034,.366,.078),(.0135,.0155,.010))
def pwing(p): q=rot(mir(p),'z',-.30,(.105,.27,0)); return ell(q,(.118,.175,-.005),(.017,.112,.046))
def pfeet(p): q=mir(p); d=ell(q,(.048,.014,.060),(.040,.014,.062)); return np.minimum(d,cap(p,(0,.342,.080),(0,.332,.132),.019,.005))
S1=(pbody,peye,pwing,pfeet); L['penguin']=mesh(lambda p:np.minimum(np.minimum(pbody(p),peye(p)),np.minimum(pwing(p),pfeet(p))),(-.21,-.01,-.19),(.21,.45,.16),.0060,4200,(.01,.025,.05,.1),mat=near(*S1),floor=0)
# ---- baby whale, swims at y=0. 0 body, 1 eye, 2 tail, 3 fins
def wbody(p): d=ell(p,(0,.02,.10),(.235,.200,.38)); d=su(d,ell(p,(0,.02,.28),(.205,.165,.23)),.08); d=su(d,cap(p,(0,.02,-.12),(0,.035,-.52),.145,.040),.10); return ss(d,cap(p,(0,.225,.13),(0,.17,.13),.016,.010),.012)
def weye(p): q=mir(p); return ell(q,(.196,.035,.300),(.018,.020,.018))
def wtail(p): q=mir(p); d=ell(rot(q,'y',.62,(0,.04,-.55)),(.105,.04,-.60),(.115,.016,.052)); return su(d,cap(p,(0,.036,-.48),(0,.04,-.59),.036,.022),.03)
def wfin(p): q=rot(rot(mir(p),'z',.55,(.19,-.06,.16)),'y',-.55,(.19,-.06,.16)); return ell(q,(.285,-.06,.15),(.110,.014,.050))
S2=(wbody,weye,wtail,wfin); L['whale']=mesh(lambda p:np.minimum(su(wbody(p),wtail(p),.02),np.minimum(weye(p),su(wfin(p),wbody(p)+.03,.02))),(-.42,-.24,-.72),(.42,.26,.54),.0125,4600,(.02,.05,.1,.2),mat=near(*S2))
# ---- turtle. 0 shell, 1 eye, 2 head and tail, 3..6 flippers
def tshell(p): d=ell(p,(0,.085,-.01),(.205,.125,.245)); d=np.maximum(d,-(p[...,1]-.045)); return su(d,ell(p,(0,.062,-.01),(.225,.030,.265)),.012)
def teye(p): q=mir(p); return ell(q,(.036,.108,.345),(.010,.012,.010))
def thead(p): d=ell(p,(0,.092,.325),(.050,.044,.066)); d=su(d,cap(p,(0,.060,.20),(0,.085,.30),.045,.036),.02); d=su(d,ell(p,(0,.045,0),(.18,.030,.22)),.02); return np.minimum(d,cap(p,(0,.045,-.24),(0,.030,-.315),.020,.005))
def tfl(p,f): q=mir(p); return ell(rot(q,'y',-.75 if f else .85,(.15,.045,.15 if f else -.17)),(.255,.040,.15 if f else -.17),(.125 if f else .085,.014,.052 if f else .044))
S3=(tshell,teye,thead,lambda p:np.where(p[...,0]>0,tfl(p,1),9),lambda p:np.where(p[...,0]<=0,tfl(p,1),9),lambda p:np.where(p[...,0]>0,tfl(p,0),9),lambda p:np.where(p[...,0]<=0,tfl(p,0),9))
L['turtle']=mesh(lambda p:np.minimum(np.minimum(tshell(p),teye(p)),np.minimum(thead(p),np.minimum(tfl(p,1),tfl(p,0)))),(-.42,-.01,-.42),(.42,.23,.42),.0085,4600,(.012,.03,.06,.12),mat=near(*S3),floor=0)
# ---- octopus. 0 head, 1 eye, 3..10 arms
def ohead(p): d=ell(rot(p,'x',.25,(0,.12,0)),(0,.255,-.03),(.135,.165,.150)); d=su(d,ell(p,(0,.10,.02),(.120,.085,.115)),.06); q=mir(p); return su(d,ell(q,(.066,.170,.100),(.036,.040,.032)),.018)
def oeye(p): q=mir(p); return ell(q,(.070,.178,.126),(.028,.029,.018))
S4=(ohead,oeye); O=[mesh(lambda p:np.minimum(ohead(p),oeye(p)),(-.20,-.01,-.24),(.20,.46,.18),.0070,2600,(.012,.03,.07,.14),mat=near(*S4),floor=0)]
for i in range(8):
    w=i*np.pi/4+.39; P=[]; 
    for k in range(13): s=k/12; r=.07+.36*s-.05*s**4; a=w+.55*np.sin(s*3.0)*(1 if i%2 else -1)*s; y=.075*(1-s)**1.4+.022+.075*max(0,s-.72)**1.0*(1 if i%3 else .4); P.append((np.sin(a)*r,y,np.cos(a)*r))
    O.append(tube(P,[.044*(1-k/12)**.8+.0065 for k in range(13)],7,3+i))
L['squid']=join(*O)
# ---- pit: 0 rim of sand, 1 the dark hole, 2 lid of leaves
v,n,a,m,t=[],[],[],[],[]
def fan(rad,y,k,q=28,wob=0):
    b=len(v); v.append((0,y,0)); n.append((0,1,0)); a.append(1); m.append(k)
    for i in range(q): w=2*np.pi*i/q; r=rad*(1+wob*np.sin(i*2.7)); v.append((np.sin(w)*r,y,np.cos(w)*r)); n.append((0,1,0)); a.append(.8); m.append(k)
    for i in range(q): t.append([b,b+1+i,b+1+(i+1)%q])
fan(.235,.012,1); 
for i in range(9): # leaves across the hole
    w=2*np.pi*i/9+.1*np.sin(i*5); b=len(v); d=np.array([np.sin(w),0,np.cos(w)]); s=np.array([d[2],0,-d[0]])
    for k in range(7): f_=k/6; r=.285-.30*f_; h=.030+.030*np.sin(f_*3.1)+.006*(i%3); wd=.062*np.sin(np.clip(f_*1.05+.12,0,1)*np.pi)**.7; 
    for k in range(7):
        f_=k/6; r=.285-.30*f_; h=.030+.026*np.sin(f_*3.1)+.006*(i%3); wd=.066*np.sin(np.clip(f_*.9+.10,0,1)*np.pi)**.7
        for e in(-1,0,1): v.append(tuple(d*r+s*wd*e+np.array([0,h-(.010 if e else 0),0]))); q_=np.array([0,1,0])+s*e*.35; n.append(tuple(q_/np.linalg.norm(q_))); a.append(.75 if e else 1); m.append(2)
        if k:
            for e in(0,1): A=b+(k-1)*3+e; C=b+k*3+e; t.extend([[A,C,A+1],[A+1,C,C+1]])
v0,n0,a0,m0=np.array(v,f),np.array(n,f),np.array(a,f),np.array(m,np.uint8); T=np.array(t); c=np.cross(v0[T[:,1]]-v0[T[:,0]],v0[T[:,2]]-v0[T[:,0]]); bad=c[:,1]<0; T[bad]=T[bad][:,::-1]
rim=mesh(lambda p:ring(p,(0,0),.0,.262,.034)+.010*noise(p,16,3),(-.33,-.05,-.33),(.33,.05,.33),.011,900,(.01,.03,.06,.1)); L['pit']=join(rim,(v0,n0,a0,m0,T))
# ---- clam that squirts: 0 shell below, 1 soft inside, 2 shell above (hinge at z=-.13)
def valve(p,up):
    q=p.copy(); y=q[...,1]; a=np.arctan2(q[...,0],q[...,2]+.14); r=ln2(q[...,0],q[...,2]+.14); d=ell(q,(0,0,0),(.215,.135,.165)); d=d-.010*np.cos(a*13)*np.clip(r*5,0,1); e=y-.016*np.cos(a*13)*np.clip(r*4,0,1); d=np.maximum(d,-e if up else e); i=ell(q,(0,0,0),(.190,.112,.142)); return ss(d,i,.006)
UPW=.62
def cup(p): return valve(rot(p,'x',UPW,(0,.115,-.135))-V(0,.115,0),True)
def cdn(p): return valve(p-V(0,.105,0),False)
def cin(p): d=ell(p,(0,.105,.0),(.165,.050,.120)); a=np.arctan2(p[...,0],p[...,2]); d=d-.010*np.sin(a*9)*np.clip(ln2(p[...,0],p[...,2])*7,0,1); return su(d,cap(p,(0,.12,.055),(0,.205,.115),.034,.024),.03)
S5=(cdn,cin,cup); L['clam']=mesh(lambda p:np.minimum(np.minimum(cdn(p),cin(p)),cup(p)),(-.26,-.04,-.24),(.26,.40,.22),.0068,4600,(.01,.03,.06,.12),mat=near(*S5),floor=0)
# ---- oyster with a pearl: 0 shell, 1 pearl, 2 shell above
def pdn(p): return valve((p-V(0,.075,0))*V(1,1.35,1),False)*.8
def pup(p): return valve((rot(p,'x',1.02,(0,.085,-.135))-V(0,.085,0))*V(1,1.35,1),True)*.8
def prl(p): return ln(p-V(0,.100,.030))-.068
S6=(pdn,prl,pup); L['pearl']=mesh(lambda p:np.minimum(np.minimum(pdn(p),prl(p)),pup(p)),(-.25,-.05,-.26),(.25,.36,.20),.0068,3600,(.01,.03,.06,.12),mat=near(*S6),floor=0)
# ---- lamp: 0 wood, 1 light, 2 iron, 3 stones
def lwood(p): d=cap(p,(0,-.05,0),(.020,.42,.0),.026,.020); d=su(d,cap(p,(.02,.42,0),(.025,.60,.0),.020,.016),.01); d=su(d,cap(p,(.022,.565,0),(-.135,.605,.0),.013,.010),.012); return d+.006*noise(p*V(1,.3,1),60,3)
def lglas(p): return ell(p,(-.120,.462,0),(.054,.060,.054))
def lirn(p): d=np.minimum(drum(p,(-.120,0),.515,.532,.052,.030,.004),drum(p,(-.120,0),.392,.408,.036,.040,.004)); d=np.minimum(d,cap(p,(-.12,.53,0),(-.12,.60,0),.0055,.0055)); a=np.arctan2(p[...,2],p[...,0]+.12); q=np.abs(((a+.785)%1.5708)-.785)*ln2(p[...,0]+.12,p[...,2]); return np.minimum(d,np.maximum(np.abs(ell(p,(-.120,.462,0),(.058,.064,.058)))-.0035,q-.0045))
def lsto(p): d=9.
    
def lsto(p):
    d=9.
    for k in range(6): w=k*1.047+.3; d=np.minimum(d,ell(p,(np.sin(w)*.062,.018,np.cos(w)*.062),(.036,.030,.033)))
    return d+.004*noise(p,30,2)
S7=(lwood,lglas,lirn,lsto); L['lamp']=mesh(lambda p:np.minimum(np.minimum(lwood(p),lglas(p)),np.minimum(lirn(p),lsto(p))),(-.20,-.03,-.12),(.12,.66,.12),.0058,4200,(.01,.03,.06,.12),mat=near(*S7),floor=0)
# ---- palm: 0 trunk, 1 leaf, 2 nuts
P=[(.34*(k/14)**1.8,2.35*k/14,.10*np.sin(k/14*2.2)) for k in range(15)]; tr=tube(P,[.105-.045*(k/14)**.6+(.03 if k==0 else 0) for k in range(15)],9,0); TOP=np.array(P[-1]); v,n,a,m,t=[],[],[],[],[]
def quad(A,B,C,D,nn,sh):
    b=len(v)
    for q in(A,B,C,D): v.append(tuple(q)); n.append(tuple(nn)); a.append(sh); m.append(1)
    t.extend([[b,b+1,b+2],[b,b+2,b+3],[b,b+2,b+1],[b,b+3,b+2]])
for i in range(11):
    w=i*2.4+R.uniform(-.2,.2); up=R.uniform(.25,.75); ln_=R.uniform(1.05,1.35); d=np.array([np.sin(w),0,np.cos(w)]); s=np.array([d[2],0,-d[0]]); Q=[]
    for k in range(13): f_=k/12; Q.append(TOP+d*ln_*(f_-.18*f_**2)+np.array([0,up*f_*1.1-1.35*f_**2.1,0]))
    for k in range(1,13):
        f_=k/12; T_=(Q[k]-Q[k-1]); T_/=np.linalg.norm(T_); L_=.36*np.sin(np.clip(f_*.92+.10,0,1)*np.pi)**.6; N_=np.cross(s,T_); N_=N_*np.sign(N_[1]+1e-6)
        for e in(-1,1): tip=Q[k]+s*e*L_*.82+T_*L_*.50-np.array([0,L_*.28,0]); wv=T_*.026; nn=N_*.8+s*e*.35; nn/=np.linalg.norm(nn); quad(Q[k]-wv,Q[k]+wv,tip+wv*.25,tip-wv*.25,nn,.55+.45*f_)
lf=(np.array(v,f),np.array(n,f),np.array(a,f),np.array(m,np.uint8),np.array(t)); nut=mesh(lambda p:np.minimum(ell(p,(TOP[0]+.08,TOP[1]-.09,TOP[2]+.06),(.062,.070,.062)),np.minimum(ell(p,(TOP[0]-.07,TOP[1]-.10,TOP[2]+.05),(.060,.068,.060)),ell(p,(TOP[0],TOP[1]-.10,TOP[2]-.09),(.060,.068,.060)))),tuple(TOP-.25),tuple(TOP+.15),.016,360,mat=lambda v:np.full(len(v),2)); L['palm']=join(tr,lf,nut)
# ---- a tuft of dune grass
v,n,a,m,t=[],[],[],[],[]
for i in range(30):
    w=R.uniform(0,6.28); r=.10*np.sqrt(R.uniform()); h=R.uniform(.26,.56); b_=R.uniform(.05,.22); d=np.array([np.sin(w),0,np.cos(w)]); s=np.array([d[2],0,-d[0]]); o=d*r; b=len(v)
    for k in range(4): f_=k/3; c=o+d*b_*f_**2+np.array([0,h*(f_-.12*f_**2),0]); wd=.0085*(1-f_)**.7+.0006; 
    for k in range(4):
        f_=k/3; c=o+d*b_*f_**2+np.array([0,h*(f_-.12*f_**2),0]); wd=.0095*(1-f_)**.7+.0006
        for e in(-1,1): v.append(tuple(c+s*wd*e)); nn=np.array([0,.8,0])+d*-.3+s*e*.3; n.append(tuple(nn/np.linalg.norm(nn))); a.append(.35+.65*f_); m.append(1)
        if k: A=b+(k-1)*2; t.extend([[A,A+1,A+2],[A+1,A+3,A+2],[A,A+2,A+1],[A+1,A+2,A+3]])
L['grass']=(np.array(v,f),np.array(n,f),np.array(a,f),np.array(m,np.uint8),np.array(t))
# ---- a pebble
L['peb']=mesh(lambda p:ell(p,(0,0,0),(.046,.030,.038))+.010*noise(p,22,5)+.006*np.abs(p[...,0]*.6+p[...,2]*.8),(-.07,-.05,-.07),(.07,.05,.07),.009,84)
# ---- a crystal of ice
v,n,t=[],[],[]
for i in range(6):
    w0,w1=i*np.pi/3,(i+1)*np.pi/3; A=[(np.sin(w)*r,y,np.cos(w)*r) for w,r,y in((w0,.075,-.10),(w1,.075,-.10),(w1,.062,.16),(w0,.062,.16))]; b=len(v); wm=(w0+w1)/2; v+=A+[A[3],A[2],(.012,.235,.008)]; n+=[(np.sin(wm),.1,np.cos(wm))]*4+[(np.sin(wm)*.75,.66,np.cos(wm)*.75)]*3; t+=[[b,b+1,b+2],[b,b+2,b+3],[b+4,b+5,b+6]]
v,n,t=np.array(v,f),np.array(n,f),np.array(t); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(c*n[t[:,0]]).sum(-1)<0; t[bad]=t[bad][:,::-1]; L['ice']=(v,n,np.ones(len(v),f),np.zeros(len(v),np.uint8),t)
print({k:(len(m[0]),len(m[4])) for k,m in L.items()}); pack('../assets/pals.bin',L)
look('/tmp/w/pals.jpg',L,.6,.42,300,300,8,[[205,176,136],[40,36,40],[170,150,190],[230,140,70],[230,140,70]]+[[205,120,90]]*8)
