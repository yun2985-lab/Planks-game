# pictures of the real page: pg.py W H DPR out cols "js" ... (js may use T; two pictures are drawn after each)
import sys, os, time
from playwright.sync_api import sync_playwright
import cv2, numpy as np
W,H,D=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); out=sys.argv[4]; cols=int(sys.argv[5]); PORT=os.environ.get('PORT','8791')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=D); pg.on('console',lambda m:print('·',m.text[:2400]) if m.type in('error','warning') and 'GPU stall' not in m.text and '404' not in m.text else None); pg.on('pageerror',lambda e:print('!',str(e)[:900]))
    pg.goto(f'http://localhost:{PORT}/worm.html?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(700); I=[]
    for n,js in enumerate(sys.argv[6:]):
        t=time.time(); r=pg.evaluate('()=>{const r=(()=>{'+js+'})(); T.shot(); T.shot(); return r??null}'); f=f'/tmp/w/pg_{n}.png'; pg.screenshot(path=f,timeout=90000); I.append(cv2.imread(f)); print(n,r,'%.1f s'%(time.time()-t),flush=True)
    b.close()
while len(I)%cols: I.append(np.full_like(I[0],255))
cv2.imwrite(out,np.vstack([np.hstack(I[k:k+cols]) for k in range(0,len(I),cols)]),[1,90])
