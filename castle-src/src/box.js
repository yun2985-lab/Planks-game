// A little diary of what went wrong: when the picture stood still, the graphics chip was gone or something broke. It stays on this phone; the start page shows the last one, so that it can be told.
import { mem } from './room.js';
const KEY = 'cs-box', KIND = { E: '오류', G: '화면 꺼짐', L: '멈춤', N: '연결 끊김' };
export function makeBox(time) {
	let L = [], n = 0; const save = () => mem.set(KEY, JSON.stringify(L));
	return {
		/** k: E error, G the graphics chip is gone, g it is back, L a long pause between two pictures, H another app was in front, N the line was cut */
		note(k, what = '') { if (++n > 200) return; const t = Math.round(time()); if (L.length && L.at(-1)[0] === k && L.at(-1)[1] === String(what)) return; L.push([k, String(what).slice(0, 90), t]); if (L.length > 14) L.splice(1, 1); save(); },
		/** a new game: the old entries are no longer needed */
		fresh() { L = []; n = 0; save(); },
		/** what is to be told on the start page; nothing if all went well */
		last() { let q; try { q = JSON.parse(mem.get(KEY) ?? '[]'); } catch { q = []; } if (!Array.isArray(q)) return ''; const bad = q.filter(e => KIND[e[0]]); if (!bad.length) return ''; return `지난 판 ${[...new Set(bad.map(e => KIND[e[0]]))].join(', ')} 기록: ${q.slice(-4).map(e => `${e[0]}${e[1] ? ' ' + e[1] : ''} @${e[2]}`).join(' / ')}`; }
	};
}
