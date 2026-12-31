// The city of sand: plots around the castle, what is built on them, how one helps the next, how a village becomes an empire.
import { CX, CZ, PACE, cl, ci, cj, round } from './grid.js';
import { SHOP, away } from './game.js';
import { bond } from './cards.js';
/** where the plots lie, seen from the middle of the castle: a ring of twelve, six more beside it; then those that need land won from the sea */
export const PLOTS = [[0, 1.90], [0.8227, 1.425], [-0.8227, 1.425], [1.6454, 0.95], [-1.6454, 0.95], [1.6454, 0], [-1.6454, 0], [1.6454, -0.95], [-1.6454, -0.95], [0.8227, -1.425], [-0.8227, -1.425], [0, -1.90], [2.4681, 1.425], [-2.4681, 1.425], [2.4681, 0.475], [-2.4681, 0.475], [2.4681, -0.475], [-2.4681, -0.475],
	[2.4681, -1.425], [-2.4681, -1.425], [1.6454, -1.90], [-1.6454, -1.90], [0.8227, -2.375], [-0.8227, -2.375], [2.4681, -2.375], [-2.4681, -2.375], [0, -2.85], [1.6454, -2.85], [-1.6454, -2.85], [0.8227, -3.325], [-0.8227, -3.325], [2.4681, -3.325], [-2.4681, -3.325], [0, -3.80], [1.6454, -3.80], [-1.6454, -3.80], [0.8227, -4.275], [-0.8227, -4.275], [0, -4.75]], /** so many are there from the beginning */ OLD = 18, NEXT = PLOTS.map(([x, z], i) => PLOTS.map((q, j) => j !== i && (q[0] - x) * (q[0] - x) + (q[1] - z) * (q[1] - z) < 1 ? j : -1).filter(j => j >= 0)), /** the edge of a plot from its middle */ EDGE = 0.475, FIRST = 9;
/** What can be built. n: name, w: what it does, c: price, H: height, r: how much room, hard, sea: only on the side of the sea, late: from which age on, max: how many, hue: the colour of its little flag */
export const HOUSE = [
	{ k: 'market', hue: '#f2b01e', n: '조개 시장', w: '시간이 지날 때마다 조개를 벌어 와요', c: 6, H: 0.54, r: 0.32, hard: 0.9 }, { k: 'forge', hue: '#ef6a3a', n: '모래 공방', w: '탑이 더 세지고, 탑과 물막이가 싸져요', c: 7, H: 0.64, r: 0.31, hard: 1.0 }, { k: 'school', hue: '#7d6be0', n: '모래 도서관', w: '경험치를 더 얻어서 증강을 빨리 골라요', c: 7, H: 0.68, r: 0.32, hard: 1.0 }, { k: 'light', hue: '#e8483f', n: '모래 등대', w: '탑이 더 멀리 닿고, 재해를 일찍 알려요', c: 6, H: 1.20, r: 0.25, hard: 1.1 },
	{ k: 'camp', hue: '#2f7cf0', n: '벽돌 가마', w: '벽이 파도와 적을 더 오래 견뎌요', c: 8, H: 0.59, r: 0.33, hard: 1.2 }, { k: 'shrine', hue: '#e070ab', n: '진주 신전', w: '성이 조금씩 낫고 재해가 약해져요', c: 8, H: 0.71, r: 0.32, hard: 1.1 }, { k: 'port', hue: '#12a39b', n: '조개 부두', w: '파도가 지날 때마다 조개를 실어 와요', c: 7, H: 0.50, r: 0.33, hard: 1.3, sea: true }, { k: 'wonder', hue: '#b8892a', n: '하늘 탑', w: '맨 앞의 적에게 벼락을 내리고, 다른 건물을 절반 더 키워요', c: 16, H: 1.60, r: 0.35, hard: 1.5, late: 2, max: 1 },
	{ k: 'hut', hue: '#3fa04a', n: '사냥꾼 오두막', w: '적을 잡을 때마다 조개를 더 얻어요', c: 5, H: 0.56, r: 0.31, hard: 1.0 }];
