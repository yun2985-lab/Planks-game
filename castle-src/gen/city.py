# The sand city: everything is moulded out of sand like the castle; what adorns it lies on every beach (shells, twigs, pebbles, leaves, a pearl). Metres, feet at y=0, the front looks along +z.
# kinds: 0 sand, 1 shell, 2 twig, 3 light (pearl, lantern, crystal), 4 leaf, 5 pebble, 6 the dark of a door
from sdf import *
import sys
R=np.random.RandomState(3)
def rough(p,d,k=1.): return d+k*(.0065*noise(p,9,3)+.0040*noise(p,22,11)+.0024*noise(p,48,23))
def ang(p,n,o=0.): a=np.arctan2(p[...,2],p[...,0])+o; s=2*np.pi/n; return (a+s/2)%s-s/2
def polar(p,n,o=0.): a=ang(p,n,o); r=ln2(p[...,0],p[...,2]); return np.stack([r*np.cos(a),p[...,1],r*np.sin(a)],-1) # n equal pieces round the axis, each looks along +x
def merl(p,Rr,n,y0,y1,w,t,o=0.): q=polar(p,n,o); return box(q,(Rr,(y0+y1)/2,0),(t/2,(y1-y0)/2,w/2),.007)
def mir(p,k=0): q=p.copy(); q[...,k]=np.abs(q[...,k]); return q
def turn(p,w,c=(0,0,0)): q=p-V(*c); s,k=np.sin(w),np.cos(w); o=q.copy(); o[...,0]=k*q[...,0]-s*q[...,2]; o[...,2]=s*q[...,0]+k*q[...,2]; return o # about the upright axis
def cone(p,c,y0,y1,r,pw=1.1,n=0): # a pointed roof
    y=p[...,1]; q=ln2(p[...,0]-c[0],p[...,2]-c[1]); t=np.clip((y-y0)/(y1-y0),0,1); d=(q-(r*(1-t)**pw+.004))*.85; d=np.maximum(np.maximum(d,y0-y),y-y1-.004)
    if n: d=d+.0035*np.sin(np.arctan2(p[...,2]-c[1],p[...,0]-c[0])*n)*(1-t)
    return d
def arch(p,x,y,h,w,z0,z1): # an opening that goes in along z
    X=p[...,0]-x; Y=p[...,1]-y-h; d=np.where(Y>0,ln2(X,Y)-w/2,np.maximum(np.abs(X)-w/2,-Y-h)); return np.maximum(d,np.maximum(z0-p[...,2],p[...,2]-z1))
def shell(p,c,s,tilt=0.,yaw=0.,flat=.36): # a scallop, hinge below, opened towards the viewer
    q=turn(p,yaw,c); w=tilt; k,sn=np.cos(w),np.sin(w); o=q.copy(); o[...,1]=k*q[...,1]+sn*q[...,2]; o[...,2]=-sn*q[...,1]+k*q[...,2]; q=o/s; x,y,z=q[...,0],q[...,1]+.42,q[...,2]; a=np.arctan2(x,y); r=ln2(x,y); rib=.028*np.cos(a*15)*np.clip(r*1.6,0,1); e=ell(np.stack([x*.94,y-.42,z],-1),(0,0,0),(.50,.46,flat)); d=np.maximum(e+rib*.8,-(z-.02+rib)); i=ell(np.stack([x*.94,y-.42,z],-1),(0,.0,.06),(.46,.42,flat*.9)); return ss(d,i,.02)*s*.75
def near(*S): return lambda v: np.argmin(np.stack([s(v) for s in S]),0)
def pick(kinds,*S): 
    k=np.array(kinds); g=near(*S); return lambda v: k[g(v)]
