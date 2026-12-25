// 自動跑很多次人生，檢查資料有沒有問題、數值平不平衡。
// 用法：node tools\sim.js [次數=10000]      → 印統計
//       node tools\sim.js --life <種子>     → 印一次完整人生（看文字順不順）
const path = require('path');
const E = require(path.join(__dirname, '..', 'game', 'engine.js'));
const data = require(path.join(__dirname, '..', 'game', 'data_jobs.js')); require(path.join(__dirname, '..', 'game', 'data_more.js')); require(path.join(__dirname, '..', 'game', 'data_jobs2.js')); require(path.join(__dirname, '..', 'game', 'data_xiuxian.js')); require(path.join(__dirname, '..', 'game', 'data_late.js')); require(path.join(__dirname, '..', 'game', 'data_worldline.js')); // 會連 data.js 一起載入
const eng = E.create(data);

const bad = eng.validate();
console.log('資料：', JSON.stringify(eng.counts), '；自我檢查：', bad.length ? '有 ' + bad.length + ' 個問題' : '通過');
bad.forEach(b => console.log('  ✗ ' + b));
if (bad.length) process.exit(1);

function randAlloc(rand, focus) {
  const a = {}; E.ALLOC.forEach(k => (a[k] = 0));
  let left = E.RULES.points;
  if (focus) { // 模擬「灌三項」的玩家
    const ks = E.ALLOC.slice().sort(() => rand() - 0.5).slice(0, 3);
    ks.forEach(k => { a[k] = E.RULES.cap; left -= E.RULES.cap; });
  }
  while (left > 0) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; left--; } }
  return a;
}
function runLife(seed, print) {
  const rand = E.rng32(seed);
  const alloc = randAlloc(rand, seed % 2 === 1);
  const picks = eng.drawTraits(rand).sort(() => rand() - 0.5).slice(0, E.RULES.pick).map(t => t.id);
  const life = eng.start({ alloc, traits: picks, rand });
  if (print) {
    console.log('分配：' + E.ALLOC.map(k => data.stats[k] + alloc[k]).join(' '));
    life.opening.forEach(l => console.log(l.t === 'origin' ? '【前世】' + l.text : '【詞條】' + l.name + '｜' + l.text));
  }
  let fill = 0, years = 0, choices = 0;
  const show = (r, pad) => {
    for (const l of r.lines) {
      if (l.t === 'blank') fill++;
      if (l.t === 'event' && l.id && l.id[0] === 'f' && l.id[1] === '_') fill++;
      if (print) console.log(String(r.age).padStart(3) + ' 歲  ' + (pad || '') + (l.t === 'job' ? '【轉職】' + l.name : l.t === 'trait' ? '【詞條】' + l.name + '｜' + l.text : l.t === 'death' ? '【死因：' + l.name + '】' + l.text : l.t === 'world' ? '【世界】' + l.text : l.text));
    }
  };
  for (let r = life.next(); r; r = life.next()) {
    years++; show(r);
    while (r.choice) {
      const c = r.choice.options[Math.floor(rand() * r.choice.options.length)];
      if (r.choice.kind === 'event') choices++;
      if (print) console.log('        ' + (r.choice.kind === 'event' ? '▶ 你選了「' : '▶ 選詞條「') + c.name + '」（其他選項：' + r.choice.options.filter(x => x.id !== c.id).map(x => x.name).join('、') + '）');
      r = life.choose(c.id); show(r);
    }
    if (r.ended) break;
  }
  return { life, fill, years, choices };
}

const ai = process.argv.indexOf('--life');
if (ai > 0) { const r = runLife(Number(process.argv[ai + 1]) || 1, true); const s = r.life.summary(); console.log('享年 ' + s.age + '；職業：' + (s.jobs.map(j => data.jobs.find(x => x.id === j).name).join('→') || '平民') + '；總評 ' + s.score); process.exit(0); }

