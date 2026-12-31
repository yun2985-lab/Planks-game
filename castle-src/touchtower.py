# fingers and towers: one is chosen and set down, its menu, two become something new, it grows and takes a branch, is sold; a line that begins on a tower is still drawn; the book, the sign of the next wave
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True); g=await c.new_page(); g.on("pageerror",lambda e:print("! ",str(e)[:400])); E=g.evaluate
        await g.goto('http://localhost:8794/castle.html?test=1'); await g.wait_for_function("window.T && !document.querySelector('#go').disabled",timeout=120000); await asyncio.sleep(1); await E("()=>{T.S.draw=()=>{}}"); await g.tap('#go'); await E("T.run(1.2)"); s=await c.new_cdp_session(g)
        async def t(k,P): await s.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in P]})
        at=lambda x,z:E(f"T.spot({x},T.game.s.b[T.game.at({x},{z})]+.12,{z})"); me="T.game.p[0]"; txt=lambda q:E(f"(document.querySelector('{q}')?.innerText??'-').replaceAll('\\n',' / ')"); it=lambda:E("T.game.items.filter(q=>!q.gone).map(q=>q.k+q.lv+(q.br?'.'+q.br:'')).join()")
        async def tap(x,z):
            q=await at(x,z); await t('touchStart',[(1,*q)]); await asyncio.sleep(.05); await t('touchEnd',[]); await E("T.run(.15)"); await asyncio.sleep(.35); await E("T.run(.05)")
        async def put(x,z):
            q=await at(x,z); await t('touchStart',[(1,q[0]+30,q[1]+110)]); await t('touchMove',[(1,q[0]+10,q[1]+80)]); await t("touchMove",[(1,q[0],q[1]+58)]); await asyncio.sleep(.06); await E("(T.run(.1),T.shot(1/60),T.shot(1/60))"); r=await txt('#len'); await t('touchEnd',[]); await E("T.run(.4)"); return r
        press=lambda w:E(f"(()=>{{const b=[...document.querySelectorAll('#bub .bi')].find(e=>e.innerText.includes('{w}')); b?.click(); return !!b;}})()")
        print('lesson 0:',await txt('#hint')); await E("T.run(6)"); print('lesson 1:',await txt('#hint')); await g.tap('.tab[data-t="3"]'); await E("T.run(.1)"); print('tab:',await txt('#info'),'|',await E("[...document.querySelectorAll('.op')].map(e=>e.innerText.replaceAll('\\n',' ')).join(', ')")); await g.tap('.op:nth-child(1)'); await E("T.run(.1)"); print('chosen:',await txt('#info'),'|',await txt('#hint'))
        print('at the finger:',await put(.4,-1.2),'| stands:',await it(),'| shells',await E(me+".shells"),'| tool',await E("[T.hand.tab,T.hand.item].join()")); await E("T.run(1.5)"); print('lesson:',await E("T.lesson"),await txt('#hint'),'| after a while tab',await E("T.hand.tab"))
        await E(me+".shells=40"); await tap(.4,-1.2); print('menu:',await txt('#bub'),'| walls',await E(me+".jobs.length+T.game.blocks.length")); print('a stone more:',await press('돌'),end=' '); await E("T.run(.3)"); await asyncio.sleep(.5); print(await it(),'| told:',await txt('#chap'),'| found',await E("[...T.found].join()"),'| shells',await E(me+".shells"))
        await E("T.run(4)"); await E(me+".shells=90"); print('menu now:',await txt('#bub')); print('grow:',await press('키우기'),end=' '); await E("T.run(.4)"); print(await it(),end=' '); await E(me+".shells=90"); print(await press('키우기'),end=' '); await E("T.run(.4)"); await asyncio.sleep(.3); await E("T.run(.1)"); print(await it(),'| fork:',await txt('#bub')); print('branch:',await press('넓은'),end=' '); await E("T.run(.4)"); print(await it(),'| menu:',await txt('#bub'))
        # a line that begins on the tower
        n0=await E(me+".jobs.length+T.game.blocks.length"); await E("T.bub.close()"); await g.tap('.tab[data-t="0"]'); await E("T.run(.4)"); A,B=await at(.4,-1.2),await at(-1.3,-1.2); await t('touchStart',[(1,*A)]); 
        for i in range(1,13): await t('touchMove',[(1,A[0]+(B[0]-A[0])*i/12,A[1]+(B[1]-A[1])*i/12)]); await E("T.run(.03)")
        await t('touchEnd',[]); await E("T.run(3)"); print('a wall that begins at the tower:',n0,'->',await E(me+".jobs.length+T.game.blocks.length"),'| menu',await E("T.bub.key"))
        # another tower is carried over one that stands
        await E(me+".shells=40"); await g.tap('.tab[data-t="3"]'); await g.tap('.op:nth-child(4)'); await E("T.run(.1)"); print('a coil:',await put(-.7,-.5),await it()); await E(me+".shells=40"); await g.tap('.tab[data-t="3"]'); await g.tap('.op:nth-child(1)'); await E("T.run(.1)"); print('water over it:',await put(-.7,-.5),await it())
        await E("T.run(4)"); await tap(-.7,-.5); s0=await E(me+".shells"); print('sold:',await press('팔기')); await E("T.run(.4)"); print(await it(),'shells',s0,'->',await E(me+".shells"),'| menu',await E("T.bub.key"))
        # the book, the sign of the wave
        await g.tap('.tab[data-t="3"]'); await g.tap('.op:nth-child(5)'); await E("T.run(.1)"); await asyncio.sleep(.3); print('book:',await txt('#book .th'),'|',await txt('#book .bt_')); await g.tap('#book .bg .bk:nth-of-type(3)'); print('  another:',await txt('#book .bt_')); await g.tap('#bookx'); await asyncio.sleep(.4); await E("T.run(.3)"); print('  closed:',await E("document.querySelector('#book').hidden"))
        await g.tap('#next'); await E("T.run(.1)"); print('sign of the wave:',await txt('#next'),'| book',await E("T.book.open"),await txt('#book .bt_')); await g.tap('.tab[data-t="0"]'); print('  a tab closes it:',not await E("T.book.open"))
        await E(me+".shells=1"); await g.tap('.tab[data-t="3"]'); await g.tap('.op:nth-child(2)'); await E("T.run(.1)"); print('too dear:',await put(1.0,-.6),'|',await txt('#say'),await it()); await E("T.run(3)"); print('trail:',await E("T.game.trail(0,-3.3).length"),'| income',await txt('#inc'),'| hint',await txt('#hint'))
        await b.close()
asyncio.run(main())