def allof(*S): return lambda p: np.min(np.stack([s(p) for s in S]),0)
def fan(s,at,tilt,yaw=0.,nu=33,nv=9): # a scallop: s: how large, tilted about its hinge
    v,n,a,m,t=[],[],[],[],[]
    def P(u,w): th=(u-.5)*2.45; r=.055*w*(1-.10*abs(2*u-1)**3); k=.0022*w*np.cos((u-.5)*2*np.pi*11); y=.020*np.sin(np.clip(w*1.15,0,1)*np.pi*.5+.0)*(1-w**3*.75)*(1-.35*(2*u-1)**2)+k+.002; return np.array([r*np.sin(th),y,r*np.cos(th)-.026])
    e=1e-3
    for side in(0,1):
        k=len(v)
        for j in range(nv+1):
            for i in range(nu+1): u,w=i/nu,.06+.94*j/nv; p=P(u,w); N=np.cross(P(u,w+e)-P(u,w-e),P(u+e,w)-P(u-e,w)); N/=np.linalg.norm(N)+1e-9; N=N if N[1]>0 else -N; v.append(p-(0,.0025*side,0)); n.append(N*(1-2*side)); a.append(.65+.35*(np.cos((u-.5)*2*np.pi*11)*.5+.5)); m.append(0)
        for j in range(nv):
            for i in range(nu): A=k+j*(nu+1)+i; B=A+1; C=A+nu+1; D=C+1; t+=[[A,C,B],[B,C,D]] if side==0 else [[A,B,C],[B,D,C]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); bad=(c*n[t[:,0]]).sum(-1)<0; t[bad]=t[bad][:,::-1]; M=np.array([[np.cos(yaw),0,np.sin(yaw)],[0,1,0],[-np.sin(yaw),0,np.cos(yaw)]])@np.array([[1,0,0],[0,np.cos(tilt),-np.sin(tilt)],[0,np.sin(tilt),np.cos(tilt)]]); v=(v+np.array([0,0,.026]))*s; return (v@M.T+np.array(at)).astype(f),(n@M.T).astype(f),np.array(a,f),np.full(len(v),1,np.uint8),t
L={}
none=lambda p: np.full(p.shape[:-1],9.,f)
# ---- market: a great shell as a roof over sand pillars, heaps of small wares
def mk_s(p):
    d=su(drum(p,(0,0),-.10,.075,.268,.250,.012),drum(p,(0,0),-.10,.02,.30,.27,.02),.03); q=mir(p)
    for x,z in((.165,.075),(.150,-.120)): d=su(d,drum(q,(x,z),.05,.285,.036,.027,.006),.014); d=su(d,drum(q,(x,z),.262,.290,.040,.044,.005),.008)
    d=su(d,box(p,(0,.13,.190),(.150,.055,.030),.012),.012); d=su(d,box(q,(.205,.13,.0),(.028,.055,.085),.012),.012); return rough(p,d)
def mk_r(p): return shell(p,(0,.385,-.02),.62,-1.18,0.,.30)
def mk_w(p):
    d=9.
    for i,(x,z,r) in enumerate(((-.10,.19,.026),(-.045,.195,.022),(.01,.188,.028),(.065,.197,.022),(.115,.188,.026),(-.07,.18,.02),(.09,.18,.02),(.205,.05,.024),(.208,-.01,.027),(.204,-.055,.022),(-.206,.045,.026),(-.205,-.005,.022),(-.207,-.055,.027))): d=np.minimum(d,ell(p,(x,.196+.004*(i%3),z),(r,r*.62,r*.86)))
    return d
S=(mk_s,mk_w); L['market']=join(mesh(allof(*S),(-.36,-.12,-.36),(.36,.42,.36),.0072,2300,(.012,.03,.07,.14),mat=pick((0,5),*S),floor=-.02),fan(7.3,(0,.300,-.250),-.13,0.,33,6),fan(1.6,(-.205,.10,.225),-1.15,-.5,15,4),fan(1.3,(.03,.075,.268),-1.2,.2,15,4))
# ---- forge: a house with a stepped gable, a chimney, twigs as beams
def fo_s(p):
    x,y,z=p[...,0],p[...,1],p[...,2]; q=mir(p); d=box(p,(-.03,.13,0),(.185,.235,.155),.012); gab=np.maximum(np.abs(z)-.150,(np.abs(x+.03)*.80+(y-.500)*.62)); gab=np.maximum(gab,.30-y); d=su(d,gab*.95,.01)
    for i in range(4): d=np.minimum(d,box(q*V(1,1,1),(9,9,9),(.01,.01,.01))); s=.035+.047*i; h=.505-.046*i; d=np.minimum(d,box(p,(-.03,h-.05,.150),(s,.05,.016),.005))
    d=su(d,box(p,(-.03,-.02,0),(.225,.05,.195),.02),.03); d=su(d,drum(p,(.175,-.055),-.05,.560,.072,.054,.009),.016); d=np.minimum(d,drum(p,(.175,-.055),.545,.585,.064,.066,.007)); d=np.maximum(d,-(ln2(x-.175,z+.055)-.034+0*y+np.where(y<.50,9,0)))
    d=np.maximum(d,-arch(p,-.03,-.01,.135,.120,.125,.3)); return rough(p,d)
