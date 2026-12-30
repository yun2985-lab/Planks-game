// What comes when. One new thing after the other, each with time to learn it: first waves from the front, then crabs, waves from the side, a disaster, an enemy, his boats, and only then soldiers who take houses and the flag. And who did the castle the most harm: that is told at the end.
import { CX, CZ, W, X0, Z0, D, cl, smooth } from './grid.js';
/** w: the waves before the first great one: kind, height, how many crabs come with it. doom: after which of them a disaster comes, which ones it can be, how strong it is; foe: after which wave the first enemy wakes; raid: after which one his first boats set out; rest: how much later the next wave comes after each of these. band: how many are in the boats, how many more each time, gap: how long until the next ones, late: how long until the next enemy. grip: how fast they take houses and the flag at first, take: how much of the castle falls with it. wet: how much the water harms at first, king: how much the first great crab bears, calm: at how much of the castle left the sea rests for a while, more: how high the waves after the great one are */
const COURSES = {
	/** the very first castle: everything weaker, everything later */
	first: { w: [['small', 0.122, 0], ['plain', 0.150, 1], ['plain', 0.172, 2], ['side', 0.190, 2], ['plain', 0.206, 3], ['twin', 0.175, 3], ['swell', 0.196, 4], ['side', 0.234, 4], ['three', 0.196, 4], ['king', 0.305, 4]], doom: [[5, ['twist'], 0.62], [8, ['quake', 'bolt'], 0.76]], foe: 6, raid: 7, rest: 16, band: [2, 1.1], gap: 58, late: 220, grip: 0.45, take: 0.70, wet: 0.92, king: 0.72, calm: [0.56, 0.36], more: 1.02 },
	/** the first step for those who have played before */
	soft: { w: [['small', 0.135, 0], ['plain', 0.170, 1], ['twin', 0.158, 2], ['side', 0.202, 2], ['plain', 0.224, 3], ['swell', 0.194, 4], ['side', 0.246, 5], ['three', 0.202, 5], ['cross', 0.240, 6], ['king', 0.320, 5]], doom: [[4, ['twist', 'quake', 'bolt'], 0.78], [7, ['storm', 'flood', 'fire', 'tidal'], 0.94]], foe: 5, raid: 6, rest: 15, band: [2.4, 1.25], gap: 52, late: 205, grip: 0.65, take: 0.88, wet: 1, king: 0.92, calm: [0.48, 0.30], more: 1.06 },
	/** the higher steps: those who come here know it all, still one thing comes after the other */
	full: { w: [['small', 0.140, 1], ['plain', 0.175, 2], ['twin', 0.160, 2], ['side', 0.205, 3], ['swell', 0.190, 4], ['plain', 0.240, 4], ['side', 0.245, 5], ['three', 0.200, 6], ['cross', 0.240, 6], ['king', 0.320, 5]], doom: [[2, ['quake', 'twist', 'bolt'], 0.82], [4, ['storm', 'flood', 'twist', 'bolt', 'quake'], 0.92], [6, ['fire', 'tidal', 'storm', 'flood'], 1.02], [7, ['tidal', 'fire', 'storm', 'bolt', 'flood', 'quake', 'twist'], 1.12]], foe: 1, raid: 3, rest: 13, band: [3, 1.5], gap: 46, late: 190, grip: 0.85, take: 1, wet: 1, king: 1, calm: [0.40], more: 1 },
	/** against others: they are the danger, the sea begins a little later with its own */
	duel: { w: [['small', 0.140, 1], ['plain', 0.175, 2], ['twin', 0.160, 2], ['side', 0.205, 3], ['swell', 0.190, 4], ['plain', 0.240, 4], ['side', 0.245, 5], ['three', 0.200, 6], ['cross', 0.240, 6], ['king', 0.320, 5]], doom: [[3, ['quake', 'twist', 'bolt'], 0.86], [5, ['storm', 'flood', 'twist', 'bolt', 'quake'], 0.98], [7, ['fire', 'tidal', 'storm', 'flood'], 1.08]], foe: -1, raid: -1, rest: 8, band: [3, 1.5], gap: 46, late: 205, grip: 1, take: 1, wet: 1, king: 1, calm: [], more: 1 } };
