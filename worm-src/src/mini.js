// Only for tests: the game and the room without any picture, so that eight of them fit into one small computer.
import { Game, STEP } from './worms.js'; import './pilot.js'; import { makeMulti } from './multi.js';
let game = new Game({ n: 8, me: -1, humans: 0 }), page = 'lobby', names = []; const MP = makeMulti({ game: () => game, say: t => { T.said = t; }, color: () => '#888', exit() { page = 'lobby'; }, enter(o) { names = MP.names; game = new Game(o); game.t = MP.time(); page = 'play'; } });
window.T = { MP, said: '', get names() { return names; }, get game() { return game; }, get page() { return page; } };
setInterval(() => { if (page !== 'play' || !MP.on) return; const t = MP.time(performance.now()); for (let i = 0; game.t + STEP <= t && i < 1800; i++) { game.w[game.me].idle = 99; game.step(STEP, { turn: null }); } game.events.length = 0; MP.pump(); }, 16); document.querySelector('#load').classList.add('off');
