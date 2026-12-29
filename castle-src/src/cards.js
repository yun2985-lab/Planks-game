// What one gets better at. Every level brings a choice of three augments of one metal: silver, gold, now and then rainbow. Each belongs to one of six kinds; whoever collects a kind gets something on top.
/** the metals: name, colour, how bright it shines; the kinds: name, colour, picture, what two, four, six of them bring */
export const METAL = [{ n: '은', c: '#8fa3b8' }, { n: '금', c: '#e9a21b' }, { n: '무지개', c: '#b06be8' }], STEPS = [2, 4, 6], SORT = [
	{ n: '방어', c: '#3b8ee0', ic: 77, w: ['벽이 물에 덜 깎여요', '파도를 막으면 성이 4% 나아요', '성이 받는 피해가 20% 줄어요'] }, { n: '공격', c: '#e2533a', ic: 40, w: ['보내는 파도가 10% 높아요', '튕긴 파도가 하나 더 가요', '파도 25% 더, 적 성벽을 두 배로'] },
	{ n: '살림', c: '#d99414', ic: 22, w: ['조개가 12% 빨리 모여요', '모든 값이 1개씩 싸요', '조개 99개까지, 파도마다 +4'] }, { n: '도시', c: '#a5713a', ic: 57, w: ['건물이 30% 튼튼해요', '건물이 25% 더 세요', '무너진 건물이 다시 서요'] },
	{ n: '군대', c: '#2f7cf0', ic: 69, w: ['훈련이 20% 빨라요', '새 병사가 더 튼튼해요', '병사와 일꾼 한도 +3'] }, { n: '친구', c: '#35a653', ic: 26, w: ['동물과 도구가 1개씩 싸요', '동물이 25% 빨라요', '게마다 조개 +2'] }];