def fo_t(p):
    d=9.
    for y,w in((.262,.215),(.030,.0)):
        if w: d=np.minimum(d,cap(p,(-w-.03,y,.168),(w-.02,y+.006,.170),.0105,.0085))
    for x in(-.03-.092,-.03+.092): d=np.minimum(d,cap(p,(x,-.02,.166),(x*.96-.001,.215,.168),.0100,.0085))
    d=np.minimum(d,cap(p,(-.122,.215,.170),(.062,.219,.170),.0100,.0090)); d=np.minimum(d,cap(p,(-.21,.27,.168),(-.03,.50,.166),.0085,.0070)); d=np.minimum(d,cap(p,(.15,.27,.168),(-.03,.50,.166),.0085,.0070)); return d+.0025*noise(p*V(1,1,1),60,3)
def fo_p(p): # a stone to hammer on
    return np.minimum(ell(p,(.170,.035,.165),(.055,.045,.045))+.006*noise(p,30,2),ell(p,(.205,.020,.105),(.030,.026,.028)))
def fo_d(p): return arch(p,-.03,-.01,.135,.118,.11,.126)
S=(fo_s,fo_t,fo_p,fo_d); L['forge']=mesh(allof(*S),(-.30,-.10,-.26),(.30,.62,.26),.0068,2500,(.012,.03,.07,.14),mat=pick((0,2,5,6),*S),floor=-.02)
# ---- school: a drum with pillars and a dome, steps, a starfish over the door
def sc_s(p):
    y=p[...,1]; r=ln2(p[...,0],p[...,2]); d=su(drum(p,(0,0),-.10,.045,.285,.275,.008),drum(p,(0,0),.02,.080,.245,.240,.007),.006); d=np.minimum(d,drum(p,(0,0),.06,.330,.180,.176,.008)); q=polar(p,12,.26); d=su(d,drum(q,(.202,0),.07,.300,.021,.018,.005),.008); d=su(d,drum(p,(0,0),.292,.330,.228,.234,.007),.008); d=np.minimum(d,drum(p,(0,0),.325,.352,.216,.210,.006))
    dm=np.maximum(ell(p,(0,.345,0),(.186,.170,.186))-.0045*np.cos(np.arctan2(p[...,2],p[...,0])*16),.345-y); d=su(d,dm,.006); d=su(d,drum(p,(0,0),.495,.560,.042,.038,.005),.010); d=np.minimum(d,cone(p,(0,0),.555,.630,.052))
    for i in range(3): d=np.minimum(d,box(p,(0,-.02+.030*(2-i)-.01,.245+.030*i),(.095+.012*i,.032,.030),.006))
    d=np.maximum(d,-arch(p,0,.07,.115,.082,.14,.35)); return rough(p,d,.8)
def sc_w(p): # a starfish on the front of the dome
    q=p-V(0,.405,.168); k=np.cos(-.55),np.sin(-.55); o=q.copy(); o[...,1]=k[0]*q[...,1]-k[1]*q[...,2]; o[...,2]=k[1]*q[...,1]+k[0]*q[...,2]; d=ell(o,(0,0,0),(.020,.020,.011))
    for i in range(5): w=2*np.pi*i/5+np.pi/2; d=su(d,cap(o,(0,0,0),(.058*np.cos(w),.058*np.sin(w),-.003),.0155,.0055),.012)
    return d
def sc_d(p): return arch(p,0,.07,.115,.080,.13,.146)
S=(sc_s,sc_w,sc_d); L['school']=mesh(allof(*S),(-.32,-.12,-.32),(.32,.66,.36),.0070,2600,(.012,.03,.07,.14),mat=pick((0,1,6),*S),floor=-.02)
# ---- lighthouse: a tower on pebbles, bands, a lantern under a pointed roof
def li_s(p):
    y=p[...,1]; r=ln2(p[...,0],p[...,2]); t=np.clip((y-.02)/.70,0,1); d=np.maximum((r-(.150-.062*t+.040*(1-np.clip(y/.10,0,1))**2))*.96,np.maximum(-.10-y,y-.735)); 
    for h in(.215,.455): d=su(d,ring(p,(0,0),h,.150-.062*(h-.02)/.70,.0085),.008)
    d=su(d,drum(p,(0,0),.715,.752,.122,.128,.007),.014); d=np.minimum(d,merl(p,.116,10,.745,.785,.030,.018)); d=np.minimum(d,drum(p,(0,0),.745,.778,.075,.070,.006)); q=polar(p,5,.3); d=np.minimum(d,drum(q,(.066,0),.77,.905,.0095,.0095,.003)); d=np.minimum(d,drum(p,(0,0),.893,.915,.088,.090,.005)); d=np.minimum(d,cone(p,(0,0),.912,1.045,.094,1.0,9)); d=np.maximum(d,-arch(p,0,-.01,.085,.066,.10,.3)); d=ss(d,arch(p,0,.30,.030,.034,.09,.3),.004); d=ss(d,arch(turn(p,2.2),0,.52,.028,.032,.07,.3),.004); return rough(p,d,.8)
