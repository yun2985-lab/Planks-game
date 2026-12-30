// Run with node castle-src/campaign.test.mjs from the published repository.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Game, loadSea } from './src/game.js';
import { rivalView } from './src/army.js';
const sea = await loadSea(readFileSync(new URL('../castle/sea.wasm', import.meta.url)));
const options = { sea, seed: 7, level: 1, humans: 1, me: 0 };
const home=new Game(options), owner=home.p[0];
for(let i=1;i<=27;i++){
    const {rank,next}=home.growth(owner);
    assert.equal(rank,i);
    assert.equal(next.i,[8,0,4,6,1,2,3,5,7][(i-1)%9]);
    const order={k:'grow',i,a:next.i,p:0,x:0,z:0};
    owner.shells=next.cost-1;home.act(order);assert.equal(home.growth(owner).rank,i);
    owner.shells=60;home.act(order);const balance=owner.shells;home.act(order);
    assert.equal(owner.shells,balance);
    assert.equal(home.houses().length,Math.min(i,9));
}
assert.equal(home.growth(owner).next,undefined);
const ruin=home.houses()[0];ruin.hp=0;home.count();
const repaired=new Game(options);repaired.load(home.save());
const plan=repaired.growth(repaired.p[0]);assert.equal(plan.rank,28);
repaired.p[0].shells=60;
repaired.act({k:'grow',i:28,a:9+plan.next.i,p:0,x:0,z:0});
assert.equal(repaired.houses().length,9);
assert.equal(repaired.growth(repaired.p[0]).rank,28);
console.log('Passed: 27 upgrades, no duplicates, saved ruin restoration');
const g = new Game(options);
for (let i=1; i<=6; i++) {
    const r = g.rival ?? g.settle();
    g.fall_(r);
    g.n += 23 * 90;
    g.folks(1/30, g.t);
    assert.equal(g.territories.length, i);
    assert.equal(g.isle(r.no), null);
}
const h = new Game(options);
h.load(structuredClone(g.save()));
assert.equal(h.sum(), g.sum());
assert.deepEqual(h.territories.map(r => r.no), [1,2,3,4,5,6]);
const enemy = h.settle();
for (const r of h.territories) {
    const view = rivalView(h,null,r.no);
    assert.ok(view.won && view.no === r.no);
    assert.equal(h.isle(r.no), enemy);
}
h.p[0].shells = 0;
h.dues = 0;
for (let i=0; i<61; i++) h.folks(1/30,h.t);
assert.equal(h.p[0].shells,1);
console.log('Passed: six territories, save/load, visits, enemy targeting and tribute');

// Only held islands can be developed. Stale co-op orders cannot charge twice.
const build=(r,i,a)=>h.act({k:'outpost',p:0,x:r.no,z:0,i,a});
const r=h.territories[0], p=h.p[0];
p.shells=5;
build(r,0,0);
assert.equal(p.shells,5);
p.shells=60;
build(enemy,0,0);
assert.equal(p.shells,60);
build(r,0,0);build(r,0,0);build(r,0,1);assert.equal(p.shells,54);
build(r,1,0); build(r,2,0);
build(r,0,1);assert.equal(p.shells,29);
assert.equal(rivalView(h,null,r.no).houses.length,r.H.length+3);
assert.equal(h.territories[1].outposts,undefined);
const saved=new Game(options);
saved.load(h.save());
assert.equal(saved.sum(),h.sum());
assert.deepEqual(saved.territories[0].outposts,r.outposts);
const {produce}=await import('./src/outposts.js');
const keep=h.parts[0];keep.hp=.5;
p.xp=0;
produce(h,r,10.51);
assert.equal(p.shells,31);
assert.equal(p.xp,1);
assert.equal(keep.hp,.51);
console.log('Passed: island buildings, costs, ownership, upgrades, production and reload');

// A previously saved world uses the island number until a slot is assigned.
const arch=new Game(options);
arch.settle(); // the first enemy is awake
delete arch.rivals[0].slot;
const scout=x=>arch.act({k:'scout',p:0,x,z:0});
for (const i of [0,-1,7,1,4,4,6,5]) scout(i);
assert.deepEqual(arch.rivals.map(r=>r.slot??r.no),[1,4,6]);
arch.fall_(arch.rivals[1]);
arch.n+=23*90;
arch.folks(1/30,arch.t);
scout(4);
assert.equal(arch.foes,3);
arch.settle();
const after=new Game(options);
after.load(arch.save());
assert.equal(after.sum(),arch.sum());
assert.equal(after.territories[0].slot,4);
// islands 2, 3 and 5 are empty: they are won by joining them, the next people live on 8
assert.deepEqual(after.rivals.map(r=>r.slot??r.no),[1,6,8]);
console.log('Passed: legacy layout, scouting, capture, expansion and map restore');

// An explicit attack must never fall back to another live island.
const {KIND_OF}=await import('./src/game.js');
const {Seat}=await import('./src/seat.js');
const battle=new Game(options);
battle.settle();
const foe=battle.settle(), captain=battle.p[0];
const cast=(id,to,name)=>({k:'cast',p:id,x:to,z:0,i:KIND_OF[name]});
captain.shells=60;
battle.act(cast(0,foe.no,'rain'));
assert.ok(foe.wet>0 && !battle.rivals[0].wet);
battle.act(cast(0,foe.no,'trio'));
assert.equal(battle.tides.filter(t=>t.to===foe.no).length,3);
battle.fall_(foe);
const money=captain.shells;
battle.act(cast(0,foe.no,'surf'));
assert.equal(captain.shells,money);
assert.equal(battle.tides.length,0);
battle.tw.port=1;
battle.enlist(captain,null,1,0,1);
battle.act({k:'w',p:0,x:0,z:0,i:0,a:foe.no});
assert.equal(battle.troop(captain),1);
const sent=[];
const seat=new Seat({...options,id:1},m=>sent.push(m));
for(const [to,name] of [[0,'surf'],[2,'thief'],[3,'ink'],[4,'gang'],[5,'trio'],[6,'rain']]){
    seat.p.shells=50;
    seat.g.act(cast(1,to,name));
    seat.read(seat.g.events.splice(0));
    assert.equal(sent.at(-1).t,to);
    assert.equal(sent.at(-1).w,name);
}
console.log('Passed: directed magic and troops, stale targets, six duel attacks including player zero');