/** k: name in here, n: name, w: what it does, t: metal, g: kind, m: how often one may have it, ic: picture, bad: its price, one: only one for all who share a castle, vs: 1 only in a duel, -1 never in a duel */
export const CARDS = [
	{ k: 'hand', n: '빠른 손', w: '삽질이 18% 빨라져요', t: 0, g: 0, m: 3, ic: 59 }, { k: 'wide', n: '큰 삽', w: '한 번에 모래를 25% 더 옮겨요', t: 0, g: 0, m: 2, ic: 24 }, { k: 'firm', n: '찰진 반죽', w: '내 벽이 두 배 빨리 굳어요', t: 0, g: 0, m: 2, ic: 2 }, { k: 'moat', n: '목마른 도랑', w: '도랑이 물을 두 배로 마셔요', t: 0, g: 0, m: 2, ic: 1, one: 1 }, { k: 'root', n: '뿌리 모래', w: '내가 쌓은 벽이 물에 덜 깎여요', t: 0, g: 0, m: 2, ic: 31 }, { k: 'pad', n: '튼튼한 방패', w: '받는 파도 공격이 15% 약해져요', t: 0, g: 0, m: 2, ic: 77, vs: 1 },
	{ k: 'gust', n: '거센 물살', w: '보내는 파도가 10% 높아져요', t: 0, g: 1, m: 3, ic: 33 }, { k: 'tamer', n: '게 조련사', w: '게 떼를 보내면 두 마리가 더 가요', t: 0, g: 1, m: 2, ic: 35 }, { k: 'flag', n: '높은 깃발', w: '적 섬에 깃발을 40% 빨리 올려요', t: 0, g: 1, m: 2, ic: 87, vs: -1 },
	{ k: 'purse', n: '조개 이웃', w: '저절로 모이는 조개가 22% 빨라져요', t: 0, g: 2, m: 3, ic: 22 }, { k: 'gems', n: '보물 지도', w: '보물이 더 묻히고 조개가 2개 더 나와요', t: 0, g: 2, m: 2, ic: 18 }, { k: 'tidy', n: '줍는 손', w: '바닷가에 남은 조개가 저절로 모여요', t: 0, g: 2, m: 1, ic: 41 }, { k: 'glad', n: '막아 낸 기쁨', w: '파도를 막으면 조개를 2개 더 받아요', t: 0, g: 2, m: 2, ic: 21 },
	{ k: 'mason', n: '미장이', w: '성과 건물을 80% 빨리 고쳐요', t: 0, g: 3, m: 2, ic: 19 }, { k: 'brick', n: '단단한 벽돌', w: '모래 건물이 25% 더 튼튼해져요', t: 0, g: 3, m: 2, ic: 43 }, { k: 'stall', n: '부지런한 시장', w: '조개 시장이 25% 빨리 벌어요', t: 0, g: 3, m: 2, ic: 42 },
	{ k: 'drill', n: '훈련 대장', w: '내 병사가 더 튼튼하고 세게 싸워요', t: 0, g: 4, m: 2, ic: 65 }, { k: 'crew', n: '부지런한 일꾼', w: '일꾼이 45% 빨리 일해요', t: 0, g: 4, m: 2, ic: 70, one: 1 }, { k: 'oil', n: '방수 모자', w: '일꾼이 물에 녹지 않아요', t: 0, g: 4, m: 1, ic: 64, one: 1 }, { k: 'hose', n: '센 물줄기', w: '내 물대포가 더 멀리, 더 자주 쏴요', t: 0, g: 4, m: 1, ic: 67 },
	{ k: 'pals', n: '동물 단골', w: '동물 친구가 조개 2개씩 싸져요', t: 0, g: 5, m: 2, ic: 26 }, { k: 'tools', n: '알뜰 목수', w: '물막이와 도구가 1개씩 싸져요', t: 0, g: 5, m: 2, ic: 25 }, { k: 'hunt', n: '게 사냥꾼', w: '게를 세게 치고 조개를 1개 더 받아요', t: 0, g: 5, m: 2, ic: 23 },
	// ---------- gold
	{ k: 'high', n: '하늘 높이', w: '벽을 1.2m까지 쌓을 수 있어요', t: 1, g: 0, m: 1, ic: 63 }, { k: 'again', n: '다시 서는 벽', w: '무너진 내 벽이 스스로 다시 서요', t: 1, g: 0, m: 1, ic: 0 }, { k: 'heal', n: '숨 쉬는 성', w: '성이 17초마다 1%씩 나아요', t: 1, g: 0, m: 2, ic: 62, one: 1 }, { k: 'brave', n: '마지막 용기', w: '성이 30% 아래가 되면 한 번 크게 되살아나요', t: 1, g: 0, m: 1, ic: 46, one: 1 }, { k: 'moon', n: '달의 힘', w: '바닷물이 3cm 낮아져요', t: 1, g: 0, m: 2, ic: 61, one: 1 }, { k: 'calm', n: '재해 대비', w: '재해 피해가 40% 줄어요', t: 1, g: 0, m: 1, ic: 45, one: 1 }, { k: 'glass', n: '유리 성', w: '손이 45% 빨라져요', bad: '성이 25% 더 잘 녹아요', t: 1, g: 0, m: 1, ic: 60, one: 1 },
	{ k: 'power', n: '거센 바다', w: '보내는 파도가 20% 높아져요', t: 1, g: 1, m: 2, ic: 52 }, { k: 'double', n: '겹파도', w: '막아 낸 파도가 하나 더 튕겨 가요', t: 1, g: 1, m: 1, ic: 34 }, { k: 'siege', n: '공성 망치', w: '적 성벽을 두 배로 부숴요', t: 1, g: 1, m: 1, ic: 85, vs: -1 }, { k: 'thorn', n: '가시 성', w: '파도 공격을 받으면 작은 파도를 되돌려요', t: 1, g: 1, m: 1, ic: 39, vs: 1 },
	{ k: 'bank', n: '조개 이자', w: '파도가 지나면 가진 조개 6개마다 1개를 더 받아요', t: 1, g: 2, m: 1, ic: 82 }, { k: 'free', n: '덤 하나', w: '네 번째로 사는 것마다 공짜예요', t: 1, g: 2, m: 1, ic: 91 }, { k: 'pouch', n: '큰 주머니', w: '조개를 90개까지 모으고 바로 15개를 받아요', t: 1, g: 2, m: 1, ic: 82 }, { k: 'greed', n: '욕심 항아리', w: '저절로 모이는 조개가 두 배예요', bad: '바다의 파도가 10% 높아져요', t: 1, g: 2, m: 1, ic: 88, one: 1 }, { k: 'debt', n: '빌린 조개', w: '조개 20개를 바로 받아요', bad: '80초 동안 조개가 저절로 안 모여요', t: 1, g: 2, m: 2, ic: 22 },
	{ k: 'plan', n: '모래 건축가', w: '건물이 조개 2개 싸고 더 튼튼해요', t: 1, g: 3, m: 1, ic: 44 }, { k: 'spire', n: '이웃사촌', w: '이웃 건물 효과가 두 배가 돼요', t: 1, g: 3, m: 1, ic: 57, one: 1 }, { k: 'rise', n: '다시 짓는 집', w: '무너진 건물이 25초 뒤 다시 서요', t: 1, g: 3, m: 1, ic: 90, one: 1 },
	{ k: 'horn', n: '모여라 뿔고둥', w: '일꾼과 병사를 70% 빨리 뽑아요', t: 1, g: 4, m: 1, ic: 69 }, { k: 'fleet', n: '큰 돛', w: '배가 35% 빠르고 병사를 2명 더 모을 수 있어요', t: 1, g: 4, m: 1, ic: 66 }, { k: 'dash', n: '날랜 발', w: '건물을 두 배 빨리 빼앗고 되찾아요', t: 1, g: 4, m: 1, ic: 86 },
	{ k: 'swift', n: '동물 대장', w: '내 동물이 30% 빨리 움직여요', t: 1, g: 5, m: 2, ic: 10 }, { k: 'feast', n: '게 잔치', w: '게마다 조개를 2개 더 받아요', bad: '게가 60% 더 와요', t: 1, g: 5, m: 1, ic: 35, one: 1 }, { k: 'gale', n: '폭풍 부르기', w: '금 증강을 바로 하나 더 골라요', bad: '재해가 한 번 더 와요', t: 1, g: 5, m: 1, ic: 51, one: 1 },
	// ---------- rainbow: they change how one plays
	{ k: 'phoenix', n: '불사조 성', w: '성이 무너지기 직전에 한 번, 절반까지 되살아나요', t: 2, g: 0, m: 1, ic: 83, one: 1 }, { k: 'shield', n: '하늘 방패', w: '파도 세 번마다 비눗방울이 저절로 성을 감싸요', t: 2, g: 0, m: 1, ic: 20, one: 1 }, { k: 'haste', n: '번개 손', w: '삽질이 두 배 빨라지고 벽이 금방 단단해져요', t: 2, g: 0, m: 1, ic: 80 }, { k: 'slow', n: '느린 바다', w: '앞으로 올 파도가 모두 35초 늦게 와요', t: 2, g: 0, m: 2, ic: 84, vs: -1 },
	{ k: 'tide', n: '되돌리는 바다', w: '막아 낸 파도가 모든 적에게 튕겨 가요', t: 2, g: 1, m: 1, ic: 81, one: 1 }, { k: 'gold', n: '황금 조개', w: '얻는 조개가 모두 두 배예요', t: 2, g: 2, m: 1, ic: 88 }, { k: 'dice', n: '무지개 주사위', w: '은 증강 세 개를 바로 받아요', t: 2, g: 2, m: 3, ic: 78 },
	{ k: 'sky', n: '하늘 도시', w: '지금 있는 모래 건물이 모두 한 단계 커져요', t: 2, g: 3, m: 2, ic: 90 }, { k: 'bolt', n: '번개 등대', w: '5초마다 번개가 가장 센 적을 때려요', t: 2, g: 3, m: 1, ic: 79, one: 1 },
	{ k: 'golem', n: '모래 골렘', w: '커다란 골렘이 성을 지켜요. 쓰러져도 다시 서요', t: 2, g: 4, m: 1, ic: 93, one: 1 }, { k: 'legion', n: '무한 군단', w: '병사가 반값이고 두 배 빨리 뽑혀요. 한도 +4', t: 2, g: 4, m: 1, ic: 89 }, { k: 'twins', n: '쌍둥이 일꾼', w: '일꾼이 두 배 빨리 일해요', t: 2, g: 4, m: 1, ic: 92, one: 1 },
	{ k: 'whales', n: '고래 친구들', w: '다 자란 고래 두 마리가 바로 와요', t: 2, g: 5, m: 1, ic: 94 }];
