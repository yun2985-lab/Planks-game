# candidate pictures for the two cards, without any signs on the glass
import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        async def go(url,W,H,D,wait,steps,css=".race-ui,.lobby-ui,#lob,#load{display:none!important}"):
            pg=await b.new_page(viewport={"width":W,"height":H},device_scale_factor=D); pg.on("pageerror",lambda e:print("ERR",str(e)[:300])); await pg.goto(url); await pg.wait_for_function(wait,timeout=120000); await pg.add_style_tag(content=css)
            if 'plinko' in url: await pg.evaluate("()=>T.cosmos.late"); await pg.wait_for_timeout(800)
            for js,n in steps:
                r=await pg.evaluate("()=>{"+js+";T.shot();T.shot();T.shot()}"); await pg.screenshot(path=f"/tmp/c_{n}.png"); print(n)
            await pg.close()
        S="http://localhost:8772/plinko-3d.html?test=1"; M="http://localhost:8772/downhill.html?test=1"; which=sys.argv[1]
        if 'x' in which:
            await go(S,860,320,3,"window.T&&T.cosmos",[("T.view.y=16;T.run(6);T.setAuto(false);T.start();T.run(12)","x1")])
            await go(M,860,320,3,"window.T",[("T.scene.traverse(o=>{if(o.renderOrder===30)o.visible=false});T.start();T.find(r=>r.balls[0].s>300);T.run(.4)","x2"),("T.find(r=>r.balls[0].s>640)","x3"),("T.find(r=>r.balls[0].s>1440&&r.balls[0].air>.3)","x4")])
        if 's' in which:
            await go(S,860,320,1.5,"window.T&&T.cosmos",[("T.view.y=16;T.run(6)","s1"),("T.setAuto(false);T.start();T.run(12)","s2"),("T.run(9.5)","s3")])
            await go(S,390,844,1.5,"window.T&&T.cosmos",[("T.setAuto(false);T.start();T.run(8)","s4"),("T.run(8)","s5"),("T.run(8)","s6")])
        if 'm' in which: await go(M,860,320,1.5,"window.T",[("T.start();T.find(r=>r.balls[0].s>300);T.run(.4)","m1"),("T.find(r=>r.balls[0].s>640)","m2"),("T.find(r=>r.balls[0].s>1440&&r.balls[0].air>.3)","m3"),("T.find(r=>r.balls[0].s>2350)","m4")])
        await b.close()
asyncio.run(main())
