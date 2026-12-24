// Rooms for up to 8 phones, for any game. One phone is the host, the others are linked to it directly, browser to browser (WebRTC by way of PeerJS).
// Two lines to everybody: a sure one for words (who is here, start, leave) and a quick one for places, where a late packet is simply lost.
import { Peer } from 'peerjs';
export const MAX = 8;
const local = location.hostname === 'localhost' && new URLSearchParams(location.search).get('peer'), now = () => performance.now();
const opts = local ? { host: 'localhost', port: +local, path: '/', secure: false, debug: 0, config: { iceServers: [] } } : { debug: 0 };
const cleanName = s => String(s ?? '').replace(/[\u0000-\u001f<>&"'`]/g, '').trim().slice(0, 6);
const WHY = { 'peer-unavailable': '그 번호의 방이 없어요. 번호를 확인해 주세요.', network: '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'server-error': '접속 서버가 응답하지 않아요. 잠시 뒤 다시 해주세요.', 'socket-error': '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'browser-incompatible': '이 브라우저는 멀티를 지원하지 않아요. 크롬이나 사파리로 열어 주세요.' };
const open = id => new Promise((ok, no) => { const p = id ? new Peer(id, opts) : new Peer(opts), t = setTimeout(() => { p.destroy(); no({ type: 'network' }); }, 15000); p.once('open', () => { clearTimeout(t); ok(p); }); p.once('error', e => { clearTimeout(t); p.destroy(); no(e); }); });
const bytes = b => b instanceof ArrayBuffer ? b : ArrayBuffer.isView(b) ? b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) : null, HEAD = 5; // kind, sender's clock, echo of the receiver's clock, how long that was held, number of the race

/** The quick line on an open link; where a browser refuses it the sure one carries the places too. LAG (tests only): { ms, more, lost }. */
function quickLine(c, got) {
	const take = b => { b = bytes(b); if (!b || b.byteLength < HEAD * 8) return; const L = local && globalThis.LAG; if (L) { if (Math.random() < L.lost) return; setTimeout(() => got(b), L.ms + Math.random() * L.more); } else got(b); };
	let d = null; try { d = c.peerConnection.createDataChannel('q', { negotiated: true, id: 40, ordered: false, maxRetransmits: 0 }); d.binaryType = 'arraybuffer'; d.onmessage = e => take(e.data); d.onerror = () => { }; } catch { d = null; }
	const put = b => { try { if (d?.readyState === 'open') { if (d.bufferedAmount < 60000) d.send(b); } else if (c.open) c.send({ t: 'q', b }); } catch { } };
	return { take, get quick() { return d?.readyState === 'open'; }, /** head: up to five numbers, body: Float32Array or nothing */ send(head, body) { const b = new ArrayBuffer(HEAD * 8 + (body?.byteLength ?? 0)); new Float64Array(b, 0, HEAD).set(head); if (body) new Float32Array(b, HEAD * 8).set(body); put(b); } };
}
const head = b => new Float64Array(b, 0, HEAD), body = b => new Float32Array(b, HEAD * 8);

/** game: { id, digits, v }. on: { room(info), start(message), places(numbers, race, seat), word(what, race, seat), joined(name), left(name, place), lobby(), lost(why) } */
export async function host(game, me, on) {
	let peer, code; const lo = 10 ** (game.digits - 1); for (let i = 0; ; i++) { code = String(lo + Math.floor(Math.random() * 9 * lo)); try { peer = await open(game.id + code); break; } catch (e) { if (e.type !== 'unavailable-id' || i > 5) throw Error(WHY[e.type] ?? WHY.network); } }
	const seats = [{ name: cleanName(me.name) || '방장', c: null, at: 0, p: 0 }], R = { host: true, code, bots: true, busy: false, seats, now }; let dead = false;
	const send = (s, m) => { try { if (s.c?.open) s.c.send(m); } catch { } }, all = m => seats.forEach(s => s.c && send(s, m));
	const info = () => ({ code, bots: R.bots, busy: R.busy, players: seats.map(s => ({ name: s.name })) }), room = () => { seats.forEach((s, i) => s.c && send(s, { t: 'room', you: i, ...info() })); on.room({ you: 0, ...info() }); };
	const drop = s => { const i = seats.indexOf(s); if (i < 1) return; seats.splice(i, 1); try { s.c.close(); } catch { } on.left?.(s.name, s.p); room(); };
	peer.on('connection', c => {
		const s = { name: '손님', c, at: now(), p: -1, echo: 0, heard: 0 }; let known = false; const got = b => { s.at = s.heard = now(); const h = head(b); s.echo = h[1]; if (h[0] === 0) s.q.send([0, now(), s.echo, 0]); else if (known && s.p > 0) on.places(body(b), h[4], s.p); };
		c.on('open', () => { s.q = quickLine(c, got); }); c.on('data', m => { if (!m || typeof m !== 'object') return; s.at = now(); if (m.t === 'q') return s.q?.take(m.b);
			if (m.t === 'hi' && !known) { if (m.v !== game.v) return send(s, { t: 'no', why: '게임 버전이 달라요. 새로고침한 뒤 다시 들어와 주세요.' }); if (seats.length >= MAX) return send(s, { t: 'no', why: '방이 꽉 찼어요. (최대 8명)' }); known = true; s.name = cleanName(m.name) || '손님' + seats.length; seats.push(s); on.joined?.(s.name); room(); } else if (known && m.t === 'g' && s.p > 0) on.word?.(m.d, m.r, s.p); else if (known && m.t === 'bye') drop(s); });
		c.on('close', () => drop(s)); c.on('error', () => drop(s)); });
	peer.on('disconnected', () => { if (!dead) setTimeout(() => { if (!dead && !peer.destroyed) try { peer.reconnect(); } catch { } }, 1500); }); peer.on('error', () => { });
	const watch = setInterval(() => { all({ t: 'p' }); const n = now(); for (const s of seats.slice(1)) if (n - s.at > 15000) drop(s); }, 2000);
	return Object.assign(R, { room, setBots(v) { R.bots = v; room(); }, start(m) { R.busy = true; seats.forEach((s, i) => { s.p = i; if (s.c) send(s, { t: 'start', me: i, ...m }); }); room(); },
		/** a word about the race to all but one */ word(race, d, not) { for (const s of seats) if (s.c && s.p > 0 && s.p !== not) send(s, { t: 'g', r: race, d }); },
		/** places for everyone in the race; f(seat) gives the numbers for one of them */ cast(race, f) { const n = now(); for (const s of seats) if (s.q && s.p > 0) s.q.send([1, n, s.echo, n - s.heard, race], f(s.p)); },
		lobby() { R.busy = false; seats.forEach((s, i) => { if (i) s.p = -1; }); all({ t: 'lobby' }); room(); }, close() { dead = true; clearInterval(watch); all({ t: 'end' }); setTimeout(() => peer.destroy(), 300); } });
}
export async function join(game, code, me, on) {
	let peer; try { peer = await open(); } catch (e) { throw Error(WHY[e.type] ?? WHY.network); } const c = peer.connect(game.id + code, { reliable: true, serialization: 'binary' }); let at = now(), dead = false, watch = 0, q = null, S = [], off = null;
	const G = { host: false, code, send(m) { try { if (c.open) c.send(m); } catch { } }, /** the host's clock */ now: () => now() + (off ?? 0), get off() { return off ?? 0; }, get ping() { return Math.min(...S.map(s => s[0])); }, get quick() { return !!q?.quick; } }, stop = why => { if (dead) return; dead = true; clearInterval(watch); setTimeout(() => peer.destroy(), 200); if (why) on.lost(why); };
	// the round trips that took the least time tell the host's clock best
	const got = b => { at = now(); const h = head(b); if (h[2] > 0) { const trip = at - h[2] - h[3]; if (trip >= 0 && trip < 3000) { S.push([trip, h[1] + trip / 2 - at]); if (S.length > 60) S.shift(); const m = Math.min(...S.map(s => s[0])), L = S.filter(s => s[0] <= m + 2), o = L.reduce((a, s) => a + s[1], 0) / L.length; off = off === null || Math.abs(o - off) > 60 || S.length < 8 ? o : off + (o - off) * 0.08; } } if (h[0] === 1) on.places(body(b), h[4], 0); };
	await new Promise((ok, no) => { const t = setTimeout(() => no(Error('방장 기기와 연결하지 못했어요. 두 사람이 같은 와이파이를 쓰면 더 잘 돼요.')), 20000), bad = e => { clearTimeout(t); no(Error(WHY[e.type] ?? '방에 연결하지 못했어요. 다시 해주세요.')); }; peer.on('error', e => { if (!G.ok) bad(e); }); c.on('error', bad);
		c.on('open', () => { q = quickLine(c, got); c.send({ t: 'hi', v: game.v, name: me.name }); }); c.on('close', () => { if (!G.ok) bad({}); else stop('방장과 연결이 끊겼어요.'); });
		c.on('data', m => { at = now(); if (dead || !m || typeof m !== 'object' || m.t === 'p') return; if (m.t === 'q') return q?.take(m.b); if (m.t === 'no') { clearTimeout(t); no(Error(String(m.why))); } else if (m.t === 'room') { G.info = m; if (!G.ok) { G.ok = true; clearTimeout(t); ok(); } on.room(m); } else if (m.t === 'g') on.word?.(m.d, m.r, 0); else if (m.t === 'start') on.start(m); else if (m.t === 'lobby') on.lobby(); else if (m.t === 'end') stop('방장이 방을 닫았어요.'); });
	}).catch(e => { dead = true; peer.destroy(); throw e; });
	let k = 0; watch = setInterval(() => { q?.send([0, now(), 0, 0]); if (k++ % 8 === 0) G.send({ t: 'p' }); if (now() - at > 12000) stop('방장과 연결이 끊겼어요.'); }, 250);
	return Object.assign(G, { word(race, d) { G.send({ t: 'g', r: race, d }); }, places(race, f) { q?.send([1, now(), 0, 0, race], f); }, close() { G.send({ t: 'bye' }); setTimeout(() => stop(), 150); } });
}
