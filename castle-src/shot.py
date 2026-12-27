# a picture without buttons: shot.py W H DPR out "js" (js uses T and may set window.EYE)
import sys, base64, time
from playwright.sync_api import sync_playwright
W,H,D,out,js=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4],sys.argv[5]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=D); pg.on('pageerror',lambda e:print('!',str(e)[:500])); pg.goto('http://localhost:8791/castle.html?test=1'); pg.wait_for_function('window.T',timeout=150000); pg.wait_for_timeout(500)
    r=pg.evaluate('()=>{const r=(()=>{'+js+'})(); T.shot(); T.shot(); return [r??null,document.querySelector("#c").toDataURL("image/png")]}'); print(r[0]); open(out,'wb').write(base64.b64decode(r[1].split(',')[1])); b.close()
