# The towers. Metres, feet at y=0, looking along +z. Every face carries a number: the last digit says of what it is made (0 stone, 1 wood, 2 iron, 3 brass and copper, 4 glass, 5 what glows, 6 rope, 7 clay, 8 porcelain, 9 water, mud or lava), +10 it turns about the middle, +20 it is also tilted, +100 it is there from the second step on, +200 from the third.
from sdf import *
import numpy as np, sys
from scipy.spatial import cKDTree
L={}; R=np.random.RandomState(11); PI=np.pi
unit=lambda a: np.array(a,float)/np.linalg.norm(a)
# ---------- something turned on a lathe: P: radius, height, one after the other; edges sharper than 35 degrees stay sharp
def lathe(P,q=20,mat=0,c=(0,0,0),M=None,w=1.0,cut=.82):
    q=max(6,int(round(q*.62)))
    P=[np.array(p,float) for p in P]; S=[]
    for a,b in zip(P[:-1],P[1:]):
        t=unit(b-a+1e-9); S.append(np.array([t[1],-t[0]]))
    v,n,t=[],[],[]
    def ringof(p,m): 
        b=len(v)
        for j in range(q): a=2*PI*j/q; v.append((np.sin(a)*p[0],p[1],np.cos(a)*p[0]*w)); n.append((np.sin(a)*m[0],m[1],np.cos(a)*m[0]))
        return b
    for i,(a,b) in enumerate(zip(P[:-1],P[1:])):
        na=S[i] if i==0 or S[i]@S[i-1]<cut else unit(S[i]+S[i-1]); nb=S[i] if i==len(S)-1 or S[i]@S[i+1]<cut else unit(S[i]+S[i+1]); A=ringof(a,na); B=ringof(b,nb)
        for j in range(q): k=(j+1)%q; t+=[[A+j,A+k,B+j],[A+k,B+k,B+j]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); 
    if M is not None: v=(v@np.array(M,f).T); n=(n@np.array(M,f).T)
    v=v+V(*c); n/=np.maximum(ln(n),1e-6)[:,None]; g=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); ok=(g*g).sum(-1)>1e-14; t=t[ok]; g=g[ok]
    fl=(g*(n[t[:,0]]+n[t[:,1]]+n[t[:,2]])).sum(-1)<0; t[fl]=t[fl][:,::-1]; return v,n,np.ones(len(v),f),np.full(len(v),mat,np.uint8),t
def rx(a): s,c=np.sin(a),np.cos(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a): s,c=np.sin(a),np.cos(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a): s,c=np.sin(a),np.cos(a); return np.array([[c,-s,0],[s,c,0],[0,0,1]])
FWD=rx(PI/2) # what was upright looks along +z
def ball(c,r,mat,q=14,k=9,sy=1.):
    k=max(4,int(round(k*.75))); return lathe([(np.sin(PI*i/k)*r,-np.cos(PI*i/k)*r*sy) for i in range(k+1)],q,mat,c)
def torus(c,Rr,r,mat,q=28,k=8,M=None):
    k=max(4,int(round(k*.7))); return lathe([(Rr+np.cos(2*PI*i/k)*r,np.sin(2*PI*i/k)*r) for i in range(k+1)],q,mat,c,M,cut=.5)
def move(m,c=(0,0,0),M=None,mat=None):
    v,n,a,k,t=m; 
    if M is not None: v=v@np.array(M,f).T; n=n@np.array(M,f).T
    return (v+V(*c)).astype(f),n.astype(f),a,k if mat is None else np.full(len(v),mat,np.uint8),t
exec(open('real.py').read().split('# ---------- beams with broken edges')[1].split('# ---------- the wheel')[0].split('\n',1)[1]) # Frame
def bolts(P,r,mat,N=None): return [ball(p,r,mat,7,5) for p in P]
# ---------- the light in the corners: how near other faces are
def shade(m,floor=0.,ao=(.008,.022,.05,.11)):
    v,n,a,k,t=m; A,B,C=v[t[:,0]],v[t[:,1]],v[t[:,2]]; ar=.5*ln(np.cross(B-A,C-A)); N=int(min(160000,ar.sum()/.0045**2)); i=R.choice(len(t),N,p=ar/ar.sum()); u,w=R.rand(N),R.rand(N); s=u+w>1; u[s],w[s]=1-u[s],1-w[s]; S=A[i]+(B[i]-A[i])*u[:,None]+(C[i]-A[i])*w[:,None]; T=cKDTree(np.concatenate([S,v])); o=np.zeros(len(v),f)
    for d,wt in zip(ao,(.25,.30,.25,.20)):
        q=v+n*d; g,_=T.query(q,workers=-1); g=np.minimum(g,q[:,1]-floor); o+=wt*np.clip(g/d*1.06,0,1)
    return v,n,np.clip(o**1.25,0,1),k,t
