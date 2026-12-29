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
