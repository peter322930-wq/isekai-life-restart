const E = require('../game/engine.js'), D = require('../game/data.js'); require('../game/data_jobs.js'); require('../game/data_more.js'); require('../game/data_jobs2.js'); require('../game/data_xiuxian.js'); require('../game/data_late.js'); require('../game/data_worldline.js');
const eng = E.create(D), N = +process.argv[2] || 1500;
const NOREC = process.argv.includes('--norecent'); let profile = {}, prevSet = null, ovN = 0, ovD = 0; const cnt = {}, text = {}; let lines = 0, dupInLife = 0, quiet = 0, years = 0, lifeLens = [];
let seed = 1; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
for (let i = 0; i < N; i++) {
  const tr = eng.drawTraits(rnd).slice(0, 3).map(t => t.id || t);
  const alloc = {}; let left = E.RULES.points; E.ALLOC.forEach(k => alloc[k] = 0);
  while (left > 0) { const k = E.ALLOC[Math.floor(rnd() * E.ALLOC.length)]; if (alloc[k] < E.RULES.cap) { alloc[k]++; left--; } }
  if (NOREC) delete profile.recent; const life = eng.start({ alloc, traits: tr, profile, rand: rnd }); const seen = {};
  let r, guard = 0;
  do { r = life.next(); while (r.choice) r = life.choose(r.choice.options[Math.floor(rnd() * r.choice.options.length)].id);
    years++; (r.lines || []).forEach(l => { if (l.t === 'blank') quiet++; if (l.t !== 'event' && l.t !== 'blank') return; lines++; const id = l.id || l.text; cnt[id] = (cnt[id] || 0) + 1; text[id] = l.text; if (seen[id]) dupInLife++; seen[id] = 1; });
  } while (!r.ended && ++guard < 400);
  const ids = Object.keys(seen).filter(x => !/[#@]/.test(x)); if (prevSet) { ovN += ids.filter(x => prevSet.has(x)).length; ovD += ids.length; } prevSet = new Set(ids); profile = eng.finish(profile, life);
  lifeLens.push(Object.keys(seen).length);
}
const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
console.log('每輩子事件行', (lines / N).toFixed(1), '同一輩子內重複', (dupInLife / N).toFixed(2), '平淡年', (quiet / N).toFixed(1), '不同事件總數', top.length);
let acc = 0; const half = top.findIndex(x => (acc += x[1]) > lines / 2) + 1; console.log('跟上一輩子重複的事件比例', (ovN / ovD * 100).toFixed(0) + '%'); console.log('前', half, '個事件就佔了一半的行數');
top.slice(0, +process.argv[3] || 28).forEach(x => console.log((x[1] / N).toFixed(2), x[0], '|', String(text[x[0]]).slice(0, 34)));
