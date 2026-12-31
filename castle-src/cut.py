# is any word cut off or beyond the glass? every page and every kind of tool, on small and large phones, upright and lying: cut.py [w h]...
import sys, asyncio
from playwright.async_api import async_playwright
SIZES=[(int(sys.argv[i]),int(sys.argv[i+1])) for i in range(1,len(sys.argv),2)] or [(320,568),(360,640),(390,844),(430,932),(667,375),(844,390)]
LOOK="""name=>{const bad=[],W=innerWidth,H=innerHeight,seen=e=>{for(let q=e;q&&q!==document.body;q=q.parentElement){const c=getComputedStyle(q);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05)return false}return true};
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.textContent.trim(),e=n.parentElement;if(!t||!e||/SCRIPT|STYLE|OPTION/.test(e.tagName)||!seen(e))continue;if(e.closest('#pops,#fly,#cd,#rl,#hps,.bt'))continue;const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(b.width<1)continue;const s=t.slice(0,26);
  let roll=false;for(let q=e;q&&q!==document.body;q=q.parentElement)if(/auto|scroll/.test(getComputedStyle(q).overflowY)&&q.scrollHeight>q.clientHeight+1)roll=true;if(roll&&b.left>-1&&b.right<W+1)continue;if(b.left<-1||b.right>W+1||b.top<-1||b.bottom>H+1){bad.push(s+' beyond the glass '+[b.left,b.top,b.right,b.bottom].map(Math.round));continue}
  for(let q=e;q&&q!==document.body;q=q.parentElement){const c=getComputedStyle(q),p=q.getBoundingClientRect(),box=q.tagName==='BUTTON'||q.tagName==='LI'||q.tagName==='A'||c.overflowX==='hidden'||c.overflowY==='hidden';if(!box)continue;if(c.overflowY==='auto'||c.overflowY==='scroll')break;const label=c.position!=='static'&&getComputedStyle(e).position==='absolute';if(!label&&(b.left<p.left-1||b.right>p.right+1||b.bottom>p.bottom+1.5||b.top<p.top-1.5))bad.push(s+' cut by '+(q.id||q.className||q.tagName)+' '+[p.left-b.left,b.right-p.right,p.top-b.top,b.bottom-p.bottom].map(v=>+v.toFixed(1)));break}}
 return [...new Set(bad)]}"""
async def main():
    wrong=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        for w,h in SIZES:
            c=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True); g=await c.new_page(); g.on("pageerror",lambda e:print("ERR",str(e)[:400])); await g.goto('http://localhost:8794/castle.html?test=1'); await g.wait_for_function("window.T && !document.querySelector('#go').disabled",timeout=120000); await g.evaluate("()=>{T.S.draw=()=>{}; document.querySelector('#load')?.remove()}"); E=g.evaluate; out=[]
            async def look(name):
                nonlocal wrong
                for q in await E(LOOK,name): out.append(name+': '+q); wrong+=1
            await look('start'); await E("document.querySelector('#co').click()"); await asyncio.sleep(.3); await look('together'); await E("document.querySelector('#mpx').click()"); await asyncio.sleep(.2)
            await E("T.lesson=9; T.level=0; T.start(); T.run(1); setInterval(()=>T.shot(1/30),60)"); await asyncio.sleep(.4); await E("T.game.p[0].shells=60")
            for t in [0,1,2,3,4,5]:
                if t==5: await E("T.game.settle(); T.run(.2)"); await asyncio.sleep(.3); await look('card of what is new')
                await E(f"document.querySelector('.tab[data-t=\"{t}\"]').click()"); await asyncio.sleep(.12); n=await E("document.querySelectorAll('.op').length")
                for i in range(n if t!=5 else 0): await E(f"document.querySelectorAll('.op')[{i}].click()"); await asyncio.sleep(.09); await look(f'kind {t}, thing {i}'); await E("if(T.roam.on) T.roam.home(); T.game.p[0].shells=60; document.querySelector('#grow').hidden||document.querySelector('#gx').click()")
                await look(f'kind {t}')
            await E("document.querySelector('.tab[data-t=\"2\"]').click()"); await E("T.say('물레방아는 도랑에만 놓을 수 있어요\\n먼저 도랑을 파 보세요',30,true)"); await asyncio.sleep(.2); await look('news'); await E("document.querySelector('.tab[data-t=\"6\"]').click()"); await asyncio.sleep(.35); await look('the panel'); await E("document.querySelector('#gt').click()"); await asyncio.sleep(.4); await look('the tree'); await E("T.tree.hide()"); await asyncio.sleep(.3)
            await E("document.querySelector('.tab[data-t=\"3\"]').click(); T.game.p[0].shells=60; T.buy('jet',.5,-1.2); T.run(.5); T.game.p[0].shells=60; T.tower(T.game.items.at(-1))"); await asyncio.sleep(.6); await look('menu of a tower')
            await E("(()=>{const q=T.game.items.at(-1); for(const k of ['mud','prism','storm']) T.found.add(k); T.run(.1)})()"); await asyncio.sleep(.4); await look('menu, known'); await E("(()=>{const q=T.game.items.at(-1); q.lv=3; T.run(.1)})()"); await asyncio.sleep(.5); await look('two branches')
            await E("T.bub.close(); for(const k of ['magma','rail','laser']) T.found.add(k); for(let i=0;i<8;i++) T.met.add(i); T.book.show(); T.run(.2)"); await asyncio.sleep(.5); await look('the book')
            for i in range(10): await E(f"document.querySelectorAll('#book .bg .bk')[{[0,1,2,3,5,6,7,10,11,15][i]}].click()"); await look(f'book, tower {i}')
            for i in range(8): await E(f"document.querySelectorAll('#book .bf .bk')[{i}].click()"); await look(f'book, enemy {i}')
            await E("T.book.hide(); (()=>{const w=T.game.W.find(w=>w.hit>T.game.t); w.p=[[0,12],[3,14],[4,8]]; T.run(.4)})()"); await asyncio.sleep(.4); await look('three kinds come')
            await E("T.game.gain(T.game.p[0],80); T.run(.3); document.querySelector('#star').click()"); await asyncio.sleep(1.2); await look('augments'); await E("T.pick.close?.()"); await asyncio.sleep(.2)
            await E("T.game.p[0].offer=null; T.game.toll={left:.4,crab:.2,quake:.25,flood:.12}; T.game.parts.forEach(q=>{if(q.w)q.hp=.01}); T.run(1.2)"); await asyncio.sleep(3.9); await look('the end')
            print(f'{w}x{h}:',out or 'nothing cut'); await c.close()
        await b.close()
    return wrong
raise SystemExit(min(9,asyncio.run(main())))
