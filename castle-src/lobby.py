# start page, rooms: lobby.py out ; with the meeting server
import sys, asyncio
from playwright.async_api import async_playwright
import cv2, numpy as np
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist',"--disable-features=WebRtcHideLocalIpsWithMdns"]); I=[]
        async def page(w,h):
            c=await b.new_context(viewport={'width':w,'height':h}); g=await c.new_page(); g.on('pageerror',lambda e:print('!',str(e)[:500])); await g.goto('http://localhost:8791/castle.html?test=1&peer=9000'); await g.wait_for_function('window.T',timeout=150000); await asyncio.sleep(.5); return g
        async def shot(g,js='0'): await g.evaluate('()=>{'+js+'; T.draw(1/60); T.draw(1/60)}'); await g.screenshot(path='/tmp/w/lb.png'); I.append(cv2.imread('/tmp/w/lb.png'))
        ck=lambda g,s:g.evaluate("s=>document.querySelector(s).click()",s)
        A=await page(390,844); await shot(A); B=await page(360,640); await shot(B); C=await page(844,390); await shot(C)
        await ck(A,'#mpo'); await shot(A); await A.evaluate("()=>{document.querySelector('#nick').value='바다'}"); await ck(A,'#mk'); await A.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await A.inner_text('#rcode'); await shot(A)
        await ck(B,'#mpo'); await B.evaluate("c=>{document.querySelector('#nick').value='하늘';document.querySelector('#code').value=c}",code); await ck(B,'#jn'); await B.wait_for_selector('#mprm:not([hidden])',timeout=20000); await asyncio.sleep(.4); await shot(B); await ck(A,'#modes button:nth-child(2)'); await ck(A,'#bots'); await asyncio.sleep(.4); await shot(A); await shot(B); await ck(C,'#mpo'); await C.evaluate("c=>{document.querySelector('#nick').value='구름';document.querySelector('#code').value=c}",code); await ck(C,'#jn'); await C.wait_for_selector('#mprm:not([hidden])',timeout=20000); await asyncio.sleep(.4); await shot(C)
        print(await A.inner_text('#mgo'),'|',await B.inner_text('#mgo')); await b.close(); return I
I=asyncio.run(main()); H=max(i.shape[0] for i in I); R=[]; row=[]; w=0
for i in I:
    if w+i.shape[1]>1700: R.append(np.hstack(row)); row=[]; w=0
    row.append(np.vstack([i,np.full((H-i.shape[0],i.shape[1],3),255,np.uint8)])); w+=i.shape[1]
R.append(np.hstack(row)); W=max(r.shape[1] for r in R); cv2.imwrite(sys.argv[1],np.vstack([np.hstack([r,np.full((r.shape[0],W-r.shape[1],3),255,np.uint8)]) for r in R]),[1,88])
