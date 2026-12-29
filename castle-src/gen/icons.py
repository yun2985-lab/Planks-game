# Buttons like stickers: every thing is photographed twice (see src/icons.js), cut out, gets a dark line and a thick white edge. -> assets/icons.webp, 8 across, 160 px each
import base64, sys, math
import numpy as np, cv2
from playwright.sync_api import sync_playwright
import cairocffi as C
Z=160; K=4
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':600,'height':600}); pg.on('console',lambda m:print('·',m.text[:300]) if m.type=='error' and '404' not in m.text else None); pg.on('pageerror',lambda e:print('!',str(e)[:600]))
    pg.goto('http://localhost:8791/icons.html?test=1'); pg.wait_for_function('window.ready',timeout=150000); names=pg.evaluate('names'); T={}
    g=lambda n,k:cv2.imdecode(np.frombuffer(base64.b64decode(pg.evaluate(f'snap("{n}",{k})').split(',')[1]),np.uint8),1)
    for n in names:
        A,B=g(n,'false'),g(n,'true'); m=(np.abs(A.astype(np.int16)-B.astype(np.int16)).max(-1)<30).astype(np.uint8)*255; n_,lb,st,_=cv2.connectedComponentsWithStats(m); m=np.where(np.isin(lb,[i for i in range(1,n_) if st[i,4]>260]),255,0).astype(np.uint8); i_=255-m; n_,lb,st,_=cv2.connectedComponentsWithStats(i_); m[np.isin(lb,[i for i in range(1,n_) if st[i,4]<420])]=255; F=A.astype(np.float32)/255; l_=F@np.float32([.11,.59,.30]); F=np.clip((l_[...,None]+(F-l_[...,None])*1.32),0,1)**.88; A=(F*255).astype(np.uint8); T[n]=(A,cv2.medianBlur(m,3)); print(n,int(m.mean()),end=' ',flush=True)
    b.close()
def cut(n,size,grow=1.0): # -> premultiplied BGRA of size x size
    A,m=T[n]; ys,xs=np.where(m>0); cx,cy=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2; r=max(xs.max()-xs.min(),ys.max()-ys.min())/2/grow; M=np.float32([[size/2/r,0,size/2-cx*size/2/r],[0,size/2/r,size/2-cy*size/2/r]]); f=lambda a:cv2.warpAffine(a,M,(size,size),flags=cv2.INTER_AREA if size/2/r<1 else cv2.INTER_CUBIC)
    e=cv2.erode(m,np.ones((3,3),np.uint8)); o=np.dstack([A,e]).astype(np.float32)/255; o[...,:3]*=o[...,3:]; k=max(1,int(2*r/size)); o=cv2.GaussianBlur(o,(0,0),max(.01,2*r/size*.42)) if 2*r/size>1 else o; return np.clip(f(o),0,1)
def over(a,b): return b+a*(1-b[...,3:])
def edge(o,line=1.7,white=6.0,col=(.42,.22,.10)): # o premultiplied; dark line, white edge, soft shadow
    H=o.shape[0]; a=(o[...,3]*255).astype(np.uint8); up=cv2.resize(a,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC); d=cv2.distanceTransform(255-cv2.threshold(up,127,255,0)[1],cv2.DIST_L2,5)/3; d=cv2.resize(d,(H,H),interpolation=cv2.INTER_AREA); c=lambda r:np.clip(r-d+.5,0,1)[...,None]
    sh=cv2.GaussianBlur(np.roll(c(line+white),3,0),(0,0),3.2)[...,None] if False else cv2.GaussianBlur(np.roll(c(line+white)[...,0],3,0),(0,0),3.0)[...,None]; q=np.concatenate([np.zeros(o.shape[:2]+(3,),np.float32)+np.float32([.16,.09,.03])*sh*.42,sh*.42],-1); w=c(line+white); q=over(q,np.concatenate([w,w,w,w],-1)); l=c(line); q=over(q,np.concatenate([l*np.float32(col),l],-1)); return over(q,o)
