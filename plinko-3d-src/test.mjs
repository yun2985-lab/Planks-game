import { plinko_sim } from './src/simmod.js';
const [n, seed] = [+(process.argv[2] || 12), +(process.argv[3] || 4242)];
const s = new plinko_sim(); s.reset(n, seed); s.set_course(0); s.start_race();
const T0 = performance.now(); let i = 0;
for (; i < 60 * 260; i++) { s.step(1 / 60); if ([1, 60, 180, 300].includes(i + 1) && process.argv[4]) console.log(i + 1, s.balls.slice(0, 4).map(b => b.x.toFixed(4) + ',' + b.y.toFixed(4)).join(' | ')); if (s.state.mode === 'FINISHED') break; }
console.log(`t=${s.state.elapsed.toFixed(1)} ext=${s.extend_count} fin=${s.state.finishOrder.length} ms/step=${((performance.now() - T0) / i).toFixed(3)}`, s.state.finishOrder.map(f => f.name + ':' + f.time.toFixed(1)).join(' '));
