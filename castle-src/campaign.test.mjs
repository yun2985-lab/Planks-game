// Run with node castle-src/campaign.test.mjs from the published repository.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Game, loadSea } from './src/game.js';
import { rivalView } from './src/army.js';
const sea = await loadSea(readFileSync(new URL('../castle/sea.wasm', import.meta.url)));
const options = { sea, seed: 7, level: 1, humans: 1, me: 0 };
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
for (const level of [0,0,1,2,3]) build(r,0,level);
assert.equal(p.shells,30);
build(r,1,0); build(r,2,0);
assert.equal(p.shells,15);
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
assert.equal(p.shells,18);
assert.equal(p.xp,1);
assert.equal(keep.hp,.51);
console.log('Passed: island buildings, costs, ownership, upgrades, production and reload');

// A previously saved world uses the island number until a slot is assigned.
const arch=new Game(options);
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
assert.deepEqual(after.rivals.map(r=>r.slot??r.no),[1,6,2]);
console.log('Passed: legacy layout, scouting, capture, expansion and map restore');
