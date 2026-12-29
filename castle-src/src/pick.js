// A new level: three traits are laid before the player, one may be taken. The star in the corner shows how far it is to the next one and what one has already.
import { CARDS, RARE, need, again } from './cards.js';
const $ = s => document.querySelector(s), set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
/** c: { icon(i), game(), order(m), sound, buzz, solo(): nobody else has to wait when time stands still, say, calm(): no finger is on the glass } */
export function makePick(c) {
	const star = $('#star'), ring = $('#xpr'), num = $('#lvn_'), badge = $('#due'), box = $('#lvup'), trio = $('#trio'), redo = $('#redo'), later = $('#later'), mine = $('#mine'), me = () => { const g = c.game(); return g.p[g.me]; }; let shown = null, sent = 0, late = 0, xp = 0, lv = 1;
	const P = { /** '' closed, 'offer' three cards, 'mine' what one has */ view: '', /** opens by itself when nobody else has to wait */ auto: true, get frozen() { return P.view !== '' && c.solo(); },
		reset() { P.close(); shown = null; sent = late = 0; xp = 0; lv = 1; star.classList.remove('due'); },
		close() { P.view = ''; box.hidden = mine.hidden = true; shown = null; document.body.classList.remove('pick'); },
		open(v) { P.view = v; box.hidden = v !== 'offer'; mine.hidden = v !== 'mine'; document.body.classList.toggle('pick', v !== ''); if (v === 'offer') fill(); if (v === 'mine') list(); },
		/** a level more: in a moment the cards are shown */
		up() { late = 0.55; },
		frame(dt, on) {
			const p = me(); if (!p || !on) { if (P.view) P.close(); return; } const f = Math.min(1, p.xp / need(p.lv)); if (p.lv !== lv) { lv = p.lv; xp = 0; } xp += (f - xp) * Math.min(1, dt * 7); ring.style.strokeDasharray = `${(xp * 100).toFixed(1)} 100`; set(num, String(p.lv)); star.classList.toggle('due', !!p.offer); badge.hidden = !(p.due > 1); set(badge, String(p.due)); if (late > 0) late -= dt;
			if (P.view === 'offer') { if (!p.offer) P.close(); else if (p.offer !== shown) { sent = 0; fill(); } else if (sent && performance.now() - sent > 2500) { sent = 0; lock(false); } if (P.view) { const a = again(p); set(redo.lastChild, String(a)); redo.disabled = p.shells < a || !!sent; } } else if (P.view === '' && p.offer && P.auto && c.solo() && late <= 0 && c.calm()) { P.open('offer'); c.sound.cards(); }
		} };
	const lock = v => [...trio.children].forEach(e => { e.disabled = v; });
	function fill() {
		const p = me(), O = p.offer; shown = O; if (!O) return; set($('#lut'), `레벨 ${p.lv - p.due + 1}!`); set($('#lus'), p.fine ? '귀한 특성을 하나 고르세요' : '특성을 하나 고르세요'); later.hidden = c.solo();
		trio.innerHTML = O.map((n, i) => { const q = CARDS[n], h = p.has[q.k] ?? 0; return `<button class="card r${q.r}" style="--k:${RARE[q.r][1]};animation-delay:${i * 70}ms" aria-label="${q.n}. ${q.w}. ${q.bad ?? ''}"><i class="tag">${RARE[q.r][0]}</i>${c.icon(q.ic)}<b>${q.n}${q.m > 1 && h ? ' ' + '★'.repeat(h + 1) : ''}</b><span>${q.w}</span>${q.bad ? `<em>대신 ${q.bad}</em>` : ''}</button>`; }).join('');
		[...trio.children].forEach((e, i) => { e.onclick = () => { if (sent) return; sent = performance.now(); lock(true); e.classList.add('took'); c.sound.choice(CARDS[O[i]].r); c.buzz([12, 30, 24]); setTimeout(() => { c.order({ k: 'p', p: c.game().me, i, x: 0, z: 0 }); }, 260); }; });
	}
	function list() { const p = me(), M = new Map(); for (const n of p.took) M.set(n, (M.get(n) ?? 0) + 1); mine.innerHTML = `<div class="st"><b>레벨 ${p.lv}</b><span>${M.size ? '내가 고른 특성' : '파도를 막고 게를 쫓으면 레벨이 올라요'}</span></div><div class="got">${[...M].map(([n, k]) => `<div style="--k:${RARE[CARDS[n].r][1]}">${c.icon(CARDS[n].ic)}<b>${CARDS[n].n}${k > 1 ? ' ×' + k : ''}</b><small>${CARDS[n].w}</small></div>`).join('')}</div><button id="shut">계속하기</button>`; $('#shut').onclick = () => { c.sound.tap(); P.close(); }; }
	star.onclick = () => { c.sound.start(); if (P.view) { if (P.view === 'mine' || !c.solo()) { c.sound.tap(); P.close(); } return; } if (me()?.offer) { P.open('offer'); c.sound.cards(); } else { P.open('mine'); c.sound.tap(); } };
	redo.onclick = () => { if (sent || !me()?.offer) return; sent = performance.now(); lock(true); c.sound.cards(); c.order({ k: 'p', p: c.game().me, i: 3, x: 0, z: 0 }); }; later.onclick = () => { c.sound.tap(); P.close(); };
	return P;
}
/** the traits in a row, for the table at the end */
export const row = (p, icon) => { const M = new Map(); for (const n of p.took) M.set(n, (M.get(n) ?? 0) + 1); return [...M].map(([n, k]) => `<i class="gt" style="--k:${RARE[CARDS[n].r][1]}" title="${CARDS[n].n}">${icon(CARDS[n].ic)}${k > 1 ? `<u>${k}</u>` : ''}</i>`).join(''); };
