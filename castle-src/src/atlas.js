import {atlas,locate,MANY} from './geography.js';
import {PACE} from './grid.js';
const $=id=>document.getElementById(id);
import {makeArchipelago,structures} from './archipelago.js';
import {islandGrowth} from './outposts.js';
export function makeAtlas(c){
    const modal=$('atlas'),ocean=$('ocean'),chart=$('chart'),ports=$('ports'),lanes=$('lanes');
    const home=$('atlasButton'),act=$('act19'),inspect=$('inspect19');
    let selected=0,k=1,x=0,y=0,limit=0,tag='',last=0,drag=false,start,spread=0;
    const touches=new Map(),render=makeArchipelago(c.renderer,c.city);
    let visible=[], minScale=.12, radius=400;
    function draw(){
        if(modal.open) render(visible,tag,x,y,k,ocean.clientWidth,ocean.clientHeight);
    }
    const paint=()=>{
        const w=ocean.clientWidth,h=ocean.clientHeight;
        x=Math.max(w*.5-radius*k,Math.min(w*.5+radius*k,x));
        y=Math.max(h*.5-radius*k,Math.min(h*.5+radius*k,y));
        chart.style.setProperty('--textScale',Math.max(.42,Math.min(1.45,1/k)));
        chart.style.transform='translate('+x+'px,'+y+'px) scale('+k+')';};
    function fit(){
        const w=ocean.clientWidth,h=ocean.clientHeight;
        const pos=Array.from({length:limit+1},(_,i)=>locate(i)),xs=pos.map(v=>v[0]),ys=pos.map(v=>v[1]);
        const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
        const wide=w>=680 && h<=520;
        k=Math.max(.015,Math.min(1.45,(wide?w-348:w-30)/(right-left+130),(h-(wide?100:w<530?224:155))/(bottom-top+128)));
        minScale=Math.min(.18,k);x=w/2+(wide?100:0)-k*(left+right)/2;y=h/2-k*(top+bottom)/2-(wide?40:w<530?16:0);paint();
    }
    function zoom(z,u=ocean.clientWidth/2,v=ocean.clientHeight/2){
        const n=Math.max(minScale,Math.min(6,k*z));x=u+(x-u)*n/k;y=v+(y-v)*n/k;k=n;paint();
    }
    function choose(slot){
        selected=slot; c.tap();
        const [u,v]=locate(slot);
        if(k<1.35)k=Math.min(2.1,ocean.clientWidth/155);
        x=ocean.clientWidth/2-u*k;y=ocean.clientHeight/2-v*k-15;paint();refresh();
    }
    function refresh(){
        const g=c.game(), {slots,limit:n}=atlas(g), player=g.p[g.me];
        limit=n;radius=Math.max(250,...Array.from({length:n},(_,i)=>Math.hypot(...locate(i+1))))+65;
        const foes=g.rivals.filter(r=>r.hp>0),r=slots.get(selected),own=r?.hp<=0;
        const troops=g.troop(player),port=g.town('port')>0;
        const nodes=Array.from({length:n+1},(_,i)=>{
            const o=slots.get(i),type=!i?'home19':!o?'fog19':o.hp>0?'foe19':'ours19';
            const label=!i?'본섬':!o?'미탐험':o.no+'번 '+(o.hp>0?'적 섬':'점령지');
            const rank=!i?g.growth(player).rank:o?.hp<=0?islandGrowth(o).rank:0;
            return {i,type,rank,label:label+(rank?' Lv.'+rank:''),buildings:!i||o?structures(g,o):[],count:o?.outposts?.filter(Boolean).length||0};
        });
        const key=JSON.stringify(nodes);
        if(key!==tag){
            tag=key;visible=nodes;
            ports.replaceChildren(...nodes.map(({i,type,label,count})=>{
                const a=document.createElement('button'),[u,v]=locate(i);
                a.className='islet '+type;a.dataset.slot=i;
                a.style.left=u+'px';a.style.top=v+'px';
                a.innerHTML=(type==='fog19'?'<b>?</b>':'')+'<span>'+label+'</span>';
                a.onclick=()=>{if(!drag)choose(i)};
                return a;
            }));
        }
        for(const a of ports.children)a.setAttribute('aria-pressed',String(+a.dataset.slot===selected));
        $('counts').textContent='본섬 '+Math.round(g.hp*100)+'%  ·  점령 '+g.lands+'  ·  적 '+foes.length+'  ·  조개 '+player.shells;
        $('region').textContent=nodes[selected]?.label??'본섬';
        inspect.hidden=!!selected&&!r;inspect.textContent=selected?'방문':'본섬으로';act.hidden=false;act.disabled=false;
        if(!selected){
            $('info19').textContent='병사 '+troops+'명 · '+(port?'항구 운영 중':'항구 미건설')+' · 함선 '+g.ships.length+'척';
            act.textContent='성 강화';
        }else if(!r){
            const full=foes.length>=MANY;
            $('info19').textContent=full?'먼저 적 섬을 점령하세요':'정찰하면 새 적이 나타나 본섬을 공격할 수 있어요';
            act.textContent=full?'적 섬 3곳':'정찰하기';act.disabled=full;
        }else if(own){
            $('info19').textContent='건물 '+nodes[selected].count+'/3 · '+(r.outposts?.map((q,i)=>q?['무역항','도서관','신전'][i]+' '+q.lv+'단계':'').filter(Boolean).join(' · ')||'성 강화 가능');
            act.textContent='성 강화';
        }else{
            $('info19').textContent='성 '+Math.round(r.hp*100)+'% · '+(r.cap>0?'점령 '+Math.round(r.cap*100)+'%':!port?'본섬에 항구 필요':!troops?'병사 훈련 필요':'출격 가능');
            act.textContent=troops?'출격 '+troops+'명':'출격';act.disabled=!port||!troops||g.ships.length>11;
        }
        let lines='',vessels='';
        let inbound=0,order='';
        for(const q of g.ships){
            if(q.on||q.T<=g.t)continue;
            if(q.w===1)inbound+=q.n;
            if(r && q.w===0 && q.to===r.no)order='상륙까지 '+Math.ceil((q.T-g.t)/PACE)+'초';
        }
        if(order) $('info19').textContent=order+' · 적 성 '+Math.round(r.hp*100)+'%';
        $('mapAlert').textContent=inbound?'적 병사 '+inbound+'명 접근 중':'드래그로 이동 · 두 손가락이나 휠로 확대';
        $('mapAlert').classList.toggle('danger',inbound>0);
        for(const [i,o] of slots){
            const [u,v]=locate(i);
            lines+=`<path d="M0 0L${u} ${v}" stroke="${o.hp>0?'#ffd594':'#94ffec'}" stroke-width="2" stroke-dasharray="4 6" opacity=".65"/>`;
        }
        for(const q of g.ships){
            if(q.on||q.T<=g.t)continue;
            const o=q.w===0?g.rivals.find(r=>r.no===q.to):q.fromNo?[...slots.values()].find(r=>r.no===q.fromNo):q.w===1?foes.find(r=>r.f===q.f):null;
            if(!o)continue;
            const [u,v]=locate(o.slot??o.no),f=Math.max(0,Math.min(1,(g.t-q.t0)/(q.T-q.t0))),s=q.w?1-f:f;
            const sign=q.w===1?-1:1, len=Math.hypot(u,v), bow=Math.sin(Math.PI*s)*22*sign;
            vessels+=`<g transform="translate(${u*s-v/len*bow} ${v*s+u/len*bow})"><circle r="18" fill="#093755" stroke="#ecffff" stroke-width="2"/><path d="M-13 0H13L7 8H-8Z" fill="#76391c" stroke="white"/><path d="M0-17L-10-2H0ZM2-14V-2H11Z" fill="${q.w===1?'#ff5435':'#2e9bff'}" stroke="white"/></g>`;
        }
        if(lanes.innerHTML!==lines)lanes.innerHTML=lines;
        $('vessels').innerHTML=vessels;
    }

    function close(){document.body.classList.remove('roaming');if(modal.open)modal.close();touches.clear();drag=false;}
    function open(focus=false){
        if(!c.allowed()||modal.open)return;
        c.prepare();selected=c.current();tag='';modal.showModal();document.body.classList.add('roaming');
        refresh();fit();if(focus===true||selected){k=2.6;choose(selected)}else c.tap();
        draw();
    }
    modal.oncancel=e=>{e.preventDefault();close()};home.onclick=()=>open();$('atlasClose').onclick=close;
    inspect.onclick=()=>{const r=atlas(c.game()).slots.get(selected);if(!selected||r){close();c.visit(r?.no??0)}};
    act.onclick=()=>{
        const g=c.game(), r=atlas(g).slots.get(selected);
        if(!selected)c.grow(0);
        else if(!r){c.scout(selected);refresh()}
        else if(r.hp<=0)c.grow(r.no);
        else{c.launch(r.no);refresh()}
    };
    $('fit').onclick=fit;$('plus').onclick=()=>zoom(1.3);$('minus').onclick=()=>zoom(1/1.3);
    ocean.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001),e.clientX,e.clientY)};
    const distance=()=>{const [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y)};
    ocean.onpointerdown=e=>{
        if(!touches.size){drag=false;start=[e.clientX,e.clientY]}
        touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(touches.size===2){spread=distance();drag=true}
        (e.target.closest('button')||ocean).setPointerCapture(e.pointerId);
    };
    ocean.onpointermove=e=>{
        const t=touches.get(e.pointerId);if(!t)return;
        const dx=e.clientX-t.x,dy=e.clientY-t.y;t.x=e.clientX;t.y=e.clientY;
        if(touches.size===2){
            const d=distance(),[a,b]=touches.values();
            if(d && spread)zoom(d/spread,(a.x+b.x)/2,(a.y+b.y)/2);spread=d;
        }else if(drag||Math.hypot(t.x-start[0],t.y-start[1])>5){drag=true;x+=dx;y+=dy;paint()}
    };
    ocean.onpointerup=ocean.onpointercancel=e=>touches.delete(e.pointerId);
    addEventListener('resize',()=>{if(modal.open)fit()});
    modal.addEventListener('keydown',e=>{
        const d={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1],
            KeyA:[1,0],KeyD:[-1,0],KeyW:[0,1],KeyS:[0,-1]}[e.code];
        if(d){e.preventDefault();x+=d[0]*48;y+=d[1]*48;paint()}
        if(e.code==='Equal'||e.code==='Minus')zoom(e.code==='Equal'?1.25:.8);
    });
    return {open,close,draw,get active(){return modal.open},frame(){
        if(!modal.open)return;
        if(!c.allowed()){close();return}
        if(performance.now()-last>120){last=performance.now();refresh()}
    }};
}