const N = Number(process.argv[2]) || 10000;
const ages = [], dc = {}, kc = {}, jc = {}, oc = {}, evc = {}; let fill = 0, years = 0, blank = 0, jobless = 0, multi = 0, profile = {}, rep = 0, chN = 0; const wc = {};
for (let i = 1; i <= N; i++) {
  const r = runLife(i * 7919), s = r.life.state;
  ages.push(s.age); chN += r.choices; fill += r.fill; years += r.years; blank += s.blank;
  dc[s.death.id] = (dc[s.death.id] || 0) + 1; kc[s.death.kind] = (kc[s.death.kind] || 0) + 1;
  oc[s.origin.id] = (oc[s.origin.id] || 0) + 1;
  if (!s.jobs.size) jobless++; if (s.jobs.size > 1) multi++;
  s.jobs.forEach(j => (jc[j] = (jc[j] || 0) + 1));
  s.evt.forEach(e => (evc[e] = (evc[e] || 0) + 1));
  s.wldh.forEach(w => (wc[w] = (wc[w] || 0) + 1)); rep += s.hi.REP;
  if (i <= 300) profile = eng.finish(profile, r.life);
}
ages.sort((a, b) => a - b);
const pct = n => (n * 100 / N).toFixed(1) + '%', q = p => ages[Math.floor(N * p)];
console.log('\n跑了 ' + N + ' 次人生');
console.log('享年：平均 ' + (ages.reduce((a, b) => a + b, 0) / N).toFixed(1) + '；10% 的人活不過 ' + q(0.1) + '、一半活到 ' + q(0.5) + '、10% 活超過 ' + q(0.9) + '；最短 ' + ages[0] + '、最長 ' + ages[N - 1]);
console.log('死法來源：壽終 ' + pct(kc.nat || 0) + '、意外 ' + pct(kc.acc || 0) + '、事件判定失敗 ' + pct(kc.br || 0) + '、特殊 ' + pct(kc.force || 0));
console.log('職業（當過的比例）：' + [1, 2, 3].map(tr => '\n   第 ' + tr + ' 層：' + data.jobs.filter(j => j.tier === tr).sort((a, b) => (jc[b.id] || 0) - (jc[a.id] || 0)).map(j => j.name + ' ' + (jc[j.id] ? (jc[j.id] * 100 / N).toFixed(jc[j.id] * 100 / N < 1 ? 2 : 1) + '%' : '0')).join('、')).join('') + '\n   一輩子平民 ' + pct(jobless) + '；轉職兩次以上 ' + pct(multi));
console.log('重複的日常事件佔每年的 ' + (fill * 100 / years).toFixed(1) + '%；完全沒事件可抽的年 ' + blank + ' 次');
const dl = data.deaths.map(d => [d.name, dc[d.id] || 0]).sort((a, b) => b[1] - a[1]);
console.log('最常見的死法：' + dl.slice(0, 8).map(x => x[0] + ' ' + pct(x[1])).join('、'));
console.log('最少見的死法：' + dl.slice(-8).map(x => x[0] + ' ' + pct(x[1])).join('、'));
console.log('從沒出現的死法：' + (dl.filter(x => !x[1]).map(x => x[0]).join('、') || '沒有'));
console.log('從沒出現的開場死因：' + (data.origins.filter(o => !oc[o.id]).map(o => o.name).join('、') || '沒有'));
console.log('重大選擇：平均每輩子 ' + (chN / N).toFixed(2) + ' 次');
console.log('世界大事（這輩子遇到的比例）：' + (data.world || []).map(w => w.name + ' ' + pct(wc[w.id] || 0)).join('、') + '；聲望最高值平均 ' + (rep / N).toFixed(1));
const chain = (name, ids) => name + ' ' + ids.map(id => pct(evc[id] || 0)).join('→');
console.log('因果鏈走到每一步的比例：' + [chain('史萊姆', ['sl1', 'sl2', 'sl3', 'sl4', 'sl5', 'sl6']), chain('老婆婆', ['y_granny', 'gr2', 'gr3', 'gr4', 'gr5', 'gr6']), chain('三頭犬', ['g_dog', 'dog2', 'dog3', 'dog4']), chain('家人', ['g_marry', 'g_child', 'fam3', 'fam4', 'fam5']), chain('孩子王（輸）', ['y_bully_lose', 'rv2', 'rv3', 'rv4']), chain('孩子王（贏）', ['y_bully_win', 'bw2', 'bw3'])].join('；'));
const never = []; for (const e of eng.data.events) if (!evc[e.id] && !/^lg_/.test(e.id)) never.push(e.id);   // lg_＝多代傳承，要帶著存檔連續玩才會出現，另外用 tools\legacy_stats.js 檢查
console.log('從沒發生的事件（含分支結果）：' + (never.join('、') || '沒有'));
console.log('連玩 300 次後的圖鑑：死法 ' + profile.deaths.length + '/' + data.deaths.length + '、開場死因 ' + profile.origins.length + '/' + data.origins.length + '、詞條 ' + profile.traits.length + '/' + data.traits.length);