def li_g(p): return ell(p,(0,.836,0),(.050,.058,.050))
P1=[(np.cos(a)*(.185+.02*np.sin(a*7)),np.sin(a)*(.185+.02*np.cos(a*5)),.040+.018*np.sin(a*3.3+1)) for a in np.arange(13)*.4833+.2 if not(1.25<a<1.9)]
def li_p(p):
    d=9.
    for x,z,r in P1: d=np.minimum(d,ell(p,(x,.005,z),(r,r*.85,r*.95)))
    return d+.006*noise(p,26,4)
def li_d(p): return arch(p,0,-.01,.085,.064,.09,.112)
S=(li_s,li_g,li_p,li_d); L['light']=mesh(allof(*S),(-.26,-.12,-.26),(.26,1.07,.26),.0072,2300,(.012,.03,.07,.14),mat=pick((0,3,5,6),*S),floor=-.02)
# ---- camp: a little fort for hermit crabs, a palisade of twigs, a great snail shell in the middle
def ca_s(p):
    y=p[...,1]; r=ln2(p[...,0],p[...,2]); w=np.maximum(np.abs(r-.240)-.030,np.maximum(-.10-y,y-.185)); w=su(w,np.maximum(np.abs(r-.240)-.042,np.maximum(-.10-y,y-.02)),.03); d=np.minimum(w,merl(p,.240,16,.175,.232,.052,.040,.1)); d=np.minimum(d,np.maximum(r-.23,np.abs(y+.04)-.055)); q=mir(p)
    for c in((.098,.225),(.185,-.165)): d=su(d,drum(q,c,-.10,.300,.058,.049,.008),.012); d=su(d,drum(q,c,.283,.315,.061,.064,.005),.008); d=np.minimum(d,cone(q,c,.312,.405,.060,1.05,8))
    d=np.maximum(d,-arch(p,0,-.02,.095,.095,.16,.4)); return rough(p,d,.9)
def ca_x(p): # the snail: a cone wound round
    q=p-V(0,.10,-.02); y=q[...,1]; a=np.arctan2(q[...,2],q[...,0]); t=np.clip(y/.30,0,1); r=ln2(q[...,0],q[...,2]); rr=.125*(1-t)**.9; tw=np.abs(np.sin((t**.7*4.2*np.pi*.5*1.6)+a*.5)); return (np.maximum(r-rr*(.86+.20*tw),np.maximum(-y-.12,y-.30)))*.62
def ca_t(p):
    d=9.
    for i in range(15):
        a=.58+(2*np.pi-1.16)*i/14+np.pi/2; x,z=np.cos(a)*.292,np.sin(a)*.292; h=.150+.030*np.sin(i*2.3); d=np.minimum(d,cap(p,(x,-.04,z),(x*1.03,h,z*1.03),.0110,.0055))
    return d
