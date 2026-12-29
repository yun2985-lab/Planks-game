export const MANY = 3;
// Positions are immutable. Older campaigns already have consecutive island numbers.
export function locate(slot) {
    if (!slot) return [0,0];
    let ring=1, i=slot-1;
    while(i>=6*ring){i-=6*ring;ring++}
    const a=(i+.5)*Math.PI/(3*ring)-Math.PI/2+(ring-1)*.14;
    return [Math.cos(a)*ring*154,Math.sin(a)*ring*154];
}
export function atlas(g) {
    const slots = new Map();
    for(const r of [...g.territories,...g.rivals]) slots.set(r.slot ?? r.no,r);
    let first=1;
    while(slots.has(first)) first++;
    return {slots,first,limit:Math.max(6,g.foes+5)};
}
