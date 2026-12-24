# W H DPR then "js|name" (js runs in the page, then a few frames are drawn)
import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    W,H,D=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3])
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); pg=await b.new_page(viewport={"width":W,"height":H},device_scale_factor=D)
        pg.on("console",lambda m:print("LOG",m.text[:1800]) if m.type in("error","warning") and "GPU stall" not in m.text else None); pg.on("pageerror",lambda e:print("ERR",str(e)[:900],(e.stack or '')[:600]))
        await pg.goto("http://localhost:8773/rally.html?test=1"); await pg.wait_for_function("window.T",timeout=120000)
        for a in sys.argv[4:]:
            js,n=a.rsplit("|",1); r=await pg.evaluate("()=>{const r=(()=>{"+js+"})(); return r??null}"); await pg.screenshot(path=f"/tmp/p_{n}.jpg",type="jpeg",quality=92,timeout=180000); print(n,r)
        await b.close()
asyncio.run(main())
