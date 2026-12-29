// A duel: everybody keeps a castle of his own, the last one that stands wins. Every phone reckons only its own beach; attacks and small pictures go from phone to phone by way of the host.
import { Seat, FLY, WAVES_, KIND, might } from './seat.js';
import { write, Ghost } from './snap.js';
import { VER } from './air.js';
import { PACE, RATE } from './game.js';
export { FLY, WAVES_, KIND, BASKET } from './seat.js';
const GAPS = [0.34, 0.34, 0.34, 0.34, 0.42, 0.55, 0.70, 0.85, 1.0], CHARGE = 8;
/** o: { sea, id, seed, level, me, names, humans, net (null: alone with computers), time(): seconds since the start by the host's clock, on(kind, what) } */
export function makeDuel(o) {
	const { me, names, humans, net, on } = o, n = names.length, host = !net || net.host, gap = GAPS[n], F = names.map((name, i) => ({ id: i, name, bot: i >= humans, alive: true, left: false, away: false, place: 0, hp: 1, secs: 0, sent: 0, got: 0, ghost: null, aim: -1, foes: 0 })), clock = () => performance.now() / 1000; let W = null, E = 0, was = performance.now(), snapAt = 0, lock = -1, next = -1, thought = 0, over = false, fairy = 0, ended = 0, held = 0;
	const seat = new Seat({ sea: o.sea, seed: o.seed, id: me, level: o.level }, m => post(m)), D = { seat, F, me, host, net: !!net, get over() { return over; }, get alive() { return F.filter(f => f.alive).length; }, get lock() { return lock; }, get aim() { return next; }, /** how full the power of the wave fairy is (after the own castle has fallen) */ get fairy() { return fairy; }, stat: { snaps: 0, bytes: 0, late: 0 } };
	const /** only the last castle that stands ends it */ END = 1e9, living = i => i >= 0 && i !== me && F[i]?.alive && !F[i].away;
	/** who gets it when nobody was chosen: whoever attacked me last, else the best castle. It is the castle that is seen on the other side of the strait, so it does not change all the time, and not while soldiers of mine are there */
	let face = -1, faceT = -99; const choose = () => { if (living(lock)) return face = lock; const w = want(), t = clock(); if (!living(face) || w >= 0 && w !== face && t > faceT + 9 && !seat.g.ships.some(q => q.w === 0 && q.to === face)) { if (face !== w) faceT = t; face = w; } return face; }, want = () => { if (living(seat.last) && seat.g.t - seat.lastT < 25) return seat.last; let b = -1, B = -1; for (const f of F) if (living(f.id)) { const v = f.hp + (f.id === next ? 0.04 : 0) + ((f.id - me + n) % n) * -0.001; if (v > B) { B = v; b = f.id; } } return b; };
	D.target = i => { lock = lock === i ? -1 : living(i) ? i : lock; next = choose(); return lock; };
	const hitBy = [], when = F.map(() => []), /** how much is on its way to somebody already */ load = i => { const t = clock(); when[i] = when[i].filter(x => t - x < 10); return when[i].length; }, any = f => { const L = F.filter(q => q.alive && !q.away && q.id !== f); if (!L.length) return -1; const r = Math.random(); if (r < 0.28 && F[hitBy[f]]?.alive && !F[hitBy[f]].away && load(hitBy[f]) < 2) return hitBy[f]; if (r < 0.50) return L.map(q => [q.hp + 0.08 * Math.random() - 0.15 * load(q.id), q.id]).sort((a, b) => b[0] - a[0])[0][1]; return L.map(q => [Math.random() / (1 + 1.5 * load(q.id)), q.id]).sort((a, b) => b[0] - a[0])[0][1]; };
	/** something that happens on this phone goes out to all */
	function post(m) { if (over && m.k !== 'e') return; if (m.k === 'a' && !(m.t >= 0 && F[m.t]?.alive && !F[m.t].away)) { if (m.back) return; m.t = m.f === me ? choose() : any(m.f); if (m.t < 0) return; } if (host) relay(m, -1); else { net.word(o.id, m); if (m.k !== 'o') take(m); } }
	/** the host hands it on */
	function relay(m, from) { if (m.k === 'o') { const f = F[m.p]; if (!f?.alive || over) return; m = { ...m, place: D.alive }; from = -1; } if (net) net.word(o.id, m, from); take(m); }
	function take(m) {
		if (m.k === 'a') { const f = F[m.f], t = F[m.t]; if (!f || !t || !FLY[m.w]) return; if (!KIND.has(m.w)) { f.sent++; t.got++; hitBy[m.t] = m.f; when[m.t].push(clock()); } if (m.w === 'army' && m.f === me && seat.sailing) { seat.sailing.to = m.t; seat.sailing.msg = m.id; } if (m.w !== 'home') on('fly', m); if (m.t === me) { if (seat.dead) return; const s = seat.hit(m); if (s >= 0 && !KIND.has(m.w)) { on('warn', { m, s: s / PACE }); post({ k: 'h', f: me, t: m.f, id: m.id, w: m.w, s: Math.round(s / PACE * 10) / 10 }); } } else if (W && t.bot) { W.postMessage({ k: 'a', m }); if (Math.random() < 0.13) setTimeout(() => { if (!over && t.alive) post({ k: 'e', p: t.id, i: [1, 2, 3, 4][Math.floor(Math.random() * 4)] }); }, 900 + 1500 * Math.random()); } }
		else if (m.k === 'h') { if (m.t === me) on('eta', m); on('surge', m); } else if (m.k === 'e') on('emoji', m); else if (m.k === 'w') { const f = F[m.p]; if (f && f.id !== me && f.away !== !!m.v) { f.away = !!m.v; next = choose(); if (f.alive) on('away', f); } }
		else if (m.k === 'o') { const f = F[m.p]; if (!f || !f.alive) return; f.alive = false; f.place = m.place; f.secs = m.s; f.hp = 0; f.left = !!m.left; if (m.p === me) fairy = 0; else if (!seat.dead) /* soldiers of mine who are on the way there or have landed come back */ for (const q of seat.g.ships.filter(q => q.w === 0 && q.to === m.p)) { seat.g.ships.splice(seat.g.ships.indexOf(q), 1); if (q.n > (q.done ?? 0)) seat.g.homeward(me, q.n - (q.done ?? 0), 0); } next = choose(); on('out', f); if (host && D.alive <= 1) ended = clock() + (n > 2 ? 0.8 : 1.2); }
		else if (m.k === 'end') { m.S?.forEach?.(([a, b], i) => { if (F[i]) { F[i].sent = a; F[i].got = b; } }); finish(m.L); }
	}
	/** host: who is where when it is over */
	function judge() { if (F[me].alive) F[me].hp = seat.g.hp; const L = F.filter(f => f.alive).sort((a, b) => b.hp - a.hp); const m = { k: 'end', L: L.map((f, i) => [f.id, i + 1, Math.round(f.hp * 100)]), S: F.map(f => [f.sent, f.got]) }; if (net) net.word(o.id, m); finish(m.L); }
	function finish(L) { if (over) return; for (const [i, place, hp] of L) { const f = F[i]; if (!f) continue; f.place = place; f.hp = hp / 100; f.secs = Math.round(seat.g.t); } over = true; const w = F.find(f => f.place === 1) ?? F[me]; D.winner = w.id; if (!seat.dead) seat.g.stop(w.id === me); W?.postMessage({ k: 'win', p: w.id }); on('end', w); }
	/** from the wire. m: a word, p: who says it (host only) */
	D.word = (m, p) => { if (!m || typeof m !== 'object') return; if (!host) return take(m); if (m.k === 'a' ? m.f !== p || !F[p].alive && m.w !== 'fairy' && m.w !== 'gift' && m.w !== 'home' : m.k === 'h' ? m.f !== p : (m.p ?? -1) !== p) return; if (m.k === 'a' && (!FLY[m.w] || !(m.v < 60))) return; if (m.k === 'a' && !(F[m.t]?.alive)) return; relay(m, p); };
	/** a small picture comes in. A: numbers, p: from whom (host only) */
	D.places = (A, p) => { if (!A.length) return; const b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), q = b[0]; if (host && q !== p) return; if (host && net) net.cast(o.id, s => s === q ? null : A); see(b); };
	const see = b => { const f = F[b[0]]; if (!f || f.id === me || !f.ghost) return; D.stat.snaps++; D.stat.bytes += b.length; if (!f.ghost.take(b, clock())) return; if (f.alive && !over) f.hp = f.ghost.g.hp; f.aim = f.ghost.aim; };
	D.left = p => { if (host && F[p]?.alive && !over) relay({ k: 'o', p, s: Math.round(seat.g.t), left: 1 }, -1); };
	/** somebody shows another app for a while: his castle stands still, nobody strikes it */
	D.away = (p, v) => { const m = { k: 'w', p, v: v ? 1 : 0 }; if (host) relay(m, -1); else take(m); };
	/** the line to the host is gone */
	D.lost = () => { if (over) return; D.cut = true; const L = F.filter(f => f.alive).sort((a, b) => b.hp - a.hp || (b.id === me) - (a.id === me)); finish(L.map((f, i) => [f.id, i + 1, Math.round(f.hp * 100)])); };
	/** What the owner of this phone does: a smile for everybody, the help of the fairy */
	D.emoji = i => post({ k: 'e', p: me, i }); D.magic = (w, to) => { if (fairy < 1 || over || !living(to)) return false; fairy = 0; seat.send(w, to); return true; };
	/** alone with computers time may stand still while something is chosen */
	D.hold = v => { if (net || !!held === !!v) return; const t = performance.now(); if (v) held = t; else { o.shift?.(t - held); was = t; held = 0; } W?.postMessage({ k: 'hold', v: v ? 1 : 0 }); };
	/** how many steps are to be made now */
	D.steps = now => { const g = seat.g, dt = Math.min(1.5, Math.max(0, (now - was) / 1000)), t = o.time(now); was = now; if (seat.dead && !over) fairy = Math.min(1, fairy + dt / CHARGE); if (t < 0) { E = 0; return 0; } const off = t * RATE - E; if (Math.abs(off) > 45 && Math.abs(off) < 260) E += off * Math.min(1, dt); E += dt * RATE; const k = Math.floor(E - g.n); if (k > 90) { E = g.n + 90; return 90; } return Math.max(0, k); };
	/** what has happened on the own beach goes on to the others; gives back what is to be told */
	D.read = E_ => { const L = seat.read(E_); for (const e of E_) if (e.k === 'over' && e.won && host && !over) ended = clock(); return L; };
	/** with every picture, and while the page is out of sight */
	D.pump = () => { if (held) return; const t = clock(); if (!over && F[me].alive) F[me].hp = seat.g.hp; if (t > thought) { thought = t + 0.4; next = choose(); for (const f of F) f.foes = 0; for (const f of F) if (f.alive && living(f.aim)) F[f.aim].foes++; } if (host && !ended && !over && o.time() * PACE > END) ended = t; if (ended && t >= ended && !over) judge(); const i = F.findIndex(f => f.id !== me && !f.ghost); if (i >= 0 && t > (D.made ?? 0)) { D.made = t + 0.12; F[i].ghost = new Ghost(o.sea, o.seed, o.level, i); } if (!net || t < snapAt || seat.g.n === 0) return; snapAt = Math.max(t, snapAt + gap); if (seat.dead && seat.g.t > seat.g.fell + 9) return; const b = write(seat.g, { aim: next, combo: seat.combo }), A = new Float32Array(b.buffer); if (host) net.cast(o.id, () => A); else net.places(o.id, A); };
	D.stop = () => { over = true; W?.postMessage({ k: 'stop' }); W?.terminate(); W = null; };
	if (host && humans < n) { W = new Worker(new URL('./castle/bots.js?v=13', location.href)); W.onmessage = ({ data: m }) => { if (m.k === 's') { see(m.b); if (net) { const A = new Float32Array(m.b.buffer); net.cast(o.id, () => A); } } else if (m.k === 'm') { if (m.m.k === 'a' || m.m.k === 'h' || m.m.k === 'o') post(m.m); } }; W.onerror = e => { console.warn('bots', e.message); }; const S = o.skills ?? [0.34, 0.44, 0.28, 0.48, 0.38, 0.42, 0.32]; W.postMessage({ k: 'start', sea: new URL(`./castle/sea.wasm${VER}`, location.href).href, seats: F.filter(f => f.bot).map((f, i) => ({ id: f.id, skill: Math.min(0.9, S[i % 7] + 0.07 * (o.level - 1)) })), seed: o.seed, dice: (Math.random() * 1e9) | 0, level: o.level, gap, in: -o.time() }); }
	next = choose(); return D;
}
void WAVES_; void might;
