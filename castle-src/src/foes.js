// How a computer behaves in a duel: when it buys an attack or a mirror. What it does for its own castle stands in helper.js.
import { KIND_OF as K, SHOP } from './game.js';
/** g: its game, a: its seat, skill 0..1, rnd: chance; gives orders or nothing */
export function think(g, a, skill, rnd) {
	const t = g.t; if (g.done || t < (a.next ??= 34 + 20 * rnd())) return null; a.next = t + (5 + 9 * rnd()) * (1.6 - skill); const p = a.p, id = p.id, buy = k => p.shells >= SHOP[K[k]].c ? [{ k: 'i', p: id, i: K[k], x: 0, z: 0, a: 0 }] : null; if (g.thief && g.thief.st < 2 && rnd() < 0.3 + 0.5 * skill) return [{ k: 'h', p: id, i: 1, x: 0, z: 0 }];
	if (g.town('port') > 0 && g.troop(p) >= Math.max(3, Math.min(g.room(p), 3 + Math.floor(4 * rnd()))) && !g.ships.some(q => q.w === 1 && !q.off) && rnd() < 0.45 + 0.4 * skill) return [{ k: 'w', p: id, i: 0, a: 15, x: 0, z: 0 }]; if (g.hp < 0.5 && rnd() < 0.55) return null; if (g.mirror <= 0 && t - a.lastT < 12 && rnd() < 0.18 * skill) return buy('mirror'); const w = rnd(), k = w < 0.30 ? 'surf' : w < 0.48 ? 'trio' : w < 0.66 ? 'gang' : w < 0.80 ? 'rain' : w < 0.90 ? 'thief' : 'ink'; return buy(k);
}
