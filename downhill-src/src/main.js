import * as THREE from 'three';
import { VER, loadLand, ground, height, centre, FINISH } from './land.js';
import { U, skyMesh, setAir, SUN } from './air.js';
import { makeWorld } from './world.js';
import { Lens } from './lens.js';
import { Race, STEP } from './race.js';
import { makeMulti } from './multi.js';
import { mem } from './room.js';
import { mirrors, makeMarbles, makeMarks, makeRings, makeGates, makeFinish, makeTags, COLORS } from './things.js';
import { makeDust, makeRush } from './dust.js';
import { makeSound } from './sound.js';
const $ = s => document.querySelector(s), TEST = /[?&]test/.test(location.search), DEV = TEST || location.hostname === 'localhost', N = 8, clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const canvas = $('#c'), renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: TEST }); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(75, 1, 0.25, 30000), lens = new Lens(renderer), sound = makeSound(); const PR = Math.min(devicePixelRatio, 2); let W = 1, H = 1, pr = PR;
function size() { W = innerWidth; H = innerHeight; renderer.setPixelRatio(pr); renderer.setSize(W, H, false); lens.size(Math.round(W * pr), Math.round(H * pr)); cam.aspect = W / H; cam.updateProjectionMatrix(); drawMapBase(); }

// ---------- scene
await loadLand('./downhill/mountain.bin' + VER); const world = await makeWorld(scene, renderer); scene.add(skyMesh()); const env = mirrors(renderer), sunL = new THREE.DirectionalLight(0xffffff, 1); sunL.position.copy(SUN); scene.add(sunL, sunL.target);
const ALONE = ['나', ...Array.from({ length: N - 1 }, (_, i) => 'P' + (i + 2))]; let names = ALONE; const marbles = makeMarbles(scene, N), marks = makeMarks(scene, N), dust = makeDust(scene), rush = makeRush(scene), fin = makeFinish(scene), tags = makeTags(scene, names);
let race = new Race(world.spots, { seed: 1, n: N }), page = 'lobby', acc = 0, clock = 0, seed = 1; const rings = makeRings(scene, race.rings), gates = makeGates(scene, race.gates, world.W), spin = Array.from({ length: N }, () => new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, 0)));

// ---------- hands
const hand = { id: null, x0: 0, steer: null, key: 0, boost: false }; const lean = () => clamp(W * 0.17, 50, 130);
canvas.addEventListener('pointerdown', e => { sound.start(); if (page !== 'race' || hand.id !== null) return; hand.id = e.pointerId; hand.x0 = e.clientX; hand.steer = 0; canvas.setPointerCapture?.(e.pointerId); $('#hint').classList.add('off'); });
canvas.addEventListener('pointermove', e => { if (e.pointerId !== hand.id) return; const L = lean(); let d = e.clientX - hand.x0; if (Math.abs(d) > L) { hand.x0 = e.clientX - Math.sign(d) * L; d = Math.sign(d) * L; } hand.steer = d / L; });
const release = e => { if (e.pointerId === hand.id) { hand.id = null; hand.steer = null; } }; canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
const keys = {}; addEventListener('keydown', e => { if (e.repeat) return; keys[e.code] = 1; if (e.code === 'Space') { e.preventDefault(); if (page === 'race') hand.boost = true; } }); addEventListener('keyup', e => { keys[e.code] = 0; }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; hand.id = null; hand.steer = null; });
if (matchMedia('(hover:hover) and (pointer:fine)').matches) $('#hint').textContent = '← → 키로 방향을 틀고, 스페이스로 부스터를 써요';
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.2 : 1, steering = () => { const k = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0); return k || hand.steer; };

