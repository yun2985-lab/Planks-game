# The pictures on the buttons: little photographs, taken in the game itself with a long lens. photos.py [numbers...]: only these are taken anew. -> /tmp/w4/ph/<number>.png, then assets/icons.webp (8 across, 14 down, 160 px each)
import sys, os, base64, json
import numpy as np, cv2
from playwright.sync_api import sync_playwright
OUT='/tmp/w4/ph'; Z=160; SIZE=480; os.makedirs(OUT,exist_ok=True); ONLY=[int(a) for a in sys.argv[1:]]
SET='''()=>{ const S=T.S, V=S.cam.position.constructor, Q=S.cam.quaternion.constructor, E3=S.cam.rotation.constructor; window.E=(x,y,z)=>new Q().setFromEuler(new E3(x,y,z,'YXZ')); window.PI=Math.PI;
 S.over.walls=fl=>window.ADD?.(fl); S.over.homes=fl=>window.HOM?.(fl); window.A=[-3.1,.4]; window.gy=(x,z)=>T.game.s.b0[T.game.at(x,z)];
 /* a new beach, nothing on it but what is wanted; the water is still */ window.WP=S.wild.pose; window.fresh=(lv=1)=>{ S.wild.pose=WP; T.level=lv; window.SEED=5; T.start(); T.lesson=99; const g=T.game; g.settle?.(); g.crabs.length=0; g.spawn.length=0; g.gems.length=0; g.D=[]; for(const w of g.W) w.H=0; for(const w of g.K) w.H=0; window.ADD=window.HOM=null; g.comes=1e9; };
 window.aim=({w=.6,y=.1,e=24,az=0,at=A,f=22,day=.12,near=.5,far=.5,bl=2.2,roll=0,gy_=null})=>{ T.day_=day; const d=w/2/Math.tan(f*PI/360)/.86, el=e*PI/180, a=az*PI/180, Y=(gy_??T.game.s.b0[T.game.at(at[0],at[1])])+y; window.EYE={p:[at[0]+d*Math.sin(a)*Math.cos(el),Y+d*Math.sin(el),at[1]-d*Math.cos(a)*Math.cos(el)],t:[at[0],Y,at[1]],f,fo:[d-w*near,d+w*far,2.6,bl]}; };
 window.put=(k,x,z,s,q,r=1,g=1,b=1,c=0,dy=0)=>{ (window.L_??=[]).push([k,x,z,s,q,r,g,b,c,dy]); window.ADD=fl=>{ for(const [k,x,z,s,q,r,g,b,c,dy] of L_) (fl[k]??S.town.f[k]??S.over.f[k]).add(A[0]+x,gy(A[0]+x,A[1]+z)+dy,A[1]+z,s,q,r,g,b,c); }; }; window.house=(k,x,z,s,q,up=9,light=0)=>{ window.HOM=fl=>fl[k].add(A[0]+x,gy(A[0]+x,A[1]+z)-.02,A[1]+z,s,q,.3,0,light,up); };
 window.clean=()=>{ window.L_=[]; window.ADD=window.HOM=null; }; }'''
