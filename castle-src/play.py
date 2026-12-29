# the real page, played alone, seconds go by without waiting: play.py W H DPR out cols "sec:js" ... ; js runs, sec seconds of the clock pass, then a picture with all its buttons is taken. PAGE: which page
import sys, os, time
from playwright.sync_api import sync_playwright
import cv2, numpy as np
W,H,D=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); out=sys.argv[4]; cols=int(sys.argv[5]); L=[(float(a.split(':',1)[0]),a.split(':',1)[1]) for a in sys.argv[6:]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=D); seen=set()
    def say(m):
        if m.type not in('error','warning') or 'GPU stall' in m.text or '404' in m.text or 'useProgram' in m.text: return
        k=m.text[:60]
        if k in seen or len(seen)>5: return
        seen.add(k); print('·',m.text[:700])
    pg.on('console',say); pg.on('pageerror',lambda e:print('!',str(e)[:900])); pg.goto(os.environ.get('PAGE','http://localhost:8794/castle.html')+'?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(500); I=[]
    pg.evaluate('''lv=>{ T.level=lv; window.SEED=5; T.start(); T.lesson=9; const g=()=>T.game; window.arc=(r=1.66,a0=-1.8,a1=1.8,n=16)=>Array.from({length:n+1},(_,i)=>{const x=a0+(a1-a0)*i/n; return [x,1.65-r+(x/1.8)**4*.14];}); window.top_=(x,z)=>{const n=g().at(x,z); return +(g().s.b[n]-g().s.b0[n]).toFixed(2);}; window.still=()=>{ g().crabs.length=0; g().spawn.length=0; for(const w of g().W) w.H=0; for(const w of g().K) w.H=0; }; }''',int(os.environ.get('LEVEL','1')))
    for n,(t,js) in enumerate(L):
        q=time.time(); r=pg.evaluate('([js,t])=>{ const r=new Function(js)(); T.run(t); T.view.ease=0; for(let i=0;i<5;i++) T.draw(.4); T.view.ease=0; T.draw(1/60); return r??null; }',[js,t]); f=f'/tmp/w/pl_{n}.png'; pg.wait_for_timeout(60); pg.screenshot(path=f,timeout=90000); I.append(cv2.imread(f)); print(n,'t %.1f'%pg.evaluate('T.game.t'),r,'castle',round(pg.evaluate('T.game.hp')*100),'· %.1f s'%(time.time()-q),flush=True)
    b.close()
while len(I)%cols: I.append(np.full_like(I[0],255))
cv2.imwrite(out,np.vstack([np.hstack(I[k:k+cols]) for k in range(0,len(I),cols)]),[1,90])
