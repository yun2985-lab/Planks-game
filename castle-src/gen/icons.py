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
print(len(I)); rows=(len(I)+7)//8; S=np.zeros((rows*Z,8*Z,4),np.float32)
for i,o in enumerate(I): S[i//8*Z:i//8*Z+Z,i%8*Z:i%8*Z+Z]=o
a=S[...,3:]; o=np.where(a>1e-4,S[...,:3]/np.maximum(a,1e-4),0); u=(np.clip(np.concatenate([o,a],-1),0,1)*255+.5).astype(np.uint8); cv2.imwrite('/tmp/w/icons.png',u); from PIL import Image; Image.fromarray(u[...,[2,1,0,3]]).save('/home/claude/sand/assets/icons.webp',quality=88,method=6); bg=np.zeros_like(S[...,:3])+np.float32([.62,.66,.52]); cv2.imwrite('/tmp/w/icons.jpg',((bg*(1-a)+S[...,:3])*255).astype(np.uint8))
import os; print(os.path.getsize('/home/claude/sand/assets/icons.webp'),S.shape)
