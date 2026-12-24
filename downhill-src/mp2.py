# a full room, a ninth person, wrong numbers, numbers of the other game, two people without computers
import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8772/"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"])
        async def page(i,u,ready="window.T&&document.querySelector('#load.off')&&1"):
            c=await b.new_context(viewport={"width":120,"height":260},device_scale_factor=.5); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); await pg.goto(B+u,wait_until="commit"); await pg.wait_for_function(ready,timeout=180000); await pg.evaluate("()=>{if(T.lens)T.lens.draw=()=>{}}"); return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); txt=lambda pg,s:pg.evaluate("s=>document.querySelector(s).innerText.replace(/\\s+/g,' ')",s); D='downhill.html?peer=9000'
        async def enter(q,code,name): await ck(q,'#mpo'); await q.evaluate("a=>{document.querySelector('#code').value=a[0];document.querySelector('#nick').value=a[1]}",[code,name]); await ck(q,'#jn')
        async def room(): H=await page(0,D); await ck(H,'#mpo'); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=30000); return H,await H.inner_text('#rcode')
        # two people, no computers
        H,code=await room(); await ck(H,'#bots'); await asyncio.sleep(.3); print('alone without computers:',await txt(H,'#mgo'),'| can start',await H.evaluate("()=>!document.querySelector('#mgo').disabled")); q=await page(1,D); await enter(q,'12','x'); print('two digits:',await txt(q,'#mpe')); await enter(q,'0123','x'); await q.wait_for_function("document.querySelector('#mpe').textContent",timeout=30000); print('no such room:',await txt(q,'#mpe')); await enter(q,code,'<b>친구'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); await asyncio.sleep(.5); print('seats',await txt(H,'#seats')); await ck(H,'#mgo'); await asyncio.sleep(8); print('two riders:',[await x.evaluate("()=>[T.race.balls.length,T.race.t.toFixed(2),T.names(),document.querySelector('#rn').textContent,T.marbles.mesh.count]") for x in (H,q)])
        # the host closes the page
        await H.close(); await asyncio.sleep(3); print('host closed the page, guest:',await txt(q,'#say'),await q.evaluate("()=>[T.page,!!T.MP.net]")); await ck(q,'#back'); await asyncio.sleep(.5); print('guest pressed back:',await q.evaluate("()=>[T.page,!document.querySelector('#mpin').hidden]")); await q.close()
        # numbers of the other game
        q=await page(2,'plinko-3d.html?peer=9000',"window.T&&document.querySelector('#load.off')&&1"); await ck(q,'#mpo'); await q.evaluate("()=>{document.querySelector('#code').value='4321';document.querySelector('#nick').value='손님'}"); await ck(q,'#jn'); await q.wait_for_url('**/downhill.html**',timeout=20000); print('4 digits in the space game ->',q.url); await q.wait_for_function("document.querySelector('#mpe')?.textContent",timeout=60000); print('   there:',await txt(q,'#mpe'),'| name kept',await q.evaluate("()=>document.querySelector('#nick').value")); await q.close()
        q=await page(3,D); await enter(q,'54321','손님'); await q.wait_for_url('**/plinko-3d.html**',timeout=20000); print('5 digits on the mountain ->',q.url); await q.close()
        q=await page(4,'plinko-3d.html?room=4321',"location.pathname.includes('downhill')&&window.T&&1"); print('link with 4 digits to the space game ->',q.url); await q.close()
        # eight and a ninth
        H,code=await room(); P=[H]
        for i in range(1,8): q=await page(10+i,D); await enter(q,code,f'친구{i}'); await q.wait_for_selector('#mprm:not([hidden])',timeout=60000); P.append(q)
        q=await page(20,D); await enter(q,code,'아홉째'); await q.wait_for_function("document.querySelector('#mpe').textContent",timeout=60000); print('ninth person:',await txt(q,'#mpe')); await q.close()
        print('seats',await txt(H,'#seats')); await ck(H,'#mgo'); await asyncio.sleep(16); S=await asyncio.gather(*[x.evaluate("()=>[T.race.t,((performance.now()+T.MP.off-T.MP.at)/1000)-T.race.t,T.race.balls.map(b=>Math.round(b.s)),T.MP.stat.got]") for x in P]); print('eight phones: time',[round(s[0],2) for s in S],'behind the clock by',[round(s[1],3) for s in S]); print('  the first marble on each',[s[2][0] for s in S],'packets',[s[3] for s in S])
        # one phone falls asleep (no pictures, no timers), then wakes up
        await P[3].evaluate("()=>{const t=performance.now();while(performance.now()-t<4500);}"); m=await H.evaluate("()=>[T.race.balls[3].net,T.race.balls[3].away??false]"); await asyncio.sleep(2); print('phone 3 stood still for 4.5 s: host has',m,'later',await H.evaluate("()=>[T.race.balls[3].net,T.race.balls[3].away??false]"),'phone 3 behind by',await P[3].evaluate("()=>((performance.now()+T.MP.off-T.MP.at)/1000-T.race.t).toFixed(3)"))
        print('problems',bad); await b.close()
asyncio.run(main())
