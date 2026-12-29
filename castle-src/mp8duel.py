# eight linked pages without pictures in a duel: mp8duel.py people LAG level [bots]
import asyncio, json, time, sys, subprocess
from playwright.async_api import async_playwright
subprocess.run('node_modules/.bin/esbuild src/mini.js --bundle --format=esm --target=es2022 --outfile=out/castle/mini.js --log-level=warning && sed "s#./castle/game.js?v=[0-9]*#./castle/mini.js#" page.html > out/mini.html',shell=True,cwd='/home/claude/world',check=True)
K=int(sys.argv[1]); LAG=json.loads(sys.argv[2]); LEVEL=int(sys.argv[3]); BOTS=len(sys.argv)>4; U="http://localhost:8794/mini.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"]); P=[]
        async def page(i):
            c=await b.new_context(viewport={"width":200,"height":400}); g=await c.new_page(); g.on("pageerror",lambda e:bad.append(f'{i}: '+str(e)[:300])); await g.goto(U); await g.wait_for_selector('#load.off',state='attached',timeout=60000); await g.evaluate("([L,l])=>{globalThis.LAG=L;T.level=l;T.skill=.35+.3*Math.random()}",[LAG,LEVEL]); return g
        ck=lambda g,s:g.evaluate("s=>document.querySelector(s).click()",s); H=await page(0); await ck(H,'#vs'); await H.evaluate("()=>{document.querySelector('#nick').value='친구0'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); P=[H]
        for i in range(1,K): g=await page(i); await ck(g,'#mpo'); await g.evaluate("([n,c])=>{document.querySelector('#nick').value=n;document.querySelector('#code').value=c}",[f'친구{i}',code]); await ck(g,'#jn'); await g.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(g)
        if BOTS: await ck(H,'#bots')
        await asyncio.sleep(1.5); print('quick lines',[await g.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping)]") for g in P[1:]]); await ck(H,'#mgo'); await asyncio.sleep(3)
        st="()=>{const D=T.duel;return {t:+T.game.t.toFixed(1),over:D?.over,F:D?.F.map(f=>[f.id,Math.round(f.hp*100),f.alive?1:0,f.place,f.sent,f.got]),stat:D?.stat,heard:D?.F.map(f=>f.ghost?+(performance.now()/1000-f.ghost.heard).toFixed(2):null),off:D?+(D.time?.()??0).toFixed(2):0,cost:Math.round(T.cost),h:T.heard}}"; t0=time.time(); G=[]; k=0
        while time.time()-t0<340:
            await asyncio.sleep(2); S=await asyncio.gather(*[q.evaluate(st) for q in P]); k+=1
            for s in S: G+=[h for j,h in enumerate(s['heard'] or []) if h is not None and s['F'][j][2] and s['t']>4]
            if k%15==0: print(f"{time.time()-t0:.0f} s",'t',[s['t'] for s in S],'castles on the host',[f[1] for f in S[0]['F']],'reckoning',[s['cost'] for s in S],flush=True)
            if all(s['over'] for s in S): break
        await asyncio.sleep(3); S=await asyncio.gather(*[q.evaluate(st) for q in P]); G.sort(); print('small pictures: how old, middle %.2f s, 95 of 100 %.2f s'%(G[len(G)//2],G[int(len(G)*.95)]))
        for n,k in (('places',3),('sent',4),('got',5)): A=[[f[k] for f in s['F']] for s in S]; print(n,A[0],'the same everywhere:',all(a==A[0] for a in A))
        print('t',[s['t'] for s in S],'bytes a second to a guest',round(S[1]['stat']['bytes']/max(1,S[1]['t'])),'heard',S[1]['h']); await b.close(); print('errors:',bad[:6])
asyncio.run(main())
