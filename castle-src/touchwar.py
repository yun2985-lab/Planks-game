# fingers in the war: the castle grows, soldiers are trained and sent, the enemy's island is looked at, those who land are beaten, a conquered island grows
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=await c.new_page(); bad=[]; g.on("pageerror",lambda e:(print("ERR",str(e)[:600]),bad.append('error')))
        await g.goto('http://localhost:8794/castle.html?test=1'); await g.wait_for_function("window.T && !document.querySelector('#go').disabled",timeout=120000); await g.evaluate("()=>{T.S.draw=()=>{}}"); await g.evaluate("T.level=1"); await g.tap('#go'); await g.evaluate("T.run(1.2); T.game.settle(); T.game.events.length=0; T.lesson=9; const G_=T.game; G_.K=[]; G_.D=[]; for(const w of G_.W) w.H=0; for(const r of G_.rivals) r.next=1e9; setInterval(()=>T.shot(1/30),33)"); E=g.evaluate; me='T.game.p[0]'; txt=lambda q:E(f"document.querySelector('{q}').innerText.replace(/\\n+/g,' / ')"); wait=asyncio.sleep; at=lambda x,z,y='.35':E(f"T.spot({x},{y},{z})")
        def ok(n,v,more=''):
            print(('  ' if v else '!!')+' '+n,more)
            if not v: bad.append(n)
        await g.tap('.tab[data-t="6"]')
        for i in range(4):
            await E(me+".shells=60"); await wait(.3); t=await txt('.gw') if not i else ''; await g.tap('#gb'); await wait(.3)
            if not i: print('   the castle grows:',t)
        ok('four houses stand',await E("T.game.houses().map(q=>q.b).sort().join()")=='0,4,6,8',await E("T.game.houses().map(q=>q.b).join()")); await wait(.6)
        await g.tap('.tab[data-t="7"]'); await wait(.2); await E(me+".shells=60")
        for i in range(3): await g.tap('.op:nth-child(2)'); await wait(.12)
        ok('three wait in line',await E("T.game.parts.find(q=>q.b===4).line.length")==3); await E("T.run(26)"); await wait(.2); ok('three soldiers',await E(f"T.game.troop({me})")==3,await txt('#menq'))
        r_=await E("(()=>{const r=document.querySelector('#menq').getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2]})()"); await g.touchscreen.tap(*r_); await wait(.3); print('   whom?',await txt('#attackPicker')); await g.tap('.targets20 button:nth-child(1)'); await wait(.3); ok('they set out',await E("T.game.ships.length")==1,await E("T.game.ships.map(s=>[s.w,s.n,!!s.foot])"))
        await g.tap('#isles .foe'); await wait(2.2); ok('its sign leads there',await E("T.roam.on && T.roam.sel===1 && T.roam.full===1"),await txt('#rc')); v=await E("(()=>{let n=0; for(let i=0;i<30&&!n;i++){ T.run(.5); n=T.game.rivals[0].A.length; } return n})()"); ok('they have landed',v>0,v)
        await g.tap('[data-m=home]'); await wait(2.4); ok('home',not await E("T.roam.on")); await E("T.game.men=[]; T.game.invade(8,1,1,3); T.run(16.5)"); n=0
        while n<9:
            q=await E("(()=>{const c=T.game.crabs.find(c=>c.k===3&&c.st<3); return c?[...T.spot(c.x,.25,c.z),c.hp]:null})()")
            if not q: break
            await g.touchscreen.tap(q[0],q[1]); n+=1; await wait(.2)
        ok('who lands is beaten with touches',n>1 and not await E("T.game.crabs.some(c=>c.k===3&&c.st<3)"),n)
        await E("T.game.fall_(T.game.rivals[0])"); await wait(2.5); await E("T.roam.visit(1)"); await wait(2.4); ok('the island is ours',await E("T.game.holds.includes(1)"),await txt('#rc')); await E(me+".shells=60"); await g.tap('.ra button:nth-child(1)'); await wait(.4); print('   it can grow:',await txt('#grow')); await g.tap('#gb'); await wait(.4); ok('its harbour is built',await E("[...T.game.rivals,...T.game.territories].some(r=>r.outposts?.[0]?.lv===1)")); await g.tap('#gx'); await wait(.3)
        await E("T.game.p[0].shells=60"); await wait(.2); await g.tap('.ra button:nth-child(2)'); await wait(1.6); ok('houses on the conquered island: the mode opens',await E("T.roam.mode")=='build',await E("T.roam.k.toFixed(2)")); f=await E("(()=>{const t=T.free_(0),[x,z]=T.place(...t); return [x,z]})()"); await g.tap('#rops button:nth-child(2)'); await wait(.2); await g.touchscreen.tap(*(await at(*f))); await wait(.4); ok('a market stands there',await E("T.game.yard.length")==1,await E("T.game.yard.map(h=>[h.u,h.v])"))
        print('sizes',await E("['#folkq','#rb button','#rc','#rops button','#atlasButton','#undo'].map(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return s+' '+Math.round(r.width)+'x'+Math.round(r.height)}).join(' ')")); print('wrong:',bad or 'nothing'); await b.close(); return len(bad)
raise SystemExit(asyncio.run(main()))
