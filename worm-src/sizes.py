# the page on different screens: sizes.py out "js for all" W,H W,H ...
import sys
from playwright.sync_api import sync_playwright
import cv2, numpy as np
I=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for a in sys.argv[3:]:
        W,H=map(int,a.split(',')); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1); pg.on('pageerror',lambda e:print('!',str(e)[:300])); pg.goto('http://localhost:8791/worm.html?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(700); r=pg.evaluate('()=>{const r=(()=>{'+sys.argv[2]+'})(); T.shot(); T.shot(); return r??null}'); f='/tmp/w/sz.png'; pg.screenshot(path=f); im=cv2.imread(f); I.append(im); print(a,r,pg.evaluate("()=>{const L=document.querySelector('#lob>div').getBoundingClientRect(); return [Math.round(L.top),Math.round(L.bottom),innerHeight]}"),flush=True); pg.close()
    b.close()
h=max(i.shape[0] for i in I); cv2.imwrite(sys.argv[1],np.hstack([cv2.copyMakeBorder(i,0,h-i.shape[0],0,8,cv2.BORDER_CONSTANT,value=(255,255,255)) for i in I]),[1,90])
