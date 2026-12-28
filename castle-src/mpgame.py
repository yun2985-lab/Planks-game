# The other games: two phones in a race; the meeting server hiccups, then the line itself is cut, then a phone sleeps for 9 seconds. Does the race go on for both?
# mpgame.py game port page folder, for example: rally 8773 rally.html /home/claude/rally/out
import asyncio, sys, json, time, os, signal, subprocess
from playwright.async_api import async_playwright
G,PORT,PAGE,OUT=sys.argv[1:5]; U=f"http://localhost:{PORT}/{PAGE}?peer=9000"; bad=[]
STATE={'g3d':"()=>({on:T.MP.on,net:!!T.MP.net,tick:T.sim?.mp?.tick,mode:T.sim?.state?.mode,copies:T.MP.stat.copies,bad:T.MP.stat.bad})",'dh':"()=>({on:T.MP?.on,net:!!T.MP?.net,t:+(T.race?.t??-1).toFixed(1)})",'rally':"()=>({on:T.MP?.on,net:!!T.MP?.net,t:+(T.race?.t??-1).toFixed(1)})",'worm':"()=>({on:T.MP?.on,net:!!T.MP?.net,t:+(T.game?.t??-1).toFixed(1)})"}[G]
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
async def main():
    H_=subprocess.Popen(['python3','-m','http.server',PORT],cwd=OUT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); B=broker(); await asyncio.sleep(1.5)
    try:
        async with async_playwright() as p:
            async def phone(i):
                b=await p.chromium.launch(args=[f"--phone-{i}","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--disable-background-timer-throttling","--disable-features=WebRtcHideLocalIpsWithMdns"]); c=await b.new_context(viewport={"width":180,"height":390},device_scale_factor=.5); pg=await c.new_page(); pg.on("pageerror",lambda e:bad.append(f'page {i}: '+str(e)[:300])); await pg.add_init_script('globalThis.NETLOG=[]'); await pg.goto(U,wait_until="commit"); await pg.wait_for_function("window.T&&document.querySelector('#load.off')&&1",timeout=150000)
                await pg.evaluate("()=>{ try{ if(T.lens) T.lens.draw=()=>{}; if(T.comp) T.comp.render=()=>{}; if(T.S?.draw) T.S.draw=()=>{}; }catch(e){} }"); return pg
            ck=lambda pg,s:pg.evaluate("s=>document.querySelector(s).click()",s); P=[]
            H=await phone(0); await ck(H,'#mpo'); await H.evaluate("()=>{document.querySelector('#nick').value='방장님'}"); await ck(H,'#mk'); await H.wait_for_selector('#mprm:not([hidden])',timeout=20000); code=await H.inner_text('#rcode'); q=await phone(1); await ck(q,'#mpo'); await q.evaluate("([c,n])=>{document.querySelector('#code').value=c;document.querySelector('#nick').value=n}",[code,'친구1']); await ck(q,'#jn'); await q.wait_for_selector('#mprm:not([hidden])',timeout=30000); P=[H,q]; await asyncio.sleep(1); await ck(H,'#mgo'); await asyncio.sleep(9)
            async def show(w): print(f'{w:34s}',[await x.evaluate(STATE) for x in P],flush=True)
            await show('both race'); B.kill(); await asyncio.sleep(4); await show('the meeting server is gone'); B=broker(); await asyncio.sleep(5); await show('it is there again')
            net="(()=>{const m=T.MP??T.M??T.multi; return m.net})()"; print('  can cut:',await q.evaluate(f"typeof {net}?.cut")); await q.evaluate(f"()=>{{ {net}?.cut?.() }}"); await asyncio.sleep(4); await show('4 s after the line was cut')
            freeze('--phone-1',True); await asyncio.sleep(9); freeze('--phone-1',False); await asyncio.sleep(3); await show('the guest slept for 9 s'); freeze('--phone-0',True); await asyncio.sleep(9); freeze('--phone-0',False); await asyncio.sleep(3); await show('the host slept for 9 s'); await asyncio.sleep(5); await show('5 s later'); print('  said',[await x.evaluate("(document.querySelector('#say')??document.querySelector('#toast')??{innerText:'?'}).innerText") for x in P]); print('  errors',bad[:4]); print('  line',await q.evaluate("NETLOG.join(' | ')"))
            for x in P: await x.context.browser.close()
    finally: B.kill(); H_.kill()
asyncio.run(main())
