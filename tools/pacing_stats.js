// 轉職節奏＋神明代理人→天使→神明 的漏斗診斷（跟 sim.js 用同一批種子，數字可以對照）。
// 用法：node tools\pacing_stats.js [次數=6000]
const path = require('path');
const E = require(path.join(__dirname, '..', 'game', 'engine.js'));
const data = require(path.join(__dirname, '..', 'game', 'data_jobs.js'));
for (const f of ['data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(__dirname, '..', 'game', f + '.js'));
if (process.env.EXP) require(path.resolve(process.env.EXP))(data, E); // 試資料改動用：$env:EXP='tools\\_exp.js'（module.exports = (data, E) => {…}）
const eng = E.create(data), N = Number(process.argv[2]) || 6000;
for (const k in E.RULES) if (process.env['R_' + k] !== undefined) E.RULES[k] = Number(process.env['R_' + k]); // 試數值用：$env:R_jobSide=8
const jc = {};
const tier = {}; data.jobs.forEach(j => (tier[j.id] = j.tier));
const freeJob = new Set(data.events.filter(e => e.job && e.free).map(e => e.job));

function randAlloc(rand, focus) {
  const a = {}; E.ALLOC.forEach(k => (a[k] = 0));
  let left = E.RULES.points;
  if (focus) { const ks = E.ALLOC.slice().sort(() => rand() - 0.5).slice(0, 3); ks.forEach(k => { a[k] = E.RULES.cap; left -= E.RULES.cap; }); }
  while (left > 0) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; left--; } }
  return a;
}
const pct = (n, d) => ((n * 100) / (d || N)).toFixed(d && d < 300 ? 0 : 1) + '%';
const hist = {}, potB = {}, seq = {}; let multi = 0, jobless = 0, t2 = 0, t3 = 0, t1multi = 0, sameTier = 0, changes = 0, lateChange = 0;
const gapH = {}, ageH = {};
const ap = { n: 0, ages: [], death: [], f50: 0, k25: 0, both: 0, angel: 0, r40: 0, f65: 0, god: 0, godReady: 0, maxF: [], maxK: [], maxR: [], kAt: [], fAt: [], rAt: [], yrs: [], angAge: [], angYrs: [], angF: [], angR: [] };
for (let i = 1; i <= N; i++) {
  const rand = E.rng32(i * 7919), alloc = randAlloc(rand, (i * 7919) % 2 === 1);
  const picks = eng.drawTraits(rand).sort(() => rand() - 0.5).slice(0, E.RULES.pick).map(t => t.id);
  const life = eng.start({ alloc, traits: picks, rand }), s = life.state, order = []; let apAt = null, anAt = null;
  for (let r = life.next(); r; r = life.next()) {
    const grab = rr => rr.lines.forEach(l => { if (l.t === 'job') { order.push([l.id, s.age]); if (l.id === 'apostle') apAt = { age: s.age, f: s.v.FTH, k: s.v.KRM, r: s.v.REP }; if (l.id === 'angel') anAt = { age: s.age, f: s.v.FTH, r: s.v.REP }; } });
    grab(r);
    while (r.choice) { r = life.choose(r.choice.options[Math.floor(rand() * r.choice.options.length)].id); grab(r); }
    if (r.ended) break;
  }
  s.jobs.forEach(j => (jc[j] = (jc[j] || 0) + 1));
  const n = s.jobs.size; hist[Math.min(n, 5)] = (hist[Math.min(n, 5)] || 0) + 1;
  if (!n) jobless++; if (n > 1) multi++;
  const pb = Math.min(4, Math.floor(alloc.POT / 6)); potB[pb] = potB[pb] || { n: 0, multi: 0, sum: 0, none: 0 }; potB[pb].n++; potB[pb].sum += n; if (n > 1) potB[pb].multi++; if (!n) potB[pb].none++;
  if (order.some(o => tier[o[0]] === 2)) t2++;
  if (order.some(o => tier[o[0]] === 3)) t3++;
  if (order.filter(o => tier[o[0]] === 1).length > 1) t1multi++;
  order.forEach((o, k) => { changes++; const a = Math.min(7, Math.floor(o[1] / 10)); ageH[a] = (ageH[a] || 0) + 1; if (o[1] >= 40) lateChange++; if (k) { if (tier[o[0]] === tier[order[k - 1][0]]) sameTier++; const g = Math.min(20, o[1] - order[k - 1][1]); gapH[g] = (gapH[g] || 0) + 1; } });
  if (apAt) {
    ap.seen = ap.seen || []; ap.seen.push(Array.from(s.evt).filter(id => /^(apostle_e|k_apostle)\d+$/.test(id)).length);
    ap.n++; ap.ages.push(apAt.age); ap.death.push(s.age); ap.yrs.push(s.age - apAt.age); ap.maxF.push(s.hi.FTH); ap.maxK.push(s.hi.KRM); ap.maxR.push(s.hi.REP); ap.kAt.push(apAt.k); ap.fAt.push(apAt.f); ap.rAt.push(apAt.r);
    if (s.hi.FTH >= 50) ap.f50++; if (s.hi.KRM >= 25) ap.k25++; if (s.hi.FTH >= 50 && s.hi.KRM >= 25) ap.both++;
    if (s.hi.FTH >= 65) ap.f65++; if (s.hi.REP >= 40) ap.r40++; if (s.hi.FTH >= 65 && s.hi.REP >= 40) ap.godReady++;
    if (s.jobs.has('angel')) { ap.angel++; ap.angAge.push(anAt.age); ap.angYrs.push(s.age - anAt.age); ap.angF.push(s.hi.FTH); ap.angR.push(s.hi.REP); }
    if (s.jobs.has('god')) ap.god++;
  }
}
const med = a => (a.length ? a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)] : '-'), avg = a => (a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : '-');
console.log('跑了 ' + N + ' 輩子');
console.log('當過幾個職業：' + [0, 1, 2, 3, 4, 5].map(k => k + (k === 5 ? '以上' : '') + ' 個 ' + pct(hist[k] || 0)).join('、'));
console.log('一輩子平民 ' + pct(jobless) + '；轉職兩次以上 ' + pct(multi) + '；當過第二層 ' + pct(t2) + '；當過第三層 ' + pct(t3) + '；第一層換過兩個以上 ' + pct(t1multi));
console.log('轉職總次數 ' + changes + '（每輩子 ' + (changes / N).toFixed(2) + '）；同一層互轉 ' + pct(sameTier, changes) + '；40 歲以後才轉的 ' + pct(lateChange, changes));
console.log('轉職當時的年齡：' + Object.keys(ageH).map(a => a * 10 + '～ ' + pct(ageH[a], changes)).join('、'));
console.log('兩次轉職隔幾年：' + Object.keys(gapH).map(g => g + (g == 20 ? '+' : '') + '年 ' + pct(gapH[g], changes)).join('、'));
console.log('依開場潛能分組：' + Object.keys(potB).map(b => '\n   潛能 ' + b * 6 + '～' + (b == 4 ? 30 : b * 6 + 5) + '（' + potB[b].n + ' 人）：平均當過 ' + (potB[b].sum / potB[b].n).toFixed(2) + ' 個職業、兩次以上 ' + pct(potB[b].multi, potB[b].n) + '、平民 ' + pct(potB[b].none, potB[b].n)).join(''));
console.log('第二層：' + data.jobs.filter(j => j.tier === 2).map(j => j.name + ' ' + ((jc[j.id] || 0) * 100 / N).toFixed(2) + '%').join('、'));
console.log('第三層：' + data.jobs.filter(j => j.tier === 3).map(j => j.name + ' ' + ((jc[j.id] || 0) * 100 / N).toFixed(2) + '%').join('、'));
console.log('\n神明代理人 ' + ap.n + ' 人（' + pct(ap.n) + '）');
if (ap.n) {
  console.log('   當上時：年齡中位 ' + med(ap.ages) + '（平均 ' + avg(ap.ages) + '）、信仰中位 ' + med(ap.fAt) + '、善惡中位 ' + med(ap.kAt) + '、聲望中位 ' + med(ap.rAt));
  console.log('   當上後還活幾年：中位 ' + med(ap.yrs) + '、平均 ' + avg(ap.yrs) + '；享年中位 ' + med(ap.death));
  console.log('   這輩子最高：信仰中位 ' + med(ap.maxF) + '、善惡中位 ' + med(ap.maxK) + '、聲望中位 ' + med(ap.maxR));
  const pc = (a, q) => a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))];
  console.log('   遇到的神明代理人職業事件（共 8 個）：中位 ' + med(ap.seen) + '、平均 ' + avg(ap.seen) + '；最高信仰 25/50/75/90 百分位 ' + [0.25, 0.5, 0.75, 0.9].map(q => pc(ap.maxF, q)).join('/') + '；最高善惡 ' + [0.25, 0.5, 0.75, 0.9].map(q => pc(ap.maxK, q)).join('/') + '；最高聲望 ' + [0.25, 0.5, 0.75, 0.9].map(q => pc(ap.maxR, q)).join('/'));
  console.log('   天使門檻：信仰到 50 的 ' + ap.f50 + '、善惡到 25 的 ' + ap.k25 + '、兩個都到 ' + ap.both + ' → 當上天使 ' + ap.angel + '（全體 ' + (ap.angel * 100 / N).toFixed(3) + '%）');
  console.log('   神明門檻：信仰到 65 的 ' + ap.f65 + '、聲望到 40 的 ' + ap.r40 + '、兩個都到 ' + ap.godReady + ' → 當上神明 ' + ap.god + '（全體 ' + (ap.god * 100 / N).toFixed(3) + '%）');
  if (ap.angel) console.log('   天使：當上年齡中位 ' + med(ap.angAge) + '、之後還活 ' + med(ap.angYrs) + ' 年、最高信仰中位 ' + med(ap.angF) + '、最高聲望中位 ' + med(ap.angR));
}