/** What a building does in numbers. v: how strong all of its kind are together; gives what stands before the number, the number, what stands behind it */
export const DOES = { hut: v => ['적 20마리마다 조개 ', Math.round(20 / (6 - Math.min(4, v))), '개 더'], market: v => ['', Math.max(1, Math.round(16 / PACE / v)), '초마다 조개 1개'], camp: v => ['벽이 파도와 적을 ', Math.round(12 * Math.min(4, v)), '% 더 견뎌요'], port: v => ['파도마다 조개 ', Math.round(1.6 * v + 0.2), '개'], forge: v => ['탑이 ', Math.round(6 * Math.min(4, v)), '% 세지고 값이 1개 싸져요'], school: v => ['경험치를 ', Math.round(22 * v), '% 더 얻어요'], light: v => ['탑이 ', Math.round(4 * Math.min(4, v)), '% 더 멀리 닿아요'], shrine: v => ['1분에 성이 ', Math.round(4.2 * v), '% 낫고 재해도 약해져요'], wonder: v => ['6초마다 벼락(세기 ', Math.round(50 * (1 + v)), '%), 다른 건물 1.5배'] };
/** the same as a sentence. a: how strong they are, b: how strong they will be; one of them may be missing */
export const tell = (k, a, b) => { const f = DOES[k], A = a > 0 ? f(a) : null, B = b > 0 ? f(b) : null, q = B ?? A; return q ? q[0] + (A && B && A[1] !== B[1] ? A[1] + ' → ' : '') + q[1] + q[2] : ''; };
/** the tree of the city: what has to stand before something else can be built */
export const NEED = { forge: ['market'], school: ['forge'], light: ['forge'], shrine: ['school'], wonder: ['shrine'], camp: ['hut'], port: ['camp'] }, /** in this order they are shown */ ROW = [8, 0, 4, 1, 6, 2, 3, 5, 7];
export const HOUSE_OF = Object.fromEntries(HOUSE.map((q, i) => [q.k, i])), /** how the whole is called, from how many buildings on */ AGES = ['모래 마을', '모래 도시', '모래 왕국', '모래 제국'], FROM = [0, 2, 5, 8];
/** the plots as parts of the castle that are not there yet */
export const plots = n => PLOTS.map(([x, z], i) => ({ k: 'house', x, z, r: 0.27, H: 0.5, w: 0, hard: 1, plot: i, i: n + i, b: -1, lv: 0, p: 0, acc: 0 }));
export const city = {
	/** all that stands */
	houses() { const L = this.parts.filter(q => q.plot !== undefined && q.hp > 0); return this.yard?.length ? [...L, ...this.yard] : L; },
	/** the parts of the castle, its houses, those beyond the beach */
	quarters() { return this.yard?.length ? [...this.parts, ...this.yard] : this.parts; },
	/** the house on plot n: from 100 on they stand beyond the beach */
	plotOf(n) { return n >= 100 ? this.yard[n - 100] : this.parts[FIRST + n]; },
	/** what a building asks for now; it: the one that is to grow */
	rent(p, i, it) { const q = HOUSE[i], c = it ? Math.ceil(q.c * (0.55 + 0.45 * it.lv)) : q.c + this.houses().length; return Math.max(2, c - (p.has.plan ? 2 : 0) - (bond(p, 2) > 1 ? 1 : 0)); },
	/** May p build i on plot n? */
	site(i, n) { const q = this.parts[FIRST + n], S = HOUSE[i]; if (!q || !S) return false; if (q.hp > 0) return q.b === i && q.lv < 3; /* before the gate is the way of those who come: houses stand beside the castle and behind it */ if (PLOTS[n][1] < -0.5) return false; return (q.b===i || this.tech(i)) && !(S.sea && PLOTS[n][1] > -0.9 && PLOTS[n][1] < 1.4) && (n < OLD || !!this.open?.[n]) && !(S.late > this.era) && !(S.max && this.houses().filter(h => h.b === i).length >= S.max); },
	/** does everything stand that i needs? */
	tech(i) { const L = NEED[HOUSE[i].k]; return !L || L.every(k => this.town(k) > 0); },
	/** how many neighbours a plot has that stand */
	near(n) { if (n >= 100) return this.beside(this.yard[n - 100]); let k = 0; for (const j of NEXT[n]) if (this.parts[FIRST + j].hp > 0) k++; return k; },
	/** how strong one building is: its size, its neighbours, the wonder */
	yield_(q) { return q.lv * (1 + this.side * this.near(q.plot)) * (q.b !== 7 && this.wonder ? 1.5 : 1) * (this.bond(3) > 1 ? 1.25 : 1) * (this.any('spire') ? 1.25 : 1); },
	/** the strength of all of one kind together */
	town(k) { return this.tw[k] ?? 0; },
	count() { const L = this.houses(); this.homes = L.length; this.wonder = L.some(q => q.b === 7); this.tw = {}; for (const q of L) this.tw[HOUSE[q.b].k] = (this.tw[HOUSE[q.b].k] ?? 0) + this.yield_(q); },
	    // Derive progress from saved plots. A ruin retains its unlock and can be repaired.
    growth(p) {
        const path=[8,0,4,6,1,2,3,5,7], rows=path.map(i=>{
            const all=this.parts.filter(q=>q.plot!==undefined && q.b===i);
            const live=all.filter(q=>q.hp>0);
            const best=(live.length?live:all).sort((a,b)=>b.lv-a.lv)[0];
            return {i,name:HOUSE[i].n,lv:best?.lv||0,q:best,ruin:!!best && !(best.hp>0)};
        });
        const rank=1+rows.reduce((n,r)=>n+r.lv,0);
        const next=rows.find(r=>r.ruin) || rows.find(r=>r.lv===Math.min(...rows.map(r=>r.lv)) && r.lv<3);
        if(!next)return {rank,rows};
        const {i,q,lv,ruin}=next, S=HOUSE[i];
        const cost=this.rent(p,i,ruin?null:q);
        let plot=q?.plot, reason='';
        if(!q){
            // Prefer clear adjacent sites. Keep the waterfront available for the port.
            let score=-Infinity;
            for(let n=0;n<PLOTS.length;n++){
                const t=this.parts[FIRST+n];
                if(t.b>=0 || !this.site(i,n))continue;
                const d=o=>(o.x-CX-t.x)**2+(o.z-CZ-t.z)**2;
                const blocked=this.blocks.some(o=>d(o)<=.13)||this.gaps.some(o=>d(o)<=.16)||
                    this.items.some(o=>!o.gone&&!SHOP[o.i].free&&d(o)<(S.r+SHOP[o.i].r*.5)**2);
                const v=this.near(n)*4-(blocked?100:0)-(n>=12?3:0)-
                    (!S.sea && !this.town('port') && (t.z<=-.9||t.z>=1.4)?2:0);
                if(v>score){score=v;plot=n}
            }
        }
        if(plot===undefined || (!ruin&&!this.site(i,plot))) reason='필요한 시설이나 빈 땅을 확인하세요';
        const have=k=>k==='wonder'?(this.wonder?lv:0):this.town(k), was=ruin?0:have(S.k), one=was>0?was/lv:(1+this.side*(plot===undefined?0:this.near(plot)))*(i!==7&&this.wonder?1.5:1)*(this.bond(3)>1?1.25:1)*(this.any('spire')?1.25:1);
        return {rank,rows,next:{...next,cost,plot,reason,effect:tell(S.k,was,i===7?lv+(ruin?0:1):ruin?one*lv:was+one),b:i}};
    },
    growCastle(p,rank,id){
        const plan=this.growth(p), t=plan.next;
        if(!t || t.reason || rank!==plan.rank || id!==t.i+(t.ruin?9:0) || p.shells<t.cost)return;
        this.found(p,t.i,t.plot,t.ruin?t.lv:1);
    },
    found(p, i, n, tier=1) {
		const S = HOUSE[i], q = this.parts[FIRST + n]; if (this.done || !this.site(i, n)) return; const s = this.s, old = q.hp > 0 ? q : null, c = this.rent(p, i, old), x = CX + q.x, z = CZ + q.z; if (p.shells < c) return; p.shells -= c; p.score += 14 * c; this.gain(p, c);
		if (old) { q.lv++; q.H = S.H * (1 + 0.10 * (q.lv - 1)); q.hp = Math.min(1, q.hp + 0.5); q.n2 = this.n; this.count(); this.redo(); this.say({ k: 'raise', q, p: p.id }); return; }
		/* what lies in the way goes back to whoever has set it there; the ground is made even */ for (const it of this.items) if (!it.gone && !SHOP[it.i].free && (it.x - x) * (it.x - x) + (it.z - z) * (it.z - z) < (S.r + SHOP[it.i].r * 0.5) * (S.r + SHOP[it.i].r * 0.5)) { it.gone = -9999; const o = this.p[it.p]; if (o && SHOP[it.i].tab > 0) o.shells = Math.min(this.full(o), o.shells + SHOP[it.i].c); } this.items = this.items.filter(it => it.gone !== -9999); this.blocks = this.blocks.filter(b => (b.x - x) * (b.x - x) + (b.z - z) * (b.z - z) > 0.13); this.gaps = this.gaps.filter(b => (b.x - x) * (b.x - x) + (b.z - z) * (b.z - z) > 0.16); for (const c of this.crabs) if (c.k !== 2 && (c.x - x) * (c.x - x) + (c.z - z) * (c.z - z) < 0.13) this.beat(c, 9, p);
		let y = 0, m = 0; round(x, z, S.r + 0.05, k => { y += s.b0[k]; m++; }); y = y / m + 0.035; q.in = []; q.ring = []; round(x, z, S.r + 0.42, (k, d) => { d *= S.r + 0.42; if (d < S.r + 0.02) q.in.push(k); else if (d < S.r + 0.085) q.ring.push(k); const f = d < S.r + 0.07 ? 1 : cl((S.r + 0.42 - d) / 0.35, 0, 1), low = y - 0.02 - 0.75 * Math.max(0, d - S.r - 0.06); if (d < S.r + 0.02) { s.b[k] = y; s.h[k] = 0; s.k[k] = 0.85; s.m[k] = 0.4; s.r[k] = 0.2; } else if (s.b[k] < low) { s.b[k] += (low - s.b[k]) * f; s.r[k] = 0.8; } });
		q.b = i; q.lv = tier; q.hp = 1; q.r = S.r; q.H = S.H*(1+.1*(tier-1)); q.hard = S.hard * (p.has.plan ? 1.5 : 1); q.base = y; q.wet = -9; q.p = p.id; q.n = this.n; q.n2 = 0; q.acc = 0; q.pinch = 0; q.hurt = 0; q.fell = 0; this.count(); this.held = true; this.slow(); this.redo(); this.say({ k: 'house', q, p: p.id }); this.ages(p);
	},
	/** what the buildings do, with every third step */
	live(dt) {
		if (this.done) return; let heal = 0; for (const q of this.quarters()) { if (q.plot === undefined || !(q.hp > 0)) continue; const v = this.yield_(q), own = this.p[q.p]?.on ? this.p[q.p] : this.p.find(p => p.on); if (!own) continue; if (q.b === 0) { q.acc += dt / 16 * v * (1 + 0.25 * (own.has.stall ?? 0)); if (q.acc >= 1) { q.acc -= 1; this.pay(own, 1); q.n1 = this.n; this.say({ k: 'earn', q, p: own.id, v: 1 }); } } else if (q.b === 5) heal += v; }
		heal = heal / 14 * 0.01 * 1.4 + (this.any('heal')) / 12 * 0.01; if (heal > 0) for (const p of this.parts) if (p.w && p.hp > 0 && p.hp < 1) p.hp = Math.min(1, p.hp + heal * dt * (this.lone ? 0.3 : 1));
	},
	/** a house grows by one step */
	enlarge(q) { q.lv++; q.H = HOUSE[q.b].H * (1 + 0.10 * (q.lv - 1)); q.hp = Math.min(1, q.hp + 0.5); q.n2 = this.n; this.say({ k: 'raise', q, p: -1 }); }
};
void ci; void cj;
