// One castle of a duel. What its owner does well turns into waves, crabs and rain for somebody else; what the others send comes in here.
import { Game, CRAB, RIVAL, might } from './game.js';
import { force } from './surge.js';
import { bond } from './cards.js';
/** what flies over. n: what it is called, i: its picture, own: what the sender is told, 'to' stands for the name */
export const FLY = { back: { n: '튕긴 파도', i: 33 }, spit: { n: '고래 파도', i: 11 }, rage: { n: '복수의 파도', i: 33 }, surf: { n: '큰 파도', i: 33 }, trio: { n: '연속 파도', i: 34 }, gang: { n: '게 떼', i: 35 }, king: { n: '대왕게', i: 23 }, rain: { n: '소나기', i: 36 }, ink: { n: '먹물', i: 37 }, thief: { n: '갈매기 도둑', i: 38 }, fairy: { n: '요정 파도', i: 33 }, loot: { n: '훔친 조개', i: 22 }, gift: { n: '응원 조개', i: 22 }, army: { n: '상륙 부대', i: 71 }, home: { n: '돌아온 부대', i: 66 } };
/** these harm nobody */
export const KIND = new Set(['loot', 'gift', 'home']);
export const WAVES_ = new Set(['back', 'spit', 'rage', 'surf', 'trio', 'fairy']), BASKET = 5;
export { might } from './game.js';
export class Seat {
	/** o: { sea, seed, id, level, name }; out(message): goes to the others */
	constructor(o, out) { this.id = o.id; this.out = out; this.g = new Game({ sea: o.sea, seed: o.seed, me: o.id, humans: 8, level: o.level, vs: true }); this.combo = 0; this.best = 0; this.basket = 0; this.falls = 0; this.last = -1; this.lastT = -99; this.dead = false; this.sent = this.got = this.held = 0; this.no = 0; this.spat = -99; }
	get p() { return this.g.p[this.id]; }
	/** w: what, to: who (-1: whoever is chosen by the arena) */
	send(w, to = -1, v = 0) {
		const t = this.g.t, m = might(t), a = { k: 'a', f: this.id, t: to, w, v, n: 1, id: this.id * 1000 + this.no++ % 1000 }; if (w === 'surf') a.v = m * 1.16; else if (w === 'trio') { a.v = m * 0.74; a.n = 3; } else if (w === 'rage') a.v = m * 1.10; else if (w === 'fairy') a.v = m * 0.62; else if (w === 'gang') a.v = (a.v || 4) + 2 * (this.p.has.tamer ?? 0); else if (w === 'king') a.v = 14; else if (w === 'gift') a.v = 3; else if (w === 'army') { const q = this.sailing; a.v = q.n; a.n = q.lv; a.hp = q.hp; } this.post(a); return a;
	}
	post(a) { if (WAVES_.has(a.w) && !a.back) a.v *= force(this.p); this.sent++; this.out(a); }
	/** what has just happened on this beach; gives back what is to be told to the owner */
	read(E) {
		const L = []; for (const e of E) switch (e.k) {
			case 'kept': { const c = ++this.combo; this.best = Math.max(this.best, c); this.held++; const all = this.p.has.tide > 0, a = { k: 'a', f: this.id, /* -2: to everybody else */ t: all ? -2 : -1, w: 'back', v: Math.max(0.175, e.w.H * (0.86 + 0.09 * Math.min(4, c - 1)) * (all ? 0.92 : 1)), n: Math.min(4, (c > 3 ? 3 : c > 1 ? 2 : 1) + (this.p.has.double ?? 0) + (bond(this.p, 1) > 1 ? 1 : 0)), id: this.id * 1000 + this.no++ % 1000 }; if (a.n > 1) a.v *= a.n > 2 ? 0.88 : 0.94; if (e.w.k === 'twin' || e.w.k === 'three') a.v *= 1.1; this.post(a); L.push({ k: 'back', c, a }); break; }
			case 'leak': this.combo = 0; break;
			case 'beaten': if (this.g.done || e.p < 0) break; if (e.c.k === 2) { if (e.c.foe < 0) L.push({ k: 'king', a: this.send('king') }); } else if (e.c.foe < 0 && ++this.basket >= BASKET) { this.basket = 0; L.push({ k: 'gang', a: this.send('gang', -1, 3) }); } break;
			case 'spout': if (this.g.t - this.spat > 18) { this.spat = this.g.t; L.push({ k: 'spit', a: this.send('spit', -1, might(this.g.t) * (0.48 + 0.10 * e.it.lv)) }); } break;
			case 'part': if (!this.g.done && e.i > 0 && this.falls++ < 3) L.push({ k: 'rage', a: this.send('rage', this.last) }); break;
			case 'send': L.push({ k: 'sent', a: this.send(e.w,e.to ?? -1) }); break;
			case 'sail': this.sailing = e.q; L.push({ k: 'sail', a: this.send('army', e.q.to < 8 && e.q.to !== this.id ? e.q.to : -1), q: e.q }); this.sailing = null; break;
			/* a boat that had landed here has done what it came for: those who are left go home, or nobody does */ case 'spent': if (e.f !== RIVAL && e.f >= 0) this.out({ k: 'a', f: this.id, t: e.f, w: 'home', v: e.n, n: e.v, r: e.q.msg, g: e.q.n0, id: this.id * 1000 + this.no++ % 1000, back: 1 }); break;
			case 'mirror': { const a = { ...e.a.raw, f: this.id, t: e.a.from, back: 1 }; this.post(a); L.push({ k: 'mirror', a }); break; }
			case 'stolen': if (e.v > 0) this.out({ k: 'a', f: this.id, t: e.from, w: 'loot', v: e.v, n: 1, id: this.id * 1000 + this.no++ % 1000, back: 1 }); break;
			/* a house here that somebody else holds works for him */ case 'tax': if (e.f !== RIVAL && e.f >= 0) this.out({ k: 'a', f: this.id, t: e.f, w: 'loot', v: e.v, n: 2, id: this.id * 1000 + this.no++ % 1000, back: 1 }); break;
			case 'over': if (!e.won && !this.dead) { this.dead = true; this.out({ k: 'o', p: this.id, s: Math.round(this.g.t * 10) / 10 }); } break;
		} return L;
	}
	/** an attack arrives; gives back the seconds until it strikes, -1: it was thrown back */
	hit(a) {
		if (a.w === 'home') { this.g.comeback(this.p, a); return 0; } if (a.w === 'army' && a.back) this.g.ships = this.g.ships.filter(q => q.msg !== a.id); const w = a.w, k = WAVES_.has(w) ? 'wave' : w === 'gang' ? 'crabs' : w === 'loot' || w === 'gift' ? 'shells' : w, h = this.p.has, s = this.g.foe({ w: k, v: k === 'wave' ? a.v * (1 - 0.15 * (h.pad ?? 0)) : a.v, n: a.n, hp: a.hp, from: a.f, back: a.back, raw: a }); /* a castle with thorns: a small wave goes back at once */ if (s >= 0 && k === 'wave' && h.thorn && !a.back && !this.g.done) this.post({ k: 'a', f: this.id, t: a.f, w: 'back', v: a.v * 0.45, n: 1, id: this.id * 1000 + this.no++ % 1000, back: 1 }); if (s >= 0 && k !== 'shells') { this.got++; this.last = a.f; this.lastT = this.g.t; } return s;
	}
}
void CRAB;