def pad(o,m): r=np.zeros((Z,Z,4),np.float32); s=o.shape[0]; r[m:m+s,(Z-s)//2:(Z-s)//2+s]=o; return r
def vec(f,size=Z): # draw with cairo
    s=C.ImageSurface(C.FORMAT_ARGB32,size,size); x=C.Context(s); x.set_line_cap(C.LINE_CAP_ROUND); x.set_line_join(C.LINE_JOIN_ROUND); f(x); return np.frombuffer(bytes(s.get_data()),np.uint8).reshape(size,size,4).astype(np.float32)/255
NAVY=(.10,.20,.40)
def item(n,s=134): return edge(pad(cut(n,s),(Z-s)//2-1))
def plus(x): # green plus with a dark line
    for w,c in((26,NAVY),(17,(.36,.86,.42))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(116,98); x.line_to(116,142); x.move_to(94,120); x.line_to(138,120); x.stroke()
def bubble(x):
    g=C.RadialGradient(62,56,8,80,80,66); g.add_color_stop_rgba(0,.93,.98,1,.55); g.add_color_stop_rgba(.62,.62,.86,1,.40); g.add_color_stop_rgba(.86,.86,.66,1,.72); g.add_color_stop_rgba(1,.55,.95,.95,.95); x.arc(80,80,64,0,6.3); x.set_source(g); x.fill()
    x.set_source_rgba(1,1,1,.95); x.set_line_width(8); x.arc(80,80,49,3.5,4.4); x.stroke(); x.arc(80,80,49,4.65,4.75); x.stroke()
def wave(x):
    g=C.LinearGradient(0,40,0,140); g.add_color_stop_rgb(0,.45,.90,.98); g.add_color_stop_rgb(1,.08,.42,.80); x.move_to(16,136); x.curve_to(14,92,34,60,70,56); x.curve_to(92,54,104,70,98,84); x.curve_to(92,94,78,90,78,82); x.curve_to(66,96,78,118,104,120); x.curve_to(122,121,134,116,144,108); x.line_to(144,136); x.close_path(); x.set_source(g); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(4.5); x.stroke()
    for w,c in((21,NAVY),(12,(1,1,1))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(122,22); x.line_to(122,74); x.move_to(103,57); x.line_to(122,77); x.line_to(141,57); x.stroke()
def taps(x):
    for w,c in((15,NAVY),(8,(1,.85,.35))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for a,b,d,e in((38,52,26,34),(66,40,62,20),(20,82,2+12,76)): x.move_to(a,b); x.line_to(d,e)
        x.stroke()
def moon(x):
    x.arc(80,80,50,0,6.3); g=C.RadialGradient(64,62,6,80,80,52); g.add_color_stop_rgb(0,1,.97,.80); g.add_color_stop_rgb(1,1,.80,.32); x.set_source(g); x.fill()
def disc(n,c0,c1,s=94,dy=0): # a round button with a thing on it
    def f(x): g=C.LinearGradient(0,14,0,146); g.add_color_stop_rgb(0,*c0); g.add_color_stop_rgb(1,*c1); x.arc(80,79,62,0,6.3); x.set_source(g); x.fill(); x.set_source_rgba(1,1,1,.30); x.arc(80,79,62,0,6.3); x.clip(); x.arc(80,20,70,0,6.3); x.fill()
    o=vec(f); t=np.zeros((Z,Z,4),np.float32); q=n if isinstance(n,np.ndarray) else cut(n,s); k=q.shape[0]; t[(Z-k)//2+dy:(Z-k)//2+dy+k,(Z-k)//2:(Z-k)//2+k]=q; e=edge(t,1.6,0); return edge(over(o,e*1.0),1.7,6.0)
I=[item('pile',140),item('dig'),edge(over(pad(cut('pat',130),20),vec(taps)))]+[item(n,s) for n,s in(('stone',122),('tetra',136),('fence',142),('tower',130),('coral',138),('sponge',118),('duck',138),('penguin',142),('whale',144),('turtle',142),('squid',142),('gull',146),('pit',140),('clam',136),('lamp',144),('pearl',136))]
t=pad(cut('tower',118),16); I.append(edge(over(edge(t,0,0),vec(plus)))); t=np.zeros((Z,Z,4),np.float32); q=cut('tower',74); t[48:122,43:117]=q; I.append(edge(over(edge(t,1.5,0),vec(bubble)))); I.append(edge(vec(wave),0.01))
I+=[item('shell',134),item('crab',142)]
I+=[disc('bucket',(1,.88,.55),(.95,.66,.24)),disc('tetra',(.52,.88,1),(.12,.55,.90),104),disc('penguin',(.66,.94,.62),(.20,.66,.36),104),disc('clam',(1,.72,.62),(.92,.36,.30),104),disc(cv2.resize(vec(bubble),(104,104),interpolation=cv2.INTER_AREA),(.80,.70,1),(.46,.34,.86))]
def netp(x): # a net of seaweed over a heap of sand
    g=C.LinearGradient(0,40,0,140); g.add_color_stop_rgb(0,.93,.80,.58); g.add_color_stop_rgb(1,.80,.62,.40); path=lambda:(x.new_path(),x.move_to(12,136),x.curve_to(26,128,34,44,80,40),x.curve_to(126,44,134,128,148,136),x.close_path()); path(); x.set_source(g); x.fill(); x.save(); path(); x.clip()
    for w,c in((8.5,(.10,.22,.08)),(5.0,(.36,.52,.20))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for i in range(-3,9): x.move_to(i*26-8,30); x.curve_to(i*26+18,66,i*26+44,104,i*26+58,144); x.stroke(); x.move_to(i*26+34,30); x.curve_to(i*26+12,66,i*26-16,104,i*26-32,144); x.stroke()
    for a,b,r,q in((52,84,13,.5),(96,66,11,-.6),(112,112,13,.8),(66,122,11,-.3)):
        x.save(); x.translate(a,b); x.rotate(q); x.scale(1,.55); x.arc(0,0,r+2,0,6.3); x.restore(); x.set_source_rgb(.10,.22,.08); x.fill(); x.save(); x.translate(a,b); x.rotate(q); x.scale(1,.55); x.arc(0,0,r,0,6.3); x.restore(); x.set_source_rgb(.28,.62,.22); x.fill()
    x.restore(); path(); x.set_source_rgb(*NAVY); x.set_line_width(3.6); x.stroke()
def sunp(x):
    for w,c in((17,NAVY),(10,(1,.74,.22))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for i in range(10): a=i*.6283+.2; x.move_to(80+45*math.cos(a),80+45*math.sin(a)); x.line_to(80+59*math.cos(a),80+59*math.sin(a)); x.stroke()
    x.arc(80,80,37,0,6.3); x.set_source_rgb(*NAVY); x.fill(); g=C.RadialGradient(68,66,4,80,80,36); g.add_color_stop_rgb(0,1,.97,.72); g.add_color_stop_rgb(1,1,.76,.24); x.arc(80,80,33.5,0,6.3); x.set_source(g); x.fill()
I+=[item('stud',142),edge(vec(netp),.01),item('reed',140),edge(vec(sunp),.01)]
def surge(x,y0=0,k=1.0,ox=0): # one curling wave
    x.save(); x.translate(ox,y0); x.scale(k,k); g=C.LinearGradient(0,30,0,146); g.add_color_stop_rgb(0,.50,.93,1); g.add_color_stop_rgb(.55,.12,.62,.90); g.add_color_stop_rgb(1,.05,.34,.74)
    x.new_path(); x.move_to(8,140); x.curve_to(6,86,28,34,82,24); x.curve_to(122,18,146,46,140,72); x.curve_to(134,92,106,92,104,74); x.curve_to(103,66,109,60,116,61); x.curve_to(108,50,88,52,80,68); x.curve_to(68,94,92,120,152,122); x.line_to(152,140); x.close_path(); x.set_source(g); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(4.6); x.stroke()
    for w,c in((13,NAVY),(8,(1,1,1))): # foam on the crest
        x.set_source_rgb(*c); x.set_line_width(w); x.new_path(); x.move_to(30,72); x.curve_to(44,44,64,34,88,33); x.curve_to(114,33,130,48,130,66); x.stroke()
    x.set_source_rgba(1,1,1,.75); x.set_line_width(5); x.move_to(26,128); x.curve_to(26,108,32,92,42,80); x.stroke(); x.move_to(48,132); x.curve_to(48,118,52,108,58,100); x.stroke()
    for a,b,r in((140,30,6),(124,14,4.5),(150,50,3.6)): x.arc(a,b,r+1.8,0,6.3); x.set_source_rgb(*NAVY); x.fill(); x.arc(a,b,r,0,6.3); x.set_source_rgb(.92,.98,1); x.fill()
    x.restore()
def trio(x): surge(x,16,.60,-2); surge(x,38,.60,32); surge(x,62,.60,64)
def cloud(x):
    P_=((52,62,27),(84,48,33),(114,64,25),(82,70,30)); 
    for a,b,r in P_: x.arc(a,b,r+4,0,6.3); x.set_source_rgb(*NAVY); x.fill()
    x.rectangle(48,62,70,30); x.set_source_rgb(*NAVY); x.fill()
    g=C.LinearGradient(0,18,0,96); g.add_color_stop_rgb(0,.92,.95,1); g.add_color_stop_rgb(1,.48,.56,.72)
    for a,b,r in P_: x.arc(a,b,r,0,6.3); x.set_source(g); x.fill()
    x.rectangle(50,62,66,26); x.set_source(g); x.fill()
    for i,(a,b) in enumerate(((46,104),(72,112),(98,104),(120,112),(60,134),(88,138))):
        for w,c in((13,NAVY),(7.5,(.30,.74,1))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(a,b); x.line_to(a-5,b+12); x.stroke()
def splat(x):
    import random; r=random.Random(4); P_=[(80,80,40)]+[(80+44*math.cos(t)*k,80+42*math.sin(t)*k,q) for t,k,q in((.2,1.05,15),(.9,1.15,18),(1.7,1.0,14),(2.4,1.2,17),(3.2,1.0,16),(3.9,1.15,19),(4.7,1.05,15),(5.5,1.2,18))]
    for g_,c in((4,NAVY),(0,(.16,.10,.34))):
        for a,b,q in P_: x.arc(a,b,q+g_,0,6.3); x.set_source_rgb(*c); x.fill()
        for (a,b,q),(d,e) in zip(P_[1:],((146,96),(118,146),(66,150),(20,120),(16,66),(44,20),(84,12),(132,36))): x.set_line_width(13+2*g_); x.set_source_rgb(*c); x.move_to(80,80); x.line_to(a,b); x.stroke(); x.arc(d,e,5.5+g_*.8,0,6.3); x.fill()
    x.set_source_rgba(1,1,1,.85); x.save(); x.translate(64,62); x.rotate(-.7); x.scale(1,.5); x.arc(0,0,13,0,6.3); x.restore(); x.fill(); x.arc(48,82,4.5,0,6.3); x.fill(); x.set_source_rgba(.62,.50,1,.55); x.set_line_width(5); x.arc(80,80,31,.3,1.5); x.stroke()
def looking(x): # a mirror in a shell
    path=lambda s:(x.new_path(),x.save(),x.translate(80,76),x.scale(s,s),x.move_to(-14,62),[x.curve_to(*q) for q in((-64,50,-78,6,-62,-14),(-66,-40,-44,-56,-28,-50),(-18,-70,18,-70,28,-50),(44,-56,66,-40,62,-14),(78,6,64,50,14,62))],x.close_path(),x.restore())
    path(1.0); x.set_source_rgb(*NAVY); x.fill(); g=C.RadialGradient(80,140,10,80,90,96); g.add_color_stop_rgb(0,1,.72,.62); g.add_color_stop_rgb(1,1,.93,.84); path(.945); x.set_source(g); x.fill(); x.set_source_rgba(.80,.42,.36,.65); x.set_line_width(3.6)
    for a in(-1.05,-.62,-.21,.21,.62,1.05): x.move_to(80+12*math.sin(a),132); x.line_to(80+66*math.sin(a),84-62*math.cos(a)+8); x.stroke()
    x.arc(80,74,38,0,6.3); x.set_source_rgb(*NAVY); x.fill(); g=C.LinearGradient(50,44,112,108); g.add_color_stop_rgb(0,.90,1,1); g.add_color_stop_rgb(.5,.52,.86,1); g.add_color_stop_rgb(1,.30,.60,.95); x.arc(80,74,34,0,6.3); x.set_source(g); x.fill(); x.save(); x.arc(80,74,34,0,6.3); x.clip(); x.set_source_rgba(1,1,1,.75)
    for o,w in((-12,13),(10,6)): x.set_line_width(w); x.move_to(44+o+18,112); x.line_to(92+o+18,36); x.stroke()
    x.restore()
def out_(x): # a wave that is thrown over: arrow
    surge(x,34,.72,4)
    for w,c in((22,NAVY),(13,(1,.86,.30))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(96,40); x.curve_to(108,18,128,16,142,26); x.stroke(); x.move_to(126,42); x.line_to(144,28); x.line_to(130,10); x.stroke()
I+=[edge(vec(surge),.01),edge(vec(trio),.01),item('gang',146),edge(vec(cloud),.01),edge(vec(splat),.01),item('thief',146),edge(vec(looking),.01),disc(cv2.resize(vec(surge),(108,108),interpolation=cv2.INTER_AREA),(1,.66,.60),(.86,.24,.26)),item('boat',142)]
def bold(x,path,fill,w=4.6): path(); x.set_source_rgb(*fill); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(w); x.stroke()
def grad(x0,y0,x1,y1,*C_): g=C.LinearGradient(x0,y0,x1,y1); [g.add_color_stop_rgb(t,*c) for t,c in C_]; return g
def quake(x): # the ground splits
    def slab(P_,c):
        x.new_path(); x.move_to(*P_[0]); [x.line_to(*q) for q in P_[1:]]; x.close_path(); x.set_source(grad(0,60,0,150,(0,c),(1,(.62,.44,.26)))); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(4.6); x.stroke()
    slab([(8,74),(62,62),(54,84),(74,98),(60,118),(72,146),(14,140)],(.96,.82,.58)); slab([(84,70),(150,84),(146,142),(94,146),(82,120),(96,102),(78,86)],(.93,.77,.52))
    for w,c in((13,NAVY),(7,(1,.86,.32))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for a in((26,46,36,26,46,42,56,20),(98,46,108,22,118,44,130,24)): x.move_to(a[0],a[1]); [x.line_to(a[i],a[i+1]) for i in(2,4,6)]; x.stroke()
def storm(x): # palm in the wind
    for w,c in((15,NAVY),(8.5,(.55,.36,.20))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(40,146); x.curve_to(44,110,60,82,92,62); x.stroke()
    for a,b,c_,d in((92,62,140,40),(92,62,150,62),(92,62,142,86),(92,62,118,104),(92,62,112,30)):
        for w,c in((17,NAVY),(10,(.26,.66,.28))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(a,b); x.curve_to(a+16,b-(b-d)*.2-10,c_-14,d-8,c_,d); x.stroke()
    for w,c in((12,NAVY),(6.5,(1,1,1))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for y,a,b in((34,10,64),(58,16,54),(116,74,140)): x.move_to(a,y); x.curve_to(a+14,y-7,b-14,y+7,b,y); x.stroke()
def tidal(x): surge(x,-6,1.06,-4); 
def tid2(x):
    tidal(x)
    for w,c in((16,NAVY),(9.5,(1,.42,.30))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(134,96); x.line_to(134,116); x.move_to(134,132); x.line_to(134,132.5); x.stroke()
def boltp(x):
    x.save(); x.translate(0,-10); P_=((50,54,24),(80,42,30),(110,56,23),(80,62,26))
    for a,b,r in P_: x.arc(a,b,r+4,0,6.3); x.set_source_rgb(*NAVY); x.fill()
    g=grad(0,14,0,88,(0,(.72,.76,.88)),(1,(.34,.38,.54)))
    for a,b,r in P_: x.arc(a,b,r,0,6.3); x.set_source(g); x.fill()
    x.restore(); bold(x,lambda:(x.new_path(),[x.line_to(*q) for q in((86,60),(56,108),(76,108),(62,150),(112,94),(88,94),(104,60))],x.close_path()),(1,.84,.20),5)
def twistp(x):
    for w,o in((8,0),(0,1)):
        for i,(y,l,s) in enumerate(((24,60,0),(46,50,5),(68,39,-3),(89,28,5),(109,19,-2),(128,11,3))):
            x.save(); x.translate(80+s,y); x.scale(1,.34); x.arc(0,0,l+w*.6,0,6.3); x.restore(); c=NAVY if not o else tuple(np.array((.93,.80,.58))*(1-.07*i)); x.set_source_rgb(*c); x.set_line_width(1); x.fill()
            if o: x.save(); x.translate(80+s,y-3); x.scale(1,.26); x.arc(0,0,l*.66,.4,2.9); x.restore(); x.set_source_rgba(.52,.36,.20,.75); x.set_line_width(4.5); x.stroke()
    for a,b,r in((22,66,5),(138,84,5.5),(42,112,4.5),(120,124,4.5),(146,40,4)): x.arc(a,b,r+2.4,0,6.3); x.set_source_rgb(*NAVY); x.fill(); x.arc(a,b,r,0,6.3); x.set_source_rgb(.93,.80,.58); x.fill()
def firep(x):
    for a,b,r in((66,30,15),(88,22,17),(106,36,13)): x.arc(a,b,r+4,0,6.3); x.set_source_rgb(*NAVY); x.fill()
    for a,b,r in((66,30,15),(88,22,17),(106,36,13)): x.arc(a,b,r,0,6.3); x.set_source(grad(0,6,0,52,(0,(.74,.70,.72)),(1,(.40,.34,.38)))); x.fill()
    bold(x,lambda:(x.new_path(),x.move_to(8,146),x.curve_to(38,130,48,86,58,58),x.line_to(102,58),x.curve_to(112,86,122,130,152,146),x.close_path()),(.50,.36,.31)); 
    x.new_path(); x.move_to(56,58); x.line_to(104,58); x.line_to(110,82); x.curve_to(104,96,98,74,92,92); x.curve_to(88,122,80,122,78,94); x.curve_to(74,80,66,106,60,92); x.curve_to(56,86,52,86,51,80); x.close_path(); x.set_source(grad(0,56,0,122,(0,(1,.88,.30)),(.5,(1,.48,.10)),(1,(.90,.16,.06)))); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(4); x.stroke()
    for a,b,r in((34,54,7),(128,60,7.5),(24,86,5)): x.arc(a,b,r+3,0,6.3); x.set_source_rgb(*NAVY); x.fill(); x.arc(a,b,r,0,6.3); x.set_source_rgb(1,.50,.12); x.fill()
def floodp(x): # muddy water from the hills
    bold(x,lambda:(x.new_path(),x.move_to(8,96),x.curve_to(30,50,58,34,86,46),x.curve_to(112,30,140,54,152,96),x.close_path()),(.42,.66,.32))
    for i,(y,c) in enumerate(((84,(.72,.54,.34)),(106,(.62,.44,.26)),(126,(.52,.36,.21)))):
        x.new_path(); x.move_to(6,y+12); 
        for k in range(4): a=6+k*37; x.curve_to(a+8,y-10,a+24,y-10,a+37,y+10 if k<3 else y+12)
        x.line_to(154,150); x.line_to(6,150); x.close_path(); x.set_source_rgb(*c); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(4.4); x.stroke()
    for w,c in((20,NAVY),(11.5,(1,.86,.30))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(80,14); x.line_to(80,56); x.move_to(62,40); x.line_to(80,59); x.line_to(98,40); x.stroke()
def starp(x):
    P_=[(80+(62 if i%2==0 else 27)*math.sin(i*math.pi/5),84-(62 if i%2==0 else 27)*math.cos(i*math.pi/5)) for i in range(10)]; path=lambda:(x.new_path(),[x.line_to(*q) for q in P_],x.close_path()); path(); x.set_source_rgb(*NAVY); x.set_line_width(15); x.stroke(); g=C.RadialGradient(66,64,6,80,84,64); g.add_color_stop_rgb(0,1,.97,.66); g.add_color_stop_rgb(1,1,.72,.16); path(); x.set_source(g); x.fill_preserve(); x.set_line_width(5); x.stroke()
def rush(x): # lines of speed
    for w,c in((13,NAVY),(7.5,(1,1,1))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for a,y,b in((8,52,52),(4,82,44),(12,112,50)): x.move_to(a,y); x.line_to(b,y)
        x.stroke()
def moonp(x):
    path=lambda:(x.new_path(),x.arc(76,80,54,.9,5.6),x.curve_to(92,62,88,98,110,122),x.close_path()); path(); x.set_source_rgb(*NAVY); x.set_line_width(10); x.stroke(); path(); g=C.RadialGradient(54,60,6,76,80,60); g.add_color_stop_rgb(0,1,.98,.80); g.add_color_stop_rgb(1,1,.80,.34); x.set_source(g); x.fill()
    for a,b,r in((128,44,9),(140,84,6),(112,74,5)):
        P_=[(a+(r*1.6 if i%2==0 else r*.55)*math.sin(i*math.pi/4),b-(r*1.6 if i%2==0 else r*.55)*math.cos(i*math.pi/4)) for i in range(8)]; x.new_path(); [x.line_to(*q) for q in P_]; x.close_path(); x.set_source_rgb(1,.93,.60); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(3); x.stroke()
def heart(x): path=lambda:(x.new_path(),x.move_to(116,142),x.curve_to(82,122,80,98,98,94),x.curve_to(108,92,114,98,116,105),x.curve_to(118,98,124,92,134,94),x.curve_to(152,98,150,122,116,142),x.close_path()); path(); x.set_source_rgb(*NAVY); x.set_line_width(9); x.stroke(); path(); x.set_source_rgb(1,.36,.40); x.fill()
def upp(x):
    for w,c in((24,NAVY),(14,(.36,.86,.42))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(122,132); x.line_to(122,66); x.move_to(100,88); x.line_to(122,64); x.line_to(144,88); x.stroke()
def small(n,s,dx,dy): t=np.zeros((Z,Z,4),np.float32); q=cut(n,s); y=(Z-s)//2+dy; w=(Z-s)//2+dx; t[y:y+s,w:w+s]=q; return t
def frost(o): # as if made of glass
    a=o[...,3:]; l=(o[...,:3]@np.float32([.11,.59,.30]))[...,None]; return np.concatenate([np.clip(l*np.float32([1.28,1.20,.92])*.75+a*np.float32([.30,.24,.12]),0,1)*a**.0*(a>0),a],-1)
I+=[item(n,s) for n,s in(('market',146),('forge',142),('school',140),('light',148),('camp',144),('shrine',144),('port',146),('wonder',150))]
I+=[edge(vec(q),.01) for q in(quake,storm,tid2,boltp,twistp,firep,floodp)]
I+=[disc('school',(1,.90,.62),(.90,.58,.26),100),edge(vec(starp),.01),edge(over(small('dig',126,14,0),vec(rush))),edge(frost(pad(cut('tower',134),12))),edge(vec(moonp),.01),edge(over(edge(small('tower',124,-12,-6),0,0),vec(heart))),edge(over(edge(small('pile',116,-16,6),0,0),vec(upp)))]
def plusp(x):
    for w,c in((25,NAVY),(15,(.36,.86,.42))):
        x.set_source_rgb(*c); x.set_line_width(w); x.move_to(126,86); x.line_to(126,130); x.move_to(104,108); x.line_to(148,108); x.stroke()
I+=[item('worker',140),item('soldier',148),item('troop',156),item('cannon',152),item('spike',150),disc('soldier',(.62,.80,1),(.24,.46,.86),112),edge(over(edge(small('mending',128,-12,-4),0,0),vec(plusp))),item('raiders',156)]
def isletp(x): # an islet that grows where sand is poured
    bold(x,lambda:(x.new_path(),x.move_to(13,120),x.curve_to(18,94,142,94,147,120),x.curve_to(142,150,18,150,13,120),x.close_path()),(.20,.66,.86))
    x.new_path(); x.move_to(18,128); x.curve_to(30,110,50,104,62,92); x.curve_to(74,82,88,82,100,94); x.curve_to(112,106,132,112,142,128); x.curve_to(120,142,40,142,18,128); x.close_path(); x.set_source(grad(0,84,0,140,(0,(.98,.87,.64)),(1,(.84,.66,.42)))); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(4.2); x.stroke()
    x.new_path(); x.move_to(66,46); x.curve_to(70,62,70,78,64,96); x.line_to(98,96); x.curve_to(92,78,90,62,90,46); x.close_path(); x.set_source_rgb(.97,.85,.60); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(3.6); x.stroke()
def outp(x): # it grows to both sides
    for w,c in((19,NAVY),(10.5,(.36,.86,.42))):
        x.set_source_rgb(*c); x.set_line_width(w)
        for a,b in((52,19),(108,141)): e=1 if b>a else -1; x.move_to(a,126); x.line_to(b,126); x.move_to(b-15*e,112); x.line_to(b,126); x.line_to(b-15*e,140)
        x.stroke()
I+=[edge(over(over(vec(isletp),edge(small('tipped',86,14,-34),1.7,0)),vec(outp)),.01)]
def spyp(x): # a spyglass that looks to the other side
    x.save(); x.translate(80,80); x.rotate(-.52); path=lambda a,b,h0,h1:(x.new_path(),x.move_to(a,-h0),x.line_to(b,-h1),x.line_to(b,h1),x.line_to(a,h0),x.close_path())
    for a,b,h0,h1,c in((-66,-26,13,15,(.97,.78,.34)),(-28,14,18,20,(.62,.36,.20)),(12,58,24,28,(.97,.78,.34))):
        path(a,b,h0,h1); x.set_source_rgb(*NAVY); x.set_line_width(11); x.stroke(); path(a,b,h0,h1); g=C.LinearGradient(0,-h1,0,h1); g.add_color_stop_rgb(0,*[min(1,v*1.18) for v in c]); g.add_color_stop_rgb(1,*[v*.74 for v in c]); x.set_source(g); x.fill()
    x.save(); x.translate(58,0); x.scale(.42,1); x.arc(0,0,28,0,6.3); x.restore(); x.set_source_rgb(.55,.88,1); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(5); x.stroke(); x.restore()
    for a in(-.9,-.45,0.): x.set_source_rgb(*NAVY); x.set_line_width(13); r0,r1=74,88; w=-.52+a*.62+.28; x.move_to(80+r0*math.cos(w),80+r0*math.sin(w)); x.line_to(80+r1*math.cos(w),80+r1*math.sin(w)); x.stroke(); x.set_source_rgb(1,.86,.36); x.set_line_width(7); x.move_to(80+r0*math.cos(w),80+r0*math.sin(w)); x.line_to(80+r1*math.cos(w),80+r1*math.sin(w)); x.stroke()
I+=[edge(over(np.zeros((Z,Z,4),np.float32),cv2.warpAffine(vec(spyp),np.float32([[.80,0,10],[0,.80,18]]),(Z,Z),flags=cv2.INTER_AREA)),.01)]
def lessp(x):
    x.arc(80,80,52,0,6.3); x.set_source_rgb(*NAVY); x.fill(); x.arc(80,80,46,0,6.3); x.set_source(grad(0,30,0,130,(0,(1,.58,.48)),(1,(.88,.26,.20)))); x.fill(); x.set_source_rgb(1,1,1); x.set_line_width(16); x.move_to(58,80); x.line_to(102,80); x.stroke()
I+=[item('hut',146),item('gather',148),edge(vec(lessp),.01)]
print(len(I)); rows=(len(I)+7)//8; S=np.zeros((rows*Z,8*Z,4),np.float32)
for i,o in enumerate(I): S[i//8*Z:i//8*Z+Z,i%8*Z:i%8*Z+Z]=o
a=S[...,3:]; o=np.where(a>1e-4,S[...,:3]/np.maximum(a,1e-4),0); u=(np.clip(np.concatenate([o,a],-1),0,1)*255+.5).astype(np.uint8); cv2.imwrite('/tmp/w/icons.png',u); from PIL import Image; Image.fromarray(u[...,[2,1,0,3]]).save('/home/claude/sand/assets/icons.webp',quality=82,method=6); bg=np.zeros_like(S[...,:3])+np.float32([.62,.66,.52]); cv2.imwrite('/tmp/w/icons.jpg',((bg*(1-a)+S[...,:3])*255).astype(np.uint8))
import os; print(os.path.getsize('/home/claude/sand/assets/icons.webp'),S.shape)