S=(ca_s,ca_x,ca_t); L['camp']=mesh(allof(*S),(-.34,-.12,-.34),(.34,.44,.34),.0072,2700,(.012,.03,.07,.14),mat=pick((0,1,2),*S),floor=-.02)
# ---- shrine: steps, pillars, a flat roof, a pearl in its shell on top
def sh_s(p):
    d=box(p,(0,-.02,0),(.275,.055,.245),.010); d=np.minimum(d,box(p,(0,.055,0),(.240,.030,.210),.008)); d=np.minimum(d,box(p,(0,.100,0),(.208,.026,.178),.007)); q=mir(mir(p),2)
    for x,z in((.170,.140),(.0575,.140),(.170,.045)): d=np.minimum(d,drum(q,(x,z),.115,.335,.0265,.0220,.005)); d=np.minimum(d,box(q,(x,.128,z),(.032,.010,.032),.004)); d=np.minimum(d,box(q,(x,.335,z),(.033,.012,.033),.004))
    d=np.minimum(d,box(p,(0,.225,-.02),(.110,.120,.075),.006)); d=np.minimum(d,box(p,(0,.366,0),(.212,.022,.182),.006)); d=np.minimum(d,box(p,(0,.402,0),(.190,.018,.160),.006)); y=p[...,1]; g=np.maximum(np.abs(p[...,2])-.150,(np.abs(p[...,0])*.34+(y-.485)*.94)); d=np.minimum(d,np.maximum(g,.41-y)); d=np.minimum(d,box(p,(0,.500,0),(.060,.030,.060),.008))
    for i in range(3): d=np.minimum(d,box(p,(0,-.045+.026*(3-i),.262+.026*i),(.085,.028,.026),.005))
    d=np.maximum(d,-arch(p,0,.125,.090,.070,.03,.3)); return rough(p,d,.75)
def sh_x(p): return shell(p,(0,.585,-.035),.235,-.10,0.,.34)
def sh_g(p): return ln(p-V(0,.582,.062))-.052
def sh_d(p): return arch(p,0,.125,.090,.068,.035,.052)
S=(sh_s,sh_g,sh_d); L['shrine']=join(mesh(allof(*S),(-.31,-.12,-.29),(.31,.68,.36),.0070,2700,(.012,.03,.07,.14),mat=pick((0,3,6),*S),floor=-.02),fan(2.1,(0,.528,-.030),-1.32,0.,21,5),fan(1.9,(0,.525,-.020),-.12,0.,21,4))
# ---- port: a quay with a small tower, a jetty of twigs, a boat of half a nutshell with a leaf for a sail
def po_s(p):
    d=box(p,(0,.0,-.075),(.285,.085,.155),.016); d=su(d,box(p,(-.215,.0,.09),(.062,.085,.16),.016),.02); d=su(d,drum(p,(-.215,.215),-.10,.255,.066,.054,.008),.014); d=su(d,drum(p,(-.215,.215),.238,.268,.066,.069,.005),.006); d=np.minimum(d,merl(p-V(-.215,0,.215),.060,8,.262,.300,.024,.016)); d=np.minimum(d,box(p,(.135,.165,-.12),(.110,.090,.080),.010)); y=p[...,1]; g=np.maximum(np.abs(p[...,0]-.135)-.112,(np.abs(p[...,2]+.12)*.62+(y-.345)*.78)); d=np.minimum(d,np.maximum(g,.24-y)); d=np.minimum(d,box(p,(-.09,.105,-.13),(.055,.030,.05),.008)); d=np.maximum(d,-arch(p,.135,.08,.070,.075,-.075,.05)); return rough(p,d,.8)
def po_t(p):
    d=9.
    for i in range(7): z=.095+.036*i; d=np.minimum(d,cap(p,(-.015,.070+.002*(i%2),z),(.105,.070+.002*((i+1)%2),z+.003),.0150,.0145))
    for x in(.0,.09):
        for z in(.12,.30): d=np.minimum(d,cap(p,(x,-.10,z),(x,.115,z),.0115,.0095))
    d=np.minimum(d,cap(p,(-.10,.07,-.03),(-.055,.36,.02),.0105,.0075)); d=np.minimum(d,cap(p,(-.055,.36,.02),(.045,.335,.13),.0080,.0060)); d=np.minimum(d,cap(p,(.045,.335,.13),(.045,.17,.13),.0032,.0032)); d=np.minimum(d,cap(p,(.215,.02,.215),(.215,.315,.205),.0068,.0050)); return d
