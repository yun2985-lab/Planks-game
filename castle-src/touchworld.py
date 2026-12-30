# fingers in the world: from the own beach out, pulling, islands, land, houses, back home
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=await c.new_page(); g.on("pageerror",lambda e:print("ERR",str(e)[:600])); g.on("console",lambda m:print("CON",m.text[:300]) if m.type=='warning' and 'GPU' not in m.text and 'GL' not in m.text else None)
        await g.goto('http://localhost:8794/castle.html?test=1'); await g.wait_for_function("window.T && !document.querySelector('#go').disabled",timeout=120000); await g.evaluate("()=>{T.S.draw=()=>{}}"); await g.evaluate("T.level=1"); await g.tap('#go'); await g.evaluate("T.run(1.2); T.game.settle(); T.game.events.length=0; const G_=T.game; G_.K=[]; G_.D=[]; for(const w of G_.W) w.H=0; for(const r of G_.rivals) r.next=1e9; setInterval(()=>T.shot(1/30),33)"); s=await c.new_cdp_session(g); E=g.evaluate; bad=[]
        async def t(k,P): await s.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in P]})
        at=lambda x,z,y='.35':E(f"T.spot({x},{y},{z})"); txt=lambda q:E(f"document.querySelector('{q}').innerText.replaceAll('\\n',' / ')"); wait=lambda s:asyncio.sleep(s)
        def ok(n,v,more=''):
            print(('  ' if v else '!!')+' '+n,more)
            if not v: bad.append(n)
        await t('touchStart',[(1,120,420),(2,280,420)])
        for i in range(1,12): await t('touchMove',[(1,120+i*5.5,420),(2,280-i*5.5,420)]); await wait(.03)
        r=await E("[T.roam.on,+T.roam.k.toFixed(2),document.body.className]"); ok('two fingers together open the world',r[0] and r[1]>1.8,r); await t('touchEnd',[]); await wait(.2)
        x=await E("[T.roam.x,T.roam.z]"); await t('touchStart',[(1,200,400)])
        for i in range(1,9): await t('touchMove',[(1,200+i*12,400+i*10)]); await wait(.02)
        await wait(.12); await t('touchEnd',[]); y=await E("[T.roam.x,T.roam.z]"); ok('one finger pulls the world along',y[0]>x[0]+1 and y[1]>x[1]+1,[round(v,1) for v in x+y])
        await E("T.roam.fly=null; T.roam.k=3.4; T.roam.x=-14; T.roam.z=5; T.roam.vx=T.roam.vz=0"); await wait(.15); q=await at(-18.1,1.6); await g.touchscreen.tap(*q); await wait(.3); ok('an island is touched',await E("T.roam.sel")==2,await txt('#rc'))
        await E("T.game.p[0].shells=5"); await wait(.3); await g.tap('.ra button:last-child'); await wait(.3); n=await E("[T.game.digs.length,T.game.p[0].shells,T.roam.fly!==null]"); ok('joined with one touch, as far as the shells last',n[0]>0 and n[1]<3,[n,await txt('#news')]); await wait(1.6)
        await g.tap('[data-m=land]'); await wait(.2); await E("T.game.p[0].shells=40; T.roam.fly=null; T.roam.k=1.9; T.roam.x=8; T.roam.z=4; T.roam.vx=T.roam.vz=0"); await wait(.3); a=await E("(()=>{ let b=null; for(let q=5;q<16;q++) for(let r=-9;r<9;r++){ if(!T.game.owns(q,r)) continue; const [x,z]=T.place(q,r); if(z<1||z>4) continue; if(!b||x>b[0]) b=[x,z,q,r]; } return b; })()"); A=await at(a[0],a[1]); B=await at(a[0]+3.3,a[1]+.2); m0=await E("T.game.digs.length"); await t('touchStart',[(1,*A)])
        for i in range(1,13): await t('touchMove',[(1,A[0]+(B[0]-A[0])*i/12,A[1]+(B[1]-A[1])*i/12)]); await wait(.02)
        await wait(.15); pl=await E("T.roam.plan.map(o=>[o.q,o.r,o.c])"); h=await txt('#rh'); await t('touchEnd',[]); await wait(.2); m1=await E("T.game.digs.length"); ok('a finger draws land into the sea',len(pl)>2 and m1==m0+len(pl),[len(pl),m0,m1,h]); ok('the world does not move with it',abs(await E("T.roam.x")-8)<.01)
        # back over the last place: it is taken away again
        await E("T.game.p[0].shells=40"); A=await at(a[0],a[1]-1); B=await at(a[0]+3,a[1]-1.2); await t('touchStart',[(1,*A)])
        for i in range(1,11): await t('touchMove',[(1,A[0]+(B[0]-A[0])*i/10,A[1]+(B[1]-A[1])*i/10)]); await wait(.02)
        n1=await E("T.roam.plan.length")
        for i in range(1,11): await t('touchMove',[(1,B[0]+(A[0]-B[0])*i/10,B[1]+(A[1]-B[1])*i/10)]); await wait(.02)
        n2=await E("T.roam.plan.length"); await t('touchEnd',[]); await wait(.1); ok('drawn back: they are taken away',n1>2 and n2<2,[n1,n2]); m1=await E('T.game.digs.length')
        await g.tap('#undo'); await wait(.2); ok('undo takes the last place back',await E("T.game.digs.length")==m1-1,[m1,await E("T.game.digs.length")])
        # houses
        await E("T.game.p[0].shells=60"); await g.tap('[data-m=build]'); await wait(.4); ok('the houses are shown',await E("document.querySelectorAll('#rops button').length")==9,await txt('#rh')); await g.tap('#rops button:nth-child(1)'); await wait(.2); await E("T.roam.fly=null; T.roam.k=1.6; T.roam.x=7; T.roam.z=2; T.roam.vx=T.roam.vz=0"); await wait(.3); f=await E("(()=>{const t=T.free_(8), [x,z]=T.place(...t); return [x,z,...t]})()"); Q=await at(f[0],f[1]); await g.touchscreen.tap(*Q); await wait(.3); await E("T.run(.3)"); ok('a hut is built beyond the beach',await E("T.game.yard.length")==1,await E("T.game.yard.map(h=>[h.b,h.u,h.v,h.lv])"))
        await E("T.run(2)"); await wait(.2); Q=await at(f[0],f[1],'.7'); await g.touchscreen.tap(*Q); await wait(.5); ok('it has a menu',await E("T.bub.key")=='y100',await txt('#bub')); k=await E("T.game.p[0].shells"); await g.tap('#bub .bi:nth-child(1)'); await wait(.3); await E("T.run(.2)"); ok('a worker is trained there',await E("T.game.yard[0].line.length")==1,[k,await E("T.game.p[0].shells")]); await wait(.3); await g.tap('#bub .bi:last-child'); await wait(.3); await E("T.run(.2)"); ok('it grows',await E("T.game.yard[0].lv")==2)
        await E("T.run(12)"); ok('the new worker is there',await E("T.game.folk.length")==3,await E("T.game.folk.map(f=>[f.st,+f.x.toFixed(1),+f.z.toFixed(1)])"))
        await g.tap('[data-m=home]'); await wait(1.9); r=await E("[T.roam.on,document.body.className,+T.view.x.toFixed(2),+T.view.z.toFixed(2)]"); ok('home again',not r[0] and 'roam' not in r[1],r); await wait(1.2)
        # a wall can be drawn as before
        A,B=await at(1.5,-.3,'.1'),await at(-1.3,-.3,'.1'); await t('touchStart',[(1,*A)])
        for i in range(1,15): await t('touchMove',[(1,A[0]+(B[0]-A[0])*i/14,A[1]+(B[1]-A[1])*i/14)]); await wait(.02)
        await t('touchEnd',[]); await wait(.1); ok('a wall is drawn at home',await E("T.game.p[0].jobs.length")==1)
        await g.tap('#atlasButton'); await wait(1.5); ok('the button opens the world',await E("T.roam.on && T.roam.k>2"),await E("T.roam.k.toFixed(2)")); await g.keyboard.press('ArrowLeft'); await g.keyboard.press('KeyM'); await wait(1.8); ok('the key M goes home',not await E("T.roam.on"))
        # below the castle: past the channel of the waves down to the island in front
        await E("T.game.digs.length=0; T.game.p[0].shells=60; T.roam.mode_('look'); T.roam.open('land')"); await wait(2.6); n=await E("[...document.querySelectorAll('#rl .pin')].filter(e=>!e.hidden).map(e=>e.innerText)"); ok('signs at the edge lead to the next islands',len(n)>1 and any('진주' in q for q in n),n)
        q=await E("(()=>{const r=[...document.querySelectorAll('#rl .pin')].find(e=>!e.hidden&&e.innerText.includes('진주')).getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2]})()"); await g.touchscreen.tap(*q); await wait(2.2); ok('a touch on one leads there',await E("Math.hypot(T.roam.x+8,T.roam.z+6)")<5,await E("[T.roam.x,T.roam.z,T.roam.k].map(v=>v.toFixed(1))"))
        W=await E("(()=>{const L=T.game.bridge(3),[q,r]=L[0],n=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]].map(([a,b])=>[q+a,r+b]).find(t=>T.game.owns(...t)&&T.place(...t)[1]>-1.7); return [n,...L].map(t=>T.place(...t))})()"); K=[await at(*p) for p in W]; ok('the whole way is on the glass',all(8<x<382 and 120<y<700 for x,y in K),[[round(v) for v in p] for p in (K[0],K[-1])]); await t('touchStart',[(1,*K[0])])
        for p in K[1:]: await t('touchMove',[(1,*p)]); await wait(.03)
        await wait(.15); pl=await E("T.roam.plan.length"); await t('touchEnd',[]); await wait(.2); m2=await E("T.game.digs.length"); ok('land from the beach under the castle to the next island in one stroke',m2>=len(W)-2 and pl==m2,[len(W)-1,pl,m2])
        q=await at(0,-6.5); await E("T.roam.fly=null; T.roam.x=0; T.roam.z=-8; T.roam.k=2"); await wait(.3); q=await at(0,-6.5); await g.touchscreen.tap(*q); await wait(.2); v=await txt('#news'); ok('the channel of the waves stays open',await E("T.game.digs.length")==m2 and '파도' in v,[v,[round(a) for a in q]]); await E("T.game.digs.length=0; T.game.landV++; T.roam.mode_('look')")
        await g.tap('#folkq'); await wait(.4); await g.tap('#bub .bi:last-child'); await wait(1.4); ok('the worker asks for land: the world opens',await E("T.roam.on && T.roam.mode")=='land'); await E("T.roam.back()"); await wait(.1); ok('back: first the mode',await E("T.roam.mode")=='look'); await E("T.roam.back()"); await wait(1.9); ok('back: then home',not await E("T.roam.on"))
        # the workers are told where: the grid goes, one is taken home, and nothing stays on the beach where one plays
        await E("(()=>{const g=T.game; g.sites.length=0; g.digs.length=0; for(const f of g.folk){f.st=0;f.x=.5;f.z=.4;} g.p[0].shells=60; g.sand=30; T.bub.close()})()"); seg=lambda:E("T.S.lines.meshes[0].geometry.instanceCount"); await wait(.3); await g.tap('#folkq'); await wait(.4); await g.tap('#bub .bi:last-child'); await wait(1.6)
        async def stroke(x0,y0,x1,y1):
            await t('touchStart',[(1,x0,y0)])
            for i in range(1,11): await t('touchMove',[(1,x0+(x1-x0)*i/10,y0+(y1-y0)*i/10)]); await wait(.02)
            await t('touchEnd',[])
        await stroke(110,408,200,440); await wait(.25); n=await E("T.game.sites.length+T.game.digs.length"); a=await E("T.roam.grid"); await wait(1.6); ok('told: the grid of places goes away',n>0 and a>.8 and await E("T.roam.grid")<.1,[n,round(a,2),round(await E("T.roam.grid"),2),await txt('#rh')])
        await stroke(210,440,285,410); await wait(.12); w2=await E("T.roam.grid"); await wait(2.6); on=await E("T.roam.on"); await wait(3.2); ok('a second line in time, the grid is there again; then one is taken home',w2>.3 and on and not await E("T.roam.on"),[round(w2,2),on,await E("T.game.sites.length+T.game.digs.length")]); await wait(1.2); ok('no line stays on the beach, the portrait says how far they are',await seg()==0 and await E("T.game.sites.length")>0 and '땅' in await txt('#folkq'),[await seg(),await txt('#folkq')]); await g.tap('#folkq'); await wait(.4); ok('while one speaks to them the edge is seen',await seg()>5,await seg()); await E("T.bub.close()"); await wait(.8); ok('and gone again',await seg()==0)
        await g.mouse.move(200,400); await g.mouse.wheel(0,300); await wait(.2); await g.mouse.wheel(0,500); await wait(.2); ok('the wheel opens it as well',await E("T.roam.on"),await E("T.roam.k.toFixed(2)")); await g.mouse.wheel(0,-900); await wait(.5); ok('... and leads home',not await E("T.roam.on"),await E("[T.roam.k,T.roam.x,T.roam.z].map(v=>v.toFixed(2))"))
        print('wrong:',bad or 'nothing'); await b.close(); return len(bad)
raise SystemExit(asyncio.run(main()))