# ---------- the foot: rough stones in a ring, sand between them
def foot(r=.150,h=.060,n=9,mat=0,seed=0,tri=760):
    q=np.random.RandomState(seed+3); C=[]
    for i in range(n): a=2*PI*(i+q.uniform(-.16,.16))/n; C.append((np.sin(a)*r*.83,h*q.uniform(.34,.44),np.cos(a)*r*.83,2*PI*r*.83/n*q.uniform(.47,.56),h*q.uniform(.56,.74),r*q.uniform(.24,.31),a+q.uniform(-.2,.2)))
    def d(p):
        o=drum(p,(0,0),-.02,h*.70,r*.82,r*.74,.012)
        for x,y,z,a,b,c,w in C: s,k=np.sin(w),np.cos(w); u=p[...,0]-x; e=p[...,2]-z; e_=np.stack([u*k-e*s,p[...,1]-y,u*s+e*k],-1); g=np.abs(e_)-V(a*.72,b*.72,c*.72); g=ln(np.maximum(g,0))+np.minimum(g.max(-1),0)-.012; o=su(o,g+.004*noise(p,60,int(abs(x)*900)%40),.0025)
        return o+.004*noise(p,34,seed)+.0022*noise(p,95,2)
    return mesh(d,(-r*1.35,-.03,-r*1.35),(r*1.35,h*1.6,r*1.35),.0050,tri,mat=lambda v:np.full(len(v),mat))
def rope(P,r=.006,mat=6,q=6): return tube(P,r,q,mat)
def coilof(r,y0,y1,N,t,mat,q=6,k=16,r1=None): m=int(N*k); r1=r if r1 is None else r1; return tube([(np.sin(2*PI*i/k)*(r+(r1-r)*i/m),y0+(y1-y0)*i/m,np.cos(2*PI*i/k)*(r+(r1-r)*i/m)) for i in range(m+1)],t,q,mat)
def done(k,*M,sc=1.0): m=join(*M); L[k]=shade((m[0]*sc,*m[1:])); print(k,len(L[k][0]),len(L[k][4]))
# ---------- 1. the water gun: a barrel, a brass gun on top that turns and tilts (about y .345)
def barrel(r,h,y,mat,N=14,belly=.13,q=28):
    P=[]; K=9
    for i in range(K+1): s=i/K; P.append((r*(1-belly+belly*np.sin(PI*(.12+.76*s))**.8/np.sin(PI*.5)**.8+0*s),y+h*s))
    v,n,a,m,t=lathe([(0,y),(P[0][0]-.004,y)]+P+[(P[-1][0]-.004,y+h),(P[-1][0]-.012,y+h-.010),(0,y+h-.010)],N*2,mat); return v,n,a,m,t
