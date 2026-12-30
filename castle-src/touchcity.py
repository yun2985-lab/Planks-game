# fingers and what the days bring: levels and augments, time that stands still; pushing the whirl, cooling a stone (the castle that grows, soldiers: touchwar.py; land and houses beyond the beach: touchworld.py)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={'width':384,'height':725},has_touch=True,is_mobile=True); g=await c.new_page(); g.on("pageerror",lambda e:print("ERR",str(e)[:400]))
        await g.goto('http://localhost:8794/castle.html?test=1'); await g.wait_for_function("window.T",timeout=120000); await asyncio.sleep(1); await g.evaluate("()=>{T.S.draw=()=>{}}"); await g.evaluate("T.level=1"); await g.tap('#go'); await g.evaluate("T.run(1.2); T.game.settle(); T.game.events.length=0; T.lesson=9; T.game.spawn.length=0; T.game.D=[]; T.game.lay(); for(const w of T.game.W) w.H=0; for(const w of T.game.K) w.H=0"); s=await c.new_cdp_session(g); E=g.evaluate; me="T.game.p[0]"
        async def t(k,P): await s.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in P]})
        txt=lambda q:E(f"document.querySelector('{q}').innerText.replaceAll('\\n',' / ')"); plot=lambda n:E(f"(()=>{{const q=T.game.parts[9+{n}],y=q.hp>0?q.base+.12:T.game.s.b[T.game.at(q.x,1.65+q.z)]+.04; return T.spot(q.x,y,1.65+q.z)}})()"); town=lambda:E("T.game.houses().map(q=>[q.plot,q.b,q.lv].join('.')).join(' ')"); say=lambda:txt('#news')
        async def press(q,look=True):
            await t('touchStart',[(1,*q)]); await E("T.run(.15)"); r=await txt('#len') if look and not await E("document.querySelector('#len').hidden") else '-'; await t('touchEnd',[]); await E("T.run(.2)"); return r
        # levels
        await E("T.pick.auto=true; T.game.gain(T.game.p[0],60); T.run(.3)"); print('level: view now',repr(await E("T.pick.view")),'lv',await E(me+".lv")); await E("T.run(.6)"); print(' a moment later:',repr(await E("T.pick.view")),'frozen',await E("T.pick.frozen"),'|',(await txt('#lvup'))[:260]); a=await E("T.game.n"); await E("T.run(2)"); print(' steps in two seconds:',await E("T.game.n")-a); print(' a finger on the beach meanwhile:',await press((190,610)),'->',await E(me+".jobs.length"),'strokes')
        o=await E(me+".offer.join()"); n=await E(me+".shells"); await g.tap('.slot:nth-child(1) .swap'); await asyncio.sleep(.5); await E("T.run(.2)"); await asyncio.sleep(.2); await E("T.run(.1)"); print(' other cards:',o,'->',await E(me+".offer.join()"),'shells',n,'->',await E(me+".shells"),'next costs',await txt('.slot:nth-child(1) .swap')); await asyncio.sleep(.6); await g.tap('.slot:nth-child(2) .card'); await asyncio.sleep(.5); await E("T.run(.3)"); await asyncio.sleep(.6); more=await E("T.pick.view")=='offer'
        if more: await g.tap('.slot:nth-child(1) .card'); await asyncio.sleep(.5); await E("T.run(.3)")
        print(' one more to choose:',more,'taken:',await E(me+".took.join()"),'view',repr(await E("T.pick.view")),'| says',await say()); a=await E("T.game.n"); await E("T.run(1)"); print(' time goes on:',await E("T.game.n")-a,'steps'); await E("document.querySelector('#star').click(); T.run(.1)"); print(' star without a choice:',repr(await E("T.pick.view")),(await txt('#mine'))[:120]); await g.tap('#shut'); print(' closed:',repr(await E("T.pick.view")))
        await E("T.game.gain(T.game.p[0],400)"); await asyncio.sleep(1.7); await E("T.run(1)"); k=0
        while await E("T.pick.view")=='offer' and k<9: k+=1; await asyncio.sleep(.65); await g.tap('.slot:nth-child(1) .card'); await asyncio.sleep(.4); await E("T.run(.2)")
        print(' several at once: chosen',k,'level',await E(me+".lv"),'due',await E(me+".due"),'took',await E(me+".took.length"))
        # disasters
        await E("(()=>{const g=T.game; g.D=[{k:'twist',w:g.t-5,t:g.t+.1,e:g.t+15.1,a:1,s:5,p:1,on:1,hp0:1}]; g.lay(); T.tab(0); T.run(6)})()"); d=await E("(()=>{const d=T.game.D[0]; const g=T.game; return [d.x,d.z,d.hp,...T.spot(d.x,g.s.b[g.at(d.x,d.z)]+.7,d.z)]})()"); 
        for i in range(8):
            q=await E("(()=>{const d=T.game.D[0],g=T.game; return T.spot(d.x,g.s.b[g.at(d.x,d.z)]+.7,d.z)})()"); await t('touchStart',[(1,*q)]); await t('touchEnd',[]); await E("T.run(.16)")
        print('whirl: before',[round(v,2) for v in d[:3]],'after eight taps',await E("(()=>{const d=T.game.D[0]; return [d.x.toFixed(2),d.z.toFixed(2),d.hp.toFixed(2),!!d.gone].join()})()"),'jobs',await E(me+".jobs.length"))
        await E("(()=>{const g=T.game; g.D=[]; g.fire=[{id:99,x:.9,z:-.6,t:g.t,c:0,p:1,a:.3}]; T.bub.close(); T.run(.4)})()"); print('no menu was opened:',await E("T.bub.key"),await E("T.roam.on")); q=await E("T.spot(.9,T.game.s.b[T.game.at(.9,-.6)],-.6)")
        for i in range(2): await t('touchStart',[(1,*q)]); await t('touchEnd',[]); await E("T.run(.25)")
        print('stone: cooled',await E("T.game.fire[0]?.c"),'jobs',await E(me+".jobs.length")); await E("T.run(4)"); print(' fallen: stones',await E("T.game.fire.length"),'left behind',await E("T.game.items.map(q=>q.k).join()"),'hole',await E("(T.game.s.b[T.game.at(.9,-.6)]-T.game.s.b0[T.game.at(.9,-.6)]).toFixed(2)"))
        await b.close()
asyncio.run(main())
