# Linked phones, each a browser of its own; one of them is put to sleep the way Android does it (the whole app stands still), then wakes up again.
# mpsleep.py who seconds mode(duel|together) [page]; who: host or guest (that phone sleeps), cut (the line of one guest is cut), server (the meeting server is gone for so long). Without its own server: BROKER=1 ./with.sh python3 mpsleep.py ...
import asyncio, sys, json, time, os, signal, subprocess
from playwright.async_api import async_playwright
WHO=sys.argv[1]; SEC=float(sys.argv[2]); MODE=sys.argv[3]; PAGE=sys.argv[4] if len(sys.argv)>4 else 'mini.html'; U=f"http://localhost:8794/{PAGE}?peer=9000"; bad=[]
def tree(mark):
    ps=[l.split(None,2) for l in subprocess.run(['ps','-eo','pid,ppid,args'],capture_output=True,text=True).stdout.splitlines()[1:]]; root=[int(a) for a,b,c in ps if mark in c and '--type=' not in c and 'python' not in c and 'node' not in c.split()[0]]; kids={}
    for a,b,c in ps: kids.setdefault(int(b),[]).append(int(a))
    out=[]; todo=root
    while todo: x=todo.pop(); out.append(x); todo+=kids.get(x,[])
    return out
def freeze(mark,on):
    for x in tree(mark):
        try: os.kill(x,signal.SIGSTOP if on else signal.SIGCONT)
        except ProcessLookupError: pass
def broker(): return subprocess.Popen(['node','broker.cjs'],cwd='/home/claude/g3d',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
subprocess.run('node_modules/.bin/esbuild src/mini.js --bundle --format=esm --target=es2022 --outfile=out/castle/mini.js --log-level=warning && sed "s#./castle/game.js?v=[0-9]*#./castle/mini.js#" page.html > out/mini.html',shell=True,cwd='/home/claude/world',check=True)
async def main():
    B=broker() if WHO=='server' else None
    if B: await asyncio.sleep(1.5)
    async with async_playwright() as p:
        async def phone(i):
            b=await p.chromium.launch(args=[f"--phone-{i}","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-features=WebRtcHideLocalIpsWithMdns"]); c=await b.new_context(viewport={"width":180,"height":390},device_scale_factor=.5); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); await pg.add_init_script('globalThis.NETLOG=[]'); await pg.goto(U,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=150000); await pg.evaluate("()=>{T.log=[];setInterval(()=>{const s=T.said||''; if(s&&s!==T.log.at(-1)?.[1]) T.log.push([+T.game.t.toFixed(1),s])},50)}"); return pg
        ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); P=[]
        H=await phone(0); await ck(H,'#co'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); P=[H]; await H.evaluate("k=>document.querySelectorAll('#modes button')[k].click()",0 if MODE=='duel' else 1)
        for i in (1,2):
            q=await phone(i); await ck(q,'#mpo'); await q.evaluate("([c,n])=>{document.querySelector('#code').value=c;document.querySelector('#nick').value=n}",[code,f'친구{i}']); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); P.append(q)
        await asyncio.sleep(1); await ck(H,'#mgo')
        st="()=>{const D=T.duel;return [T.page,+T.game.t.toFixed(1),D?.over?'OVER':'',D?D.F.map(f=>Math.round(f.hp*100)+(f.away?'~':'')+(f.alive?'':'#'+f.place+(f.left?'left':''))).join(' '):'upTo '+(T.game.upTo-T.game.n)+' castle '+Math.round(T.game.hp*100),D?'heard '+D.F.map(f=>f.ghost?+(performance.now()/1000-f.ghost.heard).toFixed(1):'-').join(' '):'', T.said.replace(/\\n/g,' / '),T.waits?'WAITS':'',T.MP.net?.host?'':'away '+T.MP.net?.away]}"
        async def show(w,L=None): 
            S=await asyncio.gather(*[q.evaluate(st) for i,q in enumerate(P) if L is None or i in L]); print(w); [print('    ',s) for s in S]
        await asyncio.sleep(20); await show('playing'); k=0 if WHO=='host' else 1; others=[i for i in range(3) if i!=k]
        if WHO=='cut': await P[1].evaluate("()=>T.MP.net.cut()")
        elif WHO=='server': B.kill(); print('the meeting server is gone')
        else: freeze(f'--phone-{k}',True)
        t0=time.time()
        while time.time()-t0<SEC: await asyncio.sleep(min(8,SEC)); await show(f'{WHO} asleep for {time.time()-t0:.0f} s; the others:',others)
        if WHO=='server': B=broker()
        elif WHO!='cut': freeze(f'--phone-{k}',False)
        await asyncio.sleep(1); await show('1 s after waking'); await asyncio.sleep(6); await show('7 s after waking'); await asyncio.sleep(12); await show('19 s after waking'); print('said',[ (await q.evaluate("T.log"))[-6:] for q in P]); print('errors',bad[:5]); [print('  net',i,' | '.join(await q.evaluate('NETLOG'))) for i,q in enumerate(P)]
        if B: B.kill()
        for q in P: await q.context.browser.close()
asyncio.run(main())