def hoop(r,y,mat,h=.016,t=.005): return lathe([(r-.004,y-h/2),(r+t-.0015,y-h/2),(r+t,y-h/2+.0015),(r+t,y+h/2-.0015),(r+t-.0015,y+h/2),(r-.004,y+h/2)],28,mat)
B=[foot(.150,.055,9,0,1),barrel(.118,.215,.045,1),hoop(.1090,.085,2),hoop(.1155,.128,2),hoop(.1155,.182,2),hoop(.1085,.226,2)]
B+=[lathe([(0,.245),(.042,.245),(.042,.256),(.024,.262),(.020,.300),(.026,.306),(.026,.312),(0,.312)],18,3)]
G=[lathe([(0,-.075),(.020,-.075),(.034,-.062),(.040,-.040),(.040,.010),(.036,.018),(.031,.024),(.0265,.10),(.0225,.170),(.026,.176),(.030,.184),(.031,.196),(.026,.200),(.0165,.200),(.0150,.150),(0,.150)],20,23,(0,.345,0),FWD)]
G+=[torus((0,.345,.055),.0315,.0045,23,20,6,FWD),torus((0,.345,-.030),.041,.0045,23,20,6,FWD),ball((0,.345,-.082),.014,23,10,7)]
G+=[lathe([(0,-.062),(.010,-.062),(.010,.062),(0,.062)],10,23,(0,.345,0),rz(PI/2)),tube([(-.046,.300,0),(-.050,.330,0),(-.050,.345,0)],.0085,8,13),tube([(.046,.300,0),(.050,.330,0),(.050,.345,0)],.0085,8,13),tube([(-.047,.302,0),(-.02,.296,0),(.02,.296,0),(.047,.302,0)],.0095,8,13)]
G+=[tube([(0,.345,-.09),(-.002,.352,-.118),(-.004,.345,-.142),(-.004,.31,-.150),(-.004,.27,-.142),(-.004,.24,-.128)],.0105,8,16)]
G+=[lathe([(0,.0),(.0165,.0),(.0165,.003),(.0140,.005),(0,.005)],16,23,(0,.386,-.012)),tube([(0,.372,-.012),(0,.388,-.012)],.005,6,23)] # a gauge
# second step: two more hoops of brass, a second pipe; third: a glass tank with water behind the gun
B+=[hoop(.1155,.155,103,.010,.0065),tube([(.118,.10,.02),(.150,.13,.03),(.152,.20,.035),(.135,.262,.03),(.09,.272,.02),(.035,.268,.0)],.0085,8,103),tube([(-.118,.10,.02),(-.150,.13,.03),(-.152,.20,.035),(-.135,.262,.03),(-.09,.272,.02),(-.035,.268,.0)],.0085,8,103)]
G+=[lathe([(0,.0),(.040,.0),(.040,.006),(.036,.010),(.036,.086),(.040,.090),(.040,.096),(.020,.104),(0,.106)],20,213,(0,.300,-.105)),lathe([(.0345,.012),(.0355,.012),(.0355,.084),(.0345,.084)],20,214,(0,.302,-.105)),lathe([(0,.010),(.044,.010),(.044,.018),(.0,.018)],20,213,(0,.300,-.105)),torus((0,.345,.190),.0335,.0050,223,20,6,FWD)]
done('jet',*B,*G)
# ---------- 2. the sling: a frame of beams on two runners, an arm with a cup that swings about an axle at y .235 (looks along +z, throws forward)
F_=Frame(); k=11
for e in(-1,1): F_.beam((e*.092,.078,-.165),(e*.092,.078,.165),.026,.030,k); F_.beam((e*.092,.090,-.090),(e*.082,.262,.000),.022,.026,k); F_.beam((e*.092,.090,.105),(e*.082,.262,.004),.022,.026,k); F_.beam((e*.086,.160,-.055),(e*.086,.160,.062),.016,.020,k)
for z in(-.145,.0,.145): F_.beam((-.100,.080,z),(.100,.080,z),.024,.024,k)
F_.beam((-.098,.262,.000),(.098,.262,.000),.026,.022,k); F_.beam((-.092,.196,.066),(.092,.196,.066),.030,.034,k)
for e in(-1,1): F_.beam((e*.092,.076,-.182),(e*.092,.076,-.150),.032,.038,112,bv=.002); F_.beam((e*.092,.076,.150),(e*.092,.076,.182),.032,.038,112,bv=.002)
A=Frame(); A.beam((0,.235,-.012),(0,.235,.235),.022,.026,21); A.beam((0,.235,-.012),(0,.235,-.115),.028,.032,21); A.beam((0,.235,.100),(0,.235,.135),.027,.031,22,bv=.002); A.beam((0,.235,.02),(0,.235,.05),.027,.031,22,bv=.002)
cup=lathe([(0,-.010),(.022,-.006),(.036,.006),(.043,.022),(.0455,.024),(.0415,.024),(.034,.010),(.020,.001),(0,-.002)],18,21,(0,.254,.262)); wt=mesh(lambda p: np.minimum.reduce([box(p,(0,.196,-.112),(.046,.040,.036),.004)])+.0014*noise(p,90,3),(-.07,.14,-.17),(.07,.25,-.06),.0045,420,mat=lambda v:np.full(len(v),22))
stone=mesh(lambda p: ell(p,(0,.279,.262),(.032,.027,.031))*.9+.006*noise(p,46,4),(-.05,.23,.21),(.05,.32,.32),.0045,300,mat=lambda v:np.full(len(v),20))
B=[foot(.140,.055,9,0,2),lathe([(0,.045),(.110,.045),(.110,.058),(.104,.064),(0,.064)],24,1),F_.done(),A.done(),cup,wt,stone,lathe([(0,-.104),(.0115,-.104),(.0115,.104),(0,.104)],10,12,(0,.235,0),rz(PI/2))]
for e in(-1,1): B+=[torus((e*.088,.235,0),.019,.0055,12,16,6,rz(PI/2)),coilof(.0165,-.022,.022,4,.0042,16) if 0 else rope([(e*.060,.235+.021*np.cos(a),.021*np.sin(a)) for a in np.linspace(0,2*PI*3,40)],.0048,16)]
B+=[rope([(0,.236,-.075),(0,.215,-.030),(0,.150,-.060),(0,.092,-.120)],.0045,16)]
for e in(-1,1): B+=[lathe([(0,0),(.034,0),(.036,.003),(.036,.013),(.034,.016),(0,.016)],18,111,(e*.110-(.008),.078,-.115),rz(PI/2)),lathe([(0,0),(.034,0),(.036,.003),(.036,.013),(.034,.016),(0,.016)],18,111,(e*.110-(.008),.078,.115),rz(PI/2)),ball((e*.112,.078,-.115),.010,113,8,6),ball((e*.112,.078,.115),.010,113,8,6)]
B+=[lathe([(0,-.050),(.052,-.050),(.052,-.044),(.049,-.042),(.049,.042),(.052,.044),(.052,.050),(0,.050)],20,223,(0,.196,-.112),rz(PI/2)),torus((0,.279,.262),.046,.0050,223,18,6)]
for e in(-1,1): B+=[ball((e*.082,.284,.002),.016,213,12,8)]
done('sling',*B)
# ---------- 3. the lens: a brass column, a fork that turns, a great lens in a ring that tilts (about y .385)
B=[foot(.140,.055,9,0,3),lathe([(0,.045),(.098,.045),(.098,.060),(.090,.066),(.062,.074),(.040,.092),(.030,.120),(.026,.170),(.030,.182),(.036,.186),(.036,.196),(.028,.202),(.0,.202)],24,3)]
for i in range(3): a=2*PI*i/3+.5; B+=[tube([(np.sin(a)*.128,.058,np.cos(a)*.128),(np.sin(a)*.095,.075,np.cos(a)*.095),(np.sin(a)*.060,.115,np.cos(a)*.060),(np.sin(a)*.030,.165,np.cos(a)*.030)],[.010,.009,.008,.007],8,3)]
RL=.128; Y=.385
B+=[lathe([(0,.200),(.030,.200),(.034,.206),(.034,.218),(.024,.226),(.018,.236),(0,.236)],18,13),tube([(np.sin(a)*(RL+.026),Y-np.cos(a)*(RL+.026),0) for a in np.linspace(-1.60,1.60,25)],.0090,8,13)]
for e in(-1,1): B+=[lathe([(0,-.018),(.015,-.018),(.017,-.012),(.017,.012),(.015,.018),(0,.018)],14,13,(e*(RL+.026),Y,0),rz(PI/2)),ball((e*(RL+.048),Y,0),.011,13,10,7)]
B+=[lathe([(RL-.006,-.013),(RL+.006,-.013),(RL+.012,-.009),(RL+.012,.009),(RL+.006,.013),(RL-.006,.013),(RL-.006,-.013)],44,23,(0,Y,0),FWD)]
K=7; prof=[(RL-.004)*np.sin(i/K*PI/2) for i in range(K+1)]; bul=lambda r: .030*(1-(r/RL)**2)+.002; B+=[lathe([(r,-bul(r)) for r in prof]+[(r,bul(r)) for r in prof[::-1]],40,24,(0,Y,0),FWD,cut=.3)]
for i in range(12): a=2*PI*i/12; B+=[ball((np.sin(a)*(RL+.004),Y+np.cos(a)*(RL+.004),.013),.0042,23,6,4)]
B+=[torus((0,Y,0),RL+.024,.0055,123,40,6,FWD)]+[tube([(np.sin(a)*(RL+.008),Y+np.cos(a)*(RL+.008),0),(np.sin(a)*(RL+.046),Y+np.cos(a)*(RL+.046),0)],[.0062,.0018],7,123) for a in 2*PI*(np.arange(16)+.5)/16]
for i in range(4): a=2*PI*(i+.5)/4; c=(np.sin(a)*(RL+.052),Y+np.cos(a)*(RL+.052),.012); B+=[torus(c,.027,.0048,223,20,6,FWD),lathe([(0,-.007),(.018,-.004),(.025,0),(.018,.004),(0,.007)],18,224,c,FWD,cut=.3)]
done('lens',*B)
# ---------- 4. the coil: porcelain, copper wire, a polished ball
B=[foot(.140,.055,9,0,4),lathe([(0,.045),(.100,.045),(.100,.062),(.092,.070),(.070,.074),(0,.074)],24,1),hoop(.100,.056,2,.010,.004)]
y=.074
for i in range(3): B+=[lathe([(.030,y),(.050,y),(.060,y+.006),(.060,y+.012),(.044,y+.020),(.030,y+.024)],22,8)]; y+=.022
B+=[lathe([(0,.070),(.034,.070),(.034,.345),(0,.345)],18,1),coilof(.0415,.146,.318,15,.0050,3,6,20),lathe([(.030,.318),(.056,.320),(.060,.326),(.060,.332),(.046,.338),(.026,.348),(.020,.360),(.020,.376),(0,.376)],22,8),ball((0,.415,0),.048,3,22,13),torus((0,.340,0),.062,.0075,103,30,8),torus((0,.415,0),.070,.0060,103,34,8)]
for i in range(3): a=2*PI*i/3; B+=[tube([(np.sin(a)*.044,.334,np.cos(a)*.044),(np.sin(a)*.090,.345,np.cos(a)*.090),(np.sin(a)*.112,.385,np.cos(a)*.112),(np.sin(a)*.112,.430,np.cos(a)*.112)],[.0065,.006,.0055,.005],8,203),ball((np.sin(a)*.112,.445,np.cos(a)*.112),.020,203,14,9)]
for i in range(4): a=2*PI*i/4+.4; B+=[tube([(np.sin(a)*.090,.066,np.cos(a)*.090),(np.sin(a)*.085,.12,np.cos(a)*.085),(np.sin(a)*.052,.165,np.cos(a)*.052)],.0045,6,3)]
done('coil',*B)
# ---------- 5. the mud gun: a fat clay pot that leans forward in a cradle, mud in its mouth
TL=rx(.62); Pc=(0,.215,-.012); F_=Frame(); k=11
for e in(-1,1): F_.beam((e*.118,.064,-.110),(e*.118,.064,.120),.026,.028,k); F_.beam((e*.120,.070,-.085),(e*.112,.235,.000),.024,.030,k); F_.beam((e*.120,.070,.095),(e*.112,.235,.004),.024,.030,k)
for z in(-.095,.105): F_.beam((-.125,.066,z),(.125,.066,z),.026,.026,k)
pot=lathe([(0,-.118),(.050,-.116),(.086,-.095),(.107,-.055),(.112,-.010),(.104,.035),(.084,.072),(.070,.092),(.072,.104),(.086,.114),(.090,.122),(.088,.132),(.078,.134),(.064,.124),(.056,.106),(.058,.085),(0,.085)],38,27,Pc,TL)
B=[foot(.150,.050,10,0,5),lathe([(0,.040),(.118,.040),(.118,.052),(.112,.058),(0,.058)],26,1),F_.done(),pot,lathe([(0,.108),(.030,.112),(.057,.104)],26,29,Pc,TL),lathe([(0,-.128),(.014,-.128),(.014,.128),(0,.128)],10,12,(0,.215,-.012),rz(PI/2))]
for y,r in((-.030,.1115),(.030,.1050)): B+=[torus((0,0,0),r,.0060,26,34,6)]; B[-1]=move(B[-1],Pc,TL) if 0 else move((B[-1][0]+V(0,y,0),*B[-1][1:]),Pc,TL)
for e in(-1,1): B+=[move(tube([(e*.108,.028,0),(e*.138,.030,0),(e*.150,.000,0),(e*.138,-.030,0),(e*.110,-.030,0)],.0095,8,27),Pc,TL)]
B+=[move((lambda m:(m[0]+V(0,.118,0),*m[1:]))(torus((0,0,0),.0905,.0060,123,34,6)),Pc,TL),move((lambda m:(m[0]+V(0,0,0),*m[1:]))(lathe([(.1105,-.012),(.1160,-.010),(.1160,.010),(.1105,.012)],34,123)),Pc,TL)]
for i in range(9): a=2*PI*i/9; B+=[move(ball((np.sin(a)*.100,.052,np.cos(a)*.100),.0135,223,9,6),Pc,TL)]
done('mud',*B)
# ---------- 6. the rainbow: a tall prism of glass between brass claws, a ball of water on it
def prismm(r,y0,y1,mat,M=None,c=(0,0,0),bv=.010):
    a=[2*PI*i/3 for i in range(3)]; P=[]
    for w in a:
        for e in(-1,1): P.append((np.sin(w)*(r-bv)+e*np.cos(w)*bv*.9,np.cos(w)*(r-bv)-e*np.sin(w)*bv*.9))
    P=[P[j] for j in(0,1,2,3,4,5)]; P=sorted(P,key=lambda p:np.arctan2(p[0],p[1])); v,n,t=[],[],[]
    for i in range(6):
        p,q=np.array(P[i]),np.array(P[(i+1)%6]); d=unit([q[1]-p[1],-(q[0]-p[0])]); d=d if d@(p+q)>0 else -d; b=len(v)
        for (x,z),y in((p,y0),(q,y0),(p,y1),(q,y1)): v.append((x,y,z)); n.append((d[0],0,d[1]))
        t+=[[b,b+1,b+2],[b+1,b+3,b+2]]
    for y,s in((y0,-1),(y1,1)):
        b=len(v); v.append((0,y,0)); n.append((0,s,0))
        for x,z in P: v.append((x,y,z)); n.append((0,s,0))
        t+=[[b,b+1+i,b+1+(i+1)%6] for i in range(6)]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); g=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); fl=(g*n[t[:,0]]).sum(-1)<0; t[fl]=t[fl][:,::-1]; return move((v,n,np.ones(len(v),f),np.full(len(v),mat,np.uint8),t),c,M)
