# the page in other shapes: small phone, phone lying down, tablet, computer
import sys, time
from playwright.sync_api import sync_playwright
import cv2, numpy as np
S=[(360,640,1,'a'),(844,390,1,'b'),(820,1180,.7,'c'),(1366,768,.8,'d')]; which=sys.argv[1] if len(sys.argv)>1 else 'abcd'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for W,H,D,n in S:
        if n not in which: continue
        t=time.time(); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=D); pg.on('pageerror',lambda e:print('!',str(e)[:500])); pg.goto('http://localhost:8794/castle.html?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(700); I=[]
        for js in ("","T.level=3; T.lobby(); document.querySelector('#mpo').click()","T.start(); T.run(34,1/30,.7)","T.game.n=15300; T.run(25,1/20,0); T.run(3)"):
            pg.evaluate('()=>{'+js+'; T.shot(); T.shot()}'); f='/tmp/w/sz.png'; pg.screenshot(path=f); I.append(cv2.imread(f))
        I=[cv2.copyMakeBorder(i,0,6,0,6,cv2.BORDER_CONSTANT,value=(255,255,255)) for i in I]; cv2.imwrite(f'/tmp/w/sz_{n}.jpg',np.hstack(I) if H>W else np.vstack([np.hstack(I[:2]),np.hstack(I[2:])]),[1,90]); print(n,'%.0f s'%(time.time()-t),flush=True); pg.close()
    b.close()
