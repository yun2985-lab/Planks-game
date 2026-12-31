// A new level: three augments of one metal are laid before the player, one may be taken; each can be exchanged by itself. The star in the corner shows how far it is to the next one and what one has already.
import { CARDS, METAL, SORT, STEPS, SWAP, need, kit } from './cards.js';
const $ = s => document.querySelector(s), set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
/** c: { icon(i), game(), order(m), sound, buzz, solo(): nobody else has to wait when time stands still, say, calm(): no finger is on the glass } */
export function makePick(c) {
	const star = $('#star'), ring = $('#xpr'), num = $('#lvn_'), badge = $('#due'), box = $('#lvup'), trio = $('#trio'), later = $('#later'), mine = $('#mine'), me = () => { const g = c.game(); return g.p[g.me]; }; let shown = null, sent = 0, late = 0, xp = 0, lv = 1, /** put aside by a line on the beach: they wait at the star */ kept = false;
	const P = { /** '' closed, 'offer' three cards, 'mine' what one has */ view: '', /** opens by itself when nobody else has to wait */ auto: true, get frozen() { return P.view !== '' && c.solo(); },
		reset() { P.close(); shown = null; kept = false; sent = late = 0; xp = 0; lv = 1; star.classList.remove('due'); },
		close() { P.view = ''; box.hidden = mine.hidden = true; shown = null; document.body.classList.remove('pick', 'dim'); },
		/** a line is drawn while they lie there: they make room, the star has them */
		aside() { kept = P.view === 'offer'; P.close(); if (kept) c.say('별을 누르면 다시 고를 수 있어요', 1.3); },
		open(v) { kept = false; P.view = v; box.hidden = v !== 'offer'; mine.hidden = v !== 'mine'; document.body.classList.toggle('pick', v !== ''); document.body.classList.toggle('dim', v !== '' && c.solo()); if (v === 'offer') { shown = null; fill(); } if (v === 'mine') list(); },
		/** a level more: in a moment the cards are shown */
		up() { late = 0.55; kept = false; },
		frame(dt, on) {
			const p = me(); if (!p || !on) { if (P.view) P.close(); return; } const f = Math.min(1, p.xp / need(p.lv)); if (p.lv !== lv) { lv = p.lv; xp = 0; } xp += (f - xp) * Math.min(1, dt * 7); ring.style.strokeDasharray = `${(xp * 100).toFixed(1)} 100`; set(num, String(p.lv)); star.classList.toggle('due', !!p.offer); star.dataset.m = p.offer ? p.tier : ''; badge.hidden = !(p.due > 1); set(badge, String(p.due)); if (late > 0) late -= dt;
			if (P.view === 'offer') { if (!p.offer) P.close(); else if (p.offer !== shown) { sent = 0; fill(); } else if (sent && performance.now() - sent > 2500) { sent = 0; trio.querySelectorAll('.off,.took').forEach(e => e.classList.remove('off', 'took')); lock(false); } if (P.view) swaps(p); } else if (P.view === '' && p.offer && P.auto && !kept && c.solo() && late <= 0 && c.calm()) P.open('offer');
		} };
	const lock = v => trio.querySelectorAll('.card,.swap').forEach(e => { e.disabled = v; });
	/** what the little button below each card says */
	const swaps = p => trio.querySelectorAll('.swap').forEach((e, i) => { const free = p.rr?.[i] > 0; e.classList.toggle('free', free); set(e.children[1], free ? '무료' : String(SWAP)); e.children[2].hidden = free; e.disabled = !!sent || !free && p.shells < SWAP; });
	const card = (n, i, p, how) => { const q = CARDS[n], h = p.has[q.k] ?? 0, s = SORT[q.g], k = kit(p, q.g), to = k + 1, step = STEPS.indexOf(to), top = STEPS.at(-1), next = STEPS.find(v => v >= to) ?? top; return `<button class="card m${q.t} ${how}" style="--k:${s.c};--d:${i * 90}ms" aria-label="${METAL[q.t].n} 증강, ${s.n}. ${q.n}. ${q.w}. ${q.bad ?? ''}"><i class="tag">${s.n}</i><div class="face">${c.icon(q.ic)}</div><b>${q.n}${q.m > 1 && h ? ' ' + '★'.repeat(h + 1) : ''}</b><span>${q.w}</span>${q.bad ? `<em>대신 ${q.bad}</em>` : ''}<div class="kit${step >= 0 ? ' hit' : ''}"><u>${Array.from({ length: next }, (_, j) => `<s class="${j < k ? 'on' : j === k ? 'new' : ''}"></s>`).join('')}</u><small>${step >= 0 ? s.w[step] : to > top ? s.n + ' ' + to : `${s.n} ${to}/${next}`}</small></div></button>`; };
	function fill() {
		const p = me(), O = p.offer, was = shown; shown = O; if (!O) return; const t = p.tier ?? 0; box.className = 'm' + t; set($('#lut'), `${METAL[t].n} 증강`); set($('#lus'), p.took.length < 2 ? '같은 계열을 2, 4, 6개 모으면 더 세져요' : `레벨 ${p.lv - p.due + 1} · 하나를 고르세요`); later.hidden = c.solo(); const one = was && was.length === O.length ? O.findIndex((n, i) => n !== was[i]) : -1;
		if (one >= 0 && O.filter((n, i) => n !== was[i]).length === 1) { /* only this one is new */ const d = trio.children[one], e = document.createElement('div'); e.innerHTML = card(O[one], 0, p, 'turn'); d.replaceChild(e.firstChild, d.firstChild); c.sound.cards(); }
		else { trio.innerHTML = O.map((n, i) => `<div class="slot">${card(n, i, p, 'deal')}<button class="swap" aria-label="이 증강만 다시 뽑기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.300 6.300M20 4v7h-7"/></svg><b>무료</b>${c.icon(22)}</button></div>`).join(''); c.sound.metal(t); }
		[...trio.children].forEach((d, i) => { const e = d.firstChild; e.onclick = () => { if (sent) return; sent = performance.now(); lock(true); e.classList.remove('deal', 'turn'); e.classList.add('took'); c.sound.choice(t); c.buzz([12, 30, 24]); setTimeout(() => { c.order({ k: 'p', p: c.game().me, i, x: 0, z: 0 }); }, 300); }; d.lastChild.onclick = () => { if (sent) return; const p = me(); if (!(p.rr?.[i] > 0) && p.shells < SWAP) { c.sound.no(); return; } sent = performance.now(); e.classList.remove('deal', 'turn'); e.classList.add('off'); c.sound.tap(); c.buzz(10); setTimeout(() => { c.order({ k: 'p', p: c.game().me, i: 4 + i, x: 0, z: 0 }); }, 120); }; }); swaps(p); lock(false); swaps(p);
	}
	function list() {
		const p = me(), M = new Map(); for (const n of p.took) M.set(n, (M.get(n) ?? 0) + 1); const L = [...M].sort((a, b) => CARDS[b[0]].t - CARDS[a[0]].t);
		mine.innerHTML = `<div class="st"><b>레벨 ${p.lv}</b><span>${M.size ? '같은 계열을 2, 4, 6개 모으면 효과가 더해져요' : '적을 잡고 파도를 막으면 레벨이 올라요'}</span></div><div class="kits">${SORT.map((s, i) => { const k = kit(p, i), n = STEPS.filter(v => k >= v).length; return `<div style="--k:${s.c}" class="${n ? 'hit' : k ? '' : 'none'}">${c.icon(s.ic)}<b>${s.n} <u>${k}</u></b><small>${STEPS.map((v, j) => `<i class="${k >= v ? 'on' : ''}">${v}</i>`).join('')}${n ? s.w[n - 1] : s.w[0]}</small></div>`; }).join('')}</div>${L.length ? `<div class="got">${L.map(([n, k]) => `<div class="m${CARDS[n].t}">${c.icon(CARDS[n].ic)}<b>${CARDS[n].n}${k > 1 ? ' ×' + k : ''}</b><small>${CARDS[n].w}</small></div>`).join('')}</div>` : ''}<button id="shut">계속하기</button>`; $('#shut').onclick = () => { c.sound.tap(); P.close(); };
	}
	star.onclick = () => { c.sound.start(); if (P.view) { if (P.view === 'mine' || !c.solo()) { c.sound.tap(); P.close(); } return; } if (me()?.offer) P.open('offer'); else { P.open('mine'); c.sound.tap(); } }; later.onclick = () => { c.sound.tap(); P.close(); };
	return P;
}
/** the augments in a row, for the table at the end: the rarest first */
export const row = (p, icon) => { const M = new Map(); for (const n of p.took) M.set(n, (M.get(n) ?? 0) + 1); return [...M].sort((a, b) => CARDS[b[0]].t - CARDS[a[0]].t).map(([n, k]) => `<i class="gt m${CARDS[n].t}" title="${CARDS[n].n}">${icon(CARDS[n].ic)}${k > 1 ? `<u>${k}</u>` : ''}</i>`).join(''); };
