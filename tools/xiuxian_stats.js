const E = require('../game/engine.js'), D = require('../game/data.js');
for (const f of ['data_jobs', 'data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require('../game/' + f + '.js');
const eng = E.create(D), N = +process.argv[2] || 20000; let seed = 11; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const R = { n: 0, r1: 0, r2: 0, r3: 0, r4: 0, asc: 0, thunder: 0, clicks: [], ages: [], quiet: 0, deaths: {}, viaKid: 0, minAge: 999 }; let allAge = 0, med = [];
for (let i = 0; i < N; i++) {
  const tr = eng.drawTraits(rnd).slice(0, 3).map(t => t.id), a = {}; let left = 100; E.ALLOC.forEach(x => a[x] = 0);
  while (left > 0) { const x = E.ALLOC[Math.floor(rnd() * 11)]; if (a[x] < 30) { a[x]++; left--; } }
  const life = eng.start({ alloc: a, traits: tr, profile: {}, rand: rnd }); let r, c = 0, q = 0;
  do { r = life.next(); c++; while (r.choice) r = life.choose(r.choice.options[Math.floor(rnd() * r.choice.options.length)].id); if (r.lines.some(l => l.t === 'blank')) q++; } while (!r.ended && c < 2000);
  const s = life.state; allAge += s.age; med.push(s.age);
  if (!s.jobs.has('cultivator')) continue;
  R.n++; R.clicks.push(c); R.ages.push(s.age); R.quiet += q; R.minAge = Math.min(R.minAge, s.age); if (s.evt.has('xx_join_kid')) R.viaKid++;
  for (const k of ['1', '2', '3', '4']) if (s.evt.has('xx_b' + k + '_ok')) R['r' + k]++;
  const d = s.death ? s.death.name : '?'; R.deaths[d] = (R.deaths[d] || 0) + 1; if (d === '飛升') R.asc++; if (d === '天劫') R.thunder++;
}
const pc = (x, d) => (x / d * 100).toFixed(d === N ? 2 : 0) + '%', srt = a => a.slice().sort((x, y) => x - y), qn = (a, p) => srt(a)[Math.floor(a.length * p)];
console.log('全體平均享年', (allAge / N).toFixed(1), '中位數', qn(med, 0.5));
console.log('修仙者', pc(R.n, N), '（其中小時候被收徒', pc(R.viaKid, R.n) + '）；最年輕死亡', R.minAge);
console.log('築基', pc(R.r1, R.n), '金丹', pc(R.r2, R.n), '元嬰', pc(R.r3, R.n), '化神', pc(R.r4, R.n), '｜飛升', pc(R.asc, R.n), '＝全體', pc(R.asc, N), '；被天劫劈死', pc(R.thunder, R.n));
console.log('修仙者享年 中位', qn(R.ages, 0.5), '90%', qn(R.ages, 0.9), '最大', srt(R.ages).pop(), '｜要按幾次 中位', qn(R.clicks, 0.5), '90%', qn(R.clicks, 0.9), '最大', srt(R.clicks).pop(), '｜每人平淡年', (R.quiet / R.n).toFixed(1));
console.log('修仙者死法前 12：', Object.entries(R.deaths).sort((x, y) => y[1] - x[1]).slice(0, 12).map(x => x[0] + ' ' + pc(x[1], R.n)).join('、'));
