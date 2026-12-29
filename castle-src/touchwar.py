# fingers and the little people on the real page: send them off, look at the other island and come back, the switch, one more of them, a soldier who has landed is tapped; what can be tapped is large enough. touchwar.py [W H]
import sys, json
from playwright.sync_api import sync_playwright
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (384,725)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); cx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1,has_touch=True,is_mobile=True); pg=cx.new_page(); bad=[]; pg.on('pageerror',lambda e:bad.append(str(e)[:300])); pg.goto('http://localhost:8791/castle.html?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(500)
    ev=lambda js,*a:pg.evaluate(js,*a); tap=lambda s:(lambda r:pg.touchscreen.tap(r[0],r[1]))(ev("s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",s))
    ev("()=>{ window.SEED=5; T.start(); T.lesson=9; const g=T.game; g.D=[]; for(const w of g.W) w.H=0; for(const w of g.K) w.H=0; g.spawn.length=0; T.run(9); T.draw(.02); }"); say=lambda:ev("document.querySelector('#say').innerText.replace(/\\n+/g,' / ')||document.querySelector('#news').innerText.replace(/\\n+/g,' / ')")
    print('at first: soldiers',ev("T.game.troop(T.game.p[0])"),'shown',ev("document.querySelector('#sendn').textContent"),'workers',ev("T.game.folk.length"))
    tap('#sendq'); ev("T.run(.3)"); print('sent: at home',ev("T.game.troop(T.game.p[0])"),'on the way',ev("T.game.ships.map(s=>[s.w,s.n])"),'|',say())
    x,y=ev("()=>T.spot(-0.9,1.0,15.2)"); pg.touchscreen.tap(x,y); ev("T.run(1.2);T.draw(.02)"); print('a touch on the island: near by',ev("[T.view.over>0,!document.querySelector('#homeward').hidden]"),'jobs',ev("T.game.p[0].jobs.length"))
    tap('#homeward'); ev("T.run(1.2);T.draw(.02)"); print('back',ev("[T.view.over,document.querySelector('#homeward').hidden]")); pg.touchscreen.tap(x,y); ev("T.run(1);T.draw(.02)"); a=ev("T.view.over>0"); pg.touchscreen.tap(W*.5,H*.55); ev("T.run(1);T.draw(.02)"); print('again and back with a touch anywhere',a,ev("T.view.over"),'jobs',ev("T.game.p[0].jobs.length"))
    pg.touchscreen.tap(*ev("()=>{const r=document.querySelector('.tab[data-t=\"7\"]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}")); print('tab',ev("T.hand.tab"),[t for t in ev("[...document.querySelectorAll('.op')].map(e=>e.getAttribute('aria-label')+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height))")])
    op=lambda i:pg.touchscreen.tap(*ev("i=>{const r=document.querySelectorAll('.op')[i].getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",i))
    op(0); ev("T.run(.3)"); print('switch',ev("T.game.auto"),'|',say()); op(0); ev("T.run(.3)"); print('  and on',ev("T.game.auto")); ev("T.game.p[0].shells=20"); op(1); ev("T.run(.2)"); op(2); ev("T.run(.2)"); op(2); ev("T.run(.2)"); print('one more worker, two soldiers:',ev("[T.game.folk.length,T.game.troop(T.game.p[0]),T.game.p[0].shells]"),'|',ev("document.querySelector('#info').innerText.replace(/\\n+/g,' / ')"))
    ev("()=>{ T.game.men=[]; T.game.p[0].toot=-99; T.game.invade(8,1,1,3); T.run(16.5); T.draw(.02); }"); c=ev("()=>{const c=T.game.crabs.find(c=>c.k===3); return c&&[c.x,c.z,c.hp,c.st]}"); print('landed',c); n=0
    while n<8:
        q=ev("()=>{const c=T.game.crabs.find(c=>c.k===3&&c.st<3); return c?[...T.spot(c.x,.25,c.z),c.hp]:null}")
        if not q: break
        pg.touchscreen.tap(q[0],q[1]); n+=1; ev("T.run(.15);T.draw(.02)")
    print('tapped',n,'times: left',ev("T.game.crabs.filter(c=>c.k===3&&c.st<3).length"),'|',ev("(T.run(1.5),0)"),say(),'jobs',ev("T.game.p[0].jobs.length")); print('sizes',ev("['#sendq','#homeward','#star','#eye','#snd'].map(s=>{const e=document.querySelector(s),h=e.hidden;e.hidden=false;const r=e.getBoundingClientRect();e.hidden=h;return s+' '+Math.round(r.width)+'x'+Math.round(r.height)})")); print('errors',bad); b.close()