// ---------- camera
const view = { f: V3(0, -0.4, -1).normalize(), p: V3(), fov: 80, roll: 0, shake: 0, eye: false, boost: 0, look: V3(), pit: 0, first: true }, P = V3(), F = V3(), up = V3(0, 1, 0), X = V3(), T = V3(), pos = Array.from({ length: N }, () => V3()), g3 = [0, 0, 0], noise = t => Math.sin(t * 13.1) * 0.5 + Math.sin(t * 23.7 + 1) * 0.3 + Math.sin(t * 41.3 + 2) * 0.2;
function camera(dt) {
	const b = race.balls[race.me], p = pos[race.me], v = Math.hypot(b.vx, b.vy, b.vs), k = sst(18, 88, v), port = W < H;
	if (page === 'lobby') { const a = clock * 0.05, s = 8, x = centre(s); P.set(x - (port ? 15 : 12) + Math.sin(a) * 2.5, 0, -s + (port ? 13 : 9) + Math.cos(a) * 1.5); P.y = height(P.x, -P.z) + 2.6; T.set(x + (port ? 0 : -9.5), height(x, s) + (port ? 0.2 : 2.2), -s - 3); view.p.copy(P); cam.position.copy(P); cam.up.set(0, 1, 0); cam.lookAt(T); view.fov = port ? 70 : 52; view.first = true; }
	else {
		F.set(b.vx, b.vy, -b.vs); if (v < 6) F.lerp(X.set(0, -0.22, -1), 1 - v / 6); F.normalize();
		// a knock may throw the marble sideways, the eye keeps looking down the mountain and turns without haste
		{ const h = Math.hypot(F.x, F.z), c = Math.atan((centre(b.s + 25) - centre(b.s - 5)) / 30); let d = Math.atan2(F.x, -F.z) - c; d = Math.atan2(Math.sin(d), Math.cos(d)); d = 0.8 * Math.tanh(d / 0.8); F.x = Math.sin(c + d) * h; F.z = -Math.cos(c + d) * h; if (F.y > 0.12) { F.y = 0.12 + (F.y - 0.12) * 0.3; F.normalize(); } }
		if (view.first) { view.f.copy(F); view.boost = 0; } T.copy(view.f); view.f.lerp(F, 1 - Math.exp(-dt * (b.ground ? 6 : 3.2))).normalize(); { const a = T.angleTo(view.f), m = 1.9 * dt; if (a > m) view.f.copy(T.lerp(view.f, m / a)).normalize(); } const f = view.f; view.boost += ((b.boost > 0 || b.kick > 0 ? 1 : 0) - view.boost) * (1 - Math.exp(-dt * 5));
		X.crossVectors(f, up).normalize(); const n = T.crossVectors(X, f); let fov;
		if (view.eye && !b.fin) { P.copy(p).addScaledVector(n, 0.25); fov = port ? lerp(80, 100, k) : lerp(60, 86, k); }
		else { const D = (port ? lerp(7.4, 8.6, k) : lerp(6.6, 7.8, k)) + view.boost * 1.8 + (b.fin ? 5 : 0), hh = (port ? 1.75 : 1.4) + (b.fin ? 2.5 : 0); P.copy(p).addScaledVector(f, -D).addScaledVector(n, hh); fov = port ? lerp(78, 94, k) : lerp(58, 82, k); }
		fov += view.boost * 8; view.fov += (fov - view.fov) * (view.first ? 1 : 1 - Math.exp(-dt * 5)); const gy = height(P.x, -P.z) + (view.eye ? 0.55 : 1.05); if (P.y < gy) P.y = gy; view.p.copy(P);
		view.shake = Math.max(0, view.shake - dt * 2.4); const rough = (b.ground ? 0.0115 * k * k : 0.004 * k) + 0.012 * view.boost + view.shake * 0.05, t = clock * 1.7, R = rough * CALM; cam.position.copy(P); cam.position.x += noise(t) * R * 1.6; cam.position.y += noise(t + 9) * R * 1.6;
		view.roll += (-b.ax * 0.0052 - view.roll) * (1 - Math.exp(-dt * 6)); T.copy(P).addScaledVector(f, 20); T.y += 20 * (0.10 + 0.16 * Math.max(0, -f.y)) ; T.x += noise(t + 31) * R * 9; T.y += noise(t + 47) * R * 9; cam.up.set(0, 1, 0); cam.lookAt(T); cam.rotateZ(view.roll + noise(t + 77) * R * 0.5); view.first = false;
	}
	cam.fov = view.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}

