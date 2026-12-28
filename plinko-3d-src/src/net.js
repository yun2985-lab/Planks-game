// Rooms: one phone (the host) decides the order of shots and the clock; the others follow it over direct browser-to-browser links.
import { Peer } from 'peerjs';
export const PROTO = 6, MAX = 8; const PRE = 'planks3d-r1-', local = location.hostname === 'localhost' && new URLSearchParams(location.search).get('peer');
const opts = local ? { host: 'localhost', port: +local, path: '/', secure: false, debug: 0, config: { iceServers: [] } } : { debug: 0 };
const cleanName = s => String(s ?? '').replace(/[\u0000-\u001f<>&"'`]/g, '').trim().slice(0, 6);
const zip = async s => typeof CompressionStream === 'undefined' ? s : new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
const unzip = async d => typeof d === 'string' ? d : new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
const WHY = { 'peer-unavailable': '그 번호의 방이 없어요. 번호를 확인해 주세요.', network: '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'server-error': '접속 서버가 응답하지 않아요. 잠시 뒤 다시 해주세요.', 'socket-error': '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'browser-incompatible': '이 브라우저는 멀티를 지원하지 않아요. 크롬이나 사파리로 열어 주세요.' };
/** A phone reports to the meeting server under this number. What goes wrong with the server later on must not end the game: the phones are linked with each other directly by then. */
const open = id => new Promise((ok, no) => { const p = id ? new Peer(id, opts) : new Peer(opts), bad = e => { clearTimeout(t); p.destroy(); no(e); }, t = setTimeout(() => bad({ type: 'network' }), 15000); p.once('error', bad); p.once('open', () => { clearTimeout(t); p.off('error', bad); p.on('error', () => { }); ok(p); }); });
/** A seat is kept for a while when a line breaks; its owner calls again by himself and gets a copy of the race. */
const KEEP = 15000, secret = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2), pause = ms => new Promise(f => setTimeout(f, ms));

/** on: { room(info), start(copyText, info), tick(n, fires, print), copy(text), lobby(), lost(why) } */
export async function host(me, on) {
	let peer, code; for (let i = 0; ; i++) { code = String(10000 + Math.floor(Math.random() * 90000)); try { peer = await open(PRE + code); break; } catch (e) { if (e.type !== 'unavailable-id' || i > 5) throw Error(WHY[e.type] ?? WHY.network); } }
	const seats = [{ name: cleanName(me.name) || '방장', c: null, at: 0 }], R = { host: true, code, me: 0, bots: true, busy: false, seats }; let dead = false; const inbox = [];
	const send = (s, m) => { try { if (s.c?.open) s.c.send(m); } catch { } }, all = m => seats.forEach(s => s.c && send(s, m));
	const info = () => ({ code, bots: R.bots, busy: R.busy, players: seats.map(s => ({ name: s.name })) }), room = () => { seats.forEach((s, i) => s.c && send(s, { t: 'room', you: i, key: s.key, ...info() })); on.room({ you: 0, ...info() }); };
	const drop = s => { const i = seats.indexOf(s); if (i < 1) return; seats.splice(i, 1); try { s.c.close(); } catch { } on.left?.(s.name); room(); };
	peer.on('connection', c => { let s = { name: '손님', c, at: performance.now(), p: -1, key: secret() }, known = false; c.on('data', m => { if (!m || typeof m !== 'object' || s.c !== c) return; s.at = performance.now();
		if (m.t === 'back' && !known) { const o = seats.find(x => x.c && x.key === m.key); if (!o || m.v !== PROTO) return send(s, { t: 'no', why: '자리를 비운 사이에 게임이 지나갔어요. 다시 들어와 주세요.' }); const old = o.c; s = o; known = true; s.c = c; s.at = performance.now(); try { old.close(); } catch { } send(s, { t: 'here', you: seats.indexOf(s), key: s.key, ...info() }); if (R.busy && s.p > 0) s.want = true; return; }
		if (m.t === 'hi' && !known) { if (m.v !== PROTO) return send(s, { t: 'no', why: '게임 버전이 달라요. 새로고침한 뒤 다시 들어와 주세요.' }); if (seats.length >= MAX) return send(s, { t: 'no', why: '방이 꽉 찼어요. (최대 8명)' }); known = true; s.name = cleanName(m.name) || '손님' + seats.length; seats.push(s); on.joined?.(s.name); room(); }
		else if (!known) return; else if (m.t === 'fire' && s.p > 0 && Number.isFinite(m.a)) { if (inbox.length < 64) inbox.push([s.p, Math.round(m.a * 1e4) / 1e4, m.k ? 1 : 0]); } else if (m.t === 'sync') { if (performance.now() - (s.sync ?? -1e4) > 700) { s.sync = performance.now(); s.want = true; } } else if (m.t === 'bye') drop(s); });
		c.on('error', () => { }); });
	let calls = 0; const call = () => { if (dead || peer.destroyed || calls) return; calls = setTimeout(() => { calls = 0; if (!dead && !peer.destroyed && peer.disconnected) try { peer.reconnect(); } catch { } }, 1200); }; peer.on('disconnected', call);
	let was = performance.now(); const watch = setInterval(() => { const n = performance.now(), nap = n - was; was = n; if (nap > 6000) for (const s of seats) s.at += nap; /* this phone itself was asleep */ if (peer.disconnected) call(); all({ t: 'p' }); for (const s of seats.slice(1)) if (n - s.at > KEEP) drop(s); }, 2000);
	return Object.assign(R, {
		room, setBots(v) { R.bots = v; room(); }, inbox,
		async start(copy, names) { R.busy = true; seats.forEach((s, i) => s.p = i); const z = await zip(copy); seats.forEach((s, i) => s.c && send(s, { t: 'start', z, me: i, names })); },
		fire(a, k) { inbox.push([0, Math.round(a * 1e4) / 1e4, k ? 1 : 0]); }, tick(n, fires, h) { all({ t: 'k', n, f: fires, h }); }, wants: () => seats.some(s => s.want),
		async copy(n, text) { const w = seats.filter(s => s.want); w.forEach(s => s.want = false); const z = await zip(text); w.forEach(s => send(s, { t: 'copy', n, z })); },
		lobby() { R.busy = false; seats.forEach(s => s.p = -1); all({ t: 'lobby' }); room(); }, close() { dead = true; clearInterval(watch); all({ t: 'end' }); setTimeout(() => peer.destroy(), 300); } });
}
export async function join(code, me, on) {
	let peer = null, c = null, at = performance.now(), was = at, dead = false, watch = 0, key = '', trying = false, q = Promise.resolve(); // copies unpack in order with the ticks around them
	const G = { host: false, code, me: -1, send(m) { try { if (c?.open) c.send(m); } catch { } }, /** tests: the line breaks */ cut() { c?.peerConnection?.close(); c?.close(); } }, stop = why => { if (dead) return; dead = true; clearInterval(watch); setTimeout(() => peer?.destroy(), 200); if (why) on.lost(why); };
	const hear = m => { at = performance.now(); if (m.t === 'p') return; q = q.then(async () => { if (dead) return;
		if (m.t === 'room' || m.t === 'here') { G.me = m.you; G.info = m; key = m.key ?? key; on.room(m); } else if (m.t === 'start') on.start(await unzip(m.z), m); else if (m.t === 'k') on.tick(m.n, m.f, m.h); else if (m.t === 'copy') on.copy(await unzip(m.z), m.n); else if (m.t === 'lobby') on.lobby(); else if (m.t === 'end') stop('방장이 방을 닫았어요.'); }).catch(e => console.warn(e)); };
	/** a new line to the host; done when he has answered */
	const link = async (hello, ms) => { let p; try { p = await open(); } catch (e) { throw Object.assign(Error(WHY[e.type] ?? WHY.network), { slow: true }); }
		return new Promise((ok, fail) => { const k = p.connect(PRE + code, { reliable: true, serialization: 'binary' }); let done = false; const bad = (why, o) => { if (done) return; done = true; clearTimeout(t); setTimeout(() => p.destroy(), 60); fail(Object.assign(Error(why), o)); }, t = setTimeout(() => bad('방장 기기와 연결하지 못했어요. 두 사람이 같은 와이파이를 쓰면 더 잘 돼요.', { slow: true }), ms), err = e => bad(WHY[e.type] ?? '방에 연결하지 못했어요. 다시 해주세요.', { slow: e.type !== 'peer-unavailable' });
			p.on('error', err); k.on('error', err); k.on('open', () => k.send(hello())); k.on('close', () => { if (!done) bad('방에 연결하지 못했어요. 다시 해주세요.', { slow: true }); else if (c === k && !dead) again(); });
			k.on('data', m => { if (!m || typeof m !== 'object') return; if (!done) { if (m.t === 'no') return bad(String(m.why), { no: true }); if (m.t !== 'room' && m.t !== 'here') return; done = true; clearTimeout(t); const old = peer; peer = p; c = k; if (old) setTimeout(() => old.destroy(), 100); hear(m); ok(); return; } if (c === k) hear(m); }); }); };
	/** the line is cut or silent: call again until the host answers or patience is at an end */
	async function again() { if (trying || dead) return; trying = true; const from = at; while (!dead && (at === from || !c?.open)) { try { await link(() => ({ t: 'back', key, v: PROTO }), 9000); break; } catch (e) { if (e.no) { stop(e.message); break; } await pause(1200); } } trying = false; }
	for (let i = 0; ; i++) try { await link(() => ({ t: 'hi', v: PROTO, name: me.name }), 11000); G.ok = true; break; } catch (e) { if (!e.slow || i > 2) { dead = true; throw e; } }
	was = performance.now(); watch = setInterval(() => { const n = performance.now(), nap = n - was; was = n; if (nap > 5000) at += nap; G.send({ t: 'p' }); const s = n - at; if (s > 5000) again(); if (s > 15000) stop('방장과 연결이 끊겼어요.'); }, 1000);
	return Object.assign(G, { fire(a, k) { G.send({ t: 'fire', a, k: k ? 1 : 0 }); }, sync() { G.send({ t: 'sync' }); }, close() { G.send({ t: 'bye' }); setTimeout(() => stop(), 150); } });
}