F="fresh(); clean();"
def one(k,w,y,s=1,q='E(0,PI,0)',c='1,1,1,0',dy=0,e=22,az=-16,extra='',**o): return F+f"put('{k}',0,0,{s},{q},{c},{dy}); {extra} T.run(.4); aim({{w:{w},y:{y},e:{e},az:{az}"+''.join(f',{a}:{b}' for a,b in o.items())+"});"
RED='.9,.055,.035,0'; BLUE='.02,.20,.78,0'
WALL="T.line(0,[[A[0]-1.0,A[1]],[A[0]+1.0,A[1]]]); T.run(7);"
HIGH=WALL+"T.line(0,[[A[0]-1.0,A[1]],[A[0]+1.0,A[1]]]); T.run(7);"
SEA="fresh(); clean(); T.lesson=99; const g=T.game; g.lay(); g.W.forEach((w,i)=>{w.H=.0}); "
P={
0:F+WALL+"aim({w:.94,y:.30,e:16,az:-26});",
1:one('shovel',.56,.20,1.0,'E(.30,.55,.10)',BLUE,-.06,16,-10),
2:F+WALL+"put('shovel',.06,-.10,1.35,E(1.05,.75,.35),.02,.20,.78,0,.30); T.run(.3); aim({w:.72,y:.27,e:24,az:-22});",
3:one('stone0',.44,.06,1.05,'E(.3,2,0)','1,.95,1,1',.07,20),
4:one('tetra',.60,.18,1,'E(.05,2.4,0)','1,1,1,2',0,18),
5:one('fence',1.10,.24,1,'E(0,.42,0)','1,1,1,0',0,14),
6:F+"T.buy('tower',A[0],A[1]); T.run(2.5); aim({w:.72,y:.25,e:16,az:-20});",
7:one('coral',.66,.20,1,'E(0,2.4,0)','1,.36,.42,0',-.01,18),
8:one('sponge',.46,.11,1,'E(0,.6,0)','1,1,1,0',0,22),
9:one('duck',.60,.06,1,'E(0,.4,0)','1,1,1,0',0,34),
10:one('penguin',.54,.15,1,'E(0,PI+.45,0)','.55,1,1,0',0,24),
11:"fresh(); clean(); T.buy('whale',A[0]+.1,-3.4); T.run(2.5); aim({w:.86,y:.42,e:26,az:-28,at:[A[0]+.1,-3.4]});",
12:one('turtle',.84,.05,1,'E(0,PI+.7,0)','1,1,1,.7',0,38),
13:one('squid',.80,.07,1,'E(0,PI+.5,0)','0,0,0,0',0,34),
14:F+"put('gull',0,0,1,E(.30,PI+.5,.34),1,1,1,1.2,.95); aim({w:1.22,y:.95,e:8,az:-14});",
15:one('pit',.76,.0,1,'E(0,.3,0)','.4,1,1,0',.004,42),
16:one('clam',.56,.14,1,'E(-.05,PI+.5,0)','1,1,1,0',-.02,22),
17:one('lamp',.52,.42,1,'E(0,.3,0)','1,1,1,.9',-.02,10,-12,'',day=.80),
18:one('pearl',.56,.12,1,'E(-.05,PI+.4,0)','1,1,1,.25',-.02,22),
19:F+"T.buy('tower',A[0],A[1]); T.run(2.5); put('shovel',.30,-.20,1.2,E(.42,-.55,.42),.02,.20,.78,0,.10); aim({w:.88,y:.27,e:16,az:-14});",
20:"fresh(); clean(); T.buy('bubble'); T.run(1.2); T.day_=.12; window.EYE={p:[-2.4,1.9,-5.6],t:[0,.72,1.65],f:28,fo:[5.4,10,2.6,2]};",
21:"fresh(); clean(); const g=T.game; for(const w of g.K) if(w.k!=='foe') w.H=.10; T.day_=.12; T.run(16.5); window.EYE={p:[1.4,1.0,-1.0],t:[-.4,.0,-2.9],f:44,fo:[1.2,6,2.6,1.4]};",
22:one('scallop',.30,.055,3,'E(-1.0,PI,0)','.3,.4,.2,0',.055,24),
23:one('crab',.66,.09,3,'E(0,PI+.35,0)','0,0,1,0',0,24),
24:F+"put('heap',0,.1,.42,E(0,.5,0),0,0,0,0,-.01); put('shovel',.02,.02,1.15,E(.22,.5,-.28),.02,.20,.78,0,.14); put('bucket',.34,-.10,.95,E(0,.6,0),.02,.20,.78,0,0); aim({w:.92,y:.22,e:16,az:-14});",
25:F+"for(let i=0;i<2;i++){ T.line(1,[[A[0]-1.4,A[1]-1.3],[A[0]+1.4,A[1]-1.3]]); T.run(8); } put('mill',.25,-1.3,1,E(0,0,0),.8,1,1,.3,-.30); window.LIT=()=>{ const s=T.game.s, g=T.game; for(let z=A[1]-1.7;z<A[1]-.9;z+=.0625) for(let x=A[0]-1.35;x<A[0]+1.45;x+=.0625){ const n=g.at(x,z), y=s.b0[n]-.11-s.b[n]; if(y>0){ s.h[n]=y; s.u[n]=1.1; s.f[n]=.30+.25*Math.sin(x*9+z*20); } } }; aim({w:1.35,y:-.02,e:40,az:-30,at:[A[0]+.1,A[1]-1.3]});",
26:one('turtle',.70,.06,1,'E(0,PI+.35,0)','1,1,1,.7',0,30,-8),
27:F+"put('lamp',-.12,.06,.95,E(0,.3,0),1,1,1,.7,-.02); put('duck',.22,.16,.72,E(1.15,.4,0),1,1,1,0,.13); put('bucket',.10,-.16,.9,E(0,.6,0),.02,.20,.78,0,0); aim({w:.84,y:.26,e:14,az:-10,day:.5});",
28:one('duck',.52,.13,1,'E(1.25,PI-.25,.15)','1,1,1,0',.13,12,-10),
29:F+"T.game.p[0].shells=60; "+WALL+"T.line(3,[[A[0]-.8,A[1]],[A[0]+.8,A[1]]]); T.run(6); aim({w:.86,y:.20,e:18,az:-22});",
30:F+"T.game.p[0].shells=60; T.buy('net',A[0],A[1]); T.run(2); aim({w:.92,y:.0,e:44,az:-14});",
31:one('reed',.66,.26,1,'E(0,1.3,0)','.4,1,1,0',-.02,10,-14,"for(let i=0;i<4;i++) put('reed',Math.sin(i*2.4)*.07,Math.cos(i*2.4)*.07,.9,E(0,i*1.7,0),.25*i,1,1,0,-.02);"),
32:"fresh(); clean(); T.day_=.50; T.draw(.001); { const d=T.S.ground.mat.uniforms.sunDir.value; window.EYE={p:[-3,.6,-1],t:[-3+d.x*10,.6+d.y*10-1.2,-1+d.z*10],f:34}; }",
33:SEA+"g.K.length=0; g.K.push({t:9,H:.62,w:.9,a:0,s:91,k:'plain'}); T.day_=0.12; T.run(13.55); window.EYE={p:[-.9,.40,-1.0],t:[.1,.22,-3.6],f:32,fo:[1.2,7,2.6,1.0]};",
34:SEA+"g.K.length=0; for(let i=0;i<4;i++) g.K.push({t:8+i*1.9,H:.36,w:.72,a:0,s:71+i,k:'plain'}); T.day_=.12; T.run(10.2); window.EYE={p:[2.2,2.4,-.6],t:[-.6,.1,-6.6],f:40,fo:[2,16,2.6,1.2]};",
35:F+"put('crab',.25,.16,2.5,E(0,PI-.5,0),0,0,1,0); put('crab',-.27,.12,2.5,E(0,PI+.7,0),0,0,1,0); put('crab',0,-.14,3,E(0,PI+.2,0),0,0,1,0); aim({w:1.02,y:.06,e:30,az:-10});",
36:"fresh(); clean(); T.game.rain=12; T.day_=.12; T.run(2.6); window.EYE={p:[-.6,.42,-3.4],t:[-.3,.62,1.0],f:42,fo:[1.2,7,2.6,1.6]};",
37:one('squid',.72,.07,1,'E(0,PI+.2,0)','0,0,0,0',0,34,-8,'',day=1.0),
38:F+"put('gull',0,0,1,E(.12,PI+.35,.22),1,1,1,1.2,1.0); put('bucket',.02,-.05,.95,E(.1,.6,.1),.34,.09,.62,0,.60); aim({w:1.20,y:.88,e:8,az:-12});",
39:one('scallop',.34,.10,3.4,'E(-1.25,PI,0)','.05,.9,.95,0',.10,10),
40:SEA+"g.K.length=0; g.K.push({t:9,H:.62,w:.9,a:0,s:91,k:'plain'}); T.day_=0.66; T.run(13.3); window.EYE={p:[-.9,.40,-1.0],t:[.3,.20,-3.6],f:34,fo:[1.2,7,2.6,1.0]};",
41:F+"for(let i=0;i<9;i++) put(['scallop','snail','star'][i%3],Math.sin(i*2.4)*.05*i**.8,Math.cos(i*2.4)*.05*i**.8,[2.4,2.6,2.0][i%3],E(0,i*1.7,0),(i*.37)%1,(i*.61)%1,(i*.83)%1,0,.012); aim({w:.62,y:0,e:52,az:-14});",
58:one('star',.34,.02,3.6,'E(0,.3,0)','0,0,0,0',.012,50),
59:F+"put('heap',0,.12,.34,E(0,.5,0),0,0,0,0,-.01); put('shovel',.03,-.02,1.15,E(.55,.4,.25),.02,.20,.78,0,.12); T.run(.2); for(let i=0;i<9;i++) T.S.spray.crumbs(A[0]+.02,gy(A[0],A[1])+.22,A[1]-.02,14,.9,1.5); T.S.spray.update(T.game,.13); aim({w:.78,y:.24,e:14,az:-14});",
60:F+"T.buy('tower',A[0],A[1]); T.run(2.5); for(let i=0;i<9;i++){ const a=i*.7,r=.20; put('ice',Math.sin(a)*r,Math.cos(a)*r,1.35,E(.05*Math.sin(i),i*.9,.05),i*.1,1,1,1,.12); } for(let i=0;i<4;i++) put('ice',Math.sin(i*1.6)*.07,Math.cos(i*1.6)*.07,1.7,E(0,i,0),i*.2,1,1,1,.22); aim({w:.66,y:.26,e:16,az:-20});",
61:"fresh(); clean(); T.day_=1.4; T.draw(.001); { const d=T.S.ground.mat.uniforms.sunDir.value; window.EYE={p:[-3,.6,-1],t:[-3+d.x*10,.6+d.y*10,-1+d.z*10],f:7}; }",
62:F+"T.buy('tower',A[0],A[1]+.1); T.run(2.5); put('shovel',.32,-.12,1.15,E(.12,-.4,-.30),.9,.055,.035,0,-.02); put('shovel',-.32,-.12,1.15,E(.12,.4,.30),.02,.20,.78,0,-.02); aim({w:.98,y:.27,e:12,az:-8});",
63:F+HIGH+"T.line(0,[[A[0]-1.0,A[1]],[A[0]+1.0,A[1]]]); T.run(8); aim({w:1.35,y:.34,e:8,az:-34});",
67:one('mill',.60,.25,1,'E(0,-.45,0)','.55,1,1,.3',-.02,16),
69:one('snail',.36,.09,4.4,'E(-.2,1.0,0)','.3,.4,.2,0',.03,20),
70:F+"put('mill',0,0,1,E(0,.5,0),.5,1,1,.9,-.02); aim({w:.36,y:.30,e:10,az:-34});",
72:"fresh(); clean(); const s=T.game.s; const [X,Z]=[-2.2,-3.6]; for(let z=Z-1.2;z<Z+1.2;z+=.0625) for(let x=X-1.6;x<X+1.6;x+=.0625){ const n=T.game.at(x,z), d=Math.hypot((x-X)/1.25,(z-Z)/.85), y=.30*Math.max(0,1-d*d)-.06+.02*Math.sin(x*9)*Math.cos(z*8); if(d<1.15&&y>s.b[n]){ s.b[n]=s.b0[n]=y; s.h[n]=Math.max(0,T.game.tide-y); s.m[n]=y>.08?.1:.9; s.r[n]=.6; } } T.run(3); aim({w:2.5,y:.36,e:30,az:-20,at:[X,Z]});",
73:"fresh(); clean(); T.day_=.12; T.run(.3); window.EYE={p:[4,3.2,-10],t:[30,-1.0,16],f:16};",
75:F+"put('heap',-.05,.05,.38,E(0,.5,0),0,0,0,0,-.01); put('shovel',.0,.02,1.15,E(.18,.5,-.34),.02,.20,.78,0,.12); aim({w:.80,y:.22,e:16,az:-14});",
76:one('stone1',.44,.06,1.0,'E(1,.4,0)','1,.95,1,3',.07,20),
77:F+HIGH+"T.run(.2); aim({w:.92,y:.36,e:12,az:-34});",
78:F+"put('scallop',-.09,.02,2.4,E(-.3,PI,0),.3,.4,.2,0,.02); put('snail',.10,.05,2.8,E(0,1,0),.6,.4,.9,0,.02); put('star',.02,-.12,2.2,E(0,.4,0),0,0,0,0,.012); aim({w:.42,y:.02,e:36,az:-10});",
79:"fresh(); clean(); T.day_=1.0; T.game.rain=3; house('light',0,.1,1.18,E(0,PI,0),9,1); T.run(.6); T.S.wild.strike(A[0]-.55,gy(A[0]-.5,3.2),3.4,.10); window.STAY=1; aim({w:1.7,y:.66,e:4,az:-10,day:1.0});",
80:F+"put('shovel',0,0,1.15,E(.30,.5,.12),.9,.055,.035,0,.05); T.run(.2); for(let i=0;i<16;i++) T.S.spray.crumbs(A[0]+.03,gy(...A)+.16,A[1]-.02,16,1.5,1.9); T.S.spray.update(T.game,.10); aim({w:.62,y:.22,e:12,az:-10});",
81:SEA+"g.K.length=0; g.K.push({t:9,H:.62,w:.9,a:0,s:91,k:'plain'}); T.day_=0.12; T.run(12.6); window.EYE={p:[-.9,.55,-1.0],t:[.3,.05,-3.6],f:38,fo:[1.2,7,2.6,1.0]};",
82:F+"put('bucket',0,.03,1.35,E(0,.6,0),.45,.30,.10,0,0); for(let i=0;i<9;i++) put(['scallop','snail'][i%2],Math.sin(i*2.4)*.034*i**.6,.03+Math.cos(i*2.4)*.034*i**.6,1.7,E(-.3+.2*Math.sin(i),i*1.7,.2),(i*.37)%1,(i*.61)%1,(i*.83)%1,0,.245+.02*(i%3)); aim({w:.46,y:.15,e:28,az:-14});",
83:"fresh(); clean(); T.day_=.90; T.run(.3); window.LIT=()=>{ for(let i=0;i<14;i++){ const a=i*.62,r=1.9; T.S.maps.light(Math.sin(a)*r,1.65+Math.cos(a)*r,.8,1.3,.50,.09); } }; window.EYE={p:[-1.9,1.5,-4.4],t:[0,.72,1.65],f:30,fo:[4.2,9,2.6,2]};",
84:"fresh(); clean(); T.day_=.70; T.run(1); window.EYE={p:[-2,.9,-1.2],t:[2.2,.1,-9],f:44};",
85:F+HIGH+"for(let k=0;k<30;k++) T.game.s.x.dig((A[0]+4.5)*16+.5,(A[1]+8)*16+.5,4.6,.03,.01); T.run(.5); put('stone0',.0,-.28,1.15,E(.6,1,0),1,.95,1,1,.08); T.S.spray.dust(A[0],gy(...A)+.1,A[1],16,.3,.2,.4); T.S.spray.update(T.game,.12); aim({w:1.25,y:.20,e:16,az:-20});",
88:one('scallop',.36,.07,3.2,'E(-.95,PI,0)','.3,.4,.2,0',.07,26),
91:F+"put('star',0,-.02,3.0,E(0,.2,0),0,0,0,0,.012); put('scallop',-.13,.12,2.2,E(-.2,PI,0),.3,.4,.2,0,.02); put('scallop',.14,.10,2.0,E(-.2,PI+.5,0),.6,.4,.9,0,.02); aim({w:.50,y:.0,e:46,az:-10});",
94:"fresh(); clean(); T.game.p[0].shells=60; T.buy('whale',A[0]+.4,-3.2); T.buy('whale',A[0]-.5,-4.1); T.run(2.5); aim({w:1.6,y:.40,e:28,az:-26,at:[A[0],-3.6]});",
}
H={'market':(.86,.20),'forge':(.78,.27),'school':(.80,.27),'light':(1.22,.52),'camp':(.80,.18),'shrine':(.84,.29),'port':(.86,.15),'wonder':(1.60,.68)}
for i,(k,(w,y)) in enumerate(H.items()): P[42+i]=f"fresh(); clean(); house('{k}',0,0,1,E(0,PI+.4,0),9,{'.8' if k=='light' else '0'}); T.run(.3); aim({{w:{w},y:{y},e:16,az:-12}});"
P[74]="fresh(); clean(); house('hut',0,0,1,E(0,PI+.4,0)); T.run(.3); aim({w:.78,y:.24,e:16,az:-12});"
P[57]="fresh(); clean(); T.day_=.12; T.run(.3); window.EYE={p:[-2.0,1.35,-3.6],t:[0,.74,1.65],f:26,fo:[4,9,2.6,2.2]};"
P[90]="fresh(); clean(); house('school',0,0,1.2,E(0,PI+.4,0)); T.run(.3); put('heap',-.42,-.10,.26,E(0,.5,0),0,0,0,0,-.01); put('shovel',-.40,-.12,1.0,E(.2,.5,-.3),.02,.20,.78,0,.08); aim({w:1.1,y:.26,e:14,az:-10});"
# disasters and beasts: they come from the laws themselves
D="fresh(); clean(); const g=T.game; "
P[50]=F+"for(const L of [[[-.8,.42],[-.42,.10],[-.15,.22],[.18,-.08],[.5,.10],[.9,-.2]],[[-.15,.22],[0,.5],[.2,.7]],[[.18,-.08],[.05,-.42],[.22,-.7]]]) for(let k=0;k<L.length-1;k++) for(let u=0;u<1;u+=.05){ const x=A[0]+L[k][0]+(L[k+1][0]-L[k][0])*u, z=A[1]+L[k][1]+(L[k+1][1]-L[k][1])*u; for(let i=0;i<9;i++) T.game.s.x.dig((x+4.5)*16+.5,(z+8)*16+.5,1.5,.03,.34); } T.game.p[0].x=9; aim({w:1.5,y:-.05,e:40,az:-16});"
P[51]=D+"T.day_=.12; g.rain=6; T.draw(.01); const u=T.S.ground.mat.uniforms.wind, q=T.S.around.wood.flatMap((w,s)=>s?w.P:[]).sort((a,b)=>Math.hypot(a[0]-T.game.p[0].x,a[1])-Math.hypot(b[0]-T.game.p[0].x,b[1]))[0]; window.LIT=()=>{ u.value=1.4; }; T.S.wild.pose=()=>{ u.value=1.4; }; T.run(1.0); window.EYE={p:[q[0]+.6,1.2,q[1]-5.4],t:[q[0]+.35,1.75*q[2],q[1]],f:40};"
P[52]=SEA+"g.K.length=0; g.K.push({t:9,H:.62,w:.9,a:0,s:91,k:'plain'}); T.day_=0.3; T.run(14.2); window.EYE={p:[-.9,.40,-1.0],t:[.3,.30,-3.6],f:38,fo:[1.2,7,2.6,1.0]};"
P[53]="fresh(); clean(); T.day_=1.0; T.game.rain=3; T.run(.8); T.S.wild.strike(-1.4,gy(-1.4,1.2),1.2,.16); window.STAY=1; window.EYE={p:[-2.4,.7,-4.2],t:[-1.3,1.5,1.2],f:46};"
P[54]=D+"g.D=[{k:'twist',w:-2,t:.5,e:60,on:0,a:-1,s:3,p:1.4}]; T.day_=.12; T.run(5); { const d=g.D[0], x=d.x??0, z=d.z??0; g.rain=0; window.EYE={p:[x+.6,.8,z-4.4],t:[x,1.05,z],f:34}; }"
P[55]=F+"T.game.leave('lava',A[0],A[1]); T.run(.5); T.game.items.at(-1).n=T.game.n-40; aim({w:.62,y:.09,e:24,az:-14,day:.78});"
P[56]=D+"T.day_=.12; window.LIT=()=>{ const s=g.s; for(let z=-1;z<3.8;z+=.0625) for(let x=-4.3;x<-1.4;x+=.0625){ const n=g.at(x,z); s.h[n]=.11+.05*Math.sin(x*5+z*3)+.03*Math.sin(x*13-z*9); s.v[n]=-1.4; s.f[n]=.30*Math.max(0,Math.sin(x*7+z*2)); s.s[n]=.09; } }; LIT(); T.run(.1); window.EYE={p:[-3.0,1.0,-1.7],t:[-2.8,.10,1.4],f:42,fo:[1.6,6,2.6,1.4]};"
P[93]=D+"g.beasts=[]; T.day_=.55; const j={id:991,k:'jelly',x:-1.0,z:-3.2,st:1,t:3,hp:9,max:9,hurt:-99,c:0,arms:[]}; g.beasts.push(j); T.draw(.05); for(let i=0;i<20;i++) T.draw(.05); window.EYE={p:[-2.2,1.6,-7.4],t:[-1,.7,-3.2],f:34};"
P[95]=D+"g.beasts=[]; T.day_=.78; g.beasts.push({id:992,k:'ufo',x:-1.4,z:.8,st:1,t:3,hp:9,max:9,hurt:-99,c:0,arms:[],cd:9}); for(let i=0;i<20;i++) T.draw(.05); window.EYE={p:[-2.2,1.3,-4.6],t:[-1.4,2.5,.8],f:30};"
# towers, those who come out of the sea
TW="fresh(); clean(); const g=T.game,p=g.p[0]; const at=[-1.45,-1.75]; const ord=(k,i,x,z)=>{ p.shells=99; g.act({k,p:0,i,x:Math.round(x*100),z:Math.round(z*100),a:0}); }; const tow=(k,x,z,mix,lv=1,to=[-2.1,-3.2])=>{ ord('i',T.KIND_OF[k],x,z); if(mix) ord('i',T.KIND_OF[mix],x,z); for(let l=1;l<lv;l++) ord('h',8,x,z); const q=g.items.at(-1); q.tx=to[0]; q.tz=to[1]; return q; }; const foe=(k,x,z,a=.35)=>{ const c=g.arrive({k,x,h:9}); c.x=x; c.z=z; c.st=1; c.a=c.a0=a; return c; }; "
def tower(k,mix='',w=.80,y=.30,lv=2,e=17,az=-18,extra='',**o): return TW+f"const q=tow('{k}',at[0],at[1],'{mix}',{lv}); T.run(2.4); q.tx=-2.1; q.tz=-3.2; {extra} aim({{w:{w},y:{y},e:{e},az:{az},at"+''.join(f',{a}:{b}' for a,b in o.items())+"});"
ARC="window.LIT=()=>{ const m=T.S.arsenal.mouth(q); T.S.arsenal.arc([m,[m[0]-.42,m[1]-.42,m[2]-.10]],.09,.022,[.55,1.1,3.4],.3,1); T.S.arsenal.arc([m,[m[0]+.34,m[1]-.44,m[2]-.12]],.09,.018,[.55,1.1,3.4],.3,1); };"
P[96]=tower('jet',w=.56,y=.215,az=-24); P[97]=tower('sling',w=.54,y=.17,az=-52,e=16); P[98]=tower('lens',w=.68,y=.28,az=-24); P[99]=tower('coil',w=.68,y=.27,extra=ARC,day=.55)
P[100]=tower('jet','sling',w=.58,y=.21,az=-34); P[101]=tower('jet','lens',w=.70,y=.29); P[102]=tower('jet','coil',w=.80,y=.33,day=.40); P[103]=tower('sling','lens',w=.60,y=.21); P[104]=tower('sling','coil',w=.56,y=.20,az=-46); P[105]=tower('lens','coil',w=.76,y=.31)
SEE="T.run(.05); "
P[106]=TW+"foe(3,-1.45,-1.85,.2); foe(3,-1.70,-1.55,.5); foe(3,-1.18,-1.50,-.2); "+SEE+"aim({w:.60,y:.05,e:29,az:-12,at});"
P[107]=TW+"foe(4,-1.45,-1.75,.4); "+SEE+"aim({w:.50,y:.11,e:20,az:-24,at});"
P[108]=TW+"const a=foe(6,-1.45,-1.75), b=foe(6,-1.02,-1.30); "+SEE+"aim({w:.86,y:.76,e:4,az:-20,at});"
P[109]=TW+"foe(5,-1.45,-1.75,.5); "+SEE+"aim({w:.72,y:.06,e:30,az:-34,at});"
P[110]=TW+"foe(2,-1.45,-1.75,.3); "+SEE+"aim({w:.84,y:.13,e:20,az:-16,at});"
P[111]=TW+"tow('jet',-1.78,-1.95,'',2,[-1.9,-4]); tow('coil',-1.42,-1.45,'',2,[-1.5,-4]); tow('sling',-1.02,-1.95,'',2,[-1.2,-4]); T.run(2.4); aim({w:1.16,y:.24,e:20,az:-12,at});"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':SIZE,'height':SIZE}); bad=[]
    pg.on('pageerror',lambda e:print('!',str(e)[:300])); pg.goto('http://localhost:8794/castle.html?test=1'); pg.wait_for_function('window.T && !document.querySelector("#go").disabled',timeout=150000); pg.wait_for_timeout(400); pg.evaluate(SET)
    for n in sorted(P)+([188] if not ONLY or 88 in ONLY else []):
        if ONLY and n not in ONLY and n!=188: continue
        if n==88: P[188]=P[88].replace("put('scallop',0,0,3.2","put('scallop',0,9,.01")
        try:
            u=pg.evaluate('''async js=>{ window.LIT=null; window.STAY=0; await new (Object.getPrototypeOf(async function(){}).constructor)(js)(); T.view.ease=0; const N=window.STAY?1:4; for(let i=0;i<N;i++){ window.LIT?.(); T.S.maps.old=true; T.draw(window.STAY?.016:.0001+i*.004); } return document.querySelector('#c').toDataURL('image/png'); }''',P[n]); a=cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),np.uint8),1); cv2.imwrite(f'{OUT}/{n}.png',a); print(n,end=' ',flush=True)
        except Exception as e: print(f'\n{n}: {str(e)[:260]}')
    b.close()
print()