// ---------- one picture
const dq = new THREE.Quaternion(), ax = V3(), sunP = V3(); let flash = 0, spray = 0, wasLow = -1;
function draw(dt) {
	const a = clamp(acc / STEP, 0, 1); const ease = Math.exp(-dt * 9); race.balls.forEach((b, i) => { const q = b.o ?? b; b.ex *= ease; b.ey *= ease; b.es *= ease; pos[i].set(lerp(q.x, b.x, a) + b.ex, lerp(q.y, b.y, a) + b.ey, -lerp(q.s, b.s, a) - b.es); }); marbles.mesh.count = race.balls.length; camera(dt); const e = cam.position, s = -e.z; setAir(e, s, clock); world.update(e); const low = U.low.value, snow = sst(170, 330, e.y);
	const L = low > 0.5 ? 1 : 0; if (L !== wasLow) { wasLow = L; scene.environment = env[L]; } scene.environmentIntensity = 1; sunL.intensity = 3.2 * U.sunK.value; sunL.color.setRGB(1, 0.78, 0.555);
	race.balls.forEach((b, i) => { const v = Math.hypot(b.vx, b.vy, b.vs); if (v > 0.05) { ax.set(b.up[0], b.up[1], -b.up[2]).cross(F.set(b.vx, b.vy, -b.vs)).normalize(); dq.setFromAxisAngle(ax, Math.min(v, 21) * dt); spin[i].premultiply(dq); } const own = i === race.me && view.eye && page !== 'lobby' && !b.fin; marbles.set(i, pos[i].x, pos[i].y, pos[i].z, spin[i], own ? 0.001 : 1, sst(26, 60, v) * 0.55);
		const d = pos[i].distanceTo(e), z = pos[i]; tags.set(i, z.x, z.y + 1.9 + d * 0.022, z.z, i === race.me || page === 'lobby' ? 0 : sst(420, 300, d) * sst(3, 7, d) * (MP.on && !b.human ? 0.7 : 1), MP.on && b.human); }); for (let i = race.balls.length; i < N; i++) tags.set(i, 0, 0, 0, 0); marbles.end(); tags.end(W < H ? 0.021 : 0.016); marks.update(race.balls.map((b, i) => ({ ...b, x: pos[i].x, y: pos[i].y, s: -pos[i].z })), snow * 0.85 + 0.12); rings.update(race.t); gates.update(race.t, race.gates);
	// spray
	if (dt > 0 && page !== 'lobby') { spray += dt; const n = Math.min(3, Math.floor(spray * 60)); spray -= n / 60; for (let r = 0; r < n; r++) race.balls.forEach((b, i) => { if (!b.ground) return; const v = Math.hypot(b.vx, b.vs); if (v < 8) return; const p = pos[i], d = p.distanceTo(e); if (d > 170) return; const own = i === race.me, c = own ? 1 + Math.abs(b.steer) * 2.2 + (b.boost > 0 ? 1.5 : 0) : 1.4, m = Math.random() < c % 1 ? Math.ceil(c) : Math.floor(c); for (let j = 0; j < m; j++) { const h = 1 / v, sx = -b.vs * h * Math.sign(b.steer || Math.random() - 0.5), side = (Math.abs(b.steer) * 9 + 1.5) * (0.4 + Math.random()); dust.add(p.x - b.vx * h * 0.6 + (Math.random() - 0.5) * 0.9, p.y - 0.85, p.z + b.vs * h * 0.6, b.vx * (0.25 + Math.random() * 0.45) + sx * side, 1.5 + Math.random() * 4.2 * (0.4 + v / 70), -b.vs * (0.25 + Math.random() * 0.45) - b.vx * h * side * Math.sign(b.steer || 1), 0.35 + Math.random() * 0.6, 0.28 + Math.random() * 0.42, (own ? 0.30 : 0.42) * (0.35 + 0.65 * snow), 1 - snow); } }); }
	dust.update(dt); const me = race.balls[race.me], v = Math.hypot(me.vx, me.vy, me.vs), k = sst(20, 85, v); rush.u.vel.value.set(me.vx, me.vy, -me.vs); rush.u.k.value = page === 'lobby' ? 0 : k * (0.25 + 0.85 * snow); rush.u.px.value.set(W * pr * 0.5, H * pr * 0.5);
	sunP.copy(SUN).multiplyScalar(5000).add(e).project(cam); const vis = sunP.z < 1 && Math.abs(sunP.x) < 1.25 && Math.abs(sunP.y) < 1.25 ? sst(0.3, 0.7, U.sunK.value) * sunSeen(e) : 0; sunK += (vis - sunK) * Math.min(1, dt * 9 + (dt === 0 ? 1 : 0)); renderer.info.reset();
	lens.draw(scene, cam, { blur: page === 'lobby' || dt <= 0 ? 0 : clamp(0.0158 / dt, 0.3, 1.9), edge: page === 'lobby' ? 0 : 0.55 * k * k + 0.75 * view.boost, flash: flash * 0.035, sun: sunP.set(sunP.x * 0.5 + 0.5, sunP.y * 0.5 + 0.5, sunK), seed: (clock * 60 | 0) % 97 });
}
let sunK = 0; const sunSeen = e => { for (let d = 30; d < 900; d *= 1.5) if (e.y + SUN.y * d < height(e.x + SUN.x * d, -(e.z + SUN.z * d))) return 0; return 1; };

