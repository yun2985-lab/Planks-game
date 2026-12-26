// Multiplayer: room screens, clock following, aiming and firing. The race itself is run by duel.js.
import * as THREE from 'three';
import { Duel, freeze, thaw, print, lockOn, airZ, RELOAD, STACK, SPEED } from './duel.js';
const NET = './net.js?v=13', $ = q => document.querySelector(q), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), STEP = 1 / 60, DELAY = 5;
const mem = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

export function makeMulti(ctx) {
	const { sim, css } = ctx, M = { on: false, me: -1, net: null, names: [], info: null, booms: [], dir: [0, -1], shake: 0, over_k: 0, stat: { copies: 0, checks: 0, bad: 0 } };
	let conf = 0, fires = new Map(), prints = new Map(), acc = 0, last = 0, goAt = 0, pend = [], sentAt = 0, leaveAt = 0, busy = false, wake = null, idle = 0, target = null;
	const mine = () => M.on && M.me >= 0 ? sim.balls[M.me] : null, name = i => M.names[i] ?? 'P' + (i + 1); M.name = name; M.mine = mine; M.alive = () => { const b = mine(); return b && !b.landed ? b : null; }; M.text = s => M.on ? s.replace(/P(\d+)/g, (m, i) => M.names[i - 1] ?? m) : s; M.esc = esc;
	const duel = new Duel(sim, {
		fire: (b, T) => { if (b.id === M.me) navigator.vibrate?.(25); },
		hit: (b, s) => { M.booms.push({ x: b.x, y: b.y, r: b.r, at: ctx.clock() }); if (b.id === M.me) { M.shake = 1; navigator.vibrate?.([60, 40, 90]); ctx.say(`💥 ${name(s.p)}의 미사일에 맞았어요`); } else if (s.p === M.me) ctx.say(`🎯 ${name(b.id)} 명중!`); },
		made: p => { if (p === M.me) { ctx.say('⚡ 미사일 10발이 광선으로 바뀌었어요!'); navigator.vibrate?.([30, 30, 30]); } },
		blast: (b, q) => { M.booms.push({ x: b.x, y: b.y, r: b.r, at: ctx.clock(), big: true }); if (b.id === M.me) { M.shake = 1.4; navigator.vibrate?.([120, 40, 160]); ctx.say(`⚡ ${name(q.p)}의 광선에 맞았어요`); } else if (q.p === M.me) ctx.say(`⚡ ${name(b.id)} 광선 명중!`); },
		wall: () => ctx.say('🧱 골대 앞에 벽이 생겼어요! 세게 부딪치거나 미사일로 부숴요'),
		smash: (w, how, by) => { ctx.smash(w, how); M.booms.push({ x: w.x, y: w.y, r: 10, at: ctx.clock() }); ctx.say(by === M.me ? '🧱 벽을 부쉈어요!' : `🧱 ${name(by)} 벽을 부쉈어요`); if (by === M.me) navigator.vibrate?.(60); },
		fizzle: s => { M.booms.push({ x: s.x, y: s.y, r: 5, at: ctx.clock(), small: true }); },
	}, ctx.course);
	M.air = b => b.pull ? 1.5 * Math.min(1, b.pull.t * 5) : b.air_t >= 0 ? airZ({ big: b.big, air_t: Math.max(0, b.air_t + (ctx.alpha() - 1) * STEP) }) : 0;

	// ---------- clock: the host runs freely, the others stay a few steps behind what it has confirmed
	function one(list) { ctx.snap(); duel.step(list, STEP); ctx.after(); }
	M.advance = () => {
		const now = performance.now(), dt = Math.min(document.hidden ? 1.6 : 0.3, (now - last) / 1000); last = now; M.shake = Math.max(0, M.shake - dt * 2.2); if (!sim.mp) return 1;
		if (!M.net || M.net.host) {
			if (now < goAt) return 1; acc += dt; let n = 0; while (acc >= STEP && n++ < 100) { acc -= STEP; const f = M.net ? M.net.inbox.splice(0) : pend.splice(0); one(f); if (M.net && f.length) pend.push([sim.mp.tick, f]); if (M.net && sim.mp.tick % 60 === 0) M.h = [sim.mp.tick, print(sim)]; }
			if (M.net && n && (now - sentAt > 28 || pend.length)) { sentAt = now; M.net.tick(sim.mp.tick, pend, M.h); pend = []; M.h = null; if (M.net.wants()) M.net.copy(sim.mp.tick, freeze(sim)); } return acc / STEP;
		}
		let back = conf - sim.mp.tick; if (back > 420) M.net.sync(); acc += dt * (1 + clamp((back - DELAY) * 0.06, -0.6, 0.8)); let extra = back > 40 ? Math.min(back - DELAY, 24) : 0;
		while ((acc >= STEP || extra > 0) && sim.mp.tick < conf) { if (extra > 0) extra--; else acc -= STEP; const t = sim.mp.tick + 1; one(fires.get(t) ?? []); const h = prints.get(t); if (h !== undefined) { M.stat.checks++; prints.delete(t); if (h !== print(sim)) { M.stat.bad++; M.net.sync(); } } }
		if (sim.mp.tick >= conf) acc = Math.min(acc, STEP * 0.999); for (const k of fires.keys()) if (k < sim.mp.tick - 900) fires.delete(k); return Math.min(1, acc / STEP);
	};
	setInterval(() => { if (document.hidden && M.on && (!M.net || M.net.host)) M.advance(); }, 250); // the room keeps running while the host looks at another app
	document.addEventListener('visibilitychange', () => { if (!document.hidden && M.on) lock(); });
	async function lock() { try { wake = await navigator.wakeLock?.request('screen'); } catch { } }

	function begin(me, names, wait) { M.on = true; M.me = me; M.names = names; M.booms = []; conf = 0; fires.clear(); prints.clear(); acc = 0; pend = []; if (M.net?.host) M.net.inbox.length = 0; last = performance.now(); goAt = last + wait; target = null; topA = null; stick = -1; hold = null; ctx.enter(names); lock(); hud(); }
	function startRace() {
		const ps = M.info.players, n = M.info.bots ? 8 : ps.length, seed = (Math.random() * 1e9) | 0, names = Array.from({ length: n }, (_, i) => ps[i]?.name ?? '컴퓨터' + (i + 1)); { const seen = {}; ps.forEach((p, i) => { seen[p.name] = (seen[p.name] ?? 0) + 1; if (seen[p.name] > 1) names[i] = p.name.slice(0, 5) + seen[p.name]; }); }
		sim.mp = null; sim.reset(n, seed); sim.set_course(0); sim.start_race(); duel.begin(ps.length, seed); M.net?.start(freeze(sim), names); begin(0, names, 3000);
	}
	M.test = players => { M.info = { players, bots: true, you: 0 }; startRace(); }; M.force = () => one(pend.splice(0)); // used by the picture tests
	const on = {
		room(i) { M.info = i; seats(); }, start(copy, m) { thaw(sim, copy); begin(m.me, m.names.map(String), 3000); },
		tick(n, f, h) { if (!M.on) return; conf = Math.max(conf, n); for (const [t, l] of f) fires.set(t, l); if (h) prints.set(h[0], h[1]); }, copy(text) { if (!M.on) return; M.stat.copies++; thaw(sim, text); ctx.jump(); },
		lobby() { leaveRace(); }, joined(n) { note(''); }, left(n) { if (M.on) ctx.say(`${n} 나갔어요`); },
		lost(why) { M.net = null; if (M.on && sim.state.mode === 'RACING') { ctx.say(why + ' 남은 경기는 혼자 이어서 해요'); goAt = 0; } else { leaveRace(); panel('in'); note(why); } },
	};
	function leaveRace() { M.on = false; M.me = -1; sim.mp = null; wake?.release?.().catch(() => { }); wake = null; ctx.exit(); hud(); if (M.net) panel('room'); }
	M.leave = () => { // ‹ button during a race
		if (sim.state.mode === 'RACING' && !M.over() && performance.now() - leaveAt > 2500) { leaveAt = performance.now(); ctx.say(M.net?.host ? '한 번 더 누르면 모두 방으로 돌아가요' : '한 번 더 누르면 방에서 나가요'); return; }
		if (M.net?.host) { M.net.lobby(); leaveRace(); } else { M.net?.close(); M.net = null; leaveRace(); panel('in'); }
	};
	M.over = () => M.on && !!sim.mp && sim.balls.length > 0 && sim.balls.slice(0, sim.mp.humans).every(b => b.landed); // every person is in: no need to wait for the computer marbles
	M.again = () => { if (M.net?.host) startRace(); else if (!M.net) { leaveRace(); panel('in'); } };

	// ---------- room screens
	const how = $('#how').textContent;
	function note(s) { $('#mpe').textContent = s; }
	function panel(k) { $('#solo').hidden = k !== 'off'; $('#mp').hidden = k === 'off'; $('#mpin').hidden = k !== 'in'; $('#mprm').hidden = k !== 'room'; $('#mpo').setAttribute('aria-pressed', k !== 'off'); note(''); $('#how').textContent = k === 'off' ? how : '화면을 끌어 조준하고 발사 버튼을 눌러요. 미사일은 5초마다 한 발씩 모이고, 10발이 되면 강력한 광선으로 바뀌어요. 맞은 구슬은 위로 튕겨 올라가요. 경기 중에 1인칭과 위에서 보기를 바꿀 수 있어요.'; M.panel = k; if (k === 'room') seats(); }
	function seats() {
		const i = M.info; if (!i) return; const n = i.bots ? 8 : i.players.length, H = M.net?.host ?? i.you === 0; $('#rcode').textContent = i.code; $('#seats').innerHTML = Array.from({ length: 8 }, (_, k) => { const p = i.players[k], bot = !p && i.bots; return `<li class="${p ? '' : 'off'}"><i style="background:${p || bot ? css(sim.player_color(k, n)) : 'transparent'}"></i>${p ? esc(p.name) : bot ? '컴퓨터' : '빈자리'}<em>${k === i.you ? '나' : k === 0 ? '방장' : ''}</em></li>`; }).join('');
		$('#botl').hidden = !H; $('#bots').checked = i.bots; const g = $('#mgo'), few = !i.bots && i.players.length < 2; g.disabled = !H || few; g.textContent = !H ? (i.busy ? '경기 중 · 다음 판에 같이 해요' : '방장이 시작하면 출발해요') : few ? '친구를 기다리는 중' : '게임 시작';
	}
	async function go(fn, label, b) { if (busy) return; busy = true; const old = b.textContent; b.textContent = label; note(''); const nick = $('#nick').value.trim(); mem.set('mp-name', nick); try { const net = await import(NET); M.net = await fn(net, { name: nick }); if (!M.on) panel('room'); if (M.net.host) M.net.room(); } catch (e) { note(e.message || '연결하지 못했어요. 다시 해주세요.'); } busy = false; b.textContent = old; }
	const code = v => (v.match(/(?<!\d)\d{5}(?!\d)/) ?? [''])[0], mountain = v => { const d = (v.match(/\d+/) ?? [''])[0]; if (d.length !== 3 && d.length !== 4 && d.length !== 6) return false; mem.set('mp-name', $('#nick').value.trim() || (mem.get('mp-name') ?? '')); location.href = `./${d.length === 3 ? 'worm' : d.length === 4 ? 'downhill' : 'rally'}.html?room=${d}&in=1`; return true; }; $('#nick').value = mem.get('mp-name') ?? '';
	$('#mpo').onclick = () => { if (M.net) return; panel(M.panel === 'in' ? 'off' : 'in'); }; $('#mpx').onclick = () => panel('off'); $('#mk').onclick = () => go((n, me) => n.host(me, on), '방을 만드는 중…', $('#mk'));
	$('#jn').onclick = () => { if (mountain($('#code').value)) return; const c = code($('#code').value); if (!c) return note('방 번호 5자리를 넣어 주세요.'); go((n, me) => n.join(c, me, on), '연결 중…', $('#jn')); }; $('#code').onkeydown = e => { if (e.key === 'Enter') $('#jn').click(); };
	$('#lv').onclick = () => { M.net?.close(); M.net = null; M.info = null; panel('in'); }; $('#mgo').onclick = () => { if (M.net?.host) startRace(); }; $('#bots').onchange = e => M.net?.host && M.net.setBots(e.target.checked);
	$('#inv').onclick = async () => { const u = new URL(location.href); u.hash = ''; u.searchParams.set('room', M.info.code); const d = { title: '우주 지렁이 레이스 3D', text: `같이 해요! 방 번호 ${M.info.code}`, url: u.href }; try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(`${d.text}\n${d.url}`); note('초대 링크를 복사했어요. 친구에게 붙여넣어 보내세요.'); } } catch (e) { if (e.name !== 'AbortError') note(`링크: ${u.href}`); } };
	{ const q = new URLSearchParams(location.search), r = code(q.get('room') ?? ''); if (!r) mountain(q.get('room') ?? ''); panel(r ? 'in' : 'off'); if (r) { $('#code').value = r; note(''); $('#mk').hidden = true; if (q.has('in')) setTimeout(() => $('#jn').click(), 0); } }
	addEventListener('pagehide', () => M.net?.close());

	// ---------- aiming and firing
	// From above: touch a spot to aim there; touch a marble to keep the aim on it.
	let topA = null, stick = -1, hold = null; const world = (a) => Math.atan2(-a[1], a[0]);
	M.likesTop = () => mem.get('mp-view') === 'top'; M.target = () => target; M.touch = p => { hold = p; if (p) { idle = 0; point(); } };
	M.angle = () => { if (ctx.aiming() !== 'top') return world(M.dir); const b = mine(); if (stick >= 0) { const o = sim.balls[stick]; if (o && !o.landed && !(o.warp_t >= 0) && Math.hypot(o.x - b.x, o.y - b.y) < 1650) return Math.atan2(o.y - b.y, o.x - b.x); stick = -1; } return topA ?? world(ctx.forward()); };
	function point() { const b = mine(), o = ctx.cam.position; ctx.cam.updateMatrixWorld(); P.set(hold[0] / innerWidth * 2 - 1, 1 - hold[1] / innerHeight * 2, 0.5).unproject(ctx.cam).sub(o); const k = -o.z / P.z, x = (o.x + P.x * k) * 10, y = -(o.y + P.y * k) * 10; if (Math.hypot(x - b.x, y - b.y) < b.r + 6) return; let near = -1, m = 48; for (const q of sim.balls) if (q !== b && !q.landed && !(q.warp_t >= 0)) { const d = Math.hypot(q.x - x, q.y - y); if (d < m) { m = d; near = q.id; } } topA = Math.atan2(y - b.y, x - b.x); stick = near; }
	M.swap = (toPov, v) => { mem.set('mp-view', toPov ? 'pov' : 'top'); hold = null; if (!M.alive()) return; if (toPov) { const f = ctx.forward(), a = M.angle(); let d = Math.atan2(f[1], f[0]) + a; d = Math.atan2(Math.sin(d), Math.cos(d)); v.uy = topA === null && stick < 0 ? 0 : d / 1.2; v.up = 0; topA = null; stick = -1; } else { topA = Math.abs(v.uy) > 0.05 ? world(M.dir) : null; stick = -1; } idle = 0; };
	M.turn = (dx, dy, v) => { v.uy += dx * 0.0042; if (v.uy > 2.618) v.uy -= 5.236; if (v.uy < -2.618) v.uy += 5.236; v.up = clamp(v.up + dy * 0.004, -0.5, 0.55); idle = 0; }; // yaw is uy * 1.2, so one full turn = 5.236
	M.rest = (dt, v, held) => { if (ctx.aiming() === 'top') { if (hold) point(); const k = keys.has('ArrowRight') - keys.has('ArrowLeft'); if (k) { topA = M.angle() + k * dt * 2; stick = -1; idle = 0; } idle += dt; if (idle > 8 && !held) { topA = null; } return; } if (keys.size) { const s = dt * 1.5 / 0.0042; M.turn((keys.has('ArrowRight') - keys.has('ArrowLeft')) * s, (keys.has('ArrowDown') - keys.has('ArrowUp')) * s * 0.5, v); } idle = held ? 0 : idle + dt; if (idle > 4) { const e = Math.exp(-dt * 2); v.uy *= e; v.up *= e; } };
	const keys = new Set(); addEventListener('keydown', e => { if (!M.on || e.target.tagName === 'INPUT') return; if (e.key === ' ') { e.preventDefault(); if (!e.repeat) shoot(); } else if (e.key === 'Enter') { if (!e.repeat) beam(); } else if (e.key.startsWith('Arrow')) { e.preventDefault(); keys.add(e.key); } }); addEventListener('keyup', e => keys.delete(e.key)); addEventListener('blur', () => keys.clear());
	const ready = () => { const b = M.alive(); return b && sim.mp && sim.state.mode === 'RACING' && sim.mp.ammo[M.me] > 0 && !(b.warp_t >= 0) && !M.sent; };
	function shoot() { if (!ready() || !ctx.aiming()) return; const a = M.angle(); M.sent = performance.now(); M.shotNo = sim.mp.fired[M.me]; idle = 0; if (M.net) M.net.fire(a); else pend.push([M.me, Math.round(a * 1e4) / 1e4]); } M.shoot = shoot; M.ready = ready;
	function beam() { const b = M.alive(); if (!b || !sim.mp?.beam[M.me] || b.warp_t >= 0 || !ctx.aiming() || performance.now() - (M.rayAt ?? -1e4) < 1200) return; M.rayAt = performance.now(); idle = 0; const a = M.angle(); if (M.net) M.net.fire(a, 1); else pend.push([M.me, Math.round(a * 1e4) / 1e4, 1]); } M.beam = beam;
	$('#ray').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); beam(); });
	$('#fire').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); shoot(); });
	const P = new THREE.Vector3(); let shown = '';
	const hud = M.hud = () => {
		const b = M.alive(), ride = b && ctx.aiming(), F = $('#fire'); $('#aim').hidden = !ride; $('#aim').classList.toggle('top', ride === 'top'); F.hidden = !b; $('#ray').hidden = !(b && sim.mp?.beam[M.me]); $('#ray').disabled = !ride; const cd = M.on && !(sim.mp?.tick > 0) ? Math.ceil((goAt - performance.now()) / 1000) : 0; $('#cd').hidden = cd <= 0; if (cd > 0) $('#cd').textContent = cd; if (!b || !sim.mp) { $('#warnm').hidden = true; return; }
		const m = sim.mp, n = m.ammo[M.me], full = n >= STACK, w = performance.now() - M.sent; if (M.sent && (m.fired[M.me] !== M.shotNo ? w > 350 : w > 1500)) M.sent = 0; const ok = ready(), txt = n > 0 ? '발사' : String(Math.ceil((RELOAD - m.load[M.me]) / 60)); if (n !== M.seen) { const c = $('#fc'); c.textContent = `${n}발`; c.classList.toggle('max', full); if (n > (M.seen ?? 0)) { c.classList.remove('up'); void c.offsetWidth; c.classList.add('up'); } M.seen = n; } if (txt !== shown) $('#ft').textContent = shown = txt; F.disabled = !(n > 0) || !ride || b.warp_t >= 0; $('#ring').style.strokeDasharray = `${full ? 100 : m.load[M.me] / RELOAD * 100} 100`; $('#aim').classList.toggle('dim', !ok);
		target = ride ? lockOn(sim, b, M.angle()) : null; let hot = false; if (target) { const [x, y, z] = ctx.at(target); ctx.cam.updateMatrixWorld(); P.set(x, y, z).project(ctx.cam); if (P.z < 1 && Math.abs(P.x) < 1.1) { hot = true; $('#lock').style.transform = `translate(${P.x * innerWidth / 2}px,${clamp(-P.y, -0.8, 0.7) * innerHeight / 2}px)`; } } $('#aim').classList.toggle('hot', hot);
		const ray = m.rays.some(q => q.to === M.me); $('#warnm').textContent = ray ? '광선이 와요!' : '미사일이 와요!'; $('#warnm').hidden = !ray && !sim.mp.shots.some(s => s.to === M.me && Math.hypot(s.x - b.x, s.y - b.y) < 1000);
	};
	return M;
}
export { SPEED };
