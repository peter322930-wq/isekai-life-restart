// 家庭線時間檢查（2027-01-01）：跑 N 輩子，逐一看家庭事件離結婚／生小孩幾年，抓時間對不上的。
// 用法：node tools\family_time_check.js [次數=6000] [資料夾=game] [種子起點=1000]；有問題結束碼 1
const path = require('path'), G = path.resolve(process.argv[3] || path.join(__dirname, '..', 'game'));
const E = require(path.join(G, 'engine.js')), data = require(path.join(G, 'data_jobs.js'));
for (const f of ['data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(G, f + '.js'));
const eng = E.create(data), bad = eng.validate();
if (bad.length) { bad.forEach(b => console.log('✗ ' + b)); process.exit(1); }
const N = Number(process.argv[2]) || 6000;
// 事件 → [從哪件事算起, 最少幾年, 最多幾年]
const RULE = { fm_new: ['g_marry', 0, 1], fm_gold: ['g_marry', 50, 55], fm_gold2: ['g_marry', 50, 55], lt_j_villain: ['g_child', 15, 999],
  fam3: ['g_child', 3, 999], fam4: ['g_child', 12, 999], fam5: ['g_child', 18, 999], fm_kid1: ['g_child', 3, 999], fm_kid2: ['g_child', 6, 999], m_a15: ['g_child', 3, 999], m_a16: ['g_child', 10, 999] };
const S0 = Number(process.argv[4]) || 1000;   // 種子起點（平行跑用）
const st = {}; for (const k in RULE) st[k] = { n: 0, wrong: 0 };
let age = 0, marry = 0, child = 0, g50 = 0, left = 0; const sample = new Set();
for (let i = 0; i < N; i++) {
  const rand = E.rng32(S0 + i), a = {}; E.ALLOC.forEach(k => (a[k] = 0));
  for (let n = E.RULES.points; n > 0;) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; n--; } }
  const traits = eng.drawTraits(rand).sort(() => rand() - 0.5).slice(0, E.RULES.pick).map(t => t.id);
  const life = eng.start({ alloc: a, traits, rand, wish: i % 2 ? 'family' : null, profile: { times: 5 } });
  for (let g = 0; !life.state.ended && g < 400; g++) {
    const r = life.next();
    for (const l of (r && r.lines) || []) { if (/\{\w+\}/.test(l.text || '')) { left++; console.log('沒換掉的記號：' + l.text); } if (/^fm_gold/.test(l.id) && sample.size < 4) sample.add(l.text.slice(0, 24)); }
    while (r && life.state.pending) { const o = life.state.pending.options; life.choose(o[Math.floor(rand() * o.length)].id); }
  }
  const s = life.state; age += s.age;
  if (s.evt.has('g_marry')) { marry++; if (s.age - s.at.g_marry >= 50) g50++; }
  if (s.evt.has('g_child')) child++;
  for (const k in RULE) if (s.evt.has(k)) { const [from, lo, hi] = RULE[k], d = s.evt.has(from) ? s.at[k] - s.at[from] : -1; st[k].n++; if (d < lo || d > hi) st[k].wrong++; }
}
console.log(`${N} 輩子（一半選平凡地幸福）：平均享年 ${(age / N).toFixed(1)}、結婚 ${marry}、有孩子 ${child}、結婚真的滿 50 年 ${g50}`);
for (const k in st) console.log(k.padEnd(13), '出現', String(st[k].n).padStart(5), '時間不對', String(st[k].wrong).padStart(5));
console.log([...sample].join('｜'));
process.exitCode = left || Object.values(st).some(x => x.wrong) ? 1 : 0;
