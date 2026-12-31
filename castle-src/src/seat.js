// One castle of a duel. What its owner does well turns into waves, crabs and rain for somebody else; what the others send comes in here.
import { Game, CRAB, FOE_OF, RIVAL, SHOP, KIND_OF, might } from './game.js';
import { force } from './surge.js';
import { bond } from './cards.js';
/** what flies over. n: what it is called, i: its picture, own: what the sender is told, 'to' stands for the name */
export const FLY = { back: { n: '튕긴 파도', i: 33 }, spit: { n: '양수기 파도', i: 11 }, rage: { n: '복수의 파도', i: 33 }, surf: { n: '큰 파도', i: 33 }, trio: { n: '연속 파도', i: 34 }, gang: { n: '게 떼', i: 35 }, pack: { n: '달랑게 떼', i: 106 }, armor: { n: '소라게', i: 107 }, flock: { n: '갈매기 떼', i: 108 }, claws: { n: '바닷가재', i: 109 }, titan: { n: '대왕게', i: 110 }, king: { n: '대왕게', i: 110 }, rain: { n: '소나기', i: 36 }, ink: { n: '먹물', i: 37 }, thief: { n: '갈매기 도둑', i: 38 }, fairy: { n: '요정 파도', i: 33 }, loot: { n: '훔친 조개', i: 22 }, gift: { n: '응원 조개', i: 22 } };
/** these harm nobody */
export const KIND = new Set(['loot', 'gift']);
/** in a duel what is sent grows on and on, so that it comes to an end however well everybody has built */ const mightier = t => might(t) * (1 + Math.max(0, t - 200) / 420);
export const WAVES_ = new Set(['back', 'spit', 'rage', 'surf', 'trio', 'fairy']), BASKET = 14;
export { might } from './game.js';
export class Seat {
	/** o: { sea, seed, id, level, name }; out(message): goes to the others */
	constructor(o, out) { this.id = o.id; this.out = out; this.g = new Game({ sea: o.sea, seed: o.seed, me: o.id, humans: 8, level: o.level, vs: true }); this.combo = 0; this.best = 0; this.basket = 0; this.falls = 0; this.last = -1; this.lastT = -99; this.dead = false; this.sent = this.got = this.held = 0; this.no = 0; this.spat = -99; }
	get p() { return this.g.p[this.id]; }
	/** w: what, to: who (-1: whoever is chosen by the arena) */
	send(w, to = -1, v = 0) {
		const t = this.g.t, m = mightier(t), a = { k: 'a', f: this.id, t: to, w, v, n: 1, id: this.id * 1000 + this.no++ % 1000 }; if (w === 'surf') a.v = m * 1.16; else if (w === 'trio') { a.v = m * 0.74; a.n = 3; } else if (w === 'rage') a.v = m * 1.10; else if (w === 'fairy') a.v = m * 0.62; else if (SHOP[KIND_OF[w]]?.send) a.v = (a.v || SHOP[KIND_OF[w]].send[1]) + (w === 'titan' ? 0 : 2 * (this.p.has.tamer ?? 0)); else if (w === 'king') a.v = 14; else if (w === 'gift') a.v = 3; this.post(a); return a;
	}
	post(a) { if (WAVES_.has(a.w) && !a.back) a.v *= force(this.p); this.sent++; this.out(a); }
	/** what has just happened on this beach; gives back what is to be told to the owner */
	read(E) {
		const L = []; for (const e of E) switch (e.k) {
			case 'kept': { const c = ++this.combo; this.best = Math.max(this.best, c); this.held++; const all = this.p.has.tide > 0, a = { k: 'a', f: this.id, /* -2: to everybody else */ t: all ? -2 : -1, w: 'back', v: Math.max(0.175, e.w.H * (0.86 + 0.09 * Math.min(4, c - 1)) * (all ? 0.92 : 1)), n: Math.min(4, (c > 3 ? 3 : c > 1 ? 2 : 1) + (this.p.has.double ?? 0) + (bond(this.p, 1) > 1 ? 1 : 0)), id: this.id * 1000 + this.no++ % 1000 }; if (a.n > 1) a.v *= a.n > 2 ? 0.88 : 0.94; if (e.w.k === 'twin' || e.w.k === 'three') a.v *= 1.1; this.post(a); L.push({ k: 'back', c, a }); break; }
			case 'leak': this.combo = 0; break;
			case 'beaten': if (this.g.done || e.p < 0) break; if (e.c.k === 2) { if (e.c.foe < 0) L.push({ k: 'king', a: this.send('king') }); } else if (e.c.foe < 0 && ++this.basket >= BASKET) { this.basket = 0; L.push({ k: 'gang', a: this.send('gang', -1, 3) }); } break;
			case 'spout': if (this.g.t - this.spat > 18) { this.spat = this.g.t; L.push({ k: 'spit', a: this.send('spit', -1, mightier(this.g.t) * (0.48 + 0.10 * e.it.lv)) }); } break;
			case 'part': if (!this.g.done && e.i > 0 && this.falls++ < 3) L.push({ k: 'rage', a: this.send('rage', this.last) }); break;
			case 'send': L.push({ k: 'sent', a: this.send(e.w,e.to ?? -1) }); break;
			case 'mirror': { const a = { ...e.a.raw, f: this.id, t: e.a.from, back: 1 }; this.post(a); L.push({ k: 'mirror', a }); break; }
			case 'stolen': if (e.v > 0) this.out({ k: 'a', f: this.id, t: e.from, w: 'loot', v: e.v, n: 1, id: this.id * 1000 + this.no++ % 1000, back: 1 }); break;
			case 'over': if (!e.won && !this.dead) { this.dead = true; this.out({ k: 'o', p: this.id, s: Math.round(this.g.t * 10) / 10 }); } break;
		} return L;
	}
	/** an attack arrives; gives back the seconds until it strikes, -1: it was thrown back */
	hit(a) {
		const w = a.w, P = SHOP[KIND_OF[w]]?.send, k = WAVES_.has(w) ? 'wave' : P ? 'crabs' : w === 'loot' || w === 'gift' ? 'shells' : w, h = this.p.has, s = this.g.foe({ w: k, v: k === 'wave' ? a.v * (1 - 0.15 * (h.pad ?? 0)) : a.v, n: a.n, hp: a.hp, e: P ? FOE_OF[P[0]] : 0, soft: 1 - 0.15 * (h.pad ?? 0), from: a.f, back: a.back, raw: a }); /* a castle with thorns: a small wave goes back at once */ if (s >= 0 && k === 'wave' && h.thorn && !a.back && !this.g.done) this.post({ k: 'a', f: this.id, t: a.f, w: 'back', v: a.v * 0.45, n: 1, id: this.id * 1000 + this.no++ % 1000, back: 1 }); if (s >= 0 && k !== 'shells') { this.got++; this.last = a.f; this.lastT = this.g.t; } return s;
	}
}
void CRAB;
