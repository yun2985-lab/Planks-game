# Who else comes out of the sea: the shell that a hermit crab carries, a lobster, a small jellyfish. As large as they are drawn beside the shore crab (its body 16 cm across), looking along +z.
exec(open('arms.py').read().split('# ---------- the foot')[0])
L={}
# ---------- the shell: a tube that winds around an axis and gets thinner, its mouth over the crab's back
P,Q_=[],[]; T_=4.4; K=92; HH=.200
def at_(s): w=-2*PI*T_*s+1.2; g=np.exp(-.60*T_*s); return w,g
for i in range(K+1):
    w,g=at_(i/K); r=.050*g; P.append((np.sin(w)*r,HH*(1-g),np.cos(w)*r)); Q_.append(.0545*g*(1+.035*np.cos(w*10))*(1.12 if i<1 else 1.05 if i<3 else 1))
sh=tube(P,Q_,14,0); P0=np.array(P[0]); T0=unit(np.array(P[1])-P0); U0=unit(np.cross(T0,[0,1,0])); W0=np.cross(U0,T0); lip=tube([P0-T0*.004+(U0*np.cos(a)+W0*np.sin(a))*.0605 for a in np.linspace(0,2*PI,19)],.0075,6,1); inn=tube([P0-T0*.001,P0+T0*.012],[.056,.030],14,2)
knob=[]
for q in np.linspace(.03,.66,20):
    w,g=at_(q); knob.append(ball((np.sin(w)*(.050+.047)*g,HH*(1-g)+.026*g,np.cos(w)*(.050+.047)*g),.0120*g+.0008,0,7,5,1.2))
sh=join(sh,lip,*knob); w0=np.arctan2(-T0[0],-T0[2]); L['shellh']=shade(move(sh,(0,.070,-.052),rx(-1.02)@ry(-w0+.15)),-.02,(.006,.016,.035,.07))
# ---------- a lobster: 0 body, tail and claws, 1 eye, 2..9 legs like those of the crab, 10 feelers
def lob(p):
    ax=np.abs(p[...,0]); d=ell(p,(0,.044,.000),(.034,.030,.072)); d=su(d,ell(p,(0,.047,.060),(.017,.015,.034)),.012); d=ss(d,cap(p,(0,.078,-.055),(0,.074,.05),.0018,.0018),.003); d=np.maximum(d,-(np.abs(p[...,2]+.010+.35*ax*ax/.034)-.0014)*1.0-(p[...,1]<.03)*1.)
    for i in range(6):
        z=-.070-.024*i; r=.031-.0028*i; y=.038-.0012*i*i; e=ell(p,(0,y,z),(r,r*.80,.0175)); d=su(d,e,.0025)
    for a in(-.95,-.48,0,.48,.95): c=(np.sin(a)*.026,.012,-.212-np.cos(a)*.022); q=p-V(*c); s,k=np.sin(a),np.cos(a); u=np.stack([q[...,0]*k-q[...,2]*s*-1,q[...,1],-q[...,0]*s*-1*-1+q[...,2]*k],-1); d=su(d,ell(u,(0,0,0),(.0135,.0042,.025)),.003)
    for s in(-1,1):
        k=1.12 if s>0 else .92; d=su(d,cap(p,(s*.026,.036,.050),(s*.062,.038,.082),.0090,.0100),.006); d=su(d,cap(p,(s*.062,.038,.082),(s*.066,.042,.118),.0105,.0130),.004); c=ell(p,(s*.066,.044,.158),(.0230*k,.0150*k,.042*k)); f_=cap(p,(s*.076,.045,.180),(s*.056,.043,.240),.0118*k,.0030); g_=cap(p,(s*.054,.050,.172),(s*.043,.047,.222),.0088*k,.0025); d=su(d,su(c,np.minimum(f_,g_),.005),.004); d=np.minimum(d,cap(p,(s*.011,.056,.072),(s*.0145,.063,.080),.0034,.0034))
    return d+.0016*noise(p,130,2)+.0010*noise(p,280,5)
def ley(p): return ln(mir(p)-V(.0148,.0645,.0815))-.0043
def mir(p): q=p.copy(); q[...,0]=np.abs(q[...,0]); return q
B=[mesh(lambda p:np.minimum(lob(p),ley(p)),(-.11,-.005,-.27),(.11,.095,.26),.0032,4200,(.005,.012,.03,.06),mat=lambda v:np.argmin(np.stack([lob(v),ley(v)]),0))]
for s in(0,1):
    for i in range(4):
        x=1 if s else -1; z=.030-.022*i; w=np.radians(28-24*i); h=np.array([x*.027,.030,z]); k=h+np.array([x*np.cos(w)*.050,.018,np.sin(w)*.050]); e=k+np.array([x*np.cos(w)*.034,-.024,np.sin(w)*.034]); g=e+np.array([x*np.cos(w)*.016,-.025,np.sin(w)*.016]); B.append(tube([h,(h+k)/2,k,(k+e)/2,e,g],[.0066,.0070,.0058,.0050,.0040,.0012],6,2+s*4+i,.8))
for x in(-1,1): B.append(tube([(x*.008,.056,.092),(x*.030,.080,.130),(x*.075,.105,.120),(x*.120,.112,.050),(x*.150,.095,-.060),(x*.165,.070,-.170)],[.0034,.0028,.0022,.0017,.0012,.0005],5,10)); B.append(tube([(x*.005,.056,.094),(x*.016,.072,.130),(x*.026,.076,.165)],[.0022,.0015,.0005],5,10))
L['lobster']=join(*B)
# ---------- a jellyfish: 0 the bell, 1 its rim, 2 arms in the middle, 3 threads
bell=lathe([(0,.118),(.024,.116),(.048,.108),(.070,.092),(.086,.070),(.094,.046),(.096,.028),(.092,.018),(.084,.022),(.080,.040),(.066,.064),(.040,.082),(0,.090)][::-1],42,0,cut=.2); M=[bell]
for i in range(16): a=2*PI*i/16; M.append(ball((np.sin(a)*.093,.022,np.cos(a)*.093),.0072,1,7,5))
for i in range(4): a=2*PI*i/4+.4; M.append(tube([(np.sin(a)*.012,.082,np.cos(a)*.012),(np.sin(a)*.026,.040,np.cos(a)*.026),(np.sin(a+.3)*.030,-.010,np.cos(a+.3)*.030),(np.sin(a+.7)*.026,-.060,np.cos(a+.7)*.026),(np.sin(a+1.)*.030,-.110,np.cos(a+1.)*.030),(np.sin(a+1.4)*.020,-.150,np.cos(a+1.4)*.020)],[.013,.0125,.011,.009,.006,.001],6,2,.45))
for i in range(16): a=2*PI*i/16; q=R.uniform(.10,.19); M.append(tube([(np.sin(a)*.090,.018,np.cos(a)*.090),(np.sin(a)*.096,-q*.35,np.cos(a)*.096),(np.sin(a+.08)*.090,-q*.7,np.cos(a+.08)*.090),(np.sin(a+.12)*.094,-q,np.cos(a+.12)*.094)],[.0024,.0018,.0013,.0005],4,3))
m=join(*M); L['medusa']=(m[0],m[1],m[2],m[3],m[4])
print({k:(len(m[0]),len(m[4])) for k,m in L.items()}); pack('../assets/foes.bin',L)
look('/tmp/w4/foes1.jpg',L,.6,.55,420,420,3,[[200,150,110],[230,190,150],[150,60,45],[190,120,90]]+[[150,70,50]]*8)
