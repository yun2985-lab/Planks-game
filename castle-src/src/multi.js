// Playing together. Either a duel (see duel.js), or one beach for several phones. Every phone reckons the same sand and the same sea; the host puts what all hands do into one row and says how far time may run.
import { makeRoom } from './room.js';
import { help } from './helper.js';
import { rng, RATE } from './game.js';
const NET = './net.js?v=2', EVERY = 33, CHECK = 270;
export const BOTS = ['꼬마게', '갈매기', '돌고래', '소라', '불가사리', '펭귄', '거북이'];
/* an order in 24 bits: just as many as go through a Float32Array unharmed */ const KD = ['l', 'h', 'i', 'c', 'gone', 'g', 'p', 'grow', 'early', 'outpost', 'scout', 'cast', 'dig', 'put'], code = m => m.p | KD.indexOf(m.k) << 3 | (m.t ?? 0) << 7 | (m.f ?? 0) << 10 | (m.i ?? 0) << 12 | ((m.a ?? 0) & 63) << 18, plain = (n, c, x, z) => ({ n, k: KD[c >> 3 & 15], p: c & 7, t: c >> 7 & 7, f: c >> 10 & 3, i: c >> 12 & 63, a: c >> 18 & 63, x, z });
/** c: { game(), enter(o), exit(), say(text, sec), color(i), level(), duel(o): starts a duel and gives it back, emoji(m), wait(yes/no): the host is not to be heard } */
export function makeMulti(c) {
	const M = { on: false, vs: null, me: -1, names: [], id: 0, at: 0, off: 0, bots: new Set(), stat: { orders: 0, got: 0, gaps: 0, whole: 0, wait: 0, lag: 0 } }, chance = rng((Math.random() * 1e9) | 0); let log = [], sure = 0, sureAt = 0, castAt = 0, have = 0, /** guest: the row as far as it is known */ rows = [], seq = 0, seen = [], sums = new Map(), E = 0, J = 6, was = 0, checked = 0, backAt = 0;
	const R = M.room = makeRoom({ net: NET, game: { id: 'plankssd-r1-', digits: 2, v: 31 }, others: [{ digits: 5, page: './plinko-3d.html' }, { digits: 4, page: './downhill.html' }, { digits: 6, page: './rally.html' }, { digits: 3, page: './worm.html' }], title: '바다 타워 디펜스', color: c.color, racing: () => M.on, start: (net, info) => begins(net, info),
		how: '친구에게 방 번호를 물어보고 들어가세요.', modes: 2, caps: [8, 5], ways: c.ways, on: {
			start: begin, joined(n) { if (M.on) c.say(`${n} 들어왔어요`); },
			places(A, id, seat) { if (!M.on || id !== M.id) return; if (M.vs) return M.vs.places(A, seat); if (R.net?.host) { if (document.hidden) M.pump(); } else if (R.net && A.length >= 2) take(A[0], A[1], A, 2); },
			word(m, id, seat) { if (!M.on || id !== M.id || !m || typeof m !== 'object') return; if (M.vs) return M.vs.word(m, seat); const g = c.game(); if (!R.net) return; if (m.k === 'e') { if (R.net.host) { if (m.p !== seat) return; R.net.word(M.id, m, seat); } return c.emoji(m); } if (R.net.host) { if (m.k === 'o') { hear(seat, m.s, m.d); if (document.hidden) M.pump(); } else if (m.k === 'sum' && (M.stat.heard = (M.stat.heard ?? 0) + 1) && sums.has(m.n) && sums.get(m.n) !== m.v) { M.stat.whole++; R.net.word(M.id, { k: 'whole', to: seat, s: g.save(), i: log.length - g.q.length }); } } else if (m.k === 'r' && Array.isArray(m.d)) take(m.a, m.u, m.d, 0); else if (m.k === 'whole' && m.to === M.me) { /* a state is a little older than what is known by now: the orders that it has not seen yet are done once more */ M.stat.whole++; g.load(m.s); g.q.length = 0; if (have < m.i) { rows.length = have = m.i; g.upTo = Math.max(g.upTo, g.n); } else for (let i = m.i; i < have; i++) g.q.push(plain(...rows[i])); sums.clear(); } },
			keep: 60000, /** how long a guest waits for a host who is not to be heard. In a duel everybody's own beach goes on meanwhile; one beach together stands still */
			patience: () => M.on && !M.vs ? 25000 : 60000,
			away(p, v) { if (!M.on || M.over()) return; const H = R.net?.host; if (!H) c.wait(v); if (M.vs) return M.vs.away(p, v); if (!H) return; const n = M.names[p]; if (v) { M.bots.add(p); c.say(`${n} 잠깐 나갔어요\n컴퓨터가 도와요`); } else { M.bots.delete(p); c.say(`${n} 돌아왔어요`); } },
			left(name, p) { if (!M.on) return; if (M.vs) return M.vs.left(p); M.bots.add(p); c.say(`${name} 나갔어요\n컴퓨터가 이어서 도와요`); },
			lobby() { leave(); }, lost(why) { c.wait(false); if (!M.on) return false; if (M.vs) { const e = M.vs.over; M.vs.lost(); if (!e) c.say('연결이 끊겨서\n여기서 끝났어요', 2.4); return true; } const g = c.game(); g.upTo = Infinity; for (const p of g.p) if (p.on && p.id !== M.me) M.bots.add(p.id); c.say(M.over() ? why : '연결이 끊겨 남은 시간은\n컴퓨터와 함께 지켜요'); return true; } } });
	Object.defineProperty(M, 'net', { get: () => R.net }); const lead = () => !R.net || R.net.host;
	/** Host: something that a hand somewhere does; it happens with the next step. */
	const put = m => { const g = c.game(); m.n = g.n; g.q.push(m); log.push([m.n, code(m), m.x ?? 0, m.z ?? 0]); M.stat.orders++; };
	const hear = (seat, s, d) => { if (!(s > (seen[seat] ?? -1)) || !Array.isArray(d) || d.length > 135) return; seen[seat] = s; for (let i = 0; i + 2 < d.length; i += 3) { if (!Number.isFinite(d[i] + d[i + 1] + d[i + 2])) return; const m = plain(0, d[i], Math.round(d[i + 1]), Math.round(d[i + 2])); if (m.p !== seat || !m.k || m.k === 'gone') return; put(m); } };
	/** Guest: the row from number a on; only without a gap time may run on */
	const take = (a, upTo, d, o) => { const g = c.game(), n = (d.length - o) / 4; M.stat.got++; if (a > have) { M.stat.gaps++; return; } for (let i = have - a; i < n; i++) { const e = o + i * 4, w = [d[e], d[e + 1], d[e + 2], d[e + 3]]; rows[have++] = w; g.q.push(plain(...w)); } if (upTo > g.upTo) g.upTo = upTo; const e = upTo - E; if (Math.abs(e) > 60) E = upTo; else E += e * 0.10; J = Math.max(J * 0.996, Math.min(60, E - upTo)); };
	/** What the own hand does: one order or a row of them (a stroke). */
	M.order = o => { const L = [].concat(o); if (!M.on || !R.net) { const g = c.game(); for (const m of L) g.act(m); } else if (R.net.host) L.forEach(put); else R.net.word(M.id, { k: 'o', s: ++seq, d: L.flatMap(m => [code(m), m.x ?? 0, m.z ?? 0]) }); };
	/** Seconds since the start on the host's clock. */
	M.time = t => { if (R.net) M.off = R.net.host ? 0 : R.net.off; return ((t ?? performance.now()) + M.off - M.at) / 1000; };
	/** a smile for everybody */
	M.emoji = i => { const m = { k: 'e', p: M.me, i }; if (R.net && M.on) R.net.word(M.id, m); c.emoji(m); };
	function begin(m) { c.wait(false); M.on = true; M.vs = null; M.me = m.me; M.names = m.names.map(String); M.id = m.id; M.at = m.at; M.level = m.level; log = []; rows = []; sure = have = seq = 0; seen = []; sums = new Map(); E = 0; J = 6; checked = 0; was = performance.now(); M.bots = new Set(m.names.map((_, i) => i).filter(i => i >= m.humans)); R.show('room'); if (m.vs) { M.vs = c.duel({ id: m.id, seed: m.seed, level: m.level, me: m.me, names: M.names, humans: m.humans, net: R.net, time: M.time }); return; } c.enter({ seed: m.seed, humans: m.humans, bots: m.names.length - m.humans, me: m.me, level: m.level, ease: m.ease ? 1 : 0 }); if (!lead()) c.game().upTo = 0; }
	function begins(net = R.net, info = R.info) { const ps = info.players, { b: bots, m: mode } = R.opt(info), n = bots ? Math.max(ps.length, Math.min(mode === 1 ? 5 : 8, ps.length + 3)) : ps.length, used = {}, names = Array.from({ length: n }, (_, i) => { const w = ps[i]?.name; if (!w) return BOTS[(i - 1) % 7]; used[w] = (used[w] ?? 0) + 1; return used[w] > 1 ? w.slice(0, 5) + used[w] : w; }), m = { id: 1 + Math.floor(Math.random() * 1e6), seed: Math.floor(Math.random() * 1e9), names, humans: ps.length, vs: mode === 0 ? 1 : 0, level: c.level(), at: net.now() + 3600 }; if (!m.vs && c.ease()) m.ease = 1; net.start(m); begin({ ...m, me: 0 }); }
	/** Time goes on: how many steps are to be made now. dt: seconds since the last call */
	M.steps = now => {
		const g = c.game(), dt = Math.min(1.5, Math.max(0, (now - was) / 1000)); was = now; const t = M.time(now); if (lead()) { if (R.net === null && M.on) { if (t < 0) { E = 0; return 0; } E += dt * RATE; const n = Math.min(24, Math.floor(E - g.n)); if (E - g.n > 24) E = g.n + 24; return Math.max(0, n); } if (t < 0) { E = 0; return 0; } E += dt * RATE; const n = Math.floor(E - g.n); if (n > 90) { E = g.n + 90; return 90; } return Math.max(0, n); }
		if (g.upTo <= 0) return 0; E += dt * RATE; const goal = Math.min(g.upTo, Math.floor(E - J - 2)), n = Math.max(0, goal - g.n); M.stat.wait = g.upTo - g.n; M.stat.lag = E - g.n; return Math.min(n, 30 + (n > 200 ? 60 : 0));
	};
	/** after every step */
	M.stepped = () => { const g = c.game(); if (g.n % CHECK) return; const v = g.sum(); sums.set(g.n, v); if (sums.size > 8) sums.delete(sums.keys().next().value); if (R.net && !R.net.host && g.n > checked) { checked = g.n; R.net.word(M.id, { k: 'sum', n: g.n, v }); } };
	/** Computers that lend a hand: only where the row is made. */
	M.help = () => { if (!M.on || !lead()) return; const g = c.game(); if (g.done) return; for (const i of M.bots) { const p = g.p[i]; if (!p?.on) continue; const L = help(g, p, 0.45, chance); if (L) for (const m of L) R.net ? put(m) : g.act(m); } };
	/** With every picture, and with every message while the page is out of sight. */
	M.pump = () => {
		const t = performance.now(), net = R.net, g = c.game(); if (!M.on || !net) return; if (document.hidden) c.run?.(); if (!net.host) return;
		if (t - castAt >= EVERY - 4) { castAt = t; let a = log.length; while (a > 0 && log[a - 1][0] > g.n - 42 && log.length - a < 120) a--; const F = new Float32Array(2 + (log.length - a) * 4); F[0] = a; F[1] = g.n; for (let i = a, e = 2; i < log.length; i++) for (const v of log[i]) F[e++] = v; net.cast(M.id, () => F); }
		if (t - sureAt > 220) { sureAt = t; net.word(M.id, { k: 'r', a: sure, u: g.n, d: log.slice(sure).flat() }); sure = log.length; }
	};
	/** together with n computers, without any friends */
	M.local = n => { M.alone = n; begin({ id: 1, seed: Math.floor(Math.random() * 1e9), names: ['나', ...BOTS.slice(0, n)], humans: 1, vs: 0, level: c.level(), ease: c.ease(), me: 0, at: performance.now() + 3600 }); };
	M.over = () => M.vs ? M.vs.over : c.game().done;
	function leave() { const a = M.alone; M.alone = 0; c.wait(false); M.on = false; M.vs = null; M.me = -1; c.exit(); R.show(R.net ? 'room' : a ? 'off' : 'in'); }
	/** The ‹ button while playing: asks once more. */
	M.back = () => { if (M.alone) { leave(); return; } const H = R.net?.host; if (!M.over() && R.net && performance.now() - backAt > 2500) { backAt = performance.now(); c.say(H ? '한 번 더 누르면\n모두 방으로 돌아가요' : '한 번 더 누르면\n방에서 나가요', 2.4); return; } if (H) { R.net.lobby(); leave(); } else if (M.over() && R.net) leave(); else { leave(); R.quit(); } };
	M.home = () => { if (R.net?.host) R.net.lobby(); leave(); };
	M.again = () => { if (R.net?.host) begins(); else if (M.alone) M.local(M.alone); else if (!R.net) leave(); };
	/** Words on the two buttons under the result. */
	M.words = won => { const H = R.net?.host; return M.alone ? ['처음으로', won ? '다음 단계' : '다시 하기', true] : !R.net ? ['처음으로', '친구 방 찾기', true] : H ? ['방으로', won ? '다음 단계' : '다시 하기', true] : ['방으로', '방장이 시작하면 계속', false]; };
	M.way = m => R.way(m); return M;
}
