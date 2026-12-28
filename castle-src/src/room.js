// The screens of a room, the same for every game: my name, make a room, enter a number, invite, seats, start.
const $ = q => document.querySelector(q), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const mem = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };
/** g: { net: file, game: { id, digits, v }, others: [{ digits, page }], title, how, color(i), on: what the net calls, start(host's net), racing(), modes: how many ways to play there are (0: one) } */
export function makeRoom(g) {
	const M = { net: null, info: null, at: 'off' }, how = $('#how'), alone = how.textContent; let busy = false, wake = null;
	/** what the host has chosen: b: computers come along, m: the way to play */
	const opt = M.opt = i => i.bots && typeof i.bots === 'object' ? i.bots : { b: !!i.bots, m: 0 }, choose = o => M.net?.host && M.net.setBots({ ...opt(M.info), ...o });
	const note = M.note = s => { $('#mpe').textContent = s; };
	const show = M.show = k => { M.at = k; $('#solo').hidden = k !== 'off'; $('#mp').hidden = k === 'off'; $('#mpin').hidden = k !== 'in'; $('#mprm').hidden = k !== 'room'; how.textContent = k === 'off' ? alone : g.how; note(''); if (k === 'room') { seats(); lock(); } else { wake?.release?.().catch(() => { }); wake = null; } };
	async function lock() { try { wake ??= await navigator.wakeLock?.request('screen'); wake?.addEventListener('release', () => { wake = null; }); } catch { } } document.addEventListener('visibilitychange', () => { if (!document.hidden && M.net) lock(); });
	function seats() {
		const i = M.info; if (!i) return; const H = !!M.net?.host, { b: bots, m: mode } = opt(i); $('#rcode').textContent = i.code;
		$('#seats').innerHTML = Array.from({ length: 8 }, (_, k) => { const p = i.players[k], bot = !p && bots && k < Math.max(i.players.length + 3, 0); return `<li class="${p ? '' : 'off'}"><i style="background:${p || bot ? g.color(k) : 'transparent'}"></i>${p ? esc(p.name) : bot ? '컴퓨터' : '빈자리'}<em>${k === i.you ? '나' : k === 0 ? '방장' : ''}</em></li>`; }).join('');
		$('#botl').hidden = !H; $('#bots').checked = bots; $('#botw').textContent = mode === 0 ? '컴퓨터 상대 3명 부르기' : '컴퓨터 도우미 3명 부르기'; document.querySelectorAll('#modes button').forEach((e, k) => { e.classList.toggle('on', k === mode); e.setAttribute('aria-checked', k === mode); e.disabled = !H; }); const b = $('#mgo'), few = !bots && i.players.length < 2; b.disabled = !H || few; b.textContent = !H ? (i.busy ? '경기 중 · 다음 판에 같이 해요' : '방장이 시작하면 출발해요') : few ? '친구를 기다리는 중' : '게임 시작';
	}
	const on = { ...g.on, room(i) { M.info = i; seats(); g.on.room?.(i); }, joined(n) { note(''); g.on.joined?.(n); }, lost(why) { M.net = null; if (!g.on.lost(why)) { show('in'); note(why); } } };
	async function go(fn, label, b) { if (busy) return; busy = true; const old = b.textContent; b.textContent = label; note(''); const name = $('#nick').value.trim(); mem.set('mp-name', name); try { const net = await import(g.net); M.net = await fn(net, { name }); if (!g.racing()) show('room'); if (M.net.host) M.net.setBots({ b: false, m: +(mem.get('cs-mode') ?? 0) || 0 }); } catch (e) { note(e.message || '연결하지 못했어요. 다시 해주세요.'); } busy = false; b.textContent = old; }
	/** The number of digits tells which game a room belongs to. */
	const num = v => (String(v ?? '').match(/\d+/) ?? [''])[0], elsewhere = c => { const o = g.others.find(o => o.digits === c.length); if (!o) return false; mem.set('mp-name', $('#nick').value.trim() || (mem.get('mp-name') ?? '')); location.href = `${o.page}?room=${c}&in=1`; return true; };
	$('#nick').value = mem.get('mp-name') ?? ''; $('#mpo').onclick = () => { if (!M.net) show('in'); }; $('#mpx').onclick = () => show('off'); $('#mk').onclick = () => go((n, me) => n.host(g.game, me, on), '방을 만드는 중…', $('#mk'));
	$('#jn').onclick = () => { const c = num($('#code').value); if (c.length !== g.game.digits) { if (!elsewhere(c)) note(`방 번호 ${g.game.digits}자리를 넣어 주세요.`); return; } go((n, me) => n.join(g.game, c, me, on), '연결 중…', $('#jn')); }; $('#code').onkeydown = e => { if (e.key === 'Enter') $('#jn').click(); };
	const quit = M.quit = () => { M.net?.close(); M.net = null; M.info = null; show('in'); $('#mk').hidden = false; }; $('#lv').onclick = quit; $('#mgo').onclick = () => { if (M.net?.host) g.start(M.net, M.info); }; $('#bots').onchange = e => choose({ b: e.target.checked }); document.querySelectorAll('#modes button').forEach((e, k) => { e.onclick = () => { mem.set('cs-mode', k); choose({ m: k }); }; });
	$('#inv').onclick = async () => { const u = `${location.origin}${location.pathname}?room=${M.info.code}`, d = { title: g.title, text: `같이 해요! 방 번호 ${M.info.code}`, url: u }; try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(`${d.text}\n${u}`); note('초대 링크를 복사했어요. 친구에게 붙여넣어 보내세요.'); } } catch (e) { if (e.name !== 'AbortError') note(`링크: ${u}`); } };
	const q = new URLSearchParams(location.search), r = num(q.get('room')); show('off'); if (r && !elsewhere(r)) { show('in'); $('#code').value = r; $('#mk').hidden = true; if (q.has('in')) setTimeout(() => $('#jn').click(), 0); }
	addEventListener('pagehide', () => M.net?.close()); return M;
}
