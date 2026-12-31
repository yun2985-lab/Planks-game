// The castle that grows: what comes next, what it costs, how far everything is. A small panel where the tools lie, never a window over the castle: a finger on the beach puts it away and draws at once.
import { HOUSE, tell } from './city.js';
import { islandGrowth } from './outposts.js';
/** c: { icon(i), pic(i): number of the picture of house i, game(), me(), order(m), sound, buzz, may(): it can be shown now, done(): something has been ordered } */
export function makeGrow(c) {
	const play = document.querySelector('#play'), set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
	play.insertAdjacentHTML('beforeend', `<div id="grow" role="group" aria-label="성 강화" hidden><div class="gh"><div class="gname"><span></span><b></b></div><div class="gs" aria-label="내 조개"></div><button id="gt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="9" width="6" height="6" rx="1.500" fill="#ffe08f"/><rect x="16" y="2.500" width="6" height="6" rx="1.500" fill="#bfe6ff"/><rect x="16" y="15.500" width="6" height="6" rx="1.500" fill="#bfe6ff"/><path d="M8 12h4M12 5.500v13M12 5.500h4M12 18.500h4"/></svg>테크트리</button></div><button id="gx" aria-label="닫기">✕</button><div class="gm"><div class="gi"></div><div class="gw"><b></b><span></span></div><button id="gb"><b></b><u></u></button></div><div class="gp"></div></div>`);
	const box = play.querySelector('#grow'), [name, rank_] = box.querySelector(".gname").children, pic = box.querySelector('.gi'), [head, text] = box.querySelector('.gw').children, go = box.querySelector('#gb'), have = box.querySelector('.gs'), tree = box.querySelector('#gt'), path = box.querySelector('.gp'); let key = '', plan = null, sent = null, look = -1, lookAt = 0;
	/** the island that is meant: null when it is the own castle, undefined when it is not ours (any more) */
	const isle = () => { if (!P.no) return null; const g = c.game(), r = g.rivals.find(r => r.no === P.no) ?? g.territories.find(r => r.no === P.no); return r && !(r.hp > 0) ? r : undefined; };
	const P = { /** 0: the own castle, else the number of the island that was won */ no: 0, get open() { return !box.hidden; },
		show(no = 0) { if (!c.may()) return; P.no = no; key = ''; look = -1; sent = null; box.hidden = false; document.body.classList.add('growing'); P.frame(); },
		close() { if (box.hidden) return; box.hidden = true; document.body.classList.remove('growing'); },
		frame() {
			if (box.hidden) return; const r = isle(); if (!c.may() || r === undefined) { P.close(); return; } const p = c.me(), v = r ? islandGrowth(r) : c.game().growth(p), t = v.next, now = performance.now(); if (look >= 0 && now - lookAt > 2600) look = -1; if (sent && (sent.rank !== v.rank || now - sent.at > 1600)) sent = null;
			const k = [P.no, v.rank, p.shells, t?.i, t?.cost, t?.reason, t?.ruin, look, !!sent, ...v.rows.map(h => h.lv + (h.ruin ? 'x' : ''))].join('/'); if (k === key) return; key = k; plan = { r, v };
			const see = look >= 0 && look !== v.rows.indexOf(v.rows.find(h => h.i === t?.i)) ? v.rows[look] : null, n = see ?? t, b = n ? r ? n.b : n.i : 8; set(name, r ? `${P.no}번 섬 모래성` : '본섬 모래성'); set(rank_, `Lv.${v.rank}`); set(have, String(p.shells)); tree.hidden = !!r; if (pic.dataset.b !== String(b)) { pic.dataset.b = b; pic.innerHTML = c.icon(c.pic(b)); }
			if (see) { set(head, `${see.name} ${see.ruin ? '· 무너졌어요' : see.lv ? '★'.repeat(see.lv) : '· 아직 없어요'}`); set(text, r ? `15초마다 본섬에 ${see.effect} +${Math.max(1, see.lv)}${see.i === 2 ? '%' : ''}` : see.lv && !see.ruin ? tell(HOUSE[see.i].k, 0, HOUSE[see.i].k === 'wonder' ? see.lv : c.game().town(HOUSE[see.i].k)) : HOUSE[see.i].w); text.className = ''; }
			else { set(head, !t ? '다 키웠어요' : `${t.name} ${t.ruin ? '복구' : t.lv ? `${t.lv + 1}단계` : '열기'}`); set(text, !t ? '모든 시설이 최고 단계예요' : t.reason || t.effect); text.className = t?.reason ? 'bad' : ''; }
			const lack = t ? t.cost - p.shells : 0; go.hidden = !!see || !t; go.classList.toggle('no', !!t && (!!t.reason || lack > 0 || !!sent)); if (t) { const few = lack > 0 && !t.reason; go.children[0].hidden = few; set(go.children[0], t.ruin ? '복구' : '강화'); set(go.children[1], few ? `${lack}개 부족` : String(t.cost)); go.children[1].classList.toggle('bad', few); }
			/* the row of everything there is: made once, so that no finger loses the button it is on */ const m = r ? 'r' : 'c'; if (path.dataset.m !== m) { path.dataset.m = m; path.style.setProperty('--n', v.rows.length); path.innerHTML = v.rows.map(h => `<button>${c.icon(c.pic(r ? h.b : h.i))}<small><s></s><s></s><s></s></small></button>`).join(''); [...path.children].forEach((e, i) => { e.onclick = () => { c.sound.tap(); look = i; lookAt = performance.now(); P.frame(); }; }); }
			v.rows.forEach((h, i) => { const e = path.children[i]; e.className = `${h.ruin ? 'ruin' : h.lv ? 'has' : ''}${h.i === t?.i ? ' next' : ''}${i === look ? ' see' : ''}`; e.setAttribute('aria-label', `${h.name}, ${h.ruin ? '복구 필요' : h.lv ? h.lv + '단계' : '아직 없음'}`); [...e.lastChild.children].forEach((s, j) => s.classList.toggle('on', j < h.lv)); });
		} };
	box.querySelector('#gx').onclick = () => { c.sound.tap(); P.close(); }; tree.onclick = () => { P.close(); c.tree(); };
	go.onclick = () => {
		P.frame(); if (box.hidden || !plan || sent) return; const { r, v } = plan, t = v.next, g = c.game(), p = c.me(); if (!t) return; if (t.reason || p.shells < t.cost) { c.sound.no(); c.buzz([12, 40, 12]); go.classList.remove('shake'); void go.offsetWidth; go.classList.add('shake'); return; }
		sent = { rank: v.rank, at: performance.now() }; c.order(r ? { k: 'outpost', p: g.me, x: P.no, z: 0, i: t.i, a: t.lv } : { k: 'grow', p: g.me, x: 0, z: 0, i: v.rank, a: t.i + (t.ruin ? 9 : 0) }); c.sound.tap(); c.buzz(15); c.done(); P.frame();
	};
	return P;
}