def po_b(p): q=p-V(.215,.018,.215); d=ell(q,(0,.03,0),(.062,.062,.098)); d=np.maximum(d,q[...,1]-.030); i=ell(q,(0,.042,0),(.050,.055,.084)); return ss(d,i,.006)*.8
def po_l(p): q=p-V(.215,.19,.215); x,y,z=q[...,0],q[...,1],q[...,2]; w=.072*np.clip(np.sin(np.clip((y+.095)/.215,0,1)*np.pi),0,1)**.75; b=.030*np.sin(np.clip((y+.095)/.215,0,1)*np.pi); return np.maximum(np.abs(x-b-.35*z*z)-.0052,np.maximum(np.abs(z)-w,np.maximum(-.095-y,y-.120)))*.75
def po_p(p): return np.minimum(ell(p,(-.09,.150,-.13),(.036,.026,.032)),np.minimum(ell(p,(-.055,.148,-.105),(.024,.020,.022)),ell(p,(-.12,.147,-.10),(.022,.018,.022))))
def po_d(p): return arch(p,.135,.08,.070,.073,-.085,-.068)
S=(po_s,po_t,po_b,po_l,po_p,po_d); L['port']=mesh(allof(*S),(-.32,-.12,-.27),(.32,.42,.36),.0068,2900,(.012,.03,.07,.14),mat=pick((0,2,2,4,5,6),*S),floor=-.03)
# ---- the wonder: a tower with a way that winds up round it, gardens on its ledges, a crystal of light on top
def wo_t(y): return np.clip(y/1.08,0,1)
def wo_s(p):
    y=p[...,1]; a=np.arctan2(p[...,2],p[...,0]); r=ln2(p[...,0],p[...,2]); n=5; u=(y/1.08*n-a/(2*np.pi)); k=np.floor(u); fr=u-k; lev=(k+a/(2*np.pi))/n*1.08; tt=np.clip((k+.5+a/(2*np.pi)*0)/n,0,1.1); base=.300-.205*np.clip((k+a/(2*np.pi)+.5)/n,0,1)**.92; d=(r-base-.020*(fr<.16)+.018*np.clip((fr-.2)/.8,0,1))*.72; d=np.maximum(np.maximum(d,y-1.085),-.10-y); core=np.maximum((r-(.262-.200*np.clip(y/1.08,0,1)))*.9,np.maximum(-.10-y,y-1.10)); d=su(d,core,.008); d=su(d,drum(p,(0,0),-.10,.03,.335,.315,.015),.03)
    q=polar(p,14,0.); rr=.300-.205*np.clip(y/1.08,0,1); h=((y/1.08*n-a/(2*np.pi))%1.0); hole=np.maximum(np.abs(ang(p,14)*r)-.0165*(1-.35*np.clip(y,0,1)),np.maximum(np.abs(h-.55)-.17,rr-.050-r)); d=ss(d,np.where((y>.02)&(y<1.03),hole*.6,9.),.004); d=np.minimum(d,drum(p,(0,0),1.06,1.10,.092,.100,.006)); d=np.minimum(d,merl(p,.090,8,1.09,1.135,.034,.018)); d=np.minimum(d,drum(p,(0,0),1.09,1.165,.045,.034,.006)); d=np.maximum(d,-arch(p,0,-.02,.120,.105,.18,.5)); return rough(p,d,.8)
def wo_g(p): q=p-V(0,1.262,0); a=ang(q,6); r=ln2(q[...,0],q[...,2])*np.cos(a); y=q[...,1]; return np.maximum(r*.90+np.abs(y-.01)*.42-.060,np.abs(y)-.125)*.9
WO=[]
for i in range(26):
    u=.35+i*.176; y=u/5*1.08; a=-(0)+((u*2*np.pi)%(2*np.pi)); a=(i*2.4)%(2*np.pi)-np.pi; k=np.floor(R.uniform(0,4.3)); y=(k+a/(2*np.pi)+.06)/5*1.08; 
    if y<.06 or y>.98: continue
    rr=.300-.205*np.clip((k+a/(2*np.pi)+.5)/5,0,1)**.92+.012; WO.append((rr*np.cos(a),y+.022,rr*np.sin(a),R.uniform(.024,.036)))
def wo_l(p):
    d=9.
    for x,y,z,r in WO: d=np.minimum(d,ell(p,(x,y,z),(r,r*.80,r)))
    return d+.014*noise(p,42,6)
def wo_d(p): return arch(p,0,-.02,.120,.103,.17,.196)
S=(wo_s,wo_g,wo_l,wo_d); L['wonder']=mesh(allof(*S),(-.36,-.12,-.36),(.36,1.41,.36),.0082,4400,(.012,.03,.07,.16),mat=pick((0,3,4,6),*S),floor=-.02)
# ---- hut: where the workers live: a low round house, a roof of leaves one row over the other, twigs, a pebble path, a small heap of sand with a stick in it
def hu_s(p):
    y=p[...,1]; d=su(drum(p,(0,0),-.10,.040,.262,.250,.012),drum(p,(0,0),-.05,.240,.188,.172,.012),.03); d=su(d,ring(p,(0,0),.060,.186,.010),.010); d=np.maximum(d,-arch(p,0,-.01,.108,.108,.11,.35)); d=su(d,np.maximum(np.abs(arch(p,0,-.01,.108,.126,-9,9))-.0095,np.maximum(.140-p[...,2],p[...,2]-.200)),.006)
    q=mir(p); d=np.maximum(d,-np.maximum(ln2(ang(p,1,-.55)*.18,y-.140)-.026,.15-ln2(p[...,0],p[...,2]))); h=ell(p,(.232,.020,.105),(.082,.085,.074)); d=su(d,h,.02); return rough(p,d,.95)
