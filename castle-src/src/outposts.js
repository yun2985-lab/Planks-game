// Reuse the island's 3D building models, but keep remote production separate from home plots.
import { PACE } from './grid.js';
export const OUTPOSTS = [
    { b:6, x:-1.24, z:-1.84, name:'무역항', cost:6, effect:'조개' },
    { b:2, x: 1.24, z:-1.58, name:'도서관', cost:7, effect:'경험치' },
    { b:5, x: 0,    z:-1.75, name:'진주 신전', cost:8, effect:'모래성 수리' }
];
export const outpostLevel = (r,i) => r.outposts?.[i]?.lv ?? 0;
export function islandGrowth(r){
    const rows=OUTPOSTS.map((h,i)=>({...h,i,lv:outpostLevel(r,i)}));
    const rank=1+rows.reduce((n,h)=>n+h.lv,0);
    const next=rows.find(h=>h.lv===Math.min(...rows.map(q=>q.lv)) && h.lv<3);
    if(next){
        next.cost+=4*next.lv;
        next.effect='15초마다 본섬에 '+next.effect+' +'+(next.lv+1)+(next.i===2?'%':'');
    }
    return {rank,rows,next};
}
export function buildOutpost(g,p,no,i,expected) {
    if (g.done || g.vs || !p.on || !Number.isInteger(i) || !OUTPOSTS[i]) return;
    const r = g.rivals.find(r => r.no === no) ?? g.territories.find(r => r.no === no);
    if (!r || r.hp > 0 || islandGrowth(r).next?.i!==i) return;
    const lv = outpostLevel(r,i), cost = OUTPOSTS[i].cost + lv * 4;
    if (lv !== expected || lv >= 3 || p.shells < cost) return;
    p.shells -= cost;
    r.outposts ??= [null,null,null];
    r.outposts[i] = { lv:lv+1, owner:p.id, elapsed:r.outposts[i]?.elapsed ?? 0 };
    g.say({k:'outpost',p:p.id,i,no,lv:lv+1});
}
export function produce(g,r,dt) {
    if (!r.outposts) return;
    for (let i=0;i<OUTPOSTS.length;i++) {
        const q=r.outposts[i];
        if (!q) continue;
        q.elapsed += dt;
        if (q.elapsed < 15*PACE) continue;
        q.elapsed -= 15*PACE;
        const p=g.p[q.owner]?.on ? g.p[q.owner] : g.p.find(p=>p.on);
        if (!p) continue;
        if (i===0) g.pay(p,q.lv);
        if (i===1) g.gain(p,q.lv);
        if (i===2) for (const part of g.parts) {
            if (part.w && part.hp>0 && part.hp<1) part.hp=Math.min(1,part.hp+.01*q.lv);
        }
    }
}
