// Rooms for up to 8 phones, for any game. One phone is the host, the others are linked to it directly, browser to browser (WebRTC by way of PeerJS).
// Two lines to everybody: a sure one for words (who is here, start, leave) and a quick one for places, where a late packet is simply lost.
import { Peer } from 'peerjs';
export const MAX = 8;
const local = location.hostname === 'localhost' && new URLSearchParams(location.search).get('peer'), now = () => performance.now();
const opts = local ? { host: 'localhost', port: +local, path: '/', secure: false, debug: 0, config: { iceServers: [] } } : { debug: 0 };
const cleanName = s => String(s ?? '').replace(/[\u0000-\u001f<>&"'`]/g, '').trim().slice(0, 6);
const WHY = { 'peer-unavailable': '그 번호의 방이 없어요. 번호를 확인해 주세요.', network: '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'server-error': '접속 서버가 응답하지 않아요. 잠시 뒤 다시 해주세요.', 'socket-error': '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'browser-incompatible': '이 브라우저는 멀티를 지원하지 않아요. 크롬이나 사파리로 열어 주세요.' };
/** A phone reports to the meeting server under this number. What goes wrong with the server later on must not end the game: the phones are linked with each other directly by then. */
const open = id => new Promise((ok, no) => { const p = id ? new Peer(id, opts) : new Peer(opts), bad = e => { clearTimeout(t); p.destroy(); no(e); }, t = setTimeout(() => bad({ type: 'network' }), 15000); p.once('error', bad); p.once('open', () => { clearTimeout(t); p.off('error', bad); p.on('error', () => { }); ok(p); }); });
const bytes = b => b instanceof ArrayBuffer ? b : ArrayBuffer.isView(b) ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : null, HEAD = 5; // kind, sender's clock, echo of the receiver's clock, how long that was held, number of the race

/** The quick line on an open link; where a browser refuses it the sure one carries the places too. LAG (tests only): { ms, more, lost }. */
function quickLine(c, got) {
	const take = b => { b = bytes(b); if (!b || b.byteLength < HEAD * 8) return; const L = local && globalThis.LAG; if (L) { if (Math.random() < L.lost) return; setTimeout(() => got(b), L.ms + Math.random() * L.more); } else got(b); };
	let d = null; try { d = c.peerConnection.createDataChannel('q', { negotiated: true, id: 40, ordered: false, maxRetransmits: 0 }); d.binaryType = 'arraybuffer'; d.onmessage = e => take(e.data); d.onerror = () => { }; } catch { d = null; }
	const put = b => { try { if (d?.readyState === 'open') { if (d.bufferedAmount < 60000) d.send(b); } else if (c.open) c.send({ t: 'q', b }); } catch { } };
	return { take, get quick() { return d?.readyState === 'open'; }, /** head: up to five numbers, body: Float32Array or nothing */ send(head, body) { const b = new ArrayBuffer(HEAD * 8 + (body?.byteLength ?? 0)); new Float64Array(b, 0, HEAD).set(head); if (body) new Float32Array(b, HEAD * 8).set(body); put(b); } };
}
const head = b => new Float64Array(b, 0, HEAD), body = b => new Float32Array(b, HEAD * 8);

/** game: { id, digits, v }. on: { room(info), start(message), places(numbers, race, seat), word(what, race, seat), joined(name), left(name, place), lobby(), lost(why),
 *  away(seat or nothing, yes/no): somebody (for a guest: the host) is not to be heard for a moment, keep: how long a seat is kept for somebody who is silent, patience(): how long a guest waits for the host (both in ms), wait(): the host does not answer yet }
 *  A phone that shows another app for a while stands still altogether, and lines break. So a seat is kept for a while, a guest calls again by himself, and what was said meanwhile is said once more: words are numbered. */
const LOG = 1200, /** tests: what happens on the line */ tale = (...a) => { globalThis.NETLOG?.push(`${Math.round(now() / 100) / 10} ${a.join(' ')}`); }, secret = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2), pause = ms => new Promise(f => setTimeout(f, ms));
export async function host(game, me, on) {
	let peer, code; const lo = 10 ** (game.digits - 1); for (let i = 0; ; i++) { code = String(lo + Math.floor(Math.random() * 9 * lo)); try { peer = await open(game.id + code); break; } catch (e) { if (e.type !== 'unavailable-id' || i > 5) throw Error(WHY[e.type] ?? WHY.network); } }
	const seats = [{ name: cleanName(me.name) || '방장', c: null, at: 0, p: 0 }], R = { host: true, code, bots: true, busy: false, seats, now }, KEEP = on.keep ?? 15000; let dead = false;
	const send = (s, m) => { try { if (s.c?.open) s.c.send(m); } catch { } }, all = m => seats.forEach(s => s.c && send(s, m)), /** numbered and kept */ tell = (s, m) => { m = { ...m, i: ++s.no }; s.log.push(m); if (s.log.length > LOG) s.log.shift(); send(s, m); };
	const info = () => ({ code, bots: R.bots, busy: R.busy, players: seats.map(s => ({ name: s.name, away: s.away ? 1 : 0 })) }), room = () => { seats.forEach((s, i) => s.c && send(s, { t: 'room', you: i, key: s.key, ...info() })); on.room({ you: 0, ...info() }); };
	const drop = s => { const i = seats.indexOf(s); if (i < 1) return; seats.splice(i, 1); try { s.c.close(); } catch { } on.left?.(s.name, s.p); room(); };
	/** a short break is not worth a word */ const away = (s, v) => { if (!!s.away === v || !seats.includes(s)) return; s.away = v; clearTimeout(s.wait); const say = () => { s.told = v; if (s.p > 0) on.away?.(s.p, v); room(); }; if (v) s.wait = setTimeout(say, 1800); else if (s.told) say(); };
	peer.on('connection', c => {
		let s = { name: '손님', c, at: now(), p: -1, echo: 0, heard: 0, no: 0, got: 0, log: [], key: secret(), away: false }, known = false, q = null; const heard = () => { s.at = now(); if (s.away) away(s, false); }, got = b => { if (s.c !== c) return; heard(); s.heard = now(); const h = head(b); s.echo = h[1]; if (h[0] === 0) s.q.send([0, now(), s.echo, 0]); else if (known && s.p > 0) on.places(body(b), h[4], s.p); };
		c.on('open', () => { q = quickLine(c, got); if (s.c === c) s.q = q; }); c.on('data', m => { if (!m || typeof m !== 'object' || s.c !== c) return;
			if (m.t === 'back' && !known) { const o = seats.find(x => x.c && x.key === m.key); tale('back', o?.p, 'got', m.got, 'of', o?.no); if (!o || m.v !== game.v) return send(s, { t: 'no', why: '자리를 비운 사이에 게임이 지나갔어요. 다시 들어와 주세요.' }); const old = o.c; s = o; known = true; s.c = c; s.q = q; try { old.close(); } catch { } send(s, { t: 'here', got: s.got, you: seats.indexOf(s), key: s.key, ...info() }); for (const w of s.log) if (w.i > m.got) send(s, w); heard(); return; }
			heard(); if (m.t === 'q') return s.q?.take(m.b); if (m.i) { if (m.i <= s.got) return; s.got = m.i; }
			if (m.t === 'hi' && !known) { if (m.v !== game.v) return send(s, { t: 'no', why: '게임 버전이 달라요. 새로고침한 뒤 다시 들어와 주세요.' }); if (seats.length >= MAX) return send(s, { t: 'no', why: '방이 꽉 찼어요. (최대 8명)' }); known = true; s.name = cleanName(m.name) || '손님' + seats.length; seats.push(s); on.joined?.(s.name); room(); } else if (known && m.t === 'g' && s.p > 0) on.word?.(m.d, m.r, s.p); else if (known && m.t === 'bye') drop(s); });
		const cut = () => { if (s.c === c && known) { tale('line closed', s.p); away(s, true); } }; c.on('close', cut); c.on('error', cut); });
	let calls = 0; const call = () => { if (dead || peer.destroyed || calls) return; calls = setTimeout(() => { calls = 0; if (!dead && !peer.destroyed && peer.disconnected) try { peer.reconnect(); } catch { } }, 1200); };
	peer.on('disconnected', () => { tale('no server'); call(); }); peer.on('open', () => tale('server again')); peer.on('error', () => { if (peer.disconnected) call(); });
	let was = now(); const watch = setInterval(() => { const n = now(), nap = n - was; was = n; if (nap > 6000) { tale('slept', nap | 0); /* this phone itself was asleep: nobody else is to blame */ for (const s of seats) s.at += nap; if (!peer.disconnected && nap > 20000) try { peer.disconnect(); } catch { } } if (peer.disconnected) call(); all({ t: 'p' }); for (const s of seats.slice(1)) { const q = n - s.at; if (q > KEEP) drop(s); else if (q > 5000) away(s, true); } }, 2000);
	return Object.assign(R, { room, setBots(v) { R.bots = v; room(); }, start(m) { for (const s of seats.slice(1)) if (s.away) drop(s); R.busy = true; seats.forEach((s, i) => { s.p = i; if (s.c) tell(s, { t: 'start', me: i, ...m }); }); room(); },
		/** a word about the race to all but one */ word(race, d, not) { for (const s of seats) if (s.c && s.p > 0 && s.p !== not) tell(s, { t: 'g', r: race, d }); },
		/** places for everyone in the race; f(seat) gives the numbers for one of them */ cast(race, f) { const n = now(); for (const s of seats) if (s.q && s.p > 0 && !s.away) s.q.send([1, n, s.echo, n - s.heard, race], f(s.p)); },
		lobby() { R.busy = false; seats.forEach((s, i) => { if (i) s.p = -1; if (s.c) tell(s, { t: 'lobby' }); }); room(); }, close() { dead = true; clearInterval(watch); all({ t: 'end' }); setTimeout(() => peer.destroy(), 300); } });
}
export async function join(game, code, me, on) {
	let peer = null, c = null, q = null, at = now(), was = at, dead = false, watch = 0, S = [], off = null, key = '', heardNo = 0, no = 0, log = [], gone = false, told = false, wt = 0, trying = false;
	const raw = m => { try { if (c?.open) c.send(m); } catch { } }, tell = m => { m = { ...m, i: ++no }; log.push(m); if (log.length > LOG) log.shift(); raw(m); };
	const G = { host: false, code, send: raw, /** the host's clock */ now: () => now() + (off ?? 0), get off() { return off ?? 0; }, get ping() { return Math.min(...S.map(s => s[0])); }, get quick() { return !!q?.quick; }, get away() { return gone; } }, stop = why => { if (dead) return; dead = true; clearInterval(watch); clearTimeout(wt); setTimeout(() => peer?.destroy(), 200); if (why) on.lost(why); };
	const away = v => { if (gone === v || dead) return; gone = v; clearTimeout(wt); const say = () => { told = v; on.away?.(0, v); }; if (v) wt = setTimeout(say, 1200); else if (told) say(); }, heard = () => { at = now(); if (gone) away(false); };
	// the round trips that took the least time tell the host's clock best
	const got = b => { heard(); const h = head(b); if (h[2] > 0) { const trip = at - h[2] - h[3]; if (trip >= 0 && trip < 3000) { S.push([trip, h[1] + trip / 2 - at]); if (S.length > 60) S.shift(); const m = Math.min(...S.map(s => s[0])), L = S.filter(s => s[0] <= m + 2), o = L.reduce((a, s) => a + s[1], 0) / L.length; off = off === null || Math.abs(o - off) > 60 || S.length < 8 ? o : off + (o - off) * 0.08; } } if (h[0] === 1) on.places(body(b), h[4], 0); };
	const hear = m => { heard(); if (dead || m.t === 'p') return; if (m.i) { if (m.i <= heardNo) return; heardNo = m.i; } if (m.t === 'room' || m.t === 'here') { key = m.key ?? key; G.info = m; on.room(m); } else if (m.t === 'g') on.word?.(m.d, m.r, 0); else if (m.t === 'start') on.start(m); else if (m.t === 'lobby') on.lobby(); else if (m.t === 'end') stop('방장이 방을 닫았어요.'); };
	/** a new line to the host; hello: the first word; done when the host has answered */
	const link = async (hello, ms) => {
		let p; try { p = await open(); } catch (e) { throw Object.assign(Error(WHY[e.type] ?? WHY.network), { slow: true }); }
		return new Promise((ok, fail) => { const k = p.connect(game.id + code, { reliable: true, serialization: 'binary' }); let line = null, done = false; const bad = (why, o) => { if (done) return; tale('call failed:', why); done = true; clearTimeout(t); setTimeout(() => p.destroy(), 60); fail(Object.assign(Error(why), o)); }, t = setTimeout(() => bad('방장 기기와 연결하지 못했어요. 두 사람이 같은 와이파이를 쓰면 더 잘 돼요.', { slow: true }), ms), err = e => bad(WHY[e.type] ?? '방에 연결하지 못했어요. 다시 해주세요.', { slow: e.type !== 'peer-unavailable', none: e.type === 'peer-unavailable' });
			p.on('error', err); k.on('error', err); k.on('open', () => { line = quickLine(k, b => { if (c === k) got(b); }); k.send(hello()); }); k.on('close', () => { if (!done) bad('방에 연결하지 못했어요. 다시 해주세요.', { slow: true }); else if (c === k && !dead) { tale('line closed'); away(true); again(); } });
			k.on('data', m => { if (!m || typeof m !== 'object') return; if (m.t === 'q') { if (c === k) line?.take(m.b); return; } if (!done) { if (m.t === 'no') return bad(String(m.why), { no: true }); if (m.t !== 'room' && m.t !== 'here') return; done = true; clearTimeout(t); tale('call answered', m.t); const old = peer; peer = p; c = k; q = line; if (old) setTimeout(() => old.destroy(), 100); hear(m); ok(m); return; } if (c === k) hear(m); }); });
	};
	/** the line is cut or silent: call again and again, until the host answers or patience is at an end */
	async function again() { if (trying || dead) return; trying = true; tale('calls'); while (!dead && gone) { try { const m = await link(() => ({ t: 'back', key, got: heardNo, v: game.v }), 9000); if (dead) { peer.destroy(); break; } for (const w of log) if (w.i > m.got) raw(w); } catch (e) { if (e.no) { stop(e.message); break; } await pause(1200); } } trying = false; tale('calls no more', gone); }
	const patience = () => on.patience?.() ?? 15000;
	for (let i = 0; ; i++) try { await link(() => ({ t: 'hi', v: game.v, name: me.name }), 11000); break; } catch (e) { if (!e.slow || i > 4) { dead = true; throw e; } on.wait?.(i); }
	let k = 0; was = now(); watch = setInterval(() => { const n = now(), nap = n - was; was = n; if (nap > 5000) at += nap; /* this phone itself was asleep */ q?.send([0, n, 0, 0]); if (k++ % 8 === 0) raw({ t: 'p' }); const s = n - at; if (s > 4500) { away(true); again(); } if (s > patience()) stop('방장과 연결이 끊겼어요.'); }, 250);
	return Object.assign(G, { word(race, d) { tell({ t: 'g', r: race, d }); }, places(race, f) { q?.send([1, now(), 0, 0, race], f); }, close() { raw({ t: 'bye' }); setTimeout(() => stop(), 150); }, /** tests: the line breaks */ cut() { c?.peerConnection?.close(); c?.close(); } });
}