def hu_r(p): # leaves
    y=p[...,1]; r=ln2(p[...,0],p[...,2]); a=np.arctan2(p[...,2],p[...,0]); D=9.
    for i,(y0,y1,r0,n,o) in enumerate(((.196,.345,.272,13,0.),(.268,.415,.205,11,.4),(.336,.490,.138,9,.9))):
        t=np.clip((y-y0)/(y1-y0),0,1); w=np.abs(np.sin(a*n/2+o)); lip=.026*(1-w)*(1-t); rr=r0*(1-t)**.86*(1+.030*w)+.004; e=np.maximum((r-rr)*.80,np.maximum(y0+lip-y,y-y1)); e=np.maximum(e,-(r-rr+.020+.10*t)*1.) if i<2 else e; D=np.minimum(D,e)
    return D+.0030*np.cos(a*60)*np.clip(r*5,0,1)
def hu_t(p): # twigs that hold the leaves, a knot on the top, a handle that sticks in the sand
    d=9.
    for i in range(6):
        w=i*1.0472+.28; c,s=np.cos(w),np.sin(w); d=np.minimum(d,cap(p,(c*.022,.512,s*.022),(c*.232,.262,s*.232),.0075,.0060))
    d=np.minimum(d,ell(p,(0,.505,0),(.030,.022,.030))); d=np.minimum(d,cap(p,(0,.50,0),(.016,.572,.006),.0085,.0050)); d=np.minimum(d,cap(p,(.232,.05,.105),(.290,.330,.150),.0095,.0085)); d=np.minimum(d,cap(p,(.268,.335,.150),(.313,.328,.150),.0090,.0090)); return d+.0025*noise(p,60,3)
def hu_p(p):
    d=9.
    for x,z,r in((-.02,.268,.034),(.052,.292,.028),(-.080,.285,.026),(.012,.325,.024),(-.215,.150,.034),(-.245,.075,.026)): d=np.minimum(d,ell(p,(x,.004,z),(r,r*.62,r*.86)))
    return d+.004*noise(p,28,2)
def hu_d(p): return arch(p,0,-.01,.108,.106,.10,.122)
S=(hu_s,hu_r,hu_t,hu_p,hu_d); L['hut']=mesh(allof(*S),(-.31,-.12,-.31),(.34,.60,.37),.0064,3600,(.012,.03,.07,.14),mat=pick((0,4,2,5,6),*S),floor=-.02)
# ---- how the castle grows with the ages; the same axis as its keep
def spire(p,c,y0,y1,r0,r1,h,n=8): # a slender tower with a pointed roof
    d=drum(p,c,y0,y1,r0,r1,.008); d=su(d,drum(p,c,y1-.035,y1+.012,r1*1.16,r1*1.28,.006),.010); d=np.minimum(d,cone(p,c,y1+.008,y1+h,r1*1.34,1.05,n)); return d
def a1_s(p): # four slim towers with little bridges to the keep
    q=mir(mir(p),2); d=spire(q,(.500,.440),-.05,.985,.098,.072,.235); d=np.minimum(d,drum(q,(.500,.440),-.05,.12,.125,.105,.012)); d=ss(d,arch(turn(q,-.85,(.5,0,.44)),0,.70,.055,.034,.045,.2),.004)
    u=q-V(.500,.0,.440); k=np.array([.500,.440])/np.hypot(.5,.44); s=-(u[...,0]*k[0]+u[...,2]*k[1]); w=np.abs(u[...,0]*k[1]-u[...,2]*k[0]); y=q[...,1]; b=np.maximum(np.maximum(w-.034,np.abs(y-.640)-.060),np.maximum(-s,s-.36)); a=ln2((s-.165),(y-.545))-.092; b=np.maximum(b,-a); b=np.minimum(b,np.maximum(np.maximum(np.abs(w-.030)-.007,np.abs(y-.712)-.018),np.maximum(-s,s-.34))); return rough(p,su(d,b,.008),.8)
