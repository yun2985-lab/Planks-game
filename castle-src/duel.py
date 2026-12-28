# a duel against computers on the real page, with real time: duel.py W H DPR out cols skill "t[:js]" ... ; at every t (seconds of play) js runs and a picture is taken
import sys, os, time, json
from playwright.sync_api import sync_playwright
import cv2, numpy as np
W,H,D=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); out=sys.argv[4]; cols=int(sys.argv[5]); skill=float(sys.argv[6]); L=[(float(a.split(':',1)[0]),a.split(':',1)[1] if ':' in a else '') for a in sys.argv[7:]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=D); seen=set()
    def say(m):
        if m.type not in('error','warning') or 'GPU stall' in m.text or '404' in m.text or 'useProgram' in m.text: return
        k=m.text[:60]
        if k in seen or len(seen)>5: return
        seen.add(k); print('·',m.text[:700])
    pg.on('console',say); pg.on('pageerror',lambda e:print('!',str(e)[:900])); pg.goto('http://localhost:8791/castle.html?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(600)
    pg.evaluate('k=>{ window.FOES='+os.environ.get('FOES','4')+'; T.level='+os.environ.get('LEVEL','1')+'; T.said=[]; T.alone(); let l=performance.now(); T.loop=setInterval(()=>{ const n=performance.now(), d=Math.min(.1,(n-l)/1000); l=n; if(!T.stopped){ T.flow(d,n); if(k) T.auto(k); const s=document.querySelector("#say").innerText.replace(/\\n+/g," / "); if(s&&s!==T.said.at(-1)?.[1]) T.said.push([+T.game.t.toFixed(1),s]); } },33); }',skill); I=[]
    for n,(t,js) in enumerate(L):
        while pg.evaluate('T.game.t')<t and not (t<900 and pg.evaluate('T.duel?.over??true')): pg.wait_for_timeout(200)
        r=pg.evaluate('()=>{ T.stopped=1; const r=(()=>{'+js+'})(); for(let i=0;i<9;i++) { T.arena.shoot(performance.now()/1000+i*3,.05,false); } T.view.ease=0; T.draw(1/60); T.view.ease=0; T.draw(1/60); T.stopped=0; return r??null; }'); f=f'/tmp/w/du_{n}.png'; pg.screenshot(path=f,timeout=90000); I.append(cv2.imread(f)); print(n,'t %.1f'%pg.evaluate('T.game.t'),r,pg.evaluate("T.duel&&T.duel.F.map(f=>[f.name,Math.round(f.hp*100),f.alive?'':f.place+'.',f.sent,f.got].join(' ')).join(' | ')"),flush=True)
    print('said:',' ## '.join(f'{a} {s}' for a,s in pg.evaluate('T.said'))[:3500]); print(pg.evaluate('JSON.stringify(T.duel?.stat)')); b.close()
while len(I)%cols: I.append(np.full_like(I[0],255))
cv2.imwrite(out,np.vstack([np.hstack(I[k:k+cols]) for k in range(0,len(I),cols)]),[1,90])
