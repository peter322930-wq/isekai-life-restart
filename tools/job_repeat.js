// 職業重複率量測（2027-01-01）：很多玩家各連續玩 L 輩子，看第一份職業跟上一輩子／前幾輩子重複的比例。
// 用法：node tools\job_repeat.js [玩家數=60] [輩子數=10] [資料夾=game] [種子=1] [dump]
const path = require('path'), G = path.resolve(process.argv[4] || path.join(__dirname, '..', 'game'));
const E = require(path.join(G, 'engine.js')), data = require(path.join(G, 'data_jobs.js'));
for (const f of ['data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(G, f + '.js'));
const eng = E.create(data), bad = eng.validate(); if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
if (process.argv[6] === 'dump') { console.log(JSON.stringify(E.RULES)); for (const e of data.events) if (e.job) console.log(e.job, data.jobs.find(j => j.id === e.job).name, 't' + (data.jobs.find(j => j.id === e.job).tier || 1), e.id, 'age', e.age, 'w', e.w || 1, 'prio', e.prio || 0, 'req', JSON.stringify(e.req || {}), e.side ? 'side' : '', e.fuse ? 'fuse' : '', e.free ? 'free' : '', e.if || ''); process.exit(); }
const P = Number(process.argv[2]) || 60, L = Number(process.argv[3]) || 10, S = Number(process.argv[5]) || 1;
// 加點方式：rnd＝完全隨機（按「交給命運」）；fix＝每輩子都用同一套加點（很多玩家的習慣）
for (const mode of ['rnd', 'fix']) {
  const KIN = [['scholar', 'biologist', 'delver', 'appraiser', 'alchemist'], ['warrior', 'swordsman'], ['mage', 'summoner', 'astrologer'], ['banker', 'auctioneer', 'clerk']], kin = (a, b) => a === b || KIN.some(k => k.includes(a) && k.includes(b));
  let kin1 = 0, n = 0, same1 = 0, hit1 = 0, any1 = 0, hist3 = 0, n3 = 0, none = 0, lives = 0, age = 0, uniq = 0, streak = 0; const first = {}, jn = [0, 0, 0, 0, 0];
  for (let p = 0; p < P; p++) {
    const rand = E.rng32(S * 100000 + p);
    const mk = () => { const a = {}; E.ALLOC.forEach(k => (a[k] = 0)); for (let m = E.RULES.points; m > 0;) { const k = E.ALLOC[Math.floor(rand() * E.ALLOC.length)]; if (a[k] < E.RULES.cap) { a[k]++; m--; } } return a; };
    const fixed = mk(); let prof = {}; const H = [], seen = new Set();
    for (let i = 0; i < L; i++) {
      const life = eng.start({ alloc: mode === 'fix' ? fixed : mk(), traits: eng.drawTraits(rand).sort(() => rand() - 0.5).slice(0, E.RULES.pick).map(t => t.id), rand, profile: prof });
      for (let g = 0; !life.state.ended && g < 500; g++) { const r = life.next(); while (r && life.state.pending) { const o = life.state.pending.options; life.choose(o[Math.floor(rand() * o.length)].id); } }
      const js = Array.from(life.state.jobs), f = js[0] || null; lives++; age += life.state.age; jn[Math.min(4, js.length)]++;
      if (!f) none++; else first[f] = (first[f] || 0) + 1;
      js.forEach(j => seen.add(j));
      const pv = H[H.length - 1];
      if (pv && pv.length && f) { n++; if (pv[0] === f) same1++; if (kin(pv[0], f)) kin1++; if (pv.includes(f)) hit1++; if (js.some(j => pv.includes(j))) any1++; }
      if (H.length >= 3 && f) { n3++; if (H.slice(-3).some(x => x.includes(f))) hist3++; }
      H.push(js); prof = eng.finish(prof, life);
    }
    uniq += seen.size;
  }
  const pc = (a, b) => (a / b * 100).toFixed(1) + '%';
  console.log(`[${mode}] ${lives} 輩子 享年 ${(age / lives).toFixed(1)}｜第一份職業跟上一輩子第一份一樣 ${pc(same1, n)}｜第一份跟上一輩子第一份同類型 ${pc(kin1, n)}｜上一輩子當過 ${pc(hit1, n)}｜整輩子有任何一份跟上一輩子重複 ${pc(any1, n)}｜前三輩子當過 ${pc(hist3, n3)}｜一輩子平民 ${pc(none, lives)}｜${L} 輩子當過幾種 ${(uniq / P).toFixed(1)}｜轉職次數 0/1/2/3/4+ ${jn.map(x => pc(x, lives)).join(' ')}`);
  console.log('   ' + Object.entries(first).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + pc(v, lives)).join('、'));
}