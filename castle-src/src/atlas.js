import {atlas,locate,MANY} from './geography.js';
import {PACE} from './grid.js';
const $=id=>document.getElementById(id);
const flag=(x,y,color)=>`<path stroke="#5b4436" stroke-width="2" d="M${x} ${y}v-22"/><path fill="${color}" stroke="#fff" d="M${x} ${y-22}l19 5-19 6z"/>`;
const palm=(x,y)=>`<g transform="translate(${x},${y})"><path d="M0 0Q-6-12 0-20" fill="none" stroke="#895733" stroke-width="3"/><path fill="#1b8064" d="M0-20Q-12-30-16-16L-3-19Q-11-15-5-8L1-18Q10-19 11-10Q16-21 3-21Q7-28 14-26Q6-33 0-20"/><path d="M0-20Q-6-31-14-27L-1-19L11-23Q6-26 0-20" fill="#a5ce52"/></g>`;
function icon(slot,type,units){
    const fog=type==='fog19', color=type==='foe19'?'#df4436':slot?'#00957c':'#125fbc';
    const sand='M12 60Q5 46 26 42Q39 26 66 35Q92 34 99 50Q116 60 93 74Q70 84 36 79Q15 78 12 60Z';
    return `<svg viewBox="0 0 116 110" aria-hidden="true"><g transform="rotate(${slot%5*6-12} 58 58)">
    <path d="${sand}" stroke="#45ead655" stroke-width="23" fill="#38beba"/>
    <path d="${sand}" stroke="#63e3d3" stroke-width="11" fill="#e3ab64"/>
    <path d="${sand}" fill="#ffdf96" stroke="#fff9dc" stroke-width="3" transform="translate(0,-4)"/>
    <path d="M21 57Q33 33 70 39T95 58Q78 77 43 69T21 57" fill="#a9c760"/>
    <path d="M12 77q8 7 20 8M79 83q16-3 26-13M16 37q8-8 24-10" fill="none" stroke="white" opacity=".7" stroke-linecap="round" stroke-width="2"/></g>
    ${palm(24,57)}${palm(91,60)}
    ${fog?'<circle cx="58" cy="48" r="20" fill="#175372" stroke="#afebe5" stroke-width="2"/><text x="58" y="56" text-anchor="middle" fill="white" font-size="24" font-weight="900">?</text>':`
    <ellipse cx="61" cy="64" rx="28" ry="8" fill="#87542855"/>
    <path fill="#be7738" d="M34 40H82V65H34Z"/>
    <path fill="#fff0b8" stroke="#af713d" d="M46 53V28h5v5h5v-5h5v5h5v-5h5v25z"/>
    <path d="M33 64V40h5v4h5v-4h5v10h20V40h5v4h5v-4h5v24Z" fill="#f2bc6b" stroke="#92502e"/>
    <path fill="#7d4933" d="M52 65v-6a6 6 0 0 1 12 0v6ZM39 49h4v7h-4zM73 49h4v7h-4zM56 38h4v7h-4z"/>
    <path fill="#fff0b8" d="M34 46h13v3H34zM69 46h13v3H69zM48 50h20v4H48z"/>
    ${flag(58,29,color)}
    ${Array.from({length:units},(_,i)=>`<circle cx="${46+i*12}" cy="75" r="4" fill="#067d74" stroke="white" stroke-width="1.5"/>`).join('')}`}
    </svg>`;
}
export function makeAtlas(c){
    const modal=$('atlas'),ocean=$('ocean'),chart=$('chart'),ports=$('ports'),lanes=$('lanes');
    const home=$('atlasButton'),act=$('act19'),inspect=$('inspect19');
    let selected=0,k=1,x=0,y=0,limit=0,tag='',last=0,drag=false,start,spread=0;
    const touches=new Map();
    const paint=()=>chart.style.transform='translate('+x+'px,'+y+'px) scale('+k+')';
    function fit(){
        const w=ocean.clientWidth,h=ocean.clientHeight;
        const pos=Array.from({length:limit+1},(_,i)=>locate(i)),xs=pos.map(v=>v[0]),ys=pos.map(v=>v[1]);
        const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
        const wide=w>=680 && h<=520;
        k=Math.max(.12,Math.min(1.45,(wide?w-348:w-30)/(right-left+130),(h-(wide?100:w<530?224:155))/(bottom-top+128)));
        x=w/2+(wide?100:0)-k*(left+right)/2;y=h/2-k*(top+bottom)/2-(wide?40:w<530?16:0);paint();
    }
    function zoom(z,u=ocean.clientWidth/2,v=ocean.clientHeight/2){
        const n=Math.max(.12,Math.min(3,k*z));x=u+(x-u)*n/k;y=v+(y-v)*n/k;k=n;paint();
    }
    function choose(slot){
        selected=slot; c.tap();
        const [u,v]=locate(slot);
        if(k<.76)k=.86;
        x=ocean.clientWidth/2-u*k;y=ocean.clientHeight/2-v*k-15;paint();refresh();
    }
    function refresh(){
        const g=c.game(), {slots,limit:n}=atlas(g), player=g.p[g.me];
        limit=n;
        const foes=g.rivals.filter(r=>r.hp>0),r=slots.get(selected),own=r?.hp<=0;
        const troops=g.troop(player),port=g.town('port')>0;
        const nodes=Array.from({length:n+1},(_,i)=>{
            const o=slots.get(i),type=!i?'home19':!o?'fog19':o.hp>0?'foe19':'ours19';
            const label=!i?'본섬':!o?'미탐험':o.no+'번 '+(o.hp>0?'적 섬':'점령지');
            return {i,type,label,count:o?.outposts?.filter(Boolean).length||0};
        });
        const key=JSON.stringify(nodes);
        if(key!==tag){
            tag=key;
            ports.replaceChildren(...nodes.map(({i,type,label,count})=>{
                const a=document.createElement('button'),[u,v]=locate(i);
                a.className='islet '+type;a.dataset.slot=i;
                a.style.left=u+'px';a.style.top=v+'px';
                a.innerHTML=icon(i,type,count)+'<span>'+label+'</span>';
                a.onclick=()=>{if(!drag)choose(i)};
                return a;
            }));
        }
        for(const a of ports.children)a.setAttribute('aria-pressed',String(+a.dataset.slot===selected));
        $('counts').textContent='본섬 '+Math.round(g.hp*100)+'%  ·  점령 '+g.lands+'  ·  적 '+foes.length+'  ·  조개 '+player.shells;
        $('region').textContent=nodes[selected]?.label??'본섬';
        inspect.hidden=!r;act.hidden=false;act.disabled=false;
        if(!selected){
            $('info19').textContent='병사 '+troops+'명 · '+(port?'항구 운영 중':'항구 미건설')+' · 함선 '+g.ships.length+'척';
            act.textContent='본섬으로';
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
        $('mapAlert').textContent=inbound?'적 병사 '+inbound+'명 접근 중':'지도에서도 시간이 흘러요';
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

    function close(){if(modal.open)modal.close();touches.clear();drag=false;}
    function open(){
        if(!c.allowed()||modal.open)return;
        c.prepare();selected=0;tag='';modal.showModal();refresh();fit();c.tap();
    }
    home.onclick=open;$('atlasClose').onclick=close;
    inspect.onclick=()=>{const r=atlas(c.game()).slots.get(selected);if(r){close();c.visit(r.no,false)}};
    act.onclick=()=>{
        const g=c.game(), r=atlas(g).slots.get(selected);
        if(!selected){close();c.visit(0,false)}
        else if(!r){c.scout(selected);refresh()}
        else if(r.hp<=0){close();c.visit(r.no,true)}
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
    return {open,close,get active(){return modal.open},frame(){
        if(!modal.open)return;
        if(!c.allowed()){close();return}
        if(performance.now()-last>120){last=performance.now();refresh()}
    }};
}
