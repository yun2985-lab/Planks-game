// The mountain for several phones: one clock for all, every phone tells the others about the marbles it steers.
import { makeRoom } from './room.js';
import { SIZE as N } from './race.js';
const NET = './net.js?v=5', EVERY = 33;
/** c: { race(), enter(o), exit(), say(text), color(i), over() } */
export function makeMulti(c) {
	const M = { on: false, me: -1, names: [], id: 0, at: 0, off: 0, stat: { sent: 0, got: 0 } }; let last = [], heard = [], sentAt = 0, backAt = 0;
	const R = M.room = makeRoom({ net: NET, game: { id: 'planksdh-r1-', digits: 4, v: 4 }, others: [{ digits: 5, page: './plinko-3d.html' }, { digits: 6, page: './rally.html' }, { digits: 3, page: './worm.html' }, { digits: 2, page: './castle.html' }], title: '우주 지렁이 다운힐', color: c.color, racing: () => M.on, start: (net, info) => startRace(net, info),
		how: '친구들과 우주 정거장에서 함께 뛰어내려 설산 골대까지 달려요. 화면을 누른 채 밀면 그쪽으로 움직여요. 상자에서 나온 아이템으로 앞사람을 따라잡아요.', on: {
			start: begin, joined(n) { if (M.on) c.say(`${n} 들어왔어요`); }, places(A, id, seat) {
				if (!M.on || id !== M.id) return; const race = c.race(); M.stat.got++; if (R.net?.host) { const b = race.balls[seat]; if (!b || A.length !== N || A[0] !== seat || b.gone) return; if (b.away) { b.away = false; b.net = true; } last[seat] = A; heard[seat] = performance.now(); race.hear(A, 0); if (document.hidden) M.pump(); } else for (let o = 0; o + N <= A.length; o += N) race.hear(A, o); },
			/** Something was thrown, or came to its end. The host passes it on, but only what belongs to that seat. */
			word(m, id, seat) { if (!M.on || id !== M.id || !m || typeof m !== 'object') return; if (R.net?.host) { if ((m.k === 'hit' ? m.to : m.by) !== seat) return; R.net.word(M.id, m, seat); } c.race().act(m); },
			left(name, p) { if (!M.on) return; const b = c.race().balls[p]; if (b) { c.race().adopt(b); last[p] = null; } c.say(`${name} 나갔어요`); },
			lobby() { leave(); }, lost(why) { if (!M.on) return false; for (const b of c.race().balls) if (b.net) c.race().adopt(b); c.say(M.over() ? why : '연결이 끊겨 남은 길은 혼자 달려요'); return true; } } });
	Object.defineProperty(M, 'net', { get: () => R.net });
	/** Seconds since the start on the clock all share. */
	M.time = t => { if (R.net) M.off = R.net.host ? 0 : R.net.off; return ((t ?? performance.now()) + M.off - M.at) / 1000; };
	function begin(m) { M.on = true; M.me = m.me; M.names = m.names.map(String); M.id = m.id; M.at = m.at; last = []; heard = []; sentAt = 0; R.show('room'); c.enter({ seed: m.seed, n: m.names.length, humans: m.humans, me: m.me, host: !!R.net?.host }); }
	function startRace(net = R.net, info = R.info) {
		const ps = info.players, n = info.bots ? 8 : ps.length, seen = {}, names = Array.from({ length: n }, (_, i) => { const w = ps[i]?.name; if (!w) return '컴퓨터' + (i + 1); seen[w] = (seen[w] ?? 0) + 1; return seen[w] > 1 ? w.slice(0, 5) + seen[w] : w; });
		const m = { id: 1 + Math.floor(Math.random() * 1e6), seed: Math.floor(Math.random() * 1e9), names, humans: ps.length, at: net.now() + 3700 }; net.start(m); begin({ ...m, me: 0 });
	}
	/** Called with every picture, and by every message while the page is out of sight. */
	M.pump = () => {
		const t = performance.now(), net = R.net; if (!M.on || !net) return; const race = c.race(); for (const m of race.out.splice(0)) net.word(M.id, m);
		if (net.host) for (let i = 1; i < race.humans; i++) { const b = race.balls[i]; if (b.net && race.t > 2 && t - (heard[i] ?? M.at) > 2500) { b.net = false; b.away = true; b.idle = 9; last[i] = null; } } // no word from that phone: it rolls on by itself until the phone is back
		if (t - sentAt < EVERY - 4) return; sentAt = t; M.stat.sent++;
		if (!net.host) { const A = new Float32Array(N); race.tell(race.balls[M.me], A, 0); net.places(M.id, A); return; }
		const own = race.balls.map((b, i) => { if (b.net) return last[i]; const A = new Float32Array(N); race.tell(b, A, 0); return A; });
		net.cast(M.id, p => { const L = own.filter((A, i) => A && i !== p), F = new Float32Array(L.length * N); L.forEach((A, i) => F.set(A, i * N)); return F; });
	};
	M.over = () => c.race().balls.every(b => !b.human || b.fin || b.gone); // everybody is down: no need to wait for the computer's marbles
	function leave() { M.on = false; M.me = -1; c.exit(); R.show(R.net ? 'room' : 'in'); }
	/** The ‹ button while riding: asks once more. */
	M.back = () => { const H = R.net?.host, me = c.race().balls[M.me]; if (!(H ? M.over() : me.fin) && R.net && performance.now() - backAt > 2500) { backAt = performance.now(); c.say(H ? '한 번 더 누르면 모두 방으로 돌아가요' : '한 번 더 누르면 방에서 나가요', 2.4); return; } if (H) { R.net.lobby(); leave(); } else if (me.fin && R.net) leave(); else { leave(); R.quit(); } };
	M.home = () => { if (R.net?.host) R.net.lobby(); leave(); };
	M.again = () => { if (R.net?.host) startRace(); else if (!R.net) leave(); };
	/** Words on the two buttons under the result. */
	M.words = () => { const H = R.net?.host, o = M.over(); return !R.net ? ['처음으로', '친구 방 찾기', true] : H ? ['방으로', o ? '한 번 더' : '친구를 기다리는 중', o] : ['방으로', '방장이 시작하면 출발', false]; };
	return M;
}