B=[foot(.140,.052,9,0,6),lathe([(0,.045),(.102,.045),(.102,.056),(.094,.064),(.074,.070),(.070,.082),(.060,.088),(0,.088)],26,3),lathe([(0,.086),(.070,.086),(.074,.092),(.074,.100),(.062,.106),(0,.106)],24,13),prismm(.070,.108,.370,14)]
for i in range(3):
    a=2*PI*i/3+PI/3; s_,c_=np.sin(a),np.cos(a); B+=[tube([(s_*.060,.098,c_*.060),(s_*.100,.140,c_*.100),(s_*.112,.220,c_*.112),(s_*.100,.310,c_*.100),(s_*.066,.372,c_*.066),(s_*.036,.386,c_*.036)],[.0085,.0080,.0072,.0070,.0070,.0060],8,13)]
    a=2*PI*i/3; s_,c_=np.sin(a),np.cos(a); B+=[tube([(s_*.040,.384,c_*.040),(s_*.052,.410,c_*.052),(s_*.050,.440,c_*.050)],[.0055,.0048,.0030],7,13)]
B+=[lathe([(0,.368),(.050,.368),(.054,.374),(.054,.382),(.040,.390),(0,.390)],24,13),ball((0,.436,0),.046,19,24,14),torus((0,.240,0),.116,.0050,113,40,6)]
for i in range(6): a=2*PI*(i+.5)/6; B+=[prismm(.017,-.030,.030,114,ry(a),(np.sin(a)*.117,.240,np.cos(a)*.117),.003)]
B+=[torus((0,.436,0),.066,.0045,213,34,6),torus((0,.436,0),.066,.0045,213,34,6,rx(PI/2))]
done('prism',*B)
# ---------- 7. the storm: a copper dome, a mast that rises into a cloud of its own (the cloud is drawn elsewhere, about y .60), three cups that turn in the wind
B=[foot(.145,.052,9,0,7),lathe([(0,.045),(.112,.045),(.112,.058),(.104,.066),(.090,.070),(.088,.105),(.094,.110),(.094,.118),(.086,.124)],28,1),lathe([(.092,.112),(.098,.114),(.098,.122),(.090,.126),(.084,.150),(.064,.186),(.036,.210),(.016,.222),(.014,.236),(.020,.242),(.020,.250),(.010,.256),(.0075,.300),(.0075,.470),(.013,.476),(.013,.484),(.0055,.490),(.0040,.540),(.0005,.575)],28,3)]
for i in range(8): a=2*PI*i/8; B+=[tube([(np.sin(a)*(r_+.002),y_,np.cos(a)*(r_+.002)) for r_,y_ in((.0915,.126),(.086,.150),(.066,.186),(.038,.210),(.018,.222))],.0032,5,3)]
B+=[lathe([(0,.315),(.016,.315),(.019,.320),(.019,.332),(.016,.337),(0,.337)],14,13)]
for i in range(3): a=2*PI*i/3; d=np.array([np.sin(a),0,np.cos(a)]); B+=[tube([d*.012+V(0,.326,0),d*.095+V(0,.326,0)],.0042,6,13),lathe([(.004,-.020),(.016,-.012),(.0245,.004),(.026,.014),(.0235,.014),(.014,-.006),(.003,-.014)],16,13,tuple(d*.112+V(0,.326,0)),ry(a)@rz(PI/2))]
B+=[coilof(.0135,.345,.455,9,.0042,103,6,12),torus((0,.128,0),.100,.0050,103,38,6)]
for i in range(4): a=2*PI*(i+.5)/4; B+=[tube([(np.sin(a)*.094,.116,np.cos(a)*.094),(np.sin(a)*.130,.128,np.cos(a)*.130),(np.sin(a)*.142,.170,np.cos(a)*.142),(np.sin(a)*.140,.235,np.cos(a)*.140)],[.006,.0055,.005,.0025],7,203),ball((np.sin(a)*.140,.246,np.cos(a)*.140),.0125,203,11,8)]
done('storm',*B)
# ---------- 8. the volcano: black rock with a glowing throat, iron bands
def vol(p):
    r=ln2(p[...,0],p[...,2]); y=p[...,1]; a=np.arctan2(p[...,0],p[...,2]); R_=.150-.070*np.clip(y/.30,0,1)**.8+.010*np.sin(a*5+y*9)+.006*np.sin(a*9-y*20); d=np.maximum((r-R_)*.85,y-.300-.012*np.sin(a*3+1)); d=ss(d,cap(p,(0,.235,0),(0,.42,0),.040,.072),.012); return d+.012*noise(p,22,3)+.007*noise(p,55,1)+.003*noise(p,120,4)
