// Rooms: one phone (the host) decides the order of shots and the clock; the others follow it over direct browser-to-browser links.
import { Peer } from 'peerjs';
export const PROTO = 3, MAX = 8; const PRE = 'planks3d-r1-', local = location.hostname === 'localhost' && new URLSearchParams(location.search).get('peer');
const opts = local ? { host: 'localhost', port: +local, path: '/', secure: false, debug: 0, config: { iceServers: [] } } : { debug: 0 };
const cleanName = s => String(s ?? '').replace(/[\u0000-\u001f<>&"'`]/g, '').trim().slice(0, 6), SK = ['magnet', 'ice', 'grow'];
const zip = async s => typeof CompressionStream === 'undefined' ? s : new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
const unzip = async d => typeof d === 'string' ? d : new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
const WHY = { 'peer-unavailable': '그 번호의 방이 없어요. 번호를 확인해 주세요.', network: '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'server-error': '접속 서버가 응답하지 않아요. 잠시 뒤 다시 해주세요.', 'socket-error': '접속 서버에 연결하지 못했어요. 인터넷을 확인해 주세요.', 'browser-incompatible': '이 브라우저는 멀티를 지원하지 않아요. 크롬이나 사파리로 열어 주세요.' };
const open = id => new Promise((ok, no) => { const p = id ? new Peer(id, opts) : new Peer(opts), t = setTimeout(() => { p.destroy(); no({ type: 'network' }); }, 15000); p.once('open', () => { clearTimeout(t); ok(p); }); p.once('error', e => { clearTimeout(t); p.destroy(); no(e); }); });

/** on: { room(info), start(copyText, info), tick(n, fires, print), copy(text), lobby(), lost(why) } */
export async function host(me, on) {
	let peer, code; for (let i = 0; ; i++) { code = String(10000 + Math.floor(Math.random() * 90000)); try { peer = await open(PRE + code); break; } catch (e) { if (e.type !== 'unavailable-id' || i > 5) throw Error(WHY[e.type] ?? WHY.network); } }
	const seats = [{ name: cleanName(me.name) || '방장', skill: me.skill, c: null, at: 0 }], R = { host: true, code, me: 0, bots: true, busy: false, seats }; let dead = false; const inbox = [];
	const send = (s, m) => { try { if (s.c?.open) s.c.send(m); } catch { } }, all = m => seats.forEach(s => s.c && send(s, m));
	const info = () => ({ code, bots: R.bots, busy: R.busy, players: seats.map(s => ({ name: s.name, skill: s.skill })) }), room = () => { seats.forEach((s, i) => s.c && send(s, { t: 'room', you: i, ...info() })); on.room({ you: 0, ...info() }); };
	const drop = s => { const i = seats.indexOf(s); if (i < 1) return; seats.splice(i, 1); try { s.c.close(); } catch { } on.left?.(s.name); room(); };
	peer.on('connection', c => { const s = { name: '손님', skill: 'magnet', c, at: performance.now(), p: -1 }; let known = false; c.on('data', m => { if (!m || typeof m !== 'object') return; s.at = performance.now();
		if (m.t === 'hi' && !known) { if (m.v !== PROTO) return send(s, { t: 'no', why: '게임 버전이 달라요. 새로고침한 뒤 다시 들어와 주세요.' }); if (seats.length >= MAX) return send(s, { t: 'no', why: '방이 꽉 찼어요. (최대 8명)' }); known = true; s.name = cleanName(m.name) || '손님' + seats.length; if (SK.includes(m.skill)) s.skill = m.skill; seats.push(s); on.joined?.(s.name); room(); }
		else if (!known) return; else if (m.t === 'skill' && SK.includes(m.s)) { s.skill = m.s; room(); } else if (m.t === 'fire' && s.p > 0 && Number.isFinite(m.a)) { if (inbox.length < 64) inbox.push([s.p, Math.round(m.a * 1e4) / 1e4, m.k ? 1 : 0]); } else if (m.t === 'sync') { if (performance.now() - (s.sync ?? -1e4) > 700) { s.sync = performance.now(); s.want = true; } } else if (m.t === 'bye') drop(s); });
		c.on('close', () => drop(s)); c.on('error', () => drop(s)); });
	peer.on('disconnected', () => { if (!dead) setTimeout(() => { if (!dead && !peer.destroyed) try { peer.reconnect(); } catch { } }, 1500); }); peer.on('error', () => { });
	const watch = setInterval(() => { all({ t: 'p' }); const n = performance.now(); for (const s of seats.slice(1)) if (n - s.at > 15000) drop(s); }, 2000);
	return Object.assign(R, {
		room, setBots(v) { R.bots = v; room(); }, setSkill(v) { seats[0].skill = v; room(); }, inbox,
		async start(copy, names) { R.busy = true; seats.forEach((s, i) => s.p = i); const z = await zip(copy); seats.forEach((s, i) => s.c && send(s, { t: 'start', z, me: i, names })); },
		fire(a, k) { inbox.push([0, Math.round(a * 1e4) / 1e4, k ? 1 : 0]); }, tick(n, fires, h) { all({ t: 'k', n, f: fires, h }); }, wants: () => seats.some(s => s.want),
		async copy(n, text) { const w = seats.filter(s => s.want); w.forEach(s => s.want = false); const z = await zip(text); w.forEach(s => send(s, { t: 'copy', n, z })); },
		lobby() { R.busy = false; seats.forEach(s => s.p = -1); all({ t: 'lobby' }); room(); }, close() { dead = true; clearInterval(watch); all({ t: 'end' }); setTimeout(() => peer.destroy(), 300); } });
}
export async function join(code, me, on) {
	let peer; try { peer = await open(); } catch (e) { throw Error(WHY[e.type] ?? WHY.network); } const c = peer.connect(PRE + code, { reliable: true, serialization: 'binary' }); let at = performance.now(), dead = false, watch = 0;
	const G = { host: false, code, me: -1, send(m) { try { if (c.open) c.send(m); } catch { } } }, stop = why => { if (dead) return; dead = true; clearInterval(watch); setTimeout(() => peer.destroy(), 200); if (why) on.lost(why); };
	await new Promise((ok, no) => { const t = setTimeout(() => no(Error('방장 기기와 연결하지 못했어요. 두 사람이 같은 와이파이를 쓰면 더 잘 돼요.')), 20000), bad = e => { clearTimeout(t); no(Error(WHY[e.type] ?? '방에 연결하지 못했어요. 다시 해주세요.')); }; peer.on('error', e => { if (G.ok) return; bad(e); }); c.on('error', bad); let q = Promise.resolve(); // copies unpack in order with the ticks around them
		c.on('open', () => c.send({ t: 'hi', v: PROTO, name: me.name, skill: me.skill })); c.on('close', () => { if (!G.ok) bad({}); else stop('방장과 연결이 끊겼어요.'); });
		c.on('data', m => { at = performance.now(); if (!m || typeof m !== 'object' || m.t === 'p') return; if (m.t === 'no') { clearTimeout(t); no(Error(String(m.why))); return; } q = q.then(async () => { if (dead) return;
			if (m.t === 'room') { G.me = m.you; G.info = m; if (!G.ok) { G.ok = true; clearTimeout(t); ok(); } on.room(m); } else if (m.t === 'start') on.start(await unzip(m.z), m); else if (m.t === 'k') on.tick(m.n, m.f, m.h); else if (m.t === 'copy') on.copy(await unzip(m.z), m.n); else if (m.t === 'lobby') on.lobby(); else if (m.t === 'end') stop('방장이 방을 닫았어요.'); }).catch(e => console.warn(e)); });
	}).catch(e => { dead = true; peer.destroy(); throw e; });
	watch = setInterval(() => { G.send({ t: 'p' }); if (performance.now() - at > 12000) stop('방장과 연결이 끊겼어요.'); }, 2000);
	return Object.assign(G, { setSkill(s) { G.send({ t: 'skill', s }); }, fire(a, k) { G.send({ t: 'fire', a, k: k ? 1 : 0 }); }, sync() { G.send({ t: 'sync' }); }, close() { G.send({ t: 'bye' }); setTimeout(() => stop(), 150); } });
}
