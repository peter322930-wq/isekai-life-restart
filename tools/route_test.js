// 檢查「一萬次亂玩也遇不到」的稀有路線是不是真的走得到：直接把數值設到門檻，看轉職事件會不會發生。
// 用法：node tools\route_test.js
const path = require('path');
const E = require(path.join(__dirname, '..', 'game', 'engine.js'));
const data = require(path.join(__dirname, '..', 'game', 'data_jobs.js')); require(path.join(__dirname, '..', 'game', 'data_more.js')); require(path.join(__dirname, '..', 'game', 'data_jobs2.js')); require(path.join(__dirname, '..', 'game', 'data_xiuxian.js')); require(path.join(__dirname, '..', 'game', 'data_late.js')); require(path.join(__dirname, '..', 'game', 'data_worldline.js'));
const eng = E.create(data);

function tryRoute(name, want, setup, tries, myAlloc) {
  let hit = 0, ages = [];
  for (let i = 1; i <= (tries || 300); i++) {
    const rand = E.rng32(i * 104729), alloc = {}; E.ALLOC.forEach(k => (alloc[k] = 9)); alloc.POT = 10;
    const life = eng.start({ alloc: myAlloc || alloc, traits: [], rand }), s = life.state;
    let armed = false;
    for (let r = life.next(); r; r = life.next()) {
      if (!armed && s.age >= 18) { setup(s); armed = true; }
      while (r.choice) r = life.choose(r.choice.options[Math.floor(rand() * r.choice.options.length)].id);
      if (r.ended) break;
    }
    if (want.every(j => s.jobs.has(j))) { hit++; ages.push(s.age); }
  }
  console.log((hit ? '✓' : '✗') + ' ' + name + '：' + hit + '/' + (tries || 300) + ' 次走到' + (hit ? '（平均享年 ' + Math.round(ages.reduce((a, b) => a + b, 0) / hit) + '）' : ''));
  return hit > 0;
}
const set = (o, jobs) => s => { Object.assign(s.v, o); (jobs || []).forEach(j => s.jobs.add(j)); };
let ok = true;
ok = tryRoute('神明代理人', ['apostle'], set({ FTH: 45 })) && ok;
ok = tryRoute('神明代理人→天使', ['apostle', 'angel'], set({ FTH: 70, KRM: 40 })) && ok;
ok = tryRoute('神明代理人→天使→神明', ['apostle', 'god'], set({ FTH: 90, KRM: 40, REP: 60 })) && ok;
ok = tryRoute('惡魔', ['demon'], set({ KRM: -60 })) && ok;
ok = tryRoute('魔王', ['demonlord'], set({ KRM: -40, MAG: 22 })) && ok;
ok = tryRoute('勇者', ['hero'], set({ REP: 40, KRM: 30, STR: 20 })) && ok;
ok = tryRoute('超越者（潛能、幸運、健康各 30，其他幾乎不點）', ['transcendent'], () => {}, 300, { POT: 30, LUK: 30, HLT: 30, MAG: 2, STR: 2, INT: 1, MNY: 1, CHR: 1, AGI: 1, CRE: 1, WIL: 1 }) && ok;
ok = tryRoute('聖騎士', ['paladin'], set({ FTH: 30, KRM: 20, POT: 30 }, ['warrior'])) && ok;
ok = tryRoute('魔劍士', ['spellblade'], set({ POT: 30 }, ['warrior', 'mage'])) && ok;
ok = tryRoute('命運竊取者', ['fatethief'], set({ POT: 30 }, ['astrologer', 'thief'])) && ok;
ok = tryRoute('生命學者', ['lifescholar'], set({ POT: 30 }, ['healer', 'alchemist'])) && ok;
ok = tryRoute('虛空行者', ['voidwalker'], set({ POT: 30 }, ['mage', 'thief'])) && ok;
ok = tryRoute('龍騎士', ['dragoon'], set({ STR: 20, LUK: 14, POT: 30 }, ['swordsman'])) && ok;
console.log(ok ? '全部走得到' : '有路線走不到，要查');
process.exit(ok ? 0 : 1);
