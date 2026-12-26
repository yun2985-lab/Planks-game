# how loud every sound is, and where its strength lies
import asyncio
from playwright.async_api import async_playwright
INIT="""const O=AudioNode.prototype.connect; AudioNode.prototype.connect=function(n,...a){ if(n===this.context.destination){ const an=this.context.createAnalyser(); an.fftSize=32768; O.call(this,an); window.AN=an; } return O.call(this,n,...a); };"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"]); pg=await b.new_page(viewport={"width":200,"height":400}); pg.on("pageerror",lambda e:print("ERR",e)); await pg.add_init_script(INIT)
        await pg.goto("http://localhost:8791/worm.html?test=1"); await pg.wait_for_function("window.T",timeout=120000)
        r=await pg.evaluate("""async()=>{ const S=T.sound, W=ms=>new Promise(r=>setTimeout(r,ms)), out=[]; S.start(); await W(500); const m=async(n,f,keep)=>{ f(); await W(keep??1100); const N=AN.fftSize,d=new Float32Array(N); AN.getFloatTimeDomainData(d); let s=0,p=0; for(const x of d){ s+=x*x; p=Math.max(p,Math.abs(x)); } const q=new Float32Array(AN.frequencyBinCount); AN.getFloatFrequencyData(q); const hz=AN.context.sampleRate/N; const band=(a,b)=>{ let e=0; for(let i=a/hz|0;i<b/hz;i++) e+=10**(q[i]/10); return e; }; const E=band(20,16000); out.push(n.padEnd(26)+' loudness '+(20*Math.log10(Math.sqrt(s/N)+1e-9)).toFixed(1)+' dB, peak '+p.toFixed(2)+' | low<150 '+(band(20,150)/E*100).toFixed(0)+'% 150-1000 '+(band(150,1000)/E*100).toFixed(0)+'% 1-4k '+(band(1000,4000)/E*100).toFixed(0)+'% >4k '+(band(4000,16000)/E*100).toFixed(0)+'%'); };
          await m('at ease, day',()=>S.run(16,0,0,0,0,0),1500); await m('at ease, night, far out',()=>S.run(16,0,0,0,1,1),1800); await m('turning',()=>S.run(16,1,0,0,0,0)); await m('rush',()=>S.run(27,0,1,0,0,0)); await m('under the sand',()=>S.run(21,0,0,1,0,0));
          for (const [n,f,w] of [['grain',()=>S.eat(),250],['five grains',()=>{for(let i=0;i<5;i++)S.eat()},300],['small land',()=>S.take(.1),350],['big land',()=>S.take(1),450],['leave',()=>S.leave(),250],['warn',()=>S.warn(),250],['dive',()=>S.dive(),350],['leap',()=>S.leap(.8),500],['landing',()=>S.land(.9),350],['another breaks',()=>S.die(.6,false),500],['I break',()=>S.die(1,true),500],['cut!',()=>S.win(),350],['beep',()=>S.beep(false),180],['go',()=>S.beep(true),500],['tick',()=>S.tick(),150],['end',()=>S.fin(),700]]) { S.quiet(); await W(1500); await m(n,f,w); }
          await W(1500); await m('silence',()=>{},100); return out; }""")
        print('\n'.join(r)); await b.close()
asyncio.run(main())