L['age1']=mesh(a1_s,(-.68,-.06,-.62),(.68,1.26,.62),.0078,3800,(.012,.03,.08,.2),floor=0)
def a2_s(p): # another storey on the keep, bastions in the middle of the walls
    y=p[...,1]; d=drum(p,(0,0),1.02,1.430,.232,.205,.008); d=su(d,ring(p,(0,0),1.40,.212,.016),.010); d=np.minimum(d,drum(p,(0,0),1.415,1.452,.236,.240,.006)); d=np.minimum(d,merl(p,.222,10,1.445,1.520,.075,.036)); d=ss(d,arch(polar(p,6,.2)[...,[2,1,0]],0,1.16,.10,.052,.175,.3),.005); d=np.minimum(d,drum(p,(0,0),1.44,1.600,.145,.136,.007)); d=np.minimum(d,cone(p,(0,0),1.595,1.865,.172,1.1,12))
    q=polar(p,3,1.1); d=np.minimum(d,spire(q,(.225,0),1.20,1.500,.050,.052,.165)); q=mir(p)
    e=drum(q,(.82,-.01),-.05,.700,.168,.142,.010); e=su(e,drum(q,(.82,-.01),.675,.712,.160,.164,.006),.008); e=np.minimum(e,merl(q-V(.82,0,-.01),.148,8,.705,.775,.070,.036)); d=np.minimum(d,e); e=drum(p,(0,.68),-.05,.760,.168,.142,.010); e=su(e,drum(p,(0,.68),.735,.772,.160,.164,.006),.008); e=np.minimum(e,merl(p-V(0,0,.68),.148,8,.765,.835,.070,.036)); d=np.minimum(d,e); return rough(p,d,.9)
L['age2']=mesh(a2_s,(-1.02,-.06,-.42),(1.02,1.90,.88),.0105,4400,(.015,.03,.08,.2),floor=0)
def a3_s(p): # the great spire with a crown of pinnacles, two more towers behind
    y=p[...,1]; d=drum(p,(0,0),1.40,1.800,.176,.140,.008); d=su(d,drum(p,(0,0),1.775,1.812,.170,.176,.006),.010); d=np.minimum(d,merl(p,.160,8,1.805,1.868,.058,.030)); d=np.minimum(d,cone(p,(0,0),1.806,2.170,.128,1.05,10)); q=polar(p,6,0.); d=np.minimum(d,spire(q,(.255,0),1.36,1.660,.038,.036,.170)); u=q; b=np.maximum(np.abs(u[...,2])-.014,np.abs(ln2(u[...,0]-.255,u[...,1]-1.540)-.110)-.016); b=np.maximum(b,np.maximum(u[...,0]-.255,1.54-y)); d=np.minimum(d,b); d=ss(d,arch(polar(p,5,.7)[...,[2,1,0]],0,1.56,.09,.040,.115,.3),.005)
    q=mir(p); d=np.minimum(d,spire(q,(.360,.330),-.05,1.480,.120,.092,.300,10)); e=ring(q-V(.360,0,.330),(0,0),1.02,.108,.012); d=su(d,e,.01); d=ss(d,arch(turn(q,np.pi,(.36,0,.33)),0,1.14,.10,.044,.06,.3),.004); return rough(p,d,.8)
def a3_x(p): # a golden star on the top
    q=p-V(0,2.255,0); d=ell(q,(0,0,0),(.034,.034,.022))
    for i in range(5): w=2*np.pi*i/5+np.pi/2; d=su(d,cap(q,(0,0,0),(.088*np.cos(w),.088*np.sin(w),0),.024,.007),.014)
    return np.minimum(d,cap(p,(0,2.14,0),(0,2.22,0),.010,.009))
S=(a3_s,a3_x); L['age3']=mesh(allof(*S),(-.52,-.06,-.32),(.52,2.37,.50),.0098,4600,(.012,.03,.08,.2),mat=pick((0,3),*S),floor=0)
if __name__=='__main__':
    for k,m in L.items(): print(k,len(m[0]),len(m[4]))
    look('/tmp/w/city.jpg',L,.45,.42,460,520,4,[[205,176,136],[236,206,190],[120,88,60],[250,240,170],[84,120,50],[120,118,116],[40,30,24]])
    import pickle; pickle.dump(L,open('/tmp/w/city.pkl','wb')); pack('/home/claude/sand/assets/city.bin',L)
