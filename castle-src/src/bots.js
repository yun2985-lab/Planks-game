// The computers of a duel. They live beside the page (in a worker), so that their castles do not hold up the picture.
import { loadSea, rng, PACE, RATE } from './game.js'; import { help } from './helper.js'; import { think } from './foes.js'; import { Seat } from './seat.js'; import { write } from './snap.js';
let A = [], sea = null, at = 0, timer = 0, R = Math.random, gap = 0.34, now = () => (performance.now() - at) / 1000;
onmessage = async ({ data: m }) => {
	if (m.k === 'start') { clearInterval(timer); const from = performance.now(); sea ??= await loadSea(m.sea); R = rng(m.dice); gap = m.gap; A = m.seats.map((q, i) => ({ id: q.id, skill: q.skill, late: 0, snap: i * m.gap / m.seats.length, s: new Seat({ sea, seed: m.seed, id: q.id, level: m.level }, x => postMessage({ k: 'm', m: x })) })); at = from + m.in * 1000; timer = setInterval(run, 16); }
	else if (m.k === 'a') { const a = A.find(q => q.id === m.m.t); if (!a || a.s.dead) return; const s = a.s.hit(m.m); if (m.m.w === 'ink' && s >= 0) a.blind = now() + 5; if (s >= 0 && m.m.w !== 'loot' && m.m.w !== 'gift') postMessage({ k: 'm', m: { k: 'h', f: a.id, t: m.m.f, id: m.m.id, w: m.m.w, s: Math.round(s / PACE * 10) / 10 } }); } else if (m.k === 'gap') gap = m.gap; else if (m.k === 'stop') { clearInterval(timer); A = []; } else if (m.k === 'win') for (const a of A) if (!a.s.dead) a.s.g.stop(a.id === m.p);
};
function run() {
	const t = now(); if (t < 0) return; for (const a of A) { const g = a.s.g; if (a.s.dead && g.t > g.fell + 9 || g.won && g.t > a.end + 25) continue; let n = Math.floor((t - a.late) * RATE) - g.n; if (n > 150) { a.late += (n - 150) / RATE; n = 150; } n = Math.min(n, 24);
		for (let i = 0; i < n; i++) { const L = g.done || a.blind > t && R() < 0.8 ? null : help(g, a.s.p, a.skill, R) ?? think(g, a.s, a.skill, R); if (L) for (const o of L) g.act(o); g.step(); if (g.won) a.end ??= g.t; a.s.read(g.events); g.events.length = 0; } if (t > a.snap) { a.snap = Math.max(t, a.snap + gap); const b = write(g, { aim: -1, combo: a.s.combo }); postMessage({ k: 's', b }, [b.buffer]); } }
}
