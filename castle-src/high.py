# a finger that is not exact draws the same wall, then the same ditch, again and again on a phone: how high, how deep does it get? high.py W H error-in-pixels strokes [out.jpg]
import sys, asyncio, math, random
from playwright.async_api import async_playwright
W,H,ERR,N=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]); OUT=sys.argv[5] if len(sys.argv)>5 else None
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=1.25,has_touch=True,is_mobile=True); g=await c.new_page(); g.on("pageerror",lambda e:print("ERR",str(e)[:600])); E=g.evaluate; R=random.Random(7)
        await g.goto('http://localhost:8794/castle.html?test=1'); await g.wait_for_function("window.T",timeout=120000); await asyncio.sleep(.6); await E("()=>{ window.D0=T.S.draw; T.S.draw=()=>{}; window.SEED=5; T.start(); T.lesson=9; const g=T.game; g.crabs.length=g.spawn.length=0; for(const w of g.W) w.H=0; for(const w of g.K) w.H=0; T.run(1.5); }"); s=await c.new_cdp_session(g); I=[]
        async def t(k,P): await s.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':x,'y':y,'id':1} for x,y in P]})
        async def stroke(z0,back,mid=None):
            # where the finger should go: on what is to be seen there now; every stroke is a little off as a whole and trembles
            P=await E("([z,b])=>{ const L=[]; for(let i=0;i<=18;i++){ const x=(b?1:-1)*(-1.4+2.8*i/18); let Z=z+(x/1.8)**4*.14, n=T.game.at(x,Z), y=Math.max(T.game.s.b[n],T.game.s.b0[n]-.15); L.push(T.spot(x,y,Z)); } return L; }",[z0,back]); o=R.uniform(-1,1)*ERR; a=R.uniform(-.5,.5)*ERR; Q=[(x,y+o+a*math.sin(i/18*3.1)+R.uniform(-1.5,1.5)) for i,(x,y) in enumerate(P)]
            await t('touchStart',[Q[0]])
            for q in Q[1:]: await t('touchMove',[q])
            await E("T.run(.05)"); w=(await E("document.querySelector('#len').innerText")).replace('\n',' / ')
            if mid: await pic()
            await t('touchEnd',[]); await E("T.run(6.5)"); return w,round(o)
        async def pic():
            await E("()=>{ T.S.draw=D0; T.view.ease=0; for(let i=0;i<5;i++) T.draw(.3); T.S.draw=()=>{}; }"); await g.screenshot(path='/tmp/w/hf.png'); import cv2; I.append(cv2.imread('/tmp/w/hf.png'))
        along="(z,t)=>T.game.along(Array.from({length:12},(_,i)=>{const x=-1.1+.2*i; return [x,z+(x/1.8)**4*.14];}),t)"; HI=lambda z,t:E(f"[-.25,-.19,-.12,-.06,0,.06,.12,.19,.25].map(o=>({along})({z}+o,{t}))")
        for k in range(N): w=await stroke(-.01,k%2,OUT and k in(1,)); h=await HI(-.01,0); print(f'wall, stroke {k+1}: finger off by {w[1]} px, the label says "{w[0]}" -> {max(h)*100:.0f} cm'); 
        if OUT: await pic()
        await g.tap('.op:nth-child(2)')
        for k in range(N): w=await stroke(-.75,k%2,OUT and k in(1,)); h=await HI(-.75,1); print(f'ditch, stroke {k+1}: finger off by {w[1]} px, the label says "{w[0]}" -> {max(h)*100:.0f} cm deep')
        if OUT: await pic(); import cv2,numpy as np; cv2.imwrite(OUT,np.hstack(I),[1,90])
        await b.close()
asyncio.run(main())
