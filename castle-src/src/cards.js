// What one gets better at: every level brings a choice of three traits. Some are common, some are rare, some have their price.
/** k: name in here, n: name, w: what it does, r: 0 common, 1 rare, 2 with a price, m: how often one may have it, ic: picture, one: only one for all who share a castle, vs: only in a duel */
export const CARDS = [
	{ k: 'hand', n: '빠른 손', w: '삽질이 18% 빨라져요', r: 0, m: 3, ic: 59 }, { k: 'wide', n: '큰 삽', w: '한 번에 모래를 25% 더 옮겨요', r: 0, m: 2, ic: 24 }, { k: 'firm', n: '찰진 반죽', w: '내 벽이 두 배 빨리 굳어요', r: 0, m: 2, ic: 2 }, { k: 'moat', n: '목마른 도랑', w: '도랑이 물을 두 배로 마셔요', r: 0, m: 2, ic: 1, one: 1 },
	{ k: 'purse', n: '조개 이웃', w: '저절로 모이는 조개가 22% 빨라져요', r: 0, m: 3, ic: 22 }, { k: 'pals', n: '동물 단골', w: '동물 친구가 조개 2개씩 싸져요', r: 0, m: 2, ic: 26 }, { k: 'tools', n: '알뜰 목수', w: '물막이와 도구가 1개씩 싸져요', r: 0, m: 2, ic: 25 }, { k: 'hunt', n: '게 사냥꾼', w: '게를 세게 치고 조개를 1개 더 받아요', r: 0, m: 2, ic: 23 },
	{ k: 'gems', n: '보물 지도', w: '보물이 더 묻히고 조개가 2개 더 나와요', r: 0, m: 2, ic: 18 }, { k: 'mason', n: '미장이', w: '성과 건물을 80% 빨리 고쳐요', r: 0, m: 2, ic: 19 }, { k: 'root', n: '뿌리 모래', w: '내가 쌓은 벽이 물에 덜 깎여요', r: 0, m: 2, ic: 31 }, { k: 'tidy', n: '줍는 손', w: '바닷가에 남은 조개가 저절로 모여요', r: 0, m: 1, ic: 41 }, { k: 'glad', n: '막아 낸 기쁨', w: '파도를 막으면 조개를 2개 더 받아요', r: 0, m: 2, ic: 21 }, { k: 'pad', n: '튼튼한 방패', w: '받는 파도 공격이 15% 약해져요', r: 0, m: 2, ic: 20, vs: 1 },
	{ k: 'high', n: '하늘 높이', w: '벽을 1.2m까지 쌓을 수 있어요', r: 1, m: 1, ic: 63 }, { k: 'again', n: '다시 서는 벽', w: '무너진 내 벽이 스스로 다시 서요', r: 1, m: 1, ic: 0 }, { k: 'heal', n: '숨 쉬는 성', w: '성이 17초마다 1%씩 나아요', r: 1, m: 2, ic: 62, one: 1 }, { k: 'brave', n: '마지막 용기', w: '성이 30% 아래가 되면 한 번 크게 되살아나요', r: 1, m: 1, ic: 46, one: 1 }, { k: 'moon', n: '달의 힘', w: '바닷물이 3cm 낮아져요', r: 1, m: 2, ic: 61, one: 1 },
	{ k: 'swift', n: '동물 대장', w: '내 동물이 30% 빨리 움직여요', r: 1, m: 2, ic: 10 }, { k: 'bank', n: '조개 이자', w: '파도가 지나면 가진 조개 6개마다 1개를 더 받아요', r: 1, m: 1, ic: 22 }, { k: 'calm', n: '재해 대비', w: '재해 피해가 40% 줄어요', r: 1, m: 1, ic: 45, one: 1 }, { k: 'plan', n: '모래 건축가', w: '모래 건물이 조개 2개 싸고 더 튼튼해요', r: 1, m: 1, ic: 43 }, { k: 'free', n: '덤 하나', w: '네 번째로 사는 것마다 공짜예요', r: 1, m: 1, ic: 57 }, { k: 'power', n: '거센 바다', w: '내가 보내는 파도가 18% 높아져요', r: 1, m: 2, ic: 33, vs: 1 }, { k: 'thorn', n: '가시 성', w: '파도 공격을 받으면 작은 파도를 되돌려요', r: 1, m: 1, ic: 39, vs: 1 },
	{ k: 'greed', n: '욕심 항아리', w: '조개가 두 배로 모여요', bad: '바다의 파도가 10% 높아져요', r: 2, m: 1, ic: 22, one: 1 }, { k: 'glass', n: '유리 성', w: '손이 45% 빨라져요', bad: '성이 25% 더 잘 녹아요', r: 2, m: 1, ic: 60, one: 1 }, { k: 'gale', n: '폭풍 부르기', w: '귀한 특성을 바로 하나 더 골라요', bad: '재해가 한 번 더 와요', r: 2, m: 1, ic: 51, one: 1 }, { k: 'debt', n: '빌린 조개', w: '조개 20개를 바로 받아요', bad: '80초 동안 조개가 저절로 안 모여요', r: 2, m: 2, ic: 22 }, { k: 'feast', n: '게 잔치', w: '게마다 조개를 2개 더 받아요', bad: '게가 60% 더 와요', r: 2, m: 1, ic: 35, one: 1 }];
