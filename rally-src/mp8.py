# eight linked pages without pictures
import asyncio, json, time, sys
from playwright.async_api import async_playwright
K=int(sys.argv[1]); LAG=json.loads(sys.argv[2]); U="http://localhost:8773/mini.html?peer=9000"; bad=[]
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
        await asyncio.sleep(1.5); print('quick lines',[await g.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping)]") for g in P[1:]]); await ck(H,'#mgo'); st="()=>{const n=performance.now(),R=T.race;return {t:R.t+(T.MP.time(n)-R.t),b:R.cars.map(b=>[b.x+b.ex,b.z+b.ez,Math.sin(b.c)*b.v*1.7,-Math.cos(b.c)*b.v*1.7,b.fin]),rt:R.t}}"; t0=time.time(); D=[]
        while time.time()-t0<140:
            await asyncio.sleep(1.2); S=await asyncio.gather(*[g.evaluate(st) for g in P])
            if all(b[4] for b in S[0]['b']): break
            for k in range(8):
                m=k if k<len(P) else 0; z=S[m]['b'][k]
                if z[4] or S[m]['rt']<1: continue
                for j,s in enumerate(S):
                    if j!=m: w=s['b'][k]; dt=S[m]['rt']-s['rt']; D.append(((w[0]+w[2]*dt-z[0])**2+(w[1]+w[3]*dt-z[1])**2)**.5)
        await asyncio.sleep(2.5); D.sort(); print('places: middle off by %.2f m, 95 of 100 %.2f m, worst %.1f m (%d looks)'%(D[len(D)//2],D[int(len(D)*.95)],D[-1],len(D))); R=[await g.evaluate("()=>T.race.order.map(b=>T.names()[b.id]+' '+b.fin.toFixed(1)).join(', ')") for g in P]; print(R[0]); print('same on all phones:',len(set(R))==1,'| problems',bad); await b.close()
asyncio.run(main())
