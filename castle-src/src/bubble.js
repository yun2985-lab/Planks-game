// A little menu that springs out of the place that was touched: a building, or somebody's portrait at the edge of the glass.
const set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
/** c: { icon(i), sound, buzz, size(): [W, H] } */
export function makeBubble(c) {
	const box = document.createElement('div'); box.id = 'bub'; box.hidden = true; box.innerHTML = '<div class="bh"><b></b><span></span></div><div class="bl"></div>'; document.querySelector('#play').append(box); const [head, list] = box.children; let key = null, make = null, at = null, side = '', rows = [], dies = 0;
	/** what is written there is written anew; the buttons stay, so that a finger does not lose them */
	const fill = s => { set(head.children[0], s.title ?? ''); set(head.children[1], s.sub ?? ''); head.hidden = !s.title && !s.sub; if (rows.length !== s.items.length) { list.innerHTML = s.items.map((q, i) => `<button class="bi" style="--i:${i}">${c.icon(q.ic)}<span><b></b><small></small></span><u></u></button>`).join(''); rows = [...list.children]; rows.forEach((e, i) => { e.onclick = () => { const q = e.q; if (!q || dies) return; q.act?.(e); }; void i; }); }
		s.items.forEach((q, i) => { const e = rows[i], [ic, t, u] = e.children; if (e.ic !== q.ic) { e.ic = q.ic; const d = document.createElement('div'); d.innerHTML = c.icon(q.ic); ic.style.cssText = d.firstChild.style.cssText; } e.q = q; set(t.firstChild, q.n); set(t.lastChild, q.s ?? ''); set(u, q.c ? String(q.c) : q.u ?? ''); u.className = q.c ? 'pr' : 'no_'; u.hidden = !q.c && !q.u; e.classList.toggle('no', !!q.no); e.classList.toggle('on', !!q.on); e.setAttribute('aria-label', q.n + (q.c ? `, 조개 ${q.c}개` : '')); }); };
	const B = { get key() { return key; },
		/** k: whose menu it is; how: 'up' above a building, 'left' or 'right' beside a portrait; place(): where it springs from, on the glass; spec(): { title, sub, items: [{ ic, n, s, c, u, no, on, act }] }, or null when it is to go */
		open(k, how, place, spec) { const s = spec(); if (!s) return; key = k; side = how; at = place; make = spec; dies = 0; rows = []; list.textContent = ''; box.hidden = false; box.className = 'bub ' + how; fill(s); B.frame(0); void box.offsetWidth; box.classList.add('on'); c.sound.tap(); c.buzz(8); },
		close() { if (key === null) return; key = null; dies = performance.now(); box.classList.remove('on'); box.classList.add('off'); },
		frame() {
			if (key === null) { if (dies && performance.now() - dies > 190) { dies = 0; box.hidden = true; } return; } const s = make(); if (!s) { B.close(); return; } fill(s); const [W, H] = c.size(), [x, y, r = 0] = at(), w = box.offsetWidth, h = box.offsetHeight; let X, Y;
			if (side === 'up') { const up = y - h - 12 > 118; X = Math.max(8, Math.min(W - w - 8, x - w / 2)); Y = up ? y - h - 12 : Math.min(H - h - 8, y + r + 14); box.classList.toggle('under', !up); box.style.setProperty('--t', `${Math.max(20, Math.min(w - 20, x - X)).toFixed(0)}px`); } else { X = side === 'left' ? x - w - 10 : x + 10; Y = Math.max(96, Math.min(H - h - 100, y - h / 2)); box.style.setProperty('--t', `${Math.max(18, Math.min(h - 18, y - Y)).toFixed(0)}px`); } box.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
		} };
	return B;
}
