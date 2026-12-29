# More stickers for the augments: put together from those that are there already and from drawn ones. assets/icons.webp grows from 10 to 12 rows. Run after icons.py.
import numpy as np, cv2, math, sys
import cairocffi as C
Z=160; NAVY=(.10,.20,.40); P=sys.argv[1] if len(sys.argv)>1 else 'assets/icons.webp'
S=cv2.imread(P,cv2.IMREAD_UNCHANGED); assert S.shape[1]==8*Z; S=S[:10*Z]
def old(i,s=Z,flip=False,lift=0): # -> premultiplied float, s across, in the middle of a field
    a=S[(i//8)*Z:(i//8+1)*Z,(i%8)*Z:(i%8+1)*Z].astype(np.float32)/255; a=a.copy(); a[...,:3]*=a[...,3:]; a=a[:,::-1] if flip else a; return cv2.resize(a,(s,s),interpolation=cv2.INTER_AREA)
def put(t,o,x,y): # over t, its middle at x, y
    h=o.shape[0]; x0,y0=int(round(x-h/2)),int(round(y-h/2)); a0,b0=max(0,x0),max(0,y0); a1,b1=min(Z,x0+h),min(Z,y0+h); q=o[b0-y0:b1-y0,a0-x0:a1-x0]; t[b0:b1,a0:a1]=q+t[b0:b1,a0:a1]*(1-q[...,3:]); return t
def new(): return np.zeros((Z,Z,4),np.float32)
def vec(f,size=Z):
    k=2; s=C.ImageSurface(C.FORMAT_ARGB32,size*k,size*k); x=C.Context(s); x.scale(k,k); x.set_line_cap(C.LINE_CAP_ROUND); x.set_line_join(C.LINE_JOIN_ROUND); f(x); a=np.frombuffer(bytes(s.get_data()),np.uint8).reshape(size*k,size*k,4).astype(np.float32)/255; return cv2.resize(a,(size,size),interpolation=cv2.INTER_AREA)
def edge(o,line=0.0,white=6.0,col=(.42,.22,.10)): # a dark line, a white edge, a soft shadow
    H=o.shape[0]; a=(o[...,3]*255).astype(np.uint8); up=cv2.resize(a,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC); d=cv2.distanceTransform(255-cv2.threshold(up,127,255,0)[1],cv2.DIST_L2,5)/3; d=cv2.resize(d,(H,H),interpolation=cv2.INTER_AREA); c=lambda w:np.clip(w+.5-d,0,1)[...,None]
    sh=cv2.GaussianBlur(np.roll(c(line+white)[...,0],3,0),(0,0),3.0)[...,None]; q=np.concatenate([np.zeros(o.shape[:2]+(3,),np.float32)+np.float32([.16,.09,.03])[None,None]*0,sh*.34],-1); w=np.concatenate([c(line+white)]*4,-1); r=w+q*(1-w[...,3:])
    if line>0: k=c(line); l=np.concatenate([k*np.float32(col)[None,None],k],-1); r=l+r*(1-l[...,3:])
    return o+r*(1-o[...,3:])
def grad(x,y0,y1,a,b): g=C.LinearGradient(0,y0,0,y1); g.add_color_stop_rgb(0,*a); g.add_color_stop_rgb(1,*b); x.set_source(g)
def stroke(x,w=5): x.set_source_rgb(*NAVY); x.set_line_width(w); x.stroke()
def shield(x):
    def path(): x.new_path(); x.move_to(80,16); x.curve_to(104,32,122,34,136,34); x.curve_to(138,88,124,122,80,146); x.curve_to(36,122,22,88,24,34); x.curve_to(38,34,56,32,80,16); x.close_path()
    path(); grad(x,16,146,(.55,.86,1),(.10,.42,.86)); x.fill(); x.save(); path(); x.clip(); x.rectangle(80,0,80,160); x.set_source_rgba(.04,.18,.48,.22); x.fill(); x.restore(); path(); stroke(x,6); x.move_to(80,34); x.curve_to(97,45,111,48,121,48); x.curve_to(121,88,111,112,80,130); x.curve_to(49,112,39,88,39,48); x.curve_to(49,48,63,45,80,34); x.close_path(); x.set_source_rgba(1,1,1,.85); x.set_line_width(4); x.stroke()
def bolt(x,cx,cy,k=1.0):
    x.save(); x.translate(cx,cy); x.scale(k,k); x.new_path(); x.move_to(8,-46); x.line_to(-24,6); x.line_to(-3,6); x.line_to(-12,46); x.line_to(26,-12); x.line_to(4,-12); x.line_to(16,-46); x.close_path(); grad(x,-46,46,(1,.95,.45),(1,.68,.10)); x.fill_preserve(); x.restore(); stroke(x,5)
def die(x):
    A=(80,18); B=(138,50); D=(22,50); M=(80,82); E_=(138,112); F=(22,112); G=(80,146)
    def face(L,cs):
        g=C.LinearGradient(L[0][0],L[0][1],L[2][0],L[2][1])
        for i,c in enumerate(cs): g.add_color_stop_rgb(i/(len(cs)-1),*c)
        x.new_path(); x.move_to(*L[0]); [x.line_to(*p) for p in L[1:]]; x.close_path(); x.set_source(g); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(5); x.stroke()
    face([D,A,B,M],[(1,.55,.62),(1,.86,.45),(.72,.96,.62)]); face([D,M,G,F],[(.98,.50,.78),(.72,.52,.98),(.45,.62,1)]); face([M,B,E_,G],[(.55,.92,.70),(.42,.80,1),(.50,.50,.98)])
    def pip(cx,cy,sx,sy,r): x.save(); x.translate(cx,cy); x.transform(C.Matrix(1,sy,sx,1,0,0)); x.scale(1,.62 if r==0 else 1); x.arc(0,0,8,0,6.3); x.restore(); x.set_source_rgb(1,1,1); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(2.4); x.stroke()
    pip(80,50,0,0,0)
    for a,b in((40,78),(62,122)): pip(a,b,0,.5,1)
    for a,b in((99,122),(109,97),(119,74)): pip(a,b,0,-.5,1)
def back(x): # an arrow that turns round
    for w,c in((24,NAVY),(14,(1,1,1))): x.set_source_rgb(*c); x.set_line_width(w); x.new_path(); x.arc_negative(84,58,34,1.1,-2.75); x.stroke(); x.move_to(34,34); x.line_to(50,48); x.line_to(66,30); x.stroke()
def pouch(x):
    def path(): x.new_path(); x.move_to(58,46); x.curve_to(20,70,10,146,80,146); x.curve_to(150,146,140,70,102,46); x.close_path()
    path(); grad(x,46,146,(.86,.58,.32),(.52,.29,.12)); x.fill(); path(); stroke(x,6); x.new_path(); x.move_to(50,20); x.curve_to(60,34,60,40,58,48); x.line_to(102,48); x.curve_to(100,40,100,34,110,20); x.curve_to(98,26,92,14,80,22); x.curve_to(68,14,62,26,50,20); x.close_path(); grad(x,14,48,(.95,.70,.44),(.70,.42,.20)); x.fill(); x.new_path(); x.move_to(50,20); x.curve_to(60,34,60,40,58,48); x.line_to(102,48); x.curve_to(100,40,100,34,110,20); x.curve_to(98,26,92,14,80,22); x.curve_to(68,14,62,26,50,20); x.close_path(); stroke(x,5.5)
    for w,c in((13,NAVY),(7,(1,.80,.25))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(54,48); x.line_to(106,48); x.stroke()
def wings(x): # flames on both sides
    for e in(-1,1):
        x.save(); x.translate(80,0); x.scale(e,1); x.new_path(); x.move_to(8,136); x.curve_to(40,140,70,112,74,62); x.curve_to(66,76,60,80,54,80); x.curve_to(62,58,58,36,44,16); x.curve_to(44,38,36,50,28,56); x.curve_to(30,40,24,26,12,12); x.curve_to(14,50,2,80,8,136); x.close_path(); grad(x,10,140,(1,.92,.35),(.96,.24,.10)); x.fill_preserve(); x.restore(); stroke(x,5)
def clock(x):
    x.arc(80,84,58,0,6.3); grad(x,26,142,(1,1,1),(.72,.90,1)); x.fill_preserve(); stroke(x,8); x.set_source_rgb(*NAVY)
    for i in range(12): a=i*math.pi/6; r=44 if i%3 else 40; x.set_line_width(4 if i%3 else 6); x.move_to(80+50*math.cos(a),84+50*math.sin(a)); x.line_to(80+r*math.cos(a),84+r*math.sin(a)); x.stroke()
    x.set_line_width(8); x.move_to(80,84); x.line_to(80,54); x.stroke(); x.set_line_width(7); x.move_to(80,84); x.line_to(102,96); x.stroke(); x.arc(80,84,7,0,6.3); x.set_source_rgb(.95,.35,.25); x.fill()
    for e in(-1,1): x.save(); x.translate(80,84); x.rotate(e*.72); x.rectangle(-13,-76,26,12); x.set_source_rgb(1,.76,.24); x.fill_preserve(); x.restore(); stroke(x,5)
def hammer(x):
    x.save(); x.translate(80,82); x.rotate(-.62); x.rectangle(-8,-22,16,92); grad(x,-22,70,(.90,.66,.38),(.60,.38,.18)); x.fill_preserve(); stroke(x,5); x.new_path(); x.move_to(-50,-62); x.line_to(50,-62); x.line_to(50,-18); x.line_to(-50,-18); x.close_path(); grad(x,-62,-18,(.84,.86,.90),(.48,.54,.62)); x.fill_preserve(); stroke(x,6)
    for e in(-34,34): x.move_to(e,-62); x.line_to(e,-18); x.set_line_width(4); x.set_source_rgb(*NAVY); x.stroke()
    x.restore()
    for a,b,c,d in((24,30,12,18),(36,18,30,4),(18,46,4,42)):
        for w,q in((9,NAVY),(4.5,(1,.85,.35))): x.move_to(a,b); x.line_to(c,d); x.set_line_width(w); x.set_source_rgb(*q); x.stroke()
def lines(x):
    for y,l in((56,44),(80,54),(104,40)):
        for w,c in((13,NAVY),(7,(1,1,1))): x.move_to(12,y); x.line_to(12+l,y); x.set_line_width(w); x.set_source_rgb(*c); x.stroke()
def flag(x):
    for w,c in((13,NAVY),(7,(.86,.64,.38))): x.move_to(48,18); x.line_to(48,146); x.set_line_width(w); x.set_source_rgb(*c); x.stroke()
    x.new_path(); x.move_to(52,22); x.curve_to(76,12,96,36,126,24); x.line_to(126,74); x.curve_to(96,86,76,62,52,72); x.close_path(); grad(x,14,84,(.42,.72,1),(.10,.38,.86)); x.fill_preserve(); stroke(x,5); x.arc(48,16,8,0,6.3); x.set_source_rgb(1,.80,.25); x.fill_preserve(); stroke(x,4)
def up(x,cx=122,cy=112,k=1.0):
    for w,c in((25*k,NAVY),(15*k,(.36,.86,.42))): x.set_source_rgb(*c); x.set_line_width(w); x.move_to(cx,cy+26*k); x.line_to(cx,cy-24*k); x.move_to(cx-20*k,cy-4*k); x.line_to(cx,cy-26*k); x.line_to(cx+20*k,cy-4*k); x.stroke()
def gift(x):
    x.rectangle(26,70,108,74); grad(x,70,144,(1,.55,.50),(.86,.22,.26)); x.fill_preserve(); stroke(x,6); x.rectangle(18,48,124,28); grad(x,48,76,(1,.66,.60),(.92,.32,.32)); x.fill_preserve(); stroke(x,6); x.rectangle(68,48,24,96); grad(x,48,144,(1,.92,.50),(1,.72,.20)); x.fill_preserve(); stroke(x,5)
    for e in(-1,1): x.save(); x.translate(80,48); x.scale(e,1); x.new_path(); x.move_to(0,0); x.curve_to(10,-40,58,-44,50,-16); x.curve_to(46,0,18,2,0,0); x.close_path(); grad(x,-40,0,(1,.95,.55),(1,.74,.22)); x.fill_preserve(); x.restore(); stroke(x,5)
def crown(x):
    x.new_path(); x.move_to(50,44); x.line_to(46,14); x.line_to(64,28); x.line_to(80,6); x.line_to(96,28); x.line_to(114,14); x.line_to(110,44); x.close_path(); grad(x,6,44,(1,.95,.50),(1,.70,.12)); x.fill_preserve(); stroke(x,5)
    for a,c in((80,(.95,.30,.35)),(62,(.30,.65,1)),(98,(.35,.85,.45))): x.arc(a,36,4.5,0,6.3); x.set_source_rgb(*c); x.fill()
def spark(x,L):
    for a,b,r in L: x.new_path(); [x.line_to(a+(r if i%2==0 else r*.34)*math.cos(i*math.pi/4),b+(r if i%2==0 else r*.34)*math.sin(i*math.pi/4)) for i in range(8)]; x.close_path(); x.set_source_rgb(1,1,.92); x.fill_preserve(); x.set_source_rgb(*NAVY); x.set_line_width(3); x.stroke()
E=lambda f:edge(vec(f)); I=[]
I.append(E(shield)); I.append(E(die))
t=new(); put(t,old(45,156),62,80); I.append(put(t,edge(vec(lambda x:bolt(x,116,78,1.12))),80,80))
t=new(); put(t,old(1,150),62,82); I.append(put(t,edge(vec(lambda x:bolt(x,118,66,1.02))),80,80))
t=new(); put(t,old(33,140,True),78,94); I.append(put(t,edge(vec(back)),92,66))
t=E(pouch); I.append(put(t,old(22,74),80,104))
t=E(wings); I.append(put(t,old(6,112),80,88))
I.append(E(clock)); I.append(E(hammer))
t=edge(vec(lines)); I.append(put(t,old(65,130),96,82))
t=E(flag); I.append(put(t,edge(vec(up)),80,80))
g=old(22); a=g[...,3:]; l=(g[...,:3]*np.float32([.114,.587,.299])).sum(-1,keepdims=True); w=np.clip((l/np.maximum(a,1e-3)-.90)*12,0,1); go=np.concatenate([l*.30,l*.80,l*1.06],-1)*1.05; g[...,:3]=np.clip(go*(1-w)+g[...,:3]*w,0,1)*1.0; g[...,:3]=np.minimum(g[...,:3],a); I.append(put(g,edge(vec(lambda x:spark(x,[(122,42,20),(36,112,13)])),0,3),80,80))
t=new(); put(t,old(65,88),44,62); put(t,old(65,88),116,62); I.append(put(t,old(65,104),80,102))
t=new(); put(t,old(43,140),70,80); I.append(put(t,edge(vec(lambda x:up(x,124,92,1.12))),80,80))
I.append(E(gift))
t=new(); put(t,old(64,118),54,72); I.append(put(t,old(64,118),104,92))
t=new(); put(t,old(65,142),80,90); I.append(put(t,edge(vec(crown),0,4),80,74))
t=new(); put(t,old(11,112),58,56); I.append(put(t,old(11,124,True),94,102))
while len(I)<19: I.append(new())
O=np.zeros((12*Z,8*Z,4),np.float32); a=S.astype(np.float32)/255; O[:10*Z]=a; 
for k,o in enumerate(I): i=77+k; y,x=(i//8)*Z,(i%8)*Z; q=o.copy(); q[...,:3]=np.where(q[...,3:]>1e-3,q[...,:3]/np.maximum(q[...,3:],1e-3),0); O[y:y+Z,x:x+Z]=np.clip(q,0,1)
cv2.imwrite(P,(O*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90]); print('icons',O.shape)
if len(sys.argv)>2: # a look at the new ones
    b=O[9*Z:]; bg=np.float32([.92,.88,.84]); c=b[...,:3]*b[...,3:]+bg*(1-b[...,3:]); cv2.imwrite(sys.argv[2],(np.clip(c,0,1)*255).astype(np.uint8))