export const CARD_OF = Object.fromEntries(CARDS.map((c, i) => [c.k, i])), /** how the three kinds are called, their colours */ RARE = [['흔한 특성', '#3aa9dc'], ['귀한 특성', '#f0a020'], ['대가가 있는 특성', '#b4489a']];
/** how much it takes to get from level lv to the next */
export const need = lv => 36 + 14 * lv;
/** what a new set of three costs */
export const again = p => 2 + (p.re ?? 0);
/** Is it to be had by p? */
const open = (g, p, c) => (p.has[c.k] ?? 0) < c.m && !(c.vs && !g.vs) && !(c.one && g.people > 1 && g.p.some(q => q !== p && (q.has[c.k] ?? 0) > 0)) && !(c.k === 'gale' && g.t > g.W[8].t);
/** Three different ones are laid before p */
export function deal(g, p) { const r = g.r, L = CARDS.map((c, i) => ({ c, i })).filter(q => open(g, p, q.c)), out = []; for (let n = 0; n < 3 && L.length; n++) { const v = r(), rare = p.fine ? 1 : v < 0.62 ? 0 : v < 0.88 ? 1 : 2; let M = L.filter(q => q.c.r === rare); if (!M.length) M = L; const q = M[Math.floor(r() * M.length)]; out.push(q.i); L.splice(L.indexOf(q), 1); } p.offer = out; }
/** one level more: something may be chosen */
export function gain(g, p, v) { if (!p.on || g.done || !(v > 0)) return; p.xp += v * (1 + 0.22 * g.town('school')); let up = 0; while (p.xp >= need(p.lv)) { p.xp -= need(p.lv); p.lv++; p.due++; up++; } if (up) { if (!p.offer) { p.re = 0; deal(g, p); } g.say({ k: 'level', p: p.id, lv: p.lv }); } }
/** i: which of the three; 3: three others, for shells */
export function choose(g, p, i) {
	if (!p.offer || g.done) return; if (i === 3) { const c = again(p); if (p.shells < c) return; p.shells -= c; p.re = (p.re ?? 0) + 1; deal(g, p); g.say({ k: 'fresh', p: p.id }); return; } const n = p.offer[i], c = CARDS[n]; if (!c) return; p.has[c.k] = (p.has[c.k] ?? 0) + 1; p.took.push(n); p.offer = null; p.fine = 0; p.due--; p.re = 0; p.score += 20;
	if (c.k === 'debt') { g.pay(p, 20); p.owe = 80 * 0.7; } else if (c.k === 'gems') for (let k = 0; k < 3; k++) g.gem(); else if (c.k === 'gale') { g.call(); p.due++; p.fine = 1; } g.traits(); g.say({ k: 'trait', p: p.id, i: n }); if (p.due > 0) deal(g, p);
}