B=[mesh(vol,(-.20,-.03,-.20),(.20,.34,.20),.0068,1900,mat=lambda v:np.zeros(len(v))),lathe([(0,.248),(.030,.250),(.058,.246)],20,9)]
for y,r in((.085,.147),(.175,.121)): B+=[lathe([(r-.004,y-.013),(r+.006,y-.012),(r+.007,y+.012),(r-.004,y+.013)],30,2)]+[ball((np.sin(a)*(r+.006),y,np.cos(a)*(r+.006)),.0055,2,7,5) for a in 2*PI*np.arange(8)/8]
B+=[lathe([(.098,.246),(.108,.248),(.109,.268),(.098,.270)],30,102)]
for i in range(6): a=2*PI*(i+.5)/6; B+=[tube([(np.sin(a)*.150,.040,np.cos(a)*.150),(np.sin(a)*.172,.085,np.cos(a)*.172),(np.sin(a)*.165,.150,np.cos(a)*.165),(np.sin(a)*.150,.200,np.cos(a)*.150)],[.017,.014,.009,.002],7,200)]
done('magma',*B)
# ---------- 9. the magnet gun: two rails with rings of copper wire on a turntable
F_=Frame(); y=.285
for e in(-1,1): F_.beam((e*.030,y,-.150),(e*.030,y,.300),.016,.046,12,bv=.003); F_.beam((e*.0225,y,-.145),(e*.0225,y,.305),.004,.024,13,bv=.001); F_.beam((e*.052,.090,-.050),(e*.036,y-.02,-.030),.020,.034,12,bv=.003); F_.beam((e*.052,.090,.060),(e*.036,y-.02,.040),.020,.034,12,bv=.003)
F_.beam((-.044,y,-.160),(.044,y,-.160),.040,.062,12,bv=.004); F_.beam((-.040,y-.030,.285),(.040,y-.030,.285),.018,.012,13,bv=.002)
B=[foot(.150,.052,10,0,9),lathe([(0,.045),(.110,.045),(.110,.060),(.100,.068),(.096,.080),(0,.080)],28,2),lathe([(0,.078),(.088,.078),(.092,.084),(.092,.096),(.080,.104),(0,.104)],28,13),F_.done(),F_.done()][:4]
for z in(-.085,.010,.105,.200): B+=[tube([(np.sin(a)*(.050+.0045*(i//24%2)),y+np.cos(a)*(.046+.0045*(i//24%2)),z-.013+.026*i/72) for i,a in enumerate(np.linspace(0,2*PI*3,73))],.0060,6,13)]
for e in(-1,1): B+=[lathe([(0,-.050),(.021,-.050),(.023,-.046),(.023,-.036),(.019,-.034)],14,13,(e*.062,y-.004,-.150),FWD),lathe([(.0185,-.036),(.0185,.034)],14,15,(e*.062,y-.004,-.150),FWD),lathe([(.019,.032),(.023,.034),(.023,.044),(.021,.048),(0,.048)],14,13,(e*.062,y-.004,-.150),FWD)]
F2=Frame(); F2.beam((0,y,-.140),(0,y,.290),.010,.008,15,bv=.002); B+=[F2.done()]
for z in(.058,.153): B+=[tube([(np.sin(a)*.054,y+np.cos(a)*.050,z-.009+.018*i/48) for i,a in enumerate(np.linspace(0,2*PI*2,49))],.0060,6,113)]
F3=Frame()
for e in(-1,1): F3.beam((e*.060,y+.040,-.130),(e*.060,y+.040,.255),.012,.012,212,bv=.002); F3.beam((e*.060,y+.040,.240),(e*.034,y+.018,.300),.012,.012,212,bv=.002)
B+=[F3.done()]+[ball((e*.034,y+.016,.306),.015,213,12,8) for e in(-1,1)]
done('rail',*B)
# ---------- 10. the laser: a crystal that floats between two rings which turn about each other (about y .390)
def crystal(r,h,mat,c,q=6,cap_=.32):
    P=[(0,-h),(r*.96,-h*cap_),(r,0),(r*.96,h*cap_),(0,h)]; v,n,t=[],[],[]
    for (r0,y0),(r1,y1) in zip(P[:-1],P[1:]):
        for j in range(q):
            a,b=2*PI*j/q,2*PI*(j+1)/q; A=[(np.sin(a)*r0,y0,np.cos(a)*r0),(np.sin(b)*r0,y0,np.cos(b)*r0),(np.sin(a)*r1,y1,np.cos(a)*r1),(np.sin(b)*r1,y1,np.cos(b)*r1)]; m=(a+b)/2; w=unit([np.sin(m)*(y1-y0),-(r1-r0)*np.cos(PI/q)**-1*np.cos(PI/q),np.cos(m)*(y1-y0)]); k=len(v)
            v+=A; n+=[w]*4; t+=[[k,k+1,k+2],[k+1,k+3,k+2]]
    v,n,t=np.array(v,f),np.array(n,f),np.array(t); g=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); ok=(g*g).sum(-1)>1e-16; t,g=t[ok],g[ok]; fl=(g*n[t[:,0]]).sum(-1)<0; t[fl]=t[fl][:,::-1]; return move((v,n,np.ones(len(v),f),np.full(len(v),mat,np.uint8),t),c)
Y=.390; B=[foot(.145,.052,9,0,10),lathe([(0,.045),(.104,.045),(.104,.058),(.092,.066),(.060,.072),(.046,.090),(.040,.130),(.044,.170),(.060,.198),(.078,.210),(.080,.220),(.066,.228),(.040,.236),(0,.236)],28,2),torus((0,.074,0),.064,.0060,3,30,6),torus((0,.216,0),.081,.0055,3,34,6),torus((0,.130,0),.042,.0060,3,26,6)]
for i in range(4): a=2*PI*i/4+PI/4; B+=[tube([(np.sin(a)*.046,.092,np.cos(a)*.046),(np.sin(a)*.072,.130,np.cos(a)*.072),(np.sin(a)*.070,.186,np.cos(a)*.070)],[.0075,.0065,.0055],7,3),tube([(np.sin(a)*.078,.216,np.cos(a)*.078),(np.sin(a)*.098,.250,np.cos(a)*.098),(np.sin(a)*.090,.292,np.cos(a)*.090)],[.0070,.0055,.0020],7,3)]
B+=[crystal(.036,.092,15,(0,Y,0)),torus((0,Y,0),.104,.0072,13,44,8,FWD),torus((0,Y,0),.086,.0060,23,40,8)]
for a in(0,PI): B+=[ball((np.sin(a)*.104,Y,0) if 0 else (0,Y+np.cos(a)*.104,0),.0125,13,11,8),ball((np.cos(a)*.086,Y,0),.0110,23,11,8)]
for i in range(4): a=2*PI*(i+.5)/4; B+=[crystal(.013,.036,105,(np.sin(a)*.092,.262,np.cos(a)*.092),5)]
B+=[torus((0,Y,0),.126,.0055,223,50,7,rx(PI/2)@rz(.6))]
done('laser',*B)
if 'pack' in sys.argv: pack('../assets/arms.bin',L)
look('/tmp/w4/arms1.jpg',L,.6,.30,400,440,5,[[150,140,125],[150,105,65],[70,70,75],[210,150,70],[150,200,210],[255,120,160],[190,165,120],[180,95,60],[235,235,228],[90,150,190]]*25)
