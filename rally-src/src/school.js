// The book of tricks on the start page, and the lessons: alone on the road, one trick after the other.
/** n: name, how: what the hands do, gives: what it brings, need: a booster has to be there for it. */
export const LESSONS = [
	{ n: '드리프트', how: '커브에서 드리프트 버튼을 누른 채 핸들을 꺾어요', gives: '차 앞머리가 확 돌고 부스터 게이지가 차요' },
	{ n: '순간부스터', how: '드리프트 버튼을 떼자마자 파란 순간 버튼을 톡. 엄지를 떼지 않고 위로 쓱 밀어도 돼요', gives: '짧고 세게 치고 나가요' },
	{ n: '더블 드리프트', how: '미끄러지는 중에 드리프트 버튼을 뗐다가 바로 한 번 더 눌러요', gives: '더 깊게 꺾이고 순간부스터가 2번' },
	{ n: '커팅', how: '드리프트 버튼을 떼고, 핸들을 반대로 꺾으면서 드리프트 버튼을 톡', gives: '차가 바로 서고 순간부스터가 2번' },
	{ n: '뉴커팅', how: '드리프트 버튼을 누른 채 핸들을 반대로 확 꺾고 바로 떼요', gives: '빠르게 끊고 게이지가 조금 차요' },
	{ n: '숏풀', how: '드리프트를 짧게 톡, 곧바로 같은 쪽으로 길게 눌러요', gives: '게이지가 1.5배로 차요' },
	{ n: '톡톡이', how: '드리프트 버튼을 뗀 뒤 꺾던 쪽으로 핸들을 톡톡 밀어요', gives: '계속 미끄러지면서 빨라져요' },
	{ n: '끌기', how: '부스터를 쓰면서 드리프트를 길게 해요', gives: '게이지가 1.5배로 차고 덜 느려져요', need: true },
	{ n: '역방향 게이지', how: '부스터를 쓰며 미끄러지다가 반대쪽으로 이어서 길게 꺾어요', gives: '게이지가 한 번에 30% 차요', need: true },
	{ n: '듀얼 부스터', how: '드리프트를 끝내고 순간 버튼을 톡톡 두 번. 순간부스터와 부스터가 겹쳐요', gives: '가장 세게 나가요', need: true },
];
export const MORE = [
	['출발 부스터', '숫자가 사라지는 순간에 부스터 버튼을 톡'], ['착지 부스터', '점프하고 땅에 닿자마자 순간 버튼을 톡'], ['점프 드리프트', '점프대 앞에서 미리 미끄러져 그대로 착지하기'], ['드래프트', '앞차 바로 뒤에 0.8초 붙어 있으면 확 빨라져요'], ['연타', '드리프트와 순간부스터를 끊지 않고 이어 쓰기. 이을수록 세져요'], ['최적화', '얕게 미끄러져 속도를 거의 잃지 않기'], ['커팅 게이지', '커팅하고 바로 원래 쪽으로 다시 드리프트'], ['비틀기', '커팅하고 원래 쪽으로 드리프트를 짧게 톡'], ['탄력 드리프트', '한쪽으로 미끄러지다 반대쪽으로 이어서 길게'], ['터치 부스터', '곧은 길에서 화면 빈 곳을 빠르게 톡톡톡'], ['스핀턴', '부딪혀 느려졌을 때 드리프트 버튼을 누르면 길 쪽으로 홱 돌아요'],
];
const el = (t, c, w) => { const e = document.createElement(t); if (c) e.className = c; if (w) e.textContent = w; return e; };
/** Fills the list of the book. */
export function book(list) { list.replaceChildren(...LESSONS.map((l, i) => { const e = el('li'), d = el('div'); d.append(el('b', '', l.n), el('span', '', l.how), el('em', '', l.gives)); e.append(el('i', '', String(i + 1)), d); return e; }), el('li', 'cut', '알아 두면 좋은 잔기술'), ...MORE.map(([n, how]) => { const e = el('li', 'sm'), d = el('div'); d.append(el('b', '', n), el('span', '', how)); e.append(d); return e; })); }
/** The teacher. ui: { box, no, name, how }; mem keeps how far one has come. */
export function makeSchool(ui, mem) {
	const C = { on: false, i: 0, done: false, wait: 0, slid: 0 }, show = () => { const l = LESSONS[C.i]; ui.box.classList.toggle('ok', C.done); ui.no.textContent = C.i < LESSONS.length ? `${C.i + 1}/${LESSONS.length}` : '끝'; ui.name.textContent = !l ? '모두 배웠어요!' : C.done ? `${l.n} 성공!` : l.n; ui.how.textContent = !l ? '이제 경주에서 마음껏 써 보세요' : l.how; };
	C.begin = () => { C.on = true; C.i = Math.min(+(mem.get('ry-lesson') ?? 0) || 0, LESSONS.length); if (C.i >= LESSONS.length) C.i = 0; C.done = false; C.wait = 0; show(); }; C.end = () => { C.on = false; };
	C.next = () => { C.i = (C.i + 1) % (LESSONS.length + 1); C.done = false; mem.set('ry-lesson', String(C.i)); show(); };
	/** Something was done: is it what was asked for? */
	C.saw = n => { const l = LESSONS[C.i]; if (!C.on || !l || C.done || (n !== l.n && !(l.n === '숏풀' && n === '숏숏풀'))) return false; C.done = true; C.wait = 1.6; show(); return true; };
	/** Every picture. me: the car. Gives the boosters a lesson needs. */
	C.run = (dt, me) => { const l = LESSONS[C.i]; if (!C.on) return; if (C.done && (C.wait -= dt) < 0) C.next(); if (l?.need && me.stock < 1 && me.boost <= 0) me.stock = 1; C.slid = me.dr && me.slide ? C.slid + dt : 0; if (C.slid > 0.6) C.saw('드리프트'); };
	return C;
}
