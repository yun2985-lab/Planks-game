// What the towers are: four are for sale, each of one element; two of them together become something new. Only figures and names, no laws: forts.js.
/** el: of what it is made (w water, s stone, l light, e lightning), R: how far it reaches (metres), cd: seconds between two shots, d: how hard a shot hits (or a second of light), air: it reaches what flies, min: nearer than this it cannot throw, sp: how far the blow spreads, ramp, heat: how much hotter its light gets, in how many seconds, many: how many at once, jump: how many more the lightning leaps to, pool, pr, pt, pd: what stays on the ground, how large, how long, how much it harms; push; br: the two branches of the third step: name, what it does */
export const ARMS = {
	jet: { el: 'w', R: 1.40, cd: 0.34, d: 3.3, air: 1, push: 0.040, br: [['소방 호스', '더 멀리 닿고 두 배로 밀어내요'], ['쌍발 물대포', '두 배 빨리 쏴요']] },
	sling: { el: 's', R: 1.85, min: 0.30, cd: 2.3, d: 11, sp: 0.38, br: [['큰 바위', '더 넓게 때리고 잠깐 멈추게 해요'], ['연발 투석기', '두 배 빨리 던져요']] },
	lens: { el: 'l', R: 1.55, d: 5.0, ramp: 3, heat: 2.6, many: 1, air: 1, br: [['쌍둥이 렌즈', '두 적을 한꺼번에 비춰요'], ['한 점 초점', '오래 비출수록 훨씬 뜨거워요']] },
	coil: { el: 'e', R: 1.30, cd: 1.45, d: 9.5, jump: 2, air: 1, br: [['긴 사슬', '약해지지 않고 네 마리에게 더 옮겨붙어요'], ['굵은 번개', '훨씬 세고 잠깐 멈추게 해요']] },
	mud: { el: 'ws', R: 1.75, min: 0.30, cd: 2.7, d: 19, sp: 0.46, pool: 'mud', pr: 0.52, pt: 4.6, sv: 0.42, br: [['넓은 진흙탕', '진흙이 더 넓고 더 끈적해요'], ['독 진흙', '진흙을 밟으면 계속 아파요']] },
	prism: { el: 'wl', R: 1.65, d: 6.4, ramp: 1.6, heat: 2, many: 4, air: 1, br: [['일곱 빛깔', '일곱 적을 한꺼번에 비춰요'], ['눈부신 빛', '빛에 닿은 적이 느려져요']] },
	storm: { el: 'we', R: 1.60, cd: 0.85, d: 17, sp: 0.28, air: 1, br: [['먹구름', '비구름이 훨씬 넓어져요'], ['잦은 벼락', '벼락이 훨씬 자주 쳐요']] },
	magma: { el: 'sl', R: 1.95, min: 0.30, cd: 2.6, d: 16, sp: 0.42, pool: 'fire', pr: 0.44, pt: 3.4, pd: 6.5, br: [['불바다', '불이 두 배 오래 타요'], ['운석', '훨씬 세게 떨어져요']] },
	rail: { el: 'se', R: 3.0, cd: 2.9, d: 42, line: 0.15, br: [['끝없는 자석', '더 멀리, 힘을 잃지 않고 꿰뚫어요'], ['당기는 자석', '맞은 적을 뒤로 끌어내요']] },
	laser: { el: 'le', R: 1.80, d: 9.4, ramp: 4, heat: 3.6, many: 1, air: 1, br: [['가르는 빛', '한 줄로 선 적을 모두 태워요'], ['끝없는 열', '열이 식지 않고 계속 올라요']] } };
/** which two make what; the elements in the order w, s, l, e */
export const BREW = { ws: 'mud', wl: 'prism', we: 'storm', sl: 'magma', se: 'rail', le: 'laser' }, ELEMENTS = { w: 'jet', s: 'sling', l: 'lens', e: 'coil' }, /** the names of the elements */ EL = { w: '물', s: '돌', l: '빛', e: '번개' };
export const /** how much stronger with every step */ LV = [1, 2.0, 3.4], /** so much harder it hits from the top of a wall */ HIGHER = 1.35, /** so much of what was paid one gets back */ REFUND = 0.7, ORDER = 'wsle';
/** what becomes of a tower q when one of kind k is set on it: a kind, or null when the two do not go together */
export const brew = (q, k) => { const a = ARMS[q.k], b = ARMS[k]; if (!a || !b) return null; if (q.k === k || a.el.length > 1 && a.el.includes(b.el)) return q.k; if (a.el.length > 1) return null; return BREW[[a.el, b.el].sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y)).join('')]; };