/** which of them g follows */
export const courseOf = g => g.vs ? COURSES.duel : g.ease ? COURSES.first : g.level < 2 ? COURSES.soft : COURSES.full;
/** how long the sea rests after a heavy blow, how long hands mend faster then */
export const LULL = 16;
/** the mildness of the beginning is gone by then, seconds of the game: from, to */
const MILD = [300, 560];
/** What harms a castle. n: how it is called at the end, t: what one can do about it next time, ic: its picture */
export const HARM = {
	front: { n: '앞쪽 파도', t: '앞벽을 더 높이, 두 겹으로 쌓아 보세요', ic: 33 }, left: { n: '왼쪽 파도', t: '왼쪽 옆면부터 막아 보세요', ic: 33 }, right: { n: '오른쪽 파도', t: '오른쪽 옆면부터 막아 보세요', ic: 33 }, side: { n: '옆쪽 파도', t: '벽을 양쪽 옆면까지 이어 보세요', ic: 33 }, back: { n: '뒤쪽 파도', t: '벽을 성 뒤쪽까지 둘러 보세요', ic: 33 },
	flood: { n: '뒤쪽 홍수', t: '홍수는 뒤에서 와요. 성 뒤에도 벽을 쌓아 두세요', ic: 56 }, tidal: { n: '해일', t: '물이 멀리 빠지면 해일이 와요. 앞벽을 더 높이세요', ic: 52 }, storm: { n: '태풍', t: '태풍 예보가 뜨면 벽을 두드려 다져 두세요', ic: 51 }, sent: { n: '상대가 보낸 파도', t: '앞벽에 조약돌을 붙이고 거울조개를 써 보세요', ic: 40 },
	crab: { n: '게', t: '게는 톡톡 눌러 쫓고, 함정을 미리 놓아 두세요', ic: 35 }, king: { n: '대왕게', t: '대왕게는 여러 번 눌러야 해요. 함정과 문어가 도와줘요', ic: 35 }, raid: { n: '적 병사', t: '물대포와 말뚝을 바닷가에 놓아 상륙을 막으세요', ic: 65 }, flag: { n: '깃발 점령', t: '깃발을 당기는 병사부터 톡톡 눌러 쫓아내세요', ic: 87 },
	quake: { n: '지진', t: '지진 뒤에는 일꾼에게 수리를 시키세요', ic: 50 }, bolt: { n: '벼락', t: '성에서 먼 곳에 높은 탑을 세우면 대신 맞아요', ic: 53 }, twist: { n: '회오리', t: '회오리는 성에 닿기 전에 톡톡 눌러 밀어내세요', ic: 54 }, fire: { n: '화산', t: '빨간 원을 두 번 눌러 불덩이를 식히세요', ic: 55 },
	ufo: { n: 'UFO', t: 'UFO는 톡톡 눌러 떨어뜨릴 수 있어요', ic: 77 }, jelly: { n: '대형 해파리', t: '썰물 마법으로 물을 빼면 해파리가 걸려요', ic: 28 }, kraken: { n: '대왕 문어', t: '내려친 다리를 바로 눌러 쫓아내세요', ic: 13 } };
export const course = {
	get course() { return courseOf(this); },
	/** 0..1: how much of the beginning is still in the air; it only ever gets less */
	get dawn() { return 1 - smooth(cl((this.t - MILD[0]) / (MILD[1] - MILD[0]), 0, 1)); },
	/** how much harm the water does here and now */
	get bitter() { return 1 - (1 - this.course.wet) * this.dawn; },
	/** how fast somebody takes what is ours: the first boats are only learning it themselves */
	get grip() { if (this.vs) return 1; const g = this.course.grip; let k = this.lands * 3; for (const R of this.rivals) k += Math.max(0, R.k - 1); return Math.min(1, g + (1 - g) * k / 6); },
	/** does something go on already that needs both hands? Then no boat puts to sea yet. Only in the beginning: later on nobody waits */
	busy(t) { if (t < this.lull) return true; const new_ = this.wave < 10; if (this.D.some(d => t > d.w - (new_ ? 20 : 2) && t < d.e + (new_ ? 1 : -2))) return true; return new_ && this.W.some(w => w.k === 'king' ? w.hit > t - 3 && w.hit < t + 28 : (w.a || w.k === 'cross' || w.k === 'three') && w.hit > t + 3 && w.hit < t + 14); },
	/** how tough the castle is */
	get tough_() { return (1 + 0.15 * this.era) * (this.any('glass') ? 0.8 : 1) * (this.bond(0) > 2 ? 1.25 : 1); },
	/** part q is hurt by v; why: a key of HARM */
	bite(q, v, why) { q.pinch = (q.pinch ?? 0) + v; if (q.w && q.hp > 0) this.blame(why, q.w * Math.min(q.hp, v * (0.5 + 0.5 * this.age) / (q.hard * this.tough_))); },
	blame(why, v) { if (!this.done && v > 0) this.toll[why] = (this.toll[why] ?? 0) + v; },
	/** which side of the castle cell n lies on */
	face(n) { const x = X0 + (n % W - 0.5) * D - CX, z = Z0 + (Math.floor(n / W) - 0.5) * D - CZ, a = Math.abs(x); return z < -a ? 'front' : z > a ? 'back' : x > 0 ? 'left' : 'right'; },
	/** whose water it is that stands before the castle now: that of a disaster, that of somebody else, or simply the sea's (null) */
	source(t) { for (const d of this.D) if (d.k === 'flood' && d.on === 2 || d.k === 'flood' && d.on === 3 && t < d.e + 3) return 'flood'; let b = -99, k = null; for (const w of this.K) { const a = w.t + 3.4; if (a < t && a > b) { b = a; k = w.k; } } return t - b > 12 ? null : k === 'tidal' ? 'tidal' : k === 'storm' ? 'storm' : k === 'foe' ? 'sent' : null; },
	/** when much of the castle is gone the sea rests for a while: time to mend it. h: how much is left */
	relief(h) {
		const c = this.course.calm, t = this.t; if (this.rests >= c.length || h > c[this.rests] || t < this.lull + 40) return; while (this.rests < c.length && h <= c[this.rests]) this.rests++; this.lull = t + LULL; this.later(LULL); if (this.foes && this.comes < 1e8) this.comes += LULL; for (const R of this.rivals) if (R.k) R.next = Math.max(R.next + LULL * 0.5, t + LULL + 4); for (const e of this.crabs) if (e.k < 2 && e.st < 3) this.beat(e, 99, null); for (const p of this.p) if (p.on) this.pay(p, 4); this.say({ k: 'lull', s: LULL });
	},
	/** the harm of this castle, the worst first: [key, how much of all]; what came from the two sides counts together when it was about the same */
	blames() { const T = { ...this.toll }, l = T.left ?? 0, r = T.right ?? 0; if (l && r && Math.min(l, r) > 0.4 * Math.max(l, r)) { delete T.left; delete T.right; T.side = l + r; } let s = 0; for (const k in T) s += T[k]; return Object.entries(T).filter(([k]) => HARM[k]).map(([k, v]) => [k, v / (s || 1)]).sort((a, b) => b[1] - a[1]); }
};
