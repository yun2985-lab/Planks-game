// The order is only issued by a deliberate tap on a live opponent.
export function makeTargetPicker() {
    const modal=document.querySelector('#attackPicker');
    const title=modal.querySelector('h2'), detail=modal.querySelector('p');
    const list=modal.querySelector('.targets20'), note=modal.querySelector('output');
    const cancel=modal.querySelector('button');
    let spec, last=0;
    function close() { spec=null; if(modal.open) modal.close(); }
    cancel.onclick=close;
    modal.oncancel=()=>{spec=null};
    modal.onclick=e=>{
        if(e.target!==modal)return;
        const b=modal.getBoundingClientRect();
        if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();
    };
    function frame(force=false) {
        if(!spec)return;
        if(!spec.valid()){close();return}
        const now=performance.now();
        if(!force && now-last<180)return;
        last=now;
        const state=spec.state();
        detail.textContent=state.detail;
        note.textContent=state.targets.length ? state.reason||'상대를 누르면 바로 공격해요' : '지금은 공격할 상대가 없어요';
        // Never move another opponent under a finger if somebody falls.
        for(const button of list.children){
            const t=state.targets.find(t=>t.id===button.to);
            button.disabled=!t||!!state.reason;
            if(!t){button.querySelector('small').textContent='공격할 수 없어요'; continue}
            const hp=Math.max(0,Math.min(100,Math.round(100*t.hp)));
            button.querySelector('small').textContent=t.status;
            button.querySelector('strong').textContent=hp+'%';
            button.querySelector('i').style.width=hp+'%';
        }
    }
    function open(next) {
        if(modal.open||!next.valid())return;
        spec=next;
        title.textContent=next.title;
        const targets=next.state().targets;
        list.replaceChildren(...targets.map(t=>{
            const b=document.createElement('button');
            b.to=t.id;
            b.dataset.to=t.id;
            b.innerHTML='<span></span><div><b></b><small></small><em><i></i></em></div><strong></strong>';
            b.querySelector('span').textContent=t.num;
            b.querySelector('span').style.background=t.color;
            b.querySelector('b').textContent=t.name;
            b.classList.toggle('suggested',next.preferred===t.id);
            b.onclick=()=>{
                if(spec!==next||!next.valid()){close();return}
                const state=next.state();
                if(state.reason||!state.targets.some(q=>q.id===t.id)){frame(true);return}
                close();
                next.send(t.id);
            };
            return b;
        }));
        // Keep focus on cancel so Enter cannot accidentally launch a fleet.
        modal.showModal(); cancel.focus({preventScroll:true}); list.scrollTop=0; frame(true);
    }
    return {open,close,frame,get active(){return modal.open}};
}
