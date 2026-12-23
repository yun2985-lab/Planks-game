import { plinko_sim } from './src/simmod.js'; import { wearRules } from './src/crumble.js'; import { Hazards } from './src/hazards.js'; import { Duel, freeze, thaw, print, lockOn } from './src/duel.js'; import { gzipSync } from 'zlib';
const mk = () => { const s = new plinko_sim(); const hz = new Hazards(s); wearRules(s, () => {}); const st = { fire: 0, hit: 0, miss: 0, by: {} }; const d = new Duel(s, { fire: () => st.fire++, hit: (b, m) => { st.hit++; }, fizzle: () => st.miss++, ray: () => st.ray = (st.ray || 0) + 1, blast: () => st.bl = (st.bl || 0) + 1, wall: () => st.w = (st.w || 0) + 1, smash: (w, how) => st[how] = (st[how] || 0) + 1 }, hz); return { s, d, st }; };
const begin = (g, n, h, seed) => { g.s.reset(n, seed); for (let i = 0; i < n; i++) g.s.skill_choices[i] = ['magnet', 'ice', 'grow'][(i + seed) % 3]; g.s.set_course(0); g.s.start_race(); g.d.begin(h, seed); };
let ok = true;
for (const [n, h, seed] of [[8, 1, 11], [8, 3, 22], [8, 8, 33], [2, 2, 44], [4, 2, 55], [8, 4, 66]]) {
	const A = mk(), B = mk(), C = mk(); // B played another race before; C joins by copy in the middle
	begin(B, 5, 2, 999); for (let i = 0; i < 2500; i++) B.d.step([], 1 / 60);
	begin(A, n, h, seed); const start = freeze(A.s); thaw(B.s, start); let copied = false, bad = -1, badC = -1, size = 0, sz = 0, air = 0, t0 = performance.now(), tf = 0, L = 7;
	for (let i = 0; i < 60 * 300 && A.s.state.mode !== 'FINISHED'; i++) {
		const f = []; for (let p = 0; p < h; p++) { L = (L * 48271) % 2147483647; if (L % 420 === 0) { const me = A.s.balls[p], o = A.s.balls[(p + 1 + L % (n - 1)) % n]; f.push([p, Math.atan2(o.y - me.y, o.x - me.x) + ((L % 100) / 100 - .5) * .3, L % 7 === 0 ? 1 : 0]); } }
		if (i === 1500 || i === 3000) { const q = performance.now(), t = freeze(A.s); tf = performance.now() - q; size = t.length; sz = gzipSync(t).length; thaw(C.s, t); copied = true; }
		A.d.step(f, 1 / 60); B.d.step(f, 1 / 60); if (copied) C.d.step(f, 1 / 60); if (A.s.balls.some(b => b.air_t >= 0)) air++;
		const a = print(A.s); if (bad < 0 && a !== print(B.s)) bad = i; if (copied && badC < 0 && a !== print(C.s)) badC = i;
	}
	console.log(`n${n} h${h}`, A.s.state.mode, A.s.state.elapsed.toFixed(0) + 's', A.s.state.finishOrder.length, 'fire', A.st.fire, 'hit', A.st.hit, 'miss', A.st.miss, 'ray', A.st.ray, 'blast', A.st.bl, 'walls', A.st.w, 'ball', A.st.ball, 'missile', A.st.missile, 'beam', A.st.beam, 'air%', (air / A.s.mp.tick * 100).toFixed(0), 'B diff', bad, 'copy diff', badC, 'copy', (size / 1024).toFixed(0) + 'KB gz', (sz / 1024).toFixed(0) + 'KB', tf.toFixed(0) + 'ms'); ok &&= bad < 0 && badC < 0;
}
console.log(ok ? 'ALL IDENTICAL' : 'DIFFERENT');
