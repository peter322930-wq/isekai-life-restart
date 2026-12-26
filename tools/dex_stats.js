// 死法圖鑑收集速度（12-26 朋友回饋「死法一直重複，解不完全圖鑑」）
// 模擬一個玩家連續玩很多輩子（帶存檔），看第 N 輩子時圖鑑收集到幾種、哪些死法佔最多、各類死法有幾種從沒出現過
// 用法：node tools\dex_stats.js [玩家數 20] [每人幾輩子 150]
const path = require('path'), G = path.join(__dirname, '..', 'game');
const E = require(path.join(G, 'engine.js')), data = require(path.join(G, 'data_jobs.js'));
for (const f of ['data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(G, f + '.js'));
const eng = E.create(data);
const P = Number(process.argv[2]) || 20, L = Number(process.argv[3]) || 150, marks = [10, 30, 50, 80, 100, 150, 200, 300].filter(x => x <= L);
const kindOf = new Map(data.deaths.map(d => [d.id, d.kind])), byKind = {};
data.deaths.forEach(d => { byKind[d.kind] = (byKind[d.kind] || 0) + 1; });
const at = {}, cnt = {}, kindHit = {}; let total = 0, ages = 0;
const everSeen = new Set();
for (let p = 1; p <= P; p++) {
  let profile = {};
  for (let i = 1; i <= L; i++) {
    const rand = E.rng32(p * 104729 + i * 7919), a = {}; E.ALLOC.forEach(k => (a[k] = 0)); let left = E.RULES.points;
    while (left > 0) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; left--; } }
    const life = eng.start({ alloc: a, traits: eng.drawTraits(rand).slice(0, E.RULES.pick).map(t => t.id), rand, profile });
    for (let r = life.next(); r; r = life.next()) { while (r.choice) r = life.choose(r.choice.options[Math.floor(rand() * r.choice.options.length)].id); if (r.ended) break; }
    const d = life.state.death && life.state.death.id;
    ages += life.state.age; if (d) { cnt[d] = (cnt[d] || 0) + 1; total++; kindHit[kindOf.get(d)] = (kindHit[kindOf.get(d)] || 0) + 1; everSeen.add(d); }
    profile = eng.finish(profile, life);
    if (marks.includes(i)) (at[i] = at[i] || []).push((profile.deaths || []).length);
  }
}
const avg = xs => (xs.reduce((x, y) => x + y, 0) / xs.length).toFixed(1);
console.log(`${P} 個玩家 × ${L} 輩子；死法共 ${data.deaths.length} 種（${Object.entries(byKind).map(([k, n]) => k + ' ' + n).join('、')}）`);
console.log('圖鑑平均收集到：' + marks.map(m => `第 ${m} 輩子 ${avg(at[m])}`).join('｜'));
console.log('平均享年：' + (ages / P / L).toFixed(1));
console.log('各類死法佔的比例：' + Object.entries(kindHit).map(([k, n]) => `${k} ${(n * 100 / total).toFixed(1)}%`).join('、'));
const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
let acc = 0; const half = top.findIndex(([, n]) => (acc += n) >= total / 2) + 1;
console.log(`佔一半死亡的死法：${half} 種；最常見 10 種：\n  ` + top.slice(0, 10).map(([id, n]) => `${id}(${kindOf.get(id)}) ${(n * 100 / total).toFixed(1)}%`).join('\n  '));
const never = data.deaths.filter(d => !everSeen.has(d.id));
const nk = {}; never.forEach(d => { nk[d.kind] = (nk[d.kind] || 0) + 1; });
console.log(`所有玩家合計從沒出現過：${never.length} 種（${Object.entries(nk).map(([k, n]) => k + ' ' + n).join('、')}）`);
