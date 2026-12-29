# how much drawing work a picture is, against my other games: cost.py W H
import sys, time
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
A=[('castle','http://localhost:8794/castle.html?test=1','T.start(); T.run(18,1/30,.7)','T.shot()'),('worm','http://localhost:8794/worm.html?test=1','T.start(); T.game.w[0].idle=99; T.run(33)','T.shot()'),('rally','http://localhost:8792/rally.html?test=1','T.start(); T.run(12)','T.shot()'),('downhill','http://localhost:8793/downhill.html?test=1','T.start(); T.run(40)','T.shot()')]
with sync_playwright() as p:
    for n,u,a,s in A:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1); pg.on('pageerror',lambda e:print('!',str(e)[:300]))
        pg.goto(u); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(500); pg.evaluate('()=>{'+a+'}')
        r=pg.evaluate('()=>{const g=document.getElementById("c").getContext("webgl2"), px=new Uint8Array(4), f=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px); '+s+'; f(); const L=[]; for(let i=0;i<7;i++){ const t=performance.now(); '+s+'; f(); L.push(performance.now()-t); } L.sort((a,b)=>a-b); return L[3]}'); print(n,'%.0f ms'%r,flush=True); b.close()
