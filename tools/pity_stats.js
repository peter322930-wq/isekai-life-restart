// 稀有職業保底（RULES.pity*）量測：模擬玩家帶存檔連玩，看第 N 輩子前「當過」各稀有職業的玩家比例，
// 以及每一段輩子裡當上的比例；同一批種子各跑一次「沒保底」對照。
// 用法：node tools\pity_stats.js [玩家數 20] [每人幾輩子 150]
const path = require('path'), G = path.join(__dirname, '..', 'game');
const E = require(path.join(G, 'engine.js')), data = require(path.join(G, 'data_jobs.js'));
for (const f of ['data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(G, f + '.js'));
const eng = E.create(data);
const P = Number(process.argv[2]) || 20, L = Number(process.argv[3]) || 150, marks = [30, 80, 150, 300].filter(x => x <= L);
const rare = data.jobs.filter(j => (j.tier || 1) >= 2).map(j => j.id), name = id => data.jobs.find(j => j.id === id).name;
function run(on) {
  const keep = E.RULES.pityFrom; if (!on) E.RULES.pityFrom = 1e9;
  const held = {}, per = {}, ages = []; rare.forEach(j => { held[j] = {}; per[j] = [0, 0]; });
  for (let p = 1; p <= P; p++) {
    let profile = {};
    for (let i = 1; i <= L; i++) {
      const rand = E.rng32(p * 104729 + i * 7919), a = {}; E.ALLOC.forEach(k => (a[k] = 0)); let left = E.RULES.points;
      while (left > 0) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; left--; } }
      const life = eng.start({ alloc: a, traits: eng.drawTraits(rand).slice(0, E.RULES.pick).map(t => t.id), rand, profile });
      for (let r = life.next(); r; r = life.next()) { while (r.choice) r = life.choose(r.choice.options[Math.floor(rand() * r.choice.options.length)].id); if (r.ended) break; }
      ages.push(life.state.age);
      for (const j of rare) if (life.state.jobs.has(j)) per[j][i <= 30 ? 0 : 1]++;
      profile = eng.finish(profile, life);
      if (marks.includes(i)) for (const j of rare) held[j][i] = (held[j][i] || 0) + ((profile.jobs || []).includes(j) ? 1 : 0);
    }
  }
  E.RULES.pityFrom = keep;
  return { held, per, age: ages.reduce((x, y) => x + y, 0) / ages.length };
}
const off = run(false), on = run(true);
const pct = (n, d) => (n * 100 / d).toFixed(0) + '%';
console.log(`${P} 個玩家 × ${L} 輩子。平均享年：沒保底 ${off.age.toFixed(1)}｜有保底 ${on.age.toFixed(1)}`);
console.log('職業：到第 ' + marks.join('／') + ' 輩子時當過的玩家比例（沒保底 → 有保底）｜第 31 輩子以後每輩子當上的機率');
for (const j of rare) console.log(`  ${name(j).padEnd(6, '　')} ` + marks.map(m => `${pct(off.held[j][m] || 0, P)}→${pct(on.held[j][m] || 0, P)}`).join('  ') +
  `｜${(off.per[j][1] * 100 / (P * (L - 30))).toFixed(2)}%→${(on.per[j][1] * 100 / (P * (L - 30))).toFixed(2)}%`);
