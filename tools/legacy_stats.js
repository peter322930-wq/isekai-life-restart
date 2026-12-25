// 多代傳承檢查：同一個玩家連續玩很多輩子（帶著存檔），看上一輩子留下的事件出現得多不多、有沒有從沒出現的。
// 用法：node tools\legacy_stats.js [玩家數=60] [每人幾輩子=50]
const path = require('path'), G = path.join(__dirname, '..', 'game');
const E = require(path.join(G, 'engine.js')), data = require(path.join(G, 'data_jobs.js'));
for (const f of ['data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(G, f + '.js'));
const eng = E.create(data), bad = eng.validate();
if (bad.length) { console.log('自我檢查沒過：\n  ' + bad.join('\n  ')); process.exit(1); }
const P = Number(process.argv[2]) || 60, L = Number(process.argv[3]) || 50;
const cnt = {}, perLife = [], lgIds = data.events.filter(e => /^lg_/.test(e.id)).map(e => e.id); let lives = 0, years = 0, raw = 0, sample = [];
for (let p = 1; p <= P; p++) {
  let profile = {};
  for (let i = 1; i <= L; i++) {
    const rand = E.rng32(p * 104729 + i * 7919), a = {}; E.ALLOC.forEach(k => (a[k] = 0)); let left = E.RULES.points;
    while (left > 0) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; left--; } }
    const life = eng.start({ alloc: a, traits: eng.drawTraits(rand).slice(0, E.RULES.pick).map(t => t.id), rand, profile });
    let n = 0;
    const see = r => { for (const l of r.lines) { if (/\{\w+\}/.test(l.text || '')) raw++; if (l.t === 'event' && /^lg_/.test(l.id)) { n++; if (sample.length < 14 && p % 3 === 0) sample.push(String(r.age).padStart(3) + ' 歲 ' + l.text); } } };
    for (let r = life.next(); r; r = life.next()) { years++; see(r); while (r.choice) { r = life.choose(r.choice.options[Math.floor(rand() * r.choice.options.length)].id); see(r); } if (r.ended) break; }
    life.state.evt.forEach(id => { if (/^lg_/.test(id)) cnt[id] = (cnt[id] || 0) + 1; });
    if (i > 1) { perLife.push(n); lives++; } else if (n) { console.log('✗ 第一輩子不該有傳承事件'); process.exit(1); }
    profile = eng.finish(profile, life);
  }
}
perLife.sort((x, y) => x - y);
const pct = n => (n * 100 / lives).toFixed(1) + '%';
console.log(P + ' 個玩家各玩 ' + L + ' 輩子（第二輩子起算 ' + lives + ' 輩子）');
console.log('每輩子遇到幾件上一輩子的事：平均 ' + (perLife.reduce((x, y) => x + y, 0) / lives).toFixed(2) + '；一件都沒有 ' + pct(perLife.filter(x => !x).length) + '；一半的人 ' + perLife[Math.floor(lives / 2)] + ' 件；最多 ' + perLife[lives - 1] + ' 件');
console.log('各事件（這輩子遇到的比例）：\n  ' + lgIds.map(id => id + ' ' + pct(cnt[id] || 0)).join('、'));
console.log('從沒出現的（含分支）：' + (data.events.filter(e => /^lg_/.test(e.id) && !cnt[e.id]).map(e => e.id).join('、') || '沒有'));
console.log('沒換掉的 {記號}：' + raw + ' 句');
console.log('樣本：\n  ' + sample.join('\n  '));
