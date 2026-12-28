// The desert for several phones: one clock for all. Every phone steers its own worm and tells the others where it is; what changes the land goes through the host, in one order for all.
import { makeRoom } from './room.js';
import { SIZE as N } from './worms.js';
const NET = './net.js?v=2', EVERY = 33;
export const BOTS = ['모래바람', '전갈', '사막여우', '신기루', '노을', '도마뱀', '별똥별'];
/** c: { game(), enter(o), exit(), say(text, sec), color(i) } */
export function makeMulti(c) {
	const M = { on: false, me: -1, names: [], id: 0, at: 0, off: 0, stat: { sent: 0, got: 0, words: 0, whole: 0 } }; let last = [], heard = [], sentAt = 0, backAt = 0;
	const R = M.room = makeRoom({ net: NET, game: { id: 'plankswm-r1-', digits: 3, v: 1 }, others: [{ digits: 5, page: './plinko-3d.html' }, { digits: 4, page: './downhill.html' }, { digits: 6, page: './rally.html' }, { digits: 2, page: './castle.html' }], title: '지렁이 땅따먹기', color: c.color, racing: () => M.on, start: (net, info) => begins(net, info),
		how: '친구들과 같은 사막에서 땅을 넓혀요. 친구가 땅 밖에 남긴 빛줄을 머리로 끊으면 그 땅까지 내 것이 돼요.', on: {
			start: begin, joined(n) { if (M.on) c.say(`${n} 들어왔어요`); }, places(A, id, seat) {
				if (!M.on || id !== M.id) return; const g = c.game(); M.stat.got++; if (R.net?.host) { const w = g.w[seat]; if (!w || A.length !== N || A[0] !== seat || w.gone) return; if (w.away) { w.away = false; w.net = true; w.T = []; } last[seat] = A; heard[seat] = performance.now(); g.hear(A, 0); if (document.hidden) M.pump(); } else for (let o = 0; o + N <= A.length; o += N) g.hear(A, o); },
			/** What a guest has seen goes to the host's judgement; what the host has settled counts for all. */
			word(m, id, seat) { if (!M.on || id !== M.id || !m || typeof m !== 'object') return; const g = c.game(); M.stat.words++; if (!R.net?.host) return g.act(m); if (m.k === 'whole') { M.stat.whole++; g.out.push(g.whole()); } else g.judge(m, seat); },
			left(name, p) { if (!M.on) return; const g = c.game(), w = g.w[p]; if (w) { g.adopt(w); last[p] = null; } c.say(`${name} 나갔어요`); },
			lobby() { leave(); }, lost(why) { if (!M.on) return false; const g = c.game(); g.host = true; for (const w of g.w) if (w.net) g.adopt(w); g.out.length = 0; c.say(M.over() ? why : '연결이 끊겨 남은 시간은 혼자 해요'); return true; } } });
	Object.defineProperty(M, 'net', { get: () => R.net });
	/** Seconds since the start on the clock all share. */
	M.time = t => { if (R.net) M.off = R.net.host ? 0 : R.net.off; return ((t ?? performance.now()) + M.off - M.at) / 1000; };
	function begin(m) { M.on = true; M.me = m.me; M.names = m.names.map(String); M.id = m.id; M.at = m.at; last = []; heard = []; sentAt = 0; R.show('room'); c.enter({ seed: m.seed, n: m.names.length, humans: m.humans, me: m.me, host: !!R.net?.host }); }
	function begins(net = R.net, info = R.info) {
		const ps = info.players, n = info.bots ? 8 : ps.length, seen = {}, names = Array.from({ length: n }, (_, i) => { const w = ps[i]?.name; if (!w) return BOTS[i - 1]; seen[w] = (seen[w] ?? 0) + 1; return seen[w] > 1 ? w.slice(0, 5) + seen[w] : w; });
		const m = { id: 1 + Math.floor(Math.random() * 1e6), seed: Math.floor(Math.random() * 1e9), names, humans: ps.length, at: net.now() + 3700 }; net.start(m); begin({ ...m, me: 0 });
	}
	/** Called with every picture, and by every message while the page is out of sight. */
	M.pump = () => {
		const t = performance.now(), net = R.net; if (!M.on || !net) return; const g = c.game(); for (const m of g.out.splice(0)) net.word(M.id, m);
		if (net.host) for (let i = 1; i < g.humans; i++) { const w = g.w[i]; if (w.net && g.t > 2 && t - (heard[i] ?? M.at) > 2500) { w.net = false; w.away = true; w.idle = 99; last[i] = null; } } // no word from that phone: the computer steers until the phone is back
		if (t - sentAt < EVERY - 4) return; sentAt = t; M.stat.sent++;
		if (!net.host) { const A = new Float32Array(N); g.tell(g.w[M.me], A, 0); net.places(M.id, A); return; }
		const own = g.w.map((w, i) => { if (w.net) return last[i]; const A = new Float32Array(N); g.tell(w, A, 0); return A; });
		net.cast(M.id, p => { const L = own.filter((A, i) => A && i !== p), F = new Float32Array(L.length * N); L.forEach((A, i) => F.set(A, i * N)); return F; });
	};
	M.over = () => c.game().done;
	function leave() { M.on = false; M.me = -1; c.exit(); R.show(R.net ? 'room' : 'in'); }
	/** The ‹ button while playing: asks once more. */
	M.back = () => { const H = R.net?.host; if (!M.over() && R.net && performance.now() - backAt > 2500) { backAt = performance.now(); c.say(H ? '한 번 더 누르면 모두 방으로 돌아가요' : '한 번 더 누르면 방에서 나가요', 2.4); return; } if (H) { R.net.lobby(); leave(); } else if (M.over() && R.net) leave(); else { leave(); R.quit(); } };
	M.home = () => { if (R.net?.host) R.net.lobby(); leave(); };
	M.again = () => { if (R.net?.host) begins(); else if (!R.net) leave(); };
	/** Words on the two buttons under the result. */
	M.words = () => { const H = R.net?.host; return !R.net ? ['처음으로', '친구 방 찾기', true] : H ? ['방으로', '한 번 더', true] : ['방으로', '방장이 시작하면 출발', false]; };
	return M;
}
