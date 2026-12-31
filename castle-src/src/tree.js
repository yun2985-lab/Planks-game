// The tree of the city: which building leads to which, how far each of them is. A touch on one tells what it does and what is missing; the one whose turn it is grows from here as well.
import { HOUSE, HOUSE_OF as H, NEED, tell } from './city.js';
const PLACES = { hut: [1, 3], camp: [1, 4], port: [1, 5], market: [2, 1], forge: [2, 2], school: [2, 3], shrine: [2, 4], wonder: [2, 5], light: [1, 2] }, set = (e, t) => { if (e.textContent !== t) e.textContent = t; }, short = n => n.replace('모래 ', '').replace('조개 ', '').replace('진주 ', '');
/** c: { icon(i), pic(i): number of the picture of house i, game(), me(), grow(): the next step is ordered, sound, buzz } */
export function makeTree(c) {
	const box = document.createElement('div'); box.id = 'tree'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '테크트리'); box.innerHTML = `<div class="th"><b>테크트리</b><span></span><button id="treex" aria-label="닫기">✕</button></div><div class="tg">${Object.entries(PLACES).map(([k, [r, q]]) => { const h = HOUSE[H[k]]; return `<button class="tn${k === 'light' ? ' up' : NEED[k] ? ' rt' : ''}" data-k="${k}" style="--k:${h.hue};grid-area:${r}/${q}"><div class="tc">${c.icon(c.pic(H[k]))}</div><b>${short(h.n)}</b><small></small></button>`; }).join('')}</div><div class="tb"><div><b></b><span></span></div><button id="treeb"><b></b><u></u></button></div>`; document.querySelector('#play').append(box);
	const [head, text] = box.querySelector('.tb div').children, go = box.querySelector('#treeb'), purse = box.querySelector('.th span'), L = [...box.querySelectorAll('.tn')]; let on = false, look = '', dies = 0, sent = null;
	const T = { get open() { return on; },
		show() { if (on) return; on = true; dies = 0; look = ''; sent = null; box.hidden = false; void box.offsetWidth; box.classList.add('on'); T.frame(); },
		hide() { if (!on) return; on = false; dies = performance.now(); box.classList.remove('on'); },
		frame() {
			if (!on) { if (dies && performance.now() - dies > 220) { dies = 0; box.hidden = true; } return; } const g = c.game(), p = c.me(), v = g.growth(p), t = v.next, now = performance.now(), row = k => v.rows.find(h => h.i === H[k]); if (sent && (sent.rank !== v.rank || now - sent.at > 1600)) sent = null; set(purse, `조개 ${p.shells}`); if (!look || !row(look)) look = t ? HOUSE[t.i].k : 'hut';
			for (const e of L) { const k = e.dataset.k, h = row(k), next = t?.i === h.i, cn = `tn${k === 'light' ? ' up' : NEED[k] ? ' rt' : ''}${h.lv && !h.ruin ? ' done' : ''}${next ? ' can' : ''}${!h.lv && !next ? ' wait' : ''}${h.ruin ? ' ruin' : ''}${look === k ? ' see' : ''}`; if (e.className !== cn) e.className = cn; set(e.lastChild, h.ruin ? '무너짐' : next && !h.lv ? '다음 차례' : h.lv ? '★'.repeat(h.lv) : '잠김'); }
			const h = row(look), S = HOUSE[h.i], miss = (NEED[look] ?? []).filter(q => !(g.town(q) > 0)).map(q => HOUSE[H[q]].n), mine = t?.i === h.i, lack = mine ? t.cost - p.shells : 0; set(head, `${S.n}${h.ruin ? ' · 무너졌어요' : h.lv ? ' ' + '★'.repeat(h.lv) : ''}`);
			set(text, S.w + (h.lv && !h.ruin && !mine ? '\n' + tell(look, 0, look === 'wonder' ? h.lv : g.town(look)) + (h.lv > 2 ? ' (가장 큰 단계)' : '') : mine ? '\n' + (t.reason || t.effect) : miss.length ? `\n먼저 필요해요: ${miss.join(', ')}` : t ? `\n${HOUSE[t.i].n} 다음에 차례가 와요` : ''));
			go.hidden = !mine; if (mine) { set(go.children[0], t.ruin ? '복구' : t.lv ? '강화' : '열기'); set(go.children[1], lack > 0 && !t.reason ? `${lack}개 부족` : String(t.cost)); go.className = t.reason || lack > 0 || sent ? 'no' : ''; }
		} };
	L.forEach(e => { e.onclick = () => { look = e.dataset.k; c.sound.tap(); T.frame(); }; }); box.querySelector('#treex').onclick = () => { c.sound.tap(); T.hide(); };
	go.onclick = () => { const v = c.game().growth(c.me()), t = v.next; if (sent || !t) return; if (t.reason || c.me().shells < t.cost) { c.sound.no(); c.buzz([12, 40, 12]); return; } sent = { rank: v.rank, at: performance.now() }; look = ''; c.grow(v.rank, t); T.frame(); };
	return T;
}
