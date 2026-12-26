# the real page with its own clock from the start page to the result and once more; the computer steers for me
import asyncio, time, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"]); c=await b.new_context(viewport={'width':200,'height':430},device_scale_factor=1); g=await c.new_page(); bad=[]; g.on("pageerror",lambda e:bad.append(str(e)[:300])); g.on("console",lambda m:bad.append(m.type+' '+m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text and '404' not in m.text else None)
        t=time.time(); await g.goto('http://localhost:8791/worm.html'); await g.wait_for_function("window.T&&document.querySelector('#load.off')",timeout=120000); print('ready after %.1f s'%(time.time()-t)); await asyncio.sleep(6); await g.evaluate("()=>{ let k=0; const D=T.S.draw; T.S.draw=(...a)=>{ if(k++%14===0) D(...a); }; }"); await g.click('#go'); await g.evaluate("()=>{ window.auto=setInterval(()=>{ const w=T.game.w[0]; if(T.page==='play') w.idle=99; },30); }"); t=time.time(); n=0
        while time.time()-t<560:
            await asyncio.sleep(5); s=await g.evaluate("()=>[+T.game.t.toFixed(1),+(T.game.land.share(0)*100).toFixed(1),T.game.w[0].deaths,T.game.w[0].kills,document.querySelector('#say').innerText.replace(/\\n/g,' '),+T.pr.toFixed(2),T.fine,T.S.dust.count,T.S.glow.sparks]"); n+=1
            if n%5==0: print('%.0f s'%(time.time()-t),s,flush=True)
            if await g.evaluate("!document.querySelector('#end').hidden"): break
        print('end after %.0f s:'%(time.time()-t),await g.inner_text('#et'),'|',(await g.inner_text('#list')).replace('\n',' ')); await g.screenshot(path='/tmp/w/real.png'); await g.click('#again'); await asyncio.sleep(8); print('again',await g.evaluate("[T.page,+T.game.t.toFixed(1)]")); await g.click('#back'); await asyncio.sleep(2); print('back',await g.evaluate("T.page")); print('errors',bad); await b.close()
asyncio.run(main())
