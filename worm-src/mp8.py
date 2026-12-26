# eight linked pages without pictures: mp8.py people LAG
import asyncio, json, time, sys, subprocess
from playwright.async_api import async_playwright
subprocess.run('node_modules/.bin/esbuild src/mini.js --bundle --format=esm --target=es2022 --outfile=out/worm/mini.js --log-level=warning && sed "s#./worm/game.js?v=[0-9]*#./worm/mini.js#" page.html > out/mini.html',shell=True,cwd='/home/claude/worm',check=True)
K=int(sys.argv[1]); LAG=json.loads(sys.argv[2]); U="http://localhost:8791/mini.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"]); P=[]
        async def page(i):
            c=await b.new_context(viewport={"width":200,"height":400}); g=await c.new_page(); g.on("pageerror",lambda e:bad.append(f'{i}: '+str(e)[:300])); await g.goto(U); await g.wait_for_selector('#load.off',state='attached',timeout=60000); await g.evaluate("L=>{globalThis.LAG=L}",LAG); return g
        ck=lambda g,s:g.evaluate("s=>document.querySelector(s).click()",s)
        H=await page(0); await ck(H,'#mpo'); await H.evaluate("()=>{document.querySelector('#nick').value='친구0'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); P=[H]
        for i in range(1,K+1):
            g=await page(i); await ck(g,'#mpo'); await g.evaluate("([n,c])=>{document.querySelector('#nick').value=n;document.querySelector('#code').value=c}",[f'친구{i}',code]); await ck(g,'#jn')
            if i<8: await g.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(g)
            else: await asyncio.sleep(3); print('the ninth is told:',await g.inner_text('#mpe')); await g.close()
        await asyncio.sleep(1.5); print('quick lines',[await g.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping)]") for g in P[1:]]); await ck(H,'#mgo'); st="()=>{const g=T.game;return {t:g.t,w:g.w.map(w=>[w.x,w.z,Math.sin(w.h)*w.v,-Math.cos(w.h)*w.v,w.alive,w.deaths]),done:g.done,sum:g.land.sum()}}"; t0=time.time(); D=[]; same=looks=0
        while time.time()-t0<215:
            await asyncio.sleep(1.2); S=await asyncio.gather(*[g.evaluate(st) for g in P])
            if S[0]['done']: break
            looks+=1; same+=len(set(s['sum'] for s in S))==1
            for k in range(8):
                m=k if k<len(P) else 0; z=S[m]['w'][k]
                if S[m]['t']<1 or not z[4]: continue
                for j,s in enumerate(S):
                    w=s['w'][k]
                    if j!=m and w[4] and w[5]==z[5]: dt=S[m]['t']-s['t']; D.append(((w[0]+w[2]*dt-z[0])**2+(w[1]+w[3]*dt-z[1])**2)**.5)
        await asyncio.sleep(3); D.sort(); print('places: middle off by %.2f m, 95 of 100 %.2f m (%d looks) | same land at once in %d of %d looks'%(D[len(D)//2],D[int(len(D)*.95)],len(D),same,looks)); R=[await g.evaluate("()=>T.game.order.map(w=>T.names[w.id]+' '+(T.game.land.share(w.id)*100).toFixed(1)).join(', ')+' #'+T.game.land.sum()") for g in P]; print(R[0]); print('same on all phones:',len(set(R))==1,'| packets',await H.evaluate("T.MP.stat"),'| problems',bad); await b.close()
asyncio.run(main())
