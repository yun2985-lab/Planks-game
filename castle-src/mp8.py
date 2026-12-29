# eight linked pages without pictures: mp8.py people LAG [short: only host gone]
import asyncio, json, time, sys, subprocess
from playwright.async_api import async_playwright
subprocess.run('node_modules/.bin/esbuild src/mini.js --bundle --format=esm --target=es2022 --outfile=out/castle/mini.js --log-level=warning && sed "s#./castle/game.js?v=[0-9]*#./castle/mini.js#" page.html > out/mini.html',shell=True,cwd='/home/claude/world',check=True)
K=int(sys.argv[1]); LAG=json.loads(sys.argv[2]); SHORT=len(sys.argv)>3; U="http://localhost:8794/mini.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"]); P=[]
        async def page(i):
            c=await b.new_context(viewport={"width":200,"height":400}); g=await c.new_page(); g.on("pageerror",lambda e:bad.append(f'{i}: '+str(e)[:300])); await g.goto(U); await g.wait_for_selector('#load.off',state='attached',timeout=60000); await g.evaluate("L=>{globalThis.LAG=L}",LAG); return g
        ck=lambda g,s:g.evaluate("s=>document.querySelector(s).click()",s)
        H=await page(0); await ck(H,'#co'); await H.evaluate("()=>{document.querySelector('#nick').value='친구0'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); P=[H]
        for i in range(1,K+(0 if SHORT else 1)):
            g=await page(i); await ck(g,'#mpo'); await g.evaluate("([n,c])=>{document.querySelector('#nick').value=n;document.querySelector('#code').value=c}",[f'친구{i}',code]); await ck(g,'#jn')
            if i<8: await g.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(g)
            else: await asyncio.sleep(3); print('the ninth is told:',await g.inner_text('#mpe')); await g.close()
        await asyncio.sleep(1.5); print('quick lines',[await g.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping)]") for g in P[1:]]); await ck(H,'#modes button:nth-child(2)'); await asyncio.sleep(.3); await ck(H,'#mgo')
        for q in P: await q.evaluate("()=>{const m=T.sums=new Map(), s=T.MP.stepped; T.MP.stepped=()=>{s(); const g=T.game; if(g.n%90===0) m.set(g.n,g.sum()); }}")
        st="()=>{const g=T.game;return {n:g.n,t:g.t,hp:g.hp,done:g.done,won:g.won,stat:T.MP.stat,cost:T.cost,up:g.upTo===Infinity?'inf':g.upTo,built:g.p.map(p=>Math.round(p.built*1000)),said:T.said}}"; t0=time.time(); D=[]
        if SHORT:
            await asyncio.sleep(9); await P[0].close(); await asyncio.sleep(15); a=await P[1].evaluate(st); await asyncio.sleep(3); c=await P[1].evaluate(st); print('host gone:',a['said'].replace('\n',' '),'| time goes on',round(a['t'],1),'->',round(c['t'],1),c['up'],'| others go on',[y-x for x,y in zip(a['built'],c['built'])][:K]); await b.close(); print('errors:',bad[:6]); return
        while time.time()-t0<230:
            await asyncio.sleep(1.2); S=await asyncio.gather(*[g.evaluate(st) for g in P])
            if S[0]['done']: break
            D+=[S[0]['n']-s['n'] for s in S[1:]]
        await asyncio.sleep(4); D.sort(); S=await asyncio.gather(*[g.evaluate(st) for g in P]); print('guests behind the host: middle %d ms, 95 of 100 %d ms (%d looks)'%(D[len(D)//2]/90*1000,D[int(len(D)*.95)]/90*1000,len(D))); M=[dict(map(tuple,await g.evaluate("()=>[...T.sums]"))) for g in P]
        bads=[k for k,v in M[1].items() if k in M[0] and M[0][k]!=v]; print('first differences at steps',bads[:40],'last',bads[-3:],'guests among themselves',' '.join('%d/%d'%(sum(M[1].get(k)==v for k,v in m.items() if k in M[1]),sum(k in M[1] for k in m)) for m in M[2:])); print('checks heard by the host',await H.evaluate("()=>T.MP.stat.heard??0")); print('the same sea and sand:',' '.join('%d/%d'%(sum(M[0].get(k)==v for k,v in m.items() if k in M[0]),sum(k in M[0] for k in m)) for m in M[1:])); print('game time',[round(s['t']) for s in S],'castle',[round(s['hp']*100,1) for s in S],'won',S[0]['won'],'| built',S[0]['built'],'| host',S[0]['stat'],'| guest',S[1]['stat'],'| reckoning ms per second of play',[round(s['cost']) for s in S]); await b.close(); print('errors:',bad[:6])
asyncio.run(main())
