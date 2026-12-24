# what a guest sees; its phone draws every picture (slowly here), the others do not draw
import asyncio
from playwright.async_api import async_playwright
U="http://localhost:8772/downhill.html?peer=9000"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--disable-features=WebRtcHideLocalIpsWithMdns"])
        async def page(W,H,D,draw):
            c=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=D,has_touch=True,is_mobile=True); pg=await c.new_page(); pg.on("pageerror",lambda e:print('ERR',str(e)[:300])); await pg.goto(U,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=120000)
            if not draw: await pg.evaluate("()=>{T.lens.draw=()=>{}}")
            return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s)
        H=await page(180,390,.5,False); await ck(H,'#mpo'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); L=[H]
        for n,a in (('친구',(180,390,.5,False)),('손님',(390,844,1,True))):
            q=await page(*a); await ck(q,'#mpo'); await q.wait_for_timeout(300)
            if n=='손님': await q.screenshot(path='/tmp/m_0.jpg',type='jpeg',quality=90)
            await q.evaluate("a=>{document.querySelector('#nick').value=a[0];document.querySelector('#code').value=a[1]}",[n,code]); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=60000); L.append(q)
        G=L[-1]; shot=lambda n:G.screenshot(path=f'/tmp/m_{n}.jpg',type='jpeg',quality=90); await asyncio.sleep(3); await shot(1)
        for i,q in enumerate(L): await q.evaluate("i=>{T.bot=setInterval(()=>{const r=T.race,b=r.balls[r.me];if(T.page!=='race')return;const t=r.balls[(r.me+1)%3],near=Math.abs(t.s-b.s)<90;T.hand.steer=Math.max(-1,Math.min(1,r.pilot(b,0)*.8+(near?(t.x-b.x)*.03:0)));if(b.stock>0&&b.s<r.top-12)T.hand.boost=true},40)}",i)
        await ck(H,'#mgo'); await asyncio.sleep(5.5); await shot(2); await asyncio.sleep(8); await shot(3); await asyncio.sleep(9); await shot(4); await asyncio.sleep(13); await shot(5); await asyncio.sleep(13); await shot(6)
        print('slow phone:',await G.evaluate("()=>[T.race.t.toFixed(2),((performance.now()+T.MP.off-T.MP.at)/1000).toFixed(2),T.MP.stat]"))
        await G.wait_for_function("T.race.balls.every(b=>b.fin)",timeout=150000); await asyncio.sleep(5); await shot(7); await b.close()
asyncio.run(main())
