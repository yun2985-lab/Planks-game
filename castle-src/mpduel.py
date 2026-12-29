# a duel between really linked pages (WebRTC): mpduel.py people LAG(json) level [bots] ; what everybody saw is compared
import asyncio, sys, json, time
from playwright.async_api import async_playwright
K=int(sys.argv[1]); LAG=sys.argv[2]; LEVEL=int(sys.argv[3]); BOTS=len(sys.argv)>4; U="http://localhost:8794/castle.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"])
        async def page(i):
            c=await b.new_context(viewport={"width":180,"height":390},device_scale_factor=.5); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); pg.on("console",lambda m:bad.append(f'page {i}: {m.type} {m.text[:200]}') if m.type in('error','warning') and 'GPU stall' not in m.text and '404' not in m.text else None)
            await pg.goto(U,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=150000); await pg.evaluate("L=>{T.S.draw=()=>{};T.S.mini=()=>{};T.S.cards=()=>{};globalThis.LAG=L;T.skill=.55+.15*Math.random();T.log=[];setInterval(()=>{if(T.game&&T.duel&&T.game.nextB>600)T.game.nextB=45},500);setInterval(()=>{T.auto(T.skill);const s=document.querySelector('#say').innerText.replace(/\\n+/g,' / ');if(s&&s!==T.log.at(-1)?.[1])T.log.push([+T.game.t.toFixed(1),s])},60)}",json.loads(LAG)); return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); txt=lambda pg,s:pg.evaluate("s=>document.querySelector(s).innerText.replace(/\\s+/g,' ')",s); P=[]
        H=await page(0); await H.evaluate(f"T.level={LEVEL}"); await ck(H,'#vs'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); P=[H]
        for i in range(1,K):
            q=await page(i); await ck(q,'#mpo'); await q.evaluate("([c,n])=>{document.querySelector('#code').value=c;document.querySelector('#nick').value=n}",[code,f'친구{i}']); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(q)
        if BOTS: await ck(H,'#bots')
        await asyncio.sleep(1.2); print('chosen',await P[-1].evaluate("()=>[...document.querySelectorAll('#modes button')].map(e=>e.className)"),'quick',[await q.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping)]") for q in P[1:]]); await ck(H,'#mgo'); await asyncio.sleep(2)
        st="()=>{const D=T.duel;return {t:+T.game.t.toFixed(1),n:T.game.n,over:D?.over,F:D?.F.map(f=>[f.id,Math.round(f.hp*100),f.alive?1:0,f.place,f.sent,f.got]),stat:D?.stat,heard:D?.F.map(f=>f.ghost?+(performance.now()/1000-f.ghost.heard).toFixed(2):null),off:D?+(D.time()-T.game.t).toFixed(2):0,watch:T.watch,cls:document.body.className}}"; t0=time.time(); k=0; errs=[]; gaps=[]
        while time.time()-t0<520:
            await asyncio.sleep(2); S=await asyncio.gather(*[q.evaluate(st) for q in P]); k+=1
            for i,s in enumerate(S):
                for j,h in enumerate(s['heard'] or []):
                    if h is not None and s['F'][j][2] and s['t']>4: gaps.append(h)
                for j,f in enumerate(s['F']):
                    if j<K and f[2] and S[j]['F'][j][2] and not s['over'] and s['t']>4: errs.append(abs(f[1]-S[j]['F'][j][1]) if j!=i else 0)
            if k%15==0: print(f"{time.time()-t0:.0f} s, t {S[0]['t']}",[' '.join(f"{f[1]}{'' if f[2] else '#'+str(f[3])}" for f in s['F']) for s in S],'behind the clock',[s['off'] for s in S],flush=True)
            if all(s['over'] for s in S): break
        await asyncio.sleep(7); S=await asyncio.gather(*[q.evaluate(st) for q in P]); gaps.sort(); errs.sort(); print('small pictures: how old, middle %.2f s, 95 of 100 %.2f s; castle in per cent off by %s (middle), %s (95 of 100)'%(gaps[len(gaps)//2],gaps[int(len(gaps)*.95)],errs[len(errs)//2],errs[int(len(errs)*.95)]))
        for i,s in enumerate(S): print(f'phone {i}: over {s["over"]} places',[f[3] for f in s['F']],'sent',[f[4] for f in s['F']],'got',[f[5] for f in s['F']],'watch',s['watch'],s['cls'],'stat',s['stat'])
        for q in P: print('  ',await txt(q,'#et'),'|',await txt(q,'#es'),'|',await txt(q,'#list'),'|',await txt(q,'#home'),await txt(q,'#again'))
        print('said on the last phone:',' ## '.join(f'{a} {s}' for a,s in await P[-1].evaluate('T.log'))[:1800])
        await ck(H,'#again'); await asyncio.sleep(9); S=await asyncio.gather(*[q.evaluate(st) for q in P]); print('once more: t',[s['t'] for s in S],[s['cls'] for s in S],'alive',[sum(f[2] for f in s['F']) for s in S])
        if K>2: L=P.pop(); await ck(L,'#back'); await asyncio.sleep(.3); await ck(L,'#back'); await asyncio.sleep(1.5); print('one leaves: others see',[ (await q.evaluate(st))['F'][K-1] for q in P],await txt(P[1],'#say'),'| the one:',await L.evaluate("()=>[T.page,!!T.duel,document.body.className]"))
        for q in P: await q.evaluate("()=>{T.log=[]}")
        await P[0].close(); await asyncio.sleep(18); q=P[1]; print('host gone:',await q.evaluate(st),await txt(q,'#et'),'| log',await q.evaluate("T.log")); await ck(q,'#home'); await asyncio.sleep(.5); print('home:',await q.evaluate("()=>[T.page,!!T.duel,document.body.className,!document.querySelector('#mpin').hidden]")); await b.close(); print('errors:',bad[:8])
asyncio.run(main())
