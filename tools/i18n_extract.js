/* 抽出遊戲裡所有要翻譯的中文：node tools\i18n_extract.js
 * 產生 i18n\src.json（{ 分組: [原文…] }，同一句只列一次、照出現順序）。翻譯存在 i18n\<語言>.json（{ 原文: 譯文 }）。
 * 遊戲內文是「用原文當鑰匙」查字典：資料檔改了字，那一句就會變回沒翻譯（會列在 missing 裡），編號不受影響。 */
'use strict';
const fs = require('fs'), path = require('path');
const G = path.join(__dirname, '..', 'game'), OUT = path.join(__dirname, '..', 'i18n');
const D = require(path.join(G, 'data.js'));
for (const f of ['data_jobs', 'data_more', 'data_jobs2', 'data_xiuxian', 'data_late', 'data_worldline']) require(path.join(G, f + '.js'));
const groups = {}, seen = new Set();
const add = (g, s) => { if (typeof s !== 'string' || !/[一-鿿]/.test(s) || seen.has(s)) return; seen.add(s); (groups[g] = groups[g] || []).push(s); };
const texts = (g, t) => (Array.isArray(t) ? t : [t]).forEach((x) => add(g, x));
// 介面：ui.js 裡 t('…') 包起來的字
const ui = fs.readFileSync(path.join(G, 'ui.js'), 'utf8');
add('ui', '還剩 {0} 點');
for (const m of ui.matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)) { const s = m[1].replace(/\\'/g, "'"); if (!seen.has(s)) { seen.add(s); (groups.ui = groups.ui || []).push(s); } }
Object.values(D.stats).forEach((s) => add('stats', s));
(D.badges || []).forEach((b) => add('stats', b.name));
Object.values(D.vars || {}).forEach((v) => Object.values(v).forEach((s) => add('stats', s)));
D.jobs.forEach((j) => add('jobs', j.name));
(D.world || []).forEach((w) => { add('world', w.name); add('world', w.text); add('world', w.end); });
D.origins.forEach((o) => { add('origins', o.name); add('origins', o.text); });
D.traits.forEach((t) => { add('traits', t.name); add('traits', t.desc); });
D.deaths.forEach((d) => { add('deaths', d.name); add('deaths', d.text); });
(D.quiet || []).forEach((q) => add('quiet', q));
(D.wishes || []).forEach((w) => { add('wishes', w.name); add('wishes', w.desc); (w.say || []).flat().forEach((s) => add('wishes', s)); });
(D.epitaphs || []).forEach((x) => add('wishes', x.t));
function ev(e, g) {
  if (!e || typeof e !== 'object') return;
  texts(g, e.text);
  for (const b of e.branch || []) ev(b[1], g);
  for (const c of e.choose || []) { add(g, c[0]); ev(c[1], g); }
}
const grp = (id) => (/^lt_/.test(id) ? 'ev_late' : /^wl_|prompter|chef/.test(id) ? 'ev_worldline' : /^lg_/.test(id) ? 'ev_legacy' : /^tp_/.test(id) ? 'ev_tropes' : /^xx_/.test(id) || /cultivator/.test(id) ? 'ev_xiuxian' : /^k_/.test(id) ? 'ev_jobs2' : /^m_/.test(id) ? 'ev_more' : /^(j_|cb_)|_e\d+$|_t\d+$/.test(id) ? 'ev_jobs' : 'ev_base');
D.events.forEach((e) => ev(e, grp(e.id)));
fs.writeFileSync(path.join(OUT, 'src.json'), JSON.stringify(groups, null, 1));
const cnt = (a) => a.reduce((n, s) => n + s.length, 0);
let tot = 0, totN = 0;
for (const g in groups) { console.log(g.padEnd(12), String(groups[g].length).padStart(5), '句', String(cnt(groups[g])).padStart(7), '字'); tot += cnt(groups[g]); totN += groups[g].length; }
console.log('合計'.padEnd(10), String(totN).padStart(5), '句', String(tot).padStart(7), '字');
for (const L of ['en', 'ja', 'ko']) { const p = path.join(OUT, L + '.json'); if (!fs.existsSync(p)) continue; const d = JSON.parse(fs.readFileSync(p, 'utf8')); const miss = [...seen].filter((s) => !d[s]); console.log(L, '已翻', seen.size - miss.length, '／', seen.size, '；多餘（原文已改掉）', Object.keys(d).filter((k) => !seen.has(k)).length); }
