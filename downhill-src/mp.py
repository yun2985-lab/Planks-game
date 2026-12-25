# real pages, really linked (WebRTC): python3 mp.py [people] [LAG as json]
import asyncio, sys, json, time
from playwright.async_api import async_playwright
K=int(sys.argv[1]) if len(sys.argv)>1 else 3; LAG=sys.argv[2] if len(sys.argv)>2 else 'null'; U="http://localhost:8772/downhill.html?peer=9000"; bad=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"])
        async def page(i,u=U):
            c=await b.new_context(viewport={"width":180,"height":390},device_scale_factor=.5,permissions=["clipboard-read","clipboard-write"]); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); pg.on("console",lambda m:bad.append(f'page {i}: {m.type} {m.text[:200]}') if m.type in('error','warning') and 'GPU stall' not in m.text else None)
            await pg.goto(u,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=120000); await pg.evaluate("L=>{T.lens.draw=()=>{};globalThis.LAG=L}",json.loads(LAG)); return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); txt=lambda pg,s:pg.evaluate("s=>document.querySelector(s).innerText.replace(/\\s+/g,' ')",s)
        H=await page(0); await ck(H,'#mpo'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); await ck(H,'#inv'); await asyncio.sleep(.4); link=(await H.evaluate("()=>navigator.clipboard.readText()")).split('\n'); print('invite:',link); P=[H]
        for i in range(1,K):
            q=await page(i,link[-1]+'&peer=9000' if i==1 else U)
            if i>1: await ck(q,'#mpo'); await q.evaluate("c=>{document.querySelector('#code').value=c}",code)
            else: print('link opens with',await q.evaluate("()=>[document.querySelector('#code').value,!document.querySelector('#mpin').hidden]"))
            await q.evaluate("n=>{document.querySelector('#nick').value=n}",['','친구','초대','초대'][min(i,3)]); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(q)
        await asyncio.sleep(1.5); print('seats:',await txt(H,'#seats'),'| guest button:',await txt(P[1],'#mgo')); print('quick line',[await q.evaluate("()=>[T.MP.net.quick,Math.round(T.MP.net.ping*10)/10]") for q in P[1:]])
        await ck(H,'#mgo'); await asyncio.sleep(2); print('countdown',[await txt(q,'#cd') for q in P])
        st="()=>{const n=performance.now(),R=T.race;return {n:n+T.MP.off-T.MP.at,t:R.t,me:R.me,b:R.balls.map(b=>[b.x+b.ex,b.s+b.es,b.vx,b.vs,b.net,b.fin,b.y]),names:T.names(),stat:T.MP.stat,page:T.page}}"
        # somebody steers a little on every phone and uses the booster
        for i,q in enumerate(P): await q.evaluate("i=>{T.bot=setInterval(()=>{const r=T.race,b=r.balls[r.me];if(T.page!=='race')return;T.hand.steer=Math.max(-1,Math.min(1,r.pilot(b,0)*.9+.3*Math.sin(r.t*1.3+i)));if(b.stock>1&&Math.random()<.03)T.hand.boost=true;if(b.item&&Math.random()<.05)T.hand.item=true;for(const e of r.events)0},40);T.hits=[];const s=T.race.constructor.prototype,o=s.act;if(!s.tap){s.tap=1;s.send=function(m){this.out.push(m);T.words=(T.words??0)+1;o.call(this,m)};s.act=function(m){T.heard=(T.heard??0)+1;if(m.k==='hit')T.hits.push(m.n+':'+m.to+':'+m.ok);o.call(this,m)}}}",i)
        t0=time.time(); worst=0; seen=[]
        while time.time()-t0<190:
            await asyncio.sleep(1.5); S=await asyncio.gather(*[q.evaluate(st) for q in P])
            if all(b[5] for b in S[0]['b']): break
            for k in range(len(S[0]['b'])):
                m=k if k<K else 0; z=S[m]['b'][k]
                if z[5] or S[m]['t']<1: continue
                for j,s in enumerate(S):
                    if j==m: continue
                    w=s['b'][k]; dt=S[m]['t']-s['t']; seen.append(((w[0]+w[2]*dt-z[0])**2+(w[1]+w[3]*dt-z[1])**2)**.5)
        seen.sort(); print('places on the other phones: middle off by %.2f m, 95 of 100 %.2f m, worst %.1f m (%d looks)'%(seen[len(seen)//2],seen[int(len(seen)*.95)],seen[-1],len(seen)))
        await asyncio.sleep(3.5); res=[await q.evaluate("()=>[...document.querySelectorAll('#list li')].map(l=>l.innerText.replace(/\\s+/g,' ')).join(' / ')") for q in P]; print('result on the host:',res[0]); 
        for i,q in enumerate(P[1:]): print(f'  phone {i+1} same:',res[i+1].replace(' (나)','')==res[0].replace(' (나)',''),'|',await txt(q,'#et'),'| buttons',await txt(q,'#home'),'·',await txt(q,'#again'))
        H_=[await q.evaluate("()=>[T.words??0,T.heard??0,T.hits.length]") for q in P]; print('  sent, heard, ends heard on each phone:',H_)
        Z=[await q.evaluate("()=>[T.race.balls.map(b=>+b.wear.toFixed(3)),JSON.stringify(T.scar())]") for q in P]; print('  broken on the host',Z[0][0],'| the same on every phone:',all(z[0]==Z[0][0] for z in Z),'| the same splinters:',all(z[1]==Z[0][1] for z in Z))
        print('  host buttons',await txt(H,'#home'),'·',await txt(H,'#again'),'| packets',S[0]['stat'],S[1]['stat'])
        await ck(H,'#again'); await asyncio.sleep(9); S=await asyncio.gather(*[q.evaluate(st) for q in P]); print('second race t',[round(s['t'],2) for s in S],'clock',[round(s['n']/1000,2) for s in S])
        if K>2: # one leaves on the way
            L=P.pop(); await ck(L,'#back'); await asyncio.sleep(.3); print('leaving asks:',await txt(L,'#say')); await ck(L,'#back'); await asyncio.sleep(1.5); print('left phone shows',await L.evaluate("()=>[T.page,!document.querySelector('#mpin').hidden]"),'| host says',await txt(H,'#say'),'| its marble goes on',await H.evaluate(f"()=>{{const b=T.race.balls[{K-1}];return [b.net,b.gone,Math.round(b.vs)]}}")); 
        await asyncio.sleep(2); a=await P[1].evaluate(st); await H.close(); await asyncio.sleep(14); z=await P[1].evaluate(st); print('host gone: phone 1 went on from',round(a['b'][1][1]),'to',round(z['b'][1][1]),'m; others steered here',[b[4] for b in z['b']],'| says',await txt(P[1],'#say'),'| net',await P[1].evaluate("()=>!!T.MP.net"))
        print('problems',bad); await b.close()
asyncio.run(main())
