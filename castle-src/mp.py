# real pages, really linked (WebRTC): python3 mp.py [people] [LAG as json]
import os
import asyncio, sys, json, time
from playwright.async_api import async_playwright
K=int(sys.argv[1]) if len(sys.argv)>1 else 3; LAG=sys.argv[2] if len(sys.argv)>2 else 'null'; U="http://localhost:8794/castle.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"])
        async def page(i,u=U):
            c=await b.new_context(viewport={"width":180,"height":390},device_scale_factor=.5,permissions=["clipboard-read","clipboard-write"]); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); pg.on("console",lambda m:bad.append(f'page {i}: {m.type} {m.text[:200]}') if m.type in('error','warning') and 'GPU stall' not in m.text and '404' not in m.text else None)
            await pg.goto(u,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=150000); await pg.evaluate("L=>{T.S.draw=()=>{};globalThis.LAG=L;setInterval(()=>T.auto(.7),50)}",json.loads(LAG)); return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); txt=lambda pg,s:pg.evaluate("s=>document.querySelector(s).innerText.replace(/\\s+/g,' ')",s)
        H=await page(0); await ck(H,'#co'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); print('alone in the room: start is',await txt(H,'#mgo'),'| helpers ticked',await H.evaluate("()=>document.querySelector('#bots').checked")); await ck(H,'#inv'); await asyncio.sleep(.4); link=(await H.evaluate("()=>navigator.clipboard.readText()")).split('\n'); print('invite:',link); P=[H]
        for i in range(1,K):
            q=await page(i,link[-1]+'&peer=9000' if i==1 else U)
            if i>1: await ck(q,'#mpo'); await q.evaluate("c=>{document.querySelector('#code').value=c}",code)
            else: print('link opens with',await q.evaluate("()=>[document.querySelector('#code').value,!document.querySelector('#mpin').hidden]"))
            await q.evaluate("n=>{document.querySelector('#nick').value=n}",['','친구','초대','초대'][min(i,3)]); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(q)
        await asyncio.sleep(1.5); print('seats:',await txt(H,'#seats'),'| guest button:',await txt(P[1],'#mgo')); print('quick line',[await q.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping*10)/10]") for q in P[1:]])
        await ck(H,'#modes button:nth-child(2)'); await asyncio.sleep(.3); await ck(H,'#mgo'); await asyncio.sleep(2); print('countdown',[await txt(q,'#cd') for q in P]); await H.evaluate("()=>{T.log=[]}")
        if os.environ.get('LAND'): # everybody wins land, builds on it calls waves and sends some
            for q in P: await q.evaluate('''()=>{ let k=T.game.me; setInterval(()=>{ const g=T.game; if(T.page!=='play'||g.done) return; const p=g.p[g.me]; if(!p) return; k++; if(k%3===0){ const s=[6,2,5,1][(k/3|0)%4], L=g.bridge(s); if(L&&L.length&&p.shells>3) T.order(L.slice(0,2).map(([q,r])=>({k:'dig',p:g.me,x:q,z:r}))); } else if(k%3===1&&p.shells>8){ const i=[8,0,4,1,2][k%5], t=T.free_(i); if(t) T.order({k:'put',p:g.me,i,x:t[0],z:t[1]}); } else { if(g.ahead()>3&&k%5===0) T.order({k:'early',p:g.me,x:0,z:0}); if(g.rivals[0]&&p.shells>12) T.order({k:'i',p:g.me,i:T.KIND_OF.surf,x:0,z:0,a:g.rivals[0].no}); } },900) }''')
        if os.environ.get('BEASTS'): # the great ones come early, on all phones alike
            for q in P: await q.evaluate("()=>{T.game.nextB=30}")
        for q in P: await q.evaluate("()=>{const m=new Map(), g=()=>T.game; T.sums=m; const s=T.MP.stepped; T.MP.stepped=()=>{s(); if(g().n%90===0) m.set(g().n,g().sum()); }}")
        st="()=>{const g=T.game;return {n:g.n,t:g.t,hp:g.hp,stat:T.MP.stat,done:g.done,won:g.won,page:T.page,built:g.p.map(p=>Math.round(p.built*1000)),up:g.upTo===Infinity?'inf':g.upTo}}"; t0=time.time(); lag=[]
        while time.time()-t0<float(os.environ.get('LONG','420')): # nothing ends a game but the fall of the castle
            await asyncio.sleep(1.5); S=await asyncio.gather(*[q.evaluate(st) for q in P])
            if S[0]['done']: break
            lag+= [S[0]['n']-s['n'] for s in S[1:]]
        print('land',[await q.evaluate("()=>{const g=T.game;return [g.land.length,g.yard.length,g.joined.join(),g.holds.join(),g.items.filter(q=>q.k==='mill').length,g.keen,g.rivals.map(R=>+R.hp.toFixed(4)).join()]}") for q in P]); m0=[await q.evaluate("()=>[...T.sums]") for q in P]
        if not S[0]['done']:
            for q in P: await q.evaluate("()=>{T.game.saved=1; T.game.reborn=1; for(const p of T.game.parts) if(p.w) p.hp=.004;}")
        lag.sort(); print('guests behind the host by',round(lag[len(lag)//2]/90*1000),'ms (middle),',round(lag[int(len(lag)*.95)]/90*1000),'ms (95 of 100); looks',len(lag))
        await asyncio.sleep(4.5); S=await asyncio.gather(*[q.evaluate(st) for q in P]); M=m0; A=dict(map(tuple,M[0]))
        for i,m in enumerate(M[1:]): c=[k for k,v in m if k in A]; print(f'phone {i+1}: the same sea and sand at',sum(A[k]==v for k,v in m if k in A),'of',len(c),'moments')
        print('castle at the end',[round(s['hp']*100,2) for s in S],'won',[s['won'] for s in S],'| built by each (litres)',S[0]['built'][:K],S[1]['built'][:K],'| packets',S[0]['stat'],S[1]['stat'])
        res=[await q.evaluate("()=>[...document.querySelectorAll('#list li')].map(l=>l.innerText.replace(/\\s+/g,' ')).join(' / ')") for q in P]; print('result on the host:',await txt(H,'#et'),'|',res[0])
        for i,q in enumerate(P[1:]): print(f'  phone {i+1} same:',res[i+1].replace(' (나)','')==res[0].replace(' (나)',''),'| buttons',await txt(q,'#home'),'·',await txt(q,'#again'))
        print('  host buttons',await txt(H,'#home'),'·',await txt(H,'#again')); await ck(H,'#again'); await asyncio.sleep(12); S=await asyncio.gather(*[q.evaluate(st) for q in P]); print('second game t',[round(s['t'],2) for s in S],'level',await H.evaluate("()=>T.game.level"),await P[1].evaluate("()=>T.game.level"))
        if K>2: # one leaves on the way
            L=P.pop(); await ck(L,'#back'); await asyncio.sleep(.3); print('leaving asks:',await txt(L,'#say')); await ck(L,'#back'); await asyncio.sleep(1.5); print('left phone shows',await L.evaluate("()=>[T.page,!document.querySelector('#mpin').hidden]"),'| host says',await txt(H,'#say')); a=await H.evaluate(f"()=>T.game.p[{K-1}].built"); await asyncio.sleep(6); print('  its shovel goes on by itself:',round((await H.evaluate(f"()=>T.game.p[{K-1}].built")-a)*1000),'litres more')
        M=[await q.evaluate("()=>[T.game.n,T.game.sum()]") for q in P]; await asyncio.sleep(.1); print('steps now',[m[0] for m in M]); await P[0].close(); await asyncio.sleep(16); q=P[1]; a=await q.evaluate(st); await asyncio.sleep(2); c=await q.evaluate(st); print('host gone: guest says',await txt(q,'#say'),'| its time goes on',round(a['t'],1),'->',round(c['t'],1),c['up'],'| page',c['page'],'| net',await q.evaluate("()=>T.MP.net===null")); await b.close(); print('errors:',bad[:6])
asyncio.run(main())
