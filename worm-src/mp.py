# real pages, really linked (WebRTC): python3 mp.py [people] [LAG as json]
import asyncio, sys, json, time
from playwright.async_api import async_playwright
K=int(sys.argv[1]) if len(sys.argv)>1 else 3; LAG=sys.argv[2] if len(sys.argv)>2 else 'null'; U="http://localhost:8791/worm.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"])
        async def page(i,u=U):
            c=await b.new_context(viewport={"width":180,"height":390},device_scale_factor=.5,permissions=["clipboard-read","clipboard-write"]); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); pg.on("console",lambda m:bad.append(f'page {i}: {m.type} {m.text[:200]}') if m.type in('error','warning') and 'GPU stall' not in m.text and '404' not in m.text else None)
            await pg.goto(u,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=150000); await pg.evaluate("L=>{T.S.draw=()=>{};T.S.pose=(p=>(...a)=>p(...a))(T.S.pose);globalThis.LAG=L;setInterval(()=>{ if(T.page==='play') T.game.w[T.game.me].idle=99; },30)}",json.loads(LAG)); return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); txt=lambda pg,s:pg.evaluate("s=>document.querySelector(s).innerText.replace(/\\s+/g,' ')",s)
        H=await page(0); await ck(H,'#mpo'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); await ck(H,'#inv'); await asyncio.sleep(.4); link=(await H.evaluate("()=>navigator.clipboard.readText()")).split('\n'); print('invite:',link); P=[H]
        for i in range(1,K):
            q=await page(i,link[-1]+'&peer=9000' if i==1 else U)
            if i>1: await ck(q,'#mpo'); await q.evaluate("c=>{document.querySelector('#code').value=c}",code)
            else: print('link opens with',await q.evaluate("()=>[document.querySelector('#code').value,!document.querySelector('#mpin').hidden]"))
            await q.evaluate("n=>{document.querySelector('#nick').value=n}",['','친구','초대','초대'][min(i,3)]); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(q)
        await asyncio.sleep(1.5); print('seats:',await txt(H,'#seats'),'| guest button:',await txt(P[1],'#mgo')); print('quick line',[await q.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping*10)/10]") for q in P[1:]])
        await ck(H,'#mgo'); await asyncio.sleep(2); print('countdown',[await txt(q,'#cd') for q in P])
        st="()=>{const g=T.game;return {t:g.t,me:g.me,w:g.w.map(w=>[w.x,w.z,Math.sin(w.h)*w.v,-Math.cos(w.h)*w.v,w.net,w.alive,w.deaths]),sum:g.land.sum(),n:[...g.land.count].slice(1,9),names:T.names,stat:T.MP.stat,done:g.done,page:T.page,orbs:g.orbs.map(o=>o.on?1:0).join(''),star:g.starNo}}"; t0=time.time(); seen=[]; same=0; looks=0
        while time.time()-t0<215:
            await asyncio.sleep(1.5); S=await asyncio.gather(*[q.evaluate(st) for q in P])
            if S[0]['done']: break
            looks+=1; same+=len(set(s['sum'] for s in S))==1
            for k in range(len(S[0]['w'])):
                m=k if k<K else 0; z=S[m]['w'][k]
                if S[m]['t']<1 or not z[5]: continue
                for j,s in enumerate(S):
                    if j==m or not s['w'][k][5] or s['w'][k][6]!=z[6]: continue
                    w=s['w'][k]; dt=S[m]['t']-s['t']; seen.append(((w[0]+w[2]*dt-z[0])**2+(w[1]+w[3]*dt-z[1])**2)**.5)
        seen.sort(); print('places on the other phones: middle off by %.2f m, 95 of 100 %.2f m (%d looks; a worm goes 1.6 m in a tenth of a second) | the same land at once in %d of %d looks'%(seen[len(seen)//2],seen[int(len(seen)*.95)],len(seen),same,looks))
        await asyncio.sleep(4); S=await asyncio.gather(*[q.evaluate(st) for q in P]); print('at the end: the same land',len(set(s['sum'] for s in S))==1,'| the same grains',len(set(s['orbs'] for s in S))==1,'| broken',[sum(w[6] for w in s['w']) for s in S],'| stars',[s['star'] for s in S],'| packets',S[0]['stat'],S[1]['stat'])
        res=[await q.evaluate("()=>[...document.querySelectorAll('#list li')].map(l=>l.innerText.replace(/\\s+/g,' ')).join(' / ')") for q in P]; print('result on the host:',res[0]); 
        for i,q in enumerate(P[1:]): print(f'  phone {i+1} same:',res[i+1].replace(' (나)','')==res[0].replace(' (나)',''),'|',await txt(q,'#et'),'| buttons',await txt(q,'#home'),'·',await txt(q,'#again'))
        print('  host buttons',await txt(H,'#home'),'·',await txt(H,'#again')); await ck(H,'#again'); await asyncio.sleep(12); S=await asyncio.gather(*[q.evaluate(st) for q in P]); print('second game t',[round(s['t'],2) for s in S],'same land',len(set(s['sum'] for s in S))==1)
        if K>2: # one leaves on the way
            L=P.pop(); await ck(L,'#back'); await asyncio.sleep(.3); print('leaving asks:',await txt(L,'#say')); await ck(L,'#back'); await asyncio.sleep(1.5); print('left phone shows',await L.evaluate("()=>[T.page,!document.querySelector('#mpin').hidden]"),'| host says',await txt(H,'#say'),'| its worm goes on',await H.evaluate(f"()=>{{const b=T.game.w[{K-1}];return [b.net,b.gone,Math.round(b.v)]}}")); 
        await asyncio.sleep(3); a=await P[1].evaluate(st); await H.close(); await asyncio.sleep(14); z=await P[1].evaluate(st); print('host gone: phone 1 went on from',round(a['t']),'to',round(z['t']),'s; others steered here',[not b[4] for b in z['w']],'| says',await txt(P[1],'#say'),'| net',await P[1].evaluate("()=>!!T.MP.net"),'| land goes on',a['sum']!=z['sum'])
        print('problems',bad); await b.close()
asyncio.run(main())