export const CARD_OF = Object.fromEntries(CARDS.map((c, i) => [c.k, i]));
/** how much it takes to get from level lv to the next */
export const need = lv => 36 + 14 * lv + 5 * Math.max(0, lv - 9) * Math.max(0, lv - 9);
/** each of the three can be exchanged once for nothing, after that for shells */
export const SWAP = 2;
/** how many of the kind i p has; how many of its steps he has reached */
export const kit = (p, i) => p.kit?.[i] ?? 0, bond = (p, i) => { const n = kit(p, i); return n >= STEPS[2] ? 3 : n >= STEPS[1] ? 2 : n >= STEPS[0] ? 1 : 0; };
/** Is it to be had by p? */
const open = (g, p, c) => (p.has[c.k] ?? 0) < c.m && !(c.vs === 1 && !g.vs) && !(c.vs === -1 && g.vs) && !(c.one && g.people > 1 && g.p.some(q => q !== p && (q.has[c.k] ?? 0) > 0));
/** one card of metal t that is not in `not`; what one collects comes a little more often */
function draw(g, p, t, not) { let L = CARDS.map((c, i) => ({ c, i })).filter(q => q.c.t === t && !not.includes(q.i) && open(g, p, q.c)); if (!L.length) L = CARDS.map((c, i) => ({ c, i })).filter(q => q.c.t < 2 && !not.includes(q.i) && open(g, p, q.c)); if (!L.length) return -1; const w = L.map(q => (1 + 0.30 * Math.min(4, kit(p, q.c.g))) * (not.some(i => CARDS[i]?.g === q.c.g) ? 0.45 : 1)); let v = g.r() * w.reduce((a, b) => a + b, 0), k = 0; while (k < L.length - 1 && (v -= w[k]) > 0) k++; return L[k].i; }
/** which metal the next choice has: every fifth level is a rainbow, so is what a conquered island or a beaten beast brings; after a disaster it is gold at least */
const metal = (g, p) => { const at = p.lv - p.due + 1; if (p.prime > 0) { p.prime--; return 2; } if (at % 5 === 0) return 2; const v = g.r(), a = at < 4 ? 0.70 : at < 10 ? 0.52 : 0.42, t = v < a ? 0 : v < 0.94 ? 1 : 2; if (p.fine > 0) { p.fine--; return Math.max(1, t); } return t; };
/** Three different ones are laid before p */
export function deal(g, p) { p.tier = metal(g, p); p.rr = [1, 1, 1]; const out = []; for (let n = 0; n < 3; n++) { const i = draw(g, p, p.tier, out); if (i >= 0) out.push(i); } p.gone = [...out]; p.offer = out.length ? out : null; }
/** one level more: something may be chosen */
export function gain(g, p, v) { if (!p.on || g.done || !(v > 0)) return; p.xp += v * (1 + 0.22 * g.town('school')); let up = 0; while (p.xp >= need(p.lv)) { p.xp -= need(p.lv); p.lv++; p.due++; up++; } if (up) { if (!p.offer) deal(g, p); g.say({ k: 'level', p: p.id, lv: p.lv }); } }
/** p gets card n: what happens at once */
function take(g, p, n) {
	const c = CARDS[n], old = p.kit?.[c.g] ?? 0; p.has[c.k] = (p.has[c.k] ?? 0) + 1; p.took.push(n); p.kit ??= [0, 0, 0, 0, 0, 0]; p.kit[c.g]++; p.score += 20 + 20 * c.t; const mine = q => q.plot !== undefined && q.hp > 0 && (q.p === p.id || g.people > 1);
	if (c.k === 'debt') { g.pay(p, 20); p.owe = 80 * 0.7; } else if (c.k === 'pouch') g.pay(p, 15); else if (c.k === 'gems') for (let k = 0; k < 3; k++) g.gem(); else if (c.k === 'gale') { g.call(); p.due++; p.fine = (p.fine ?? 0) + 1; } else if (c.k === 'brick') { for (const q of g.parts) if (mine(q)) q.hard *= 1.25; } else if (c.k === 'sky') { let k = 0; for (const q of g.parts) if (mine(q) && q.lv < 3 && q.own < 0) { g.enlarge(q); k++; } if (k) { g.count(); g.redo(); } } else if (c.k === 'slow') g.later(24.5); else if (c.k === 'whales') g.pods(p); else if (c.k === 'golem') g.giant(p); else if (c.k === 'dice') for (let k = 0; k < 3; k++) { const i = draw(g, p, 0, []); if (i >= 0 && CARDS[i].t === 0) { take(g, p, i); g.say({ k: 'trait', p: p.id, i, luck: k + 1 }); } }
	const now = p.kit[c.g]; if (STEPS.includes(now) && now > old) { if (c.g === 3 && now === STEPS[0]) for (const q of g.parts) if (mine(q)) q.hard *= 1.3; g.say({ k: 'bond', p: p.id, g: c.g, n: STEPS.indexOf(now) }); }
}
/** i: which of the three; 4, 5, 6: the first, the second, the third of them is exchanged */
export function choose(g, p, i) {
	if (!p.offer || g.done) return; if (i >= 4 && i < 7) { const k = i - 4; if (k >= p.offer.length) return; const free = p.rr?.[k] > 0; if (!free && p.shells < SWAP) return; const n = draw(g, p, p.tier, p.gone.length < 9 ? p.gone : p.offer); if (n < 0) return; if (free) p.rr[k]--; else p.shells -= SWAP; p.gone.push(n); p.offer = p.offer.map((v, j) => j === k ? n : v); g.say({ k: 'fresh', p: p.id, i: k }); return; }
	const n = p.offer[i]; if (n === undefined) return; p.offer = null; p.due--; take(g, p, n); g.traits(); g.count(); g.say({ k: 'trait', p: p.id, i: n }); if (p.due > 0) deal(g, p);
}