// ---------- the race goes on
let lastBeep = 9, rank = 0, sayT = 0, sayTo = 0; /** weighty: no lesser word takes its place while it stands */ const say = (t, sec = 1.5, weighty = false) => { const n = performance.now(); if (!weighty && n < sayTo) return; sayTo = weighty ? n + sec * 800 : 0; const e = $('#say'); e.textContent = t; e.style.animationDuration = sec + 's'; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
function events() {
	const me = race.balls[race.me], e = cam.position; for (const q of race.events) { const b = q.b, own = b === me, p = b && pos[b.id], d = p ? p.distanceTo(e) : 0, snow = b ? sst(170, 330, b.y) : 1;
		if (q.k === 'go') { sound.beep(true); view.shake = 0.7; $('#cd').hidden = true; } else if (q.k === 'land') { if (d < 200) dust.burst(b.x, b.y - 0.8, -b.s, b.vx, -b.vs, own ? 46 : 22, 3 + Math.min(9, q.hard * 0.55), 1 - snow); if (own) { view.shake = Math.min(1.6, 0.25 + q.hard * 0.07); sound.thud(Math.min(1, q.hard / 16)); if (q.air > 1.3) say(`점프 ${q.air.toFixed(1)}초!`); navigator.vibrate?.(q.hard > 9 ? 35 : 15); } }
		else if (q.k === 'crash') { if (d < 200) dust.burst(b.x, b.y, -b.s, b.vx * 0.5, -b.vs * 0.5, 50, 8, q.q.tree && b.y > 250 ? 0 : 0.5); if (own) { view.shake = 1.5; sound.crash(Math.min(1, q.hard / 40)); navigator.vibrate?.([50, 30, 60]); } } else if (q.k === 'ring') { if (own) { sound.ring(); flash = 1; } } else if (q.k === 'flag') { if (own) { sound.flag(); view.shake = Math.max(view.shake, 0.35); navigator.vibrate?.(12); } } else if (q.k === 'boost') { if (own) { sound.boost(); view.shake = 0.5; } } else if (q.k === 'clack') { const o = own || q.c === me; if (o) { sound.clack(Math.min(1.4, q.hard / 8)); view.shake = Math.max(view.shake, 0.3); } } else if (q.k === 'fin') { if (own) { sound.fin(); finish(); } else if (MP.on && b.human) say(`${names[b.id]} ${race.order.indexOf(b) + 1}등 도착!`); } }
	race.events.length = 0; if (me.near && me.near !== me.last) { me.last = me.near; const q = me.near, h = Math.hypot(me.vx, me.vs) + 1e-6; if (h > 22) sound.pass(clamp(((q.x - me.x) * me.vs - (q.s - me.s) * me.vx) / h / 4, -1, 1), clamp(h / 90, 0, 1)); }
}
const ride = () => { for (const b of race.balls) { const o = b.o ??= {}; o.x = b.x; o.y = b.y; o.s = b.s; } race.step(STEP, { steer: steering(), boost: hand.boost }); hand.boost = false; };
function step(dt, now) {
	if (MP.on) { const T = MP.time(now); for (let n = 0; race.t + STEP <= T && n < 1800; n++) ride(); acc = clamp(T - race.t, 0, STEP); return; } // the clock of the room decides
	acc += dt; let n = 0; while (acc >= STEP && n++ < 14) { acc -= STEP; ride(); } if (n >= 14) acc = 0; }

// ---------- signs on the glass
const ui = { rank: $('#rk'), of: $('#rn'), time: $('#time'), spd: $('#spd'), left: $('#left'), bn: $('#bn'), ring: $('#ring'), boost: $('#boost') }, map = $('#map'), mx = map.getContext('2d'); let base = null; const set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
function drawMapBase() { const d = Math.min(devicePixelRatio, 2.5), w = map.clientWidth || 96, h = map.clientHeight || 150; map.width = w * d; map.height = h * d; base = { d, w, h, x: s => 10 + (w - 20) * clamp(s / FINISH, 0, 1), y: s => h - 14 - (h - 30) * clamp(height(centre(s), s) / 1763, 0, 1) }; }
function hud(dt) {
	const me = race.balls[race.me], O = race.order, r = O.indexOf(me) + 1, v = Math.hypot(me.vx, me.vy, me.vs) * 3.6; set(ui.rank, String(r)); set(ui.of, String(O.length)); set(ui.time, Math.max(0, me.fin || race.t).toFixed(1)); set(ui.spd, String(Math.round(v))); set(ui.left, me.fin ? '도착!' : `골대까지 ${((FINISH - me.s) / 1000).toFixed(1)} km`); set(ui.bn, me.stock ? `부스터 ${me.stock}` : '충전 중'); ui.boost.disabled = !me.stock || !!me.fin; ui.ring.style.strokeDasharray = `${me.stock >= 3 ? 100 : me.charge * 100} 100`;
	if (race.t > 5 && rank && r < rank && !me.fin) { if ((sayT -= dt) < 0) { say(r === 1 ? '1등으로 올라섰어요!' : `추월! ${r}등`); sayT = 1.2; } } else sayT -= dt; rank = r; if (race.t > 7) $('#hint').classList.add('off');
	if (race.t < 0) { const n = Math.ceil(-race.t); if (n !== lastBeep && n < 4) { lastBeep = n; $('#cd').hidden = false; $('#cd').textContent = n; sound.beep(false); } }
	const { d, w, h, x, y } = base; mx.setTransform(d, 0, 0, d, 0, 0); mx.clearRect(0, 0, w, h); mx.beginPath(); for (let s = 0; s <= FINISH; s += 70) mx.lineTo(x(s), y(s)); mx.strokeStyle = 'rgba(255,255,255,.85)'; mx.lineWidth = 2; mx.stroke(); mx.lineTo(x(FINISH), h - 6); mx.lineTo(x(0), h - 6); mx.closePath(); const G = mx.createLinearGradient(0, 14, 0, h); G.addColorStop(0, 'rgba(255,255,255,.34)'); G.addColorStop(0.55, 'rgba(160,190,230,.18)'); G.addColorStop(1, 'rgba(90,150,80,.30)'); mx.fillStyle = G; mx.fill(); mx.fillStyle = '#ffd36b'; mx.fillRect(x(FINISH) - 1, y(FINISH) - 13, 2, 13); mx.beginPath(); mx.moveTo(x(FINISH), y(FINISH) - 13); mx.lineTo(x(FINISH) - 8, y(FINISH) - 10); mx.lineTo(x(FINISH), y(FINISH) - 7); mx.fill();
	for (const b of [...O].reverse()) { const own = b === me; mx.beginPath(); mx.arc(x(b.s), y(b.s) - 3, own ? 5.5 : 3.2, 0, 7); mx.fillStyle = '#' + COLORS[b.id].getHexString(); mx.fill(); if (own) { mx.lineWidth = 2; mx.strokeStyle = '#fff'; mx.stroke(); } }
}
function start() { names = ALONE; go({ seed: TEST ? seed : (Math.random() * 1e9) | 0, n: N }); }
function go(o) { sound.start(); race = new Race(world.spots, o); if (MP.on) race.t = MP.time(); tags.names(names); spray = 0; $('#cd').hidden = true; race.rings.forEach(r => { r.lit = undefined; }); marks.clear(); page = 'race'; document.body.className = 'race'; acc = 0; view.first = true; view.shake = 0; lastBeep = 9; rank = 0; hand.id = null; hand.steer = null; $('#hint').classList.remove('off'); $('#end').hidden = true; size(); }
/** Back to the start page: a new race stands ready behind it. */
function lobby() { seed = TEST ? seed : (Math.random() * 1e9) | 0; race = new Race(world.spots, { seed, n: N }); marks.clear(); page = 'lobby'; document.body.className = 'lobby'; acc = 0; rank = 0; flash = 0; view.first = true; view.shake = view.boost = view.roll = 0; hand.id = null; hand.steer = null; hand.boost = false; $('#end').hidden = true; $('#cd').hidden = true; sound.quiet(); names = ALONE; }
function finish() { const R = race; setTimeout(() => { if (race !== R || page !== 'race') return; $('#end').hidden = false; board(); }, 1700); }
function board() { const O = race.order, me = race.balls[race.me]; const at = O.indexOf(me) + 1; $('#et').textContent = at === 1 ? '1등! 축하해요' : `${at}등으로 도착했어요`; $('#list').replaceChildren(...O.map((b, i) => { const l = document.createElement('li'); if (b === me) l.className = 'me'; const mine = b === me && MP.on ? ' (나)' : ''; const c = document.createElement('i'); c.style.background = '#' + COLORS[b.id].getHexString(); const n = document.createElement('b'), a = document.createElement('span'), t = document.createElement('u'); n.textContent = i + 1; a.textContent = names[b.id] + mine; t.textContent = b.fin ? b.fin.toFixed(1) + '초' : '달리는 중'; l.append(n, c, a, t); return l; })); const [h, w, on] = MP.on ? MP.words() : ['게임 고르기', '한 번 더', true], g = $('#again'); set($('#home'), h); set(g, w); g.disabled = !on; }
$('#go').onclick = start; $('#again').onclick = () => MP.on ? MP.again() : start(); $('#back').onclick = () => MP.on ? MP.back() : lobby(); $('#home').onclick = () => MP.on ? MP.home() : lobby(); $('#boost').addEventListener('pointerdown', e => { e.preventDefault(); sound.start(); hand.boost = true; }); const eye = v => { view.eye = v; $('#eye').textContent = v ? '뒤에서 보기' : '1인칭'; }; eye(!TEST && mem.get('dh-view') === 'eye'); $('#eye').onclick = () => { eye(!view.eye); mem.set('dh-view', view.eye ? 'eye' : 'back'); }; $('#snd').onclick = () => { sound.start(); $('#snd').textContent = sound.toggle() ? '소리 끄기' : '소리 켜기'; };

// ---------- with friends
const MP = makeMulti({ race: () => race, say: (t, sec = 2) => say(t, sec, true), color: i => '#' + COLORS[i].getHexString(), exit: lobby, enter(o) { names = MP.names; go(o); } });

// ---------- time
document.addEventListener('visibilitychange', () => { if (document.hidden) sound.quiet(); }); setInterval(() => { if (document.hidden && MP.on) { step(0); race.events = race.events.filter(e => e.k === 'fin' && e.b.id === race.me); MP.pump(); } }, 250); // the room does not wait while someone looks at another app
let last = 0, slow = 0, fast = 0, endT = 0; const flow = (dt, now) => { clock += dt; flash = Math.max(0, flash - dt * 3.5); if (page === 'race') { step(dt, now); events(); const me = race.balls[race.me]; if (race.t > 0) sound.run(Math.hypot(me.vx, me.vy, me.vs), me.ground, Math.abs(me.steer), view.boost, sst(170, 330, me.y)); hud(dt); if (!$('#end').hidden && (endT -= dt) < 0) { endT = 0.5; board(); } } };
function frame(now) { requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; if (raw > 0.5 || raw <= 0) return; const dt = Math.min(raw, 0.05); flow(dt, now); draw(dt); MP.pump();
	slow = raw > 0.0225 ? slow + 1 : Math.max(0, slow - 0.6); fast = raw < 0.0125 ? fast + 1 : 0; if (slow > 45 && pr > 0.8) { pr = Math.max(0.8, pr * 0.86); slow = 0; size(); } else if (fast > 900 && pr < PR) { pr = Math.min(PR, pr * 1.12); fast = 0; size(); } }
size(); addEventListener('resize', size); document.body.className = 'lobby'; draw(0); draw(0); $('#load').classList.add('off');
if (DEV) window.T = { MP, step, names: () => names, sunSeen, scene, cam, renderer, world, lens, U, THREE, view, hand, get race() { return race; }, start, get page() { return page; }, sound, marbles, dust, run(sec, d = 1 / 60) { for (let t = 0; t < sec; t += d) { flow(d); if (page === 'race') { race.balls.forEach((b, i) => pos[i].set(b.x, b.y, -b.s)); camera(d); } } }, shot(d = 1 / 60) { flow(d); draw(d); }, find(fn, max = 120) { for (let t = 0; t < max; t += 1 / 60) { flow(1 / 60); camera(1 / 60); if (fn(race)) return +race.t.toFixed(2); } return null; }, setPr(p) { pr = p; size(); } };
if (!TEST) requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });
