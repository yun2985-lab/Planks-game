# The sand castle: keep, tower, wall, gate. Metres, feet at y=0.
from sdf import *
import sys
def rough(p,d,k=1.): return d+k*(.010*noise(p,7,3)+.0055*noise(p,19,11)+.0030*noise(p,46,23))
def merlons(p,R,n,y0,y1,w,t,o=0.): # teeth round a tower
    a=np.arctan2(p[...,2],p[...,0])+o; s=2*np.pi/n; a=(a+s/2)%s-s/2; r=ln2(p[...,0],p[...,2]); q=np.stack([r*np.cos(a)-R,p[...,1]-(y0+y1)/2,r*np.sin(a)],-1); return box(q,(0,0,0),(t/2,(y1-y0)/2,w/2),.010)
def niches(p,R,n,y,h,w,dp,o=0.): # little arched windows
    a=np.arctan2(p[...,2],p[...,0])+o; s=2*np.pi/n; a=(a+s/2)%s-s/2; r=ln2(p[...,0],p[...,2]); x=r*np.sin(a); z=r*np.cos(a)-R; yy=p[...,1]-y; d=np.where(yy>0,ln2(x,yy)-w/2,np.maximum(np.abs(x)-w/2,-yy-h)); return np.maximum(d,np.abs(z)-dp)
def keep(p):
    d=su(drum(p,(0,0),-.06,.74,.415,.362,.012),drum(p,(0,0),-.06,.10,.50,.43,.03),.10); d=su(d,ring(p,(0,0),.665,.366,.022),.012); d=su(d,drum(p,(0,0),.685,.765,.402,.402,.010),.012); m=merlons(p,.376,12,.755,.862,.108,.055); d=np.minimum(d,m); d=np.maximum(d,-drum(p,(0,0),.768,.90,.345,.345,.006)+0*p[...,1]-np.where(p[...,1]<.768,9,0)) if False else d
    u=drum(p,(0,0),.70,1.055,.285,.268,.010); u=su(u,ring(p,(0,0),1.045,.280,.020),.012); d=np.minimum(d,u); y=p[...,1]; r=ln2(p[...,0],p[...,2]); t=np.clip((y-1.05)/.42,0,1); cone=(r-(.330*(1-t)**1.12+.006))*.80; cone=np.maximum(cone,-(y-1.050)); cone=np.maximum(cone,y-1.48); a=np.arctan2(p[...,2],p[...,0]); cone=cone+.006*np.sin(a*14)*(1-t)*np.clip((y-1.06)*20,0,1); d=su(d,cone,.010)
    d=ss(d,niches(p,.375,6,.44,.12,.075,.060,.26),.008); d=ss(d,niches(p,.285,6,.93,.075,.060,.045,.0),.006); d=su(d,niches(p,.392,6,.44,.145,.112,.018,.26)*1.,.004) if False else d
    for i in range(3): # turrets that lean out
        w=2*np.pi*i/3+.52; c=(.385*np.cos(w),.385*np.sin(w)); d=su(d,drum(p,c,.52,.92,.078,.082,.008),.016); d=su(d,ell(p,(c[0]*.96,.50,c[1]*.96),(.070,.090,.070)),.02); q=ln2(p[...,0]-c[0],p[...,2]-c[1]); t=np.clip((y-.915)/.20,0,1); k=(q-(.108*(1-t)+.004))*.86; k=np.maximum(np.maximum(k,.915-y),y-1.12); d=np.minimum(d,k)
    return rough(p,d)
def tower(p):
    y=p[...,1]; r=ln2(p[...,0],p[...,2]); d=su(drum(p,(0,0),-.06,.66,.262,.226,.010),drum(p,(0,0),-.06,.09,.325,.27,.03),.08); d=su(d,ell(p,(0,.675,0),(.262,.075,.262)),.02); d=su(d,drum(p,(0,0),.675,.735,.272,.272,.009),.010); d=np.minimum(d,merlons(p,.247,8,.725,.825,.108,.050,.2)); t=np.clip((y-.72)/.30,0,1); c=(r-(.172*(1-t)**1.1+.005))*.84; c=np.maximum(np.maximum(c,.715-y),y-1.03); a=np.arctan2(p[...,2],p[...,0]); c=c+.0045*np.sin(a*10)*(1-t); d=np.minimum(d,c); d=ss(d,niches(p,.235,5,.42,.10,.058,.045,.3),.006); return rough(p,d)
def wallx(p,L,H,T,n,gate=False):
    y=p[...,1]; x=p[...,0]; z=p[...,2]; bat=np.clip((.16-y)/.16,0,1)**1.5*.045; d=box(p,(0,(H-.10)/2-.03,0),(L/2,(H-.10)/2+.03,T/2),.010)-bat; d=su(d,box(p,(0,H-.115,0),(L/2,.018,T/2+.020),.008),.010); s=L/n; q=p.copy(); q[...,0]=(x+s*0.5*0+s/2)%s-s/2
    m=np.minimum(box(q,(0,H-.055,T/2-.022),(s*.29,.052,.026),.008),box(q,(0,H-.055,-T/2+.022),(s*.29,.052,.026),.008)); m=np.maximum(m,np.abs(x)-L/2); d=np.minimum(d,m); w=q.copy(); w[...,0]=(x+s)%(2*s)-s
    if not gate:
        b=np.minimum(box(w,(0,.17,T/2+.012),(.030,.20,.030),.010),box(w,(0,.17,-T/2-.012),(.030,.20,.030),.010)); d=su(d,np.maximum(b,np.abs(x)-L/2),.014); sl=np.where(y>.31,ln2(x*0+w[...,0]+0,y-.31)-.016,np.maximum(np.abs(w[...,0])-.016,.20-y)); return rough(p,d)
    # the gate: arch, door, two small towers, steps
    a=np.where(y>.23,ln2(x,y-.23)-.155,np.abs(x)-.155); a2=np.where(y>.23,ln2(x,y-.23)-.205,np.maximum(np.abs(x)-.205,-y-.05)); d=su(d,np.maximum(a2,np.abs(z-T/2)-.026),.006); d=np.maximum(d,-np.maximum(a,-(z-(T/2-.085)))); k=np.maximum(a,np.abs(z-(T/2-.088))-.012); k=k+.004*(np.abs(((x/.040)%1)-.5)<.10)+.004*(np.abs(((y/.055)%1)-.5)<.09); d=np.minimum(d,k)
    for e in(-1,1): c=(e*.285,T/2+.005); d=su(d,drum(p,c,-.06,.60,.092,.080,.008),.014); d=su(d,drum(p,c,.585,.625,.098,.098,.007),.008); r=ln2(x-c[0],z-c[1]); t=np.clip((y-.62)/.20,0,1); q=(r-(.100*(1-t)+.004))*.86; d=np.minimum(d,np.maximum(np.maximum(q,.62-y),y-.83))
    for i in range(3): d=np.minimum(d,box(p,(0,-.02+.018*(2-i)*0+.012*(3-i)-.03,T/2+.05+.055*i),(.175-.012*i,.045,.035),.008))
    return rough(p,d)
L={}
for n,s,lo,hi,h,t in(('keep',keep,(-.56,-.05,-.56),(.56,1.52,.56),.0068,15000),('tower',tower,(-.36,-.05,-.36),(.36,1.07,.36),.0058,7600),('wall',lambda p:wallx(p,1.20,.56,.20,9),(-.64,-.05,-.20),(.64,.60,.20),.0058,5400),('gate',lambda p:wallx(p,1.20,.64,.22,9,True),(-.64,-.05,-.22),(.64,.86,.34),.0058,9000)): print(n); L[n]=mesh(s,lo,hi,h,t,(.012,.03,.08,.2),floor=0)
pack('../assets/castle.bin',L); look('/tmp/w/castle.jpg',L,.5,.42,520,520,4)
