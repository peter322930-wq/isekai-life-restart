/* 合併翻譯：node tools\i18n_build.js
 * 讀 i18n\parts\*.json（{ 原文: [英, 日, 韓] }，Claude 親自翻的，一批一個檔）→ i18n\en.json／ja.json／ko.json（{ 原文: 譯文 }），並報告每種語言翻了多少。
 * 簡體中文另外用 python -I -X utf8 tools\i18n_zhs.py 從原文自動轉（OpenCC，跟創意廣場其他頁一樣）。 */
'use strict';
const fs = require('fs'), path = require('path');
const I = path.join(__dirname, '..', 'i18n'), LANGS = ['en', 'ja', 'ko'];
require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'i18n_extract.js')], { stdio: 'ignore' });
const src = JSON.parse(fs.readFileSync(path.join(I, 'src.json'), 'utf8')), all = Object.values(src).flat(), set = new Set(all);
const out = { en: {}, ja: {}, ko: {} }, bad = [];
for (const f of fs.readdirSync(path.join(I, 'parts')).filter((x) => x.endsWith('.json')).sort()) {
  const part = JSON.parse(fs.readFileSync(path.join(I, 'parts', f), 'utf8'));
  for (const k in part) {
    if (!set.has(k)) { bad.push(f + '：原文對不上（資料檔可能改過字）→ ' + k.slice(0, 30)); continue; }
    LANGS.forEach((L, i) => {
      const v = part[k][i]; if (!v) { bad.push(f + '：' + L + ' 沒翻 → ' + k.slice(0, 30)); return; }
      const ph = (s) => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join();   // {0}、{home} 這些代換記號的種類要一樣（同一個出現幾次不管，譯文可能改用代名詞）
      if (ph(k) !== ph(v)) bad.push(f + '：' + L + ' 代換記號不一樣 → ' + k.slice(0, 30) + ' ⇒ ' + v.slice(0, 40));
      out[L][k] = v;
    });
  }
}
for (const L of LANGS) fs.writeFileSync(path.join(I, L + '.json'), JSON.stringify(out[L], null, 0));
const chars = (list) => list.reduce((n, s) => n + s.length, 0);
for (const g in src) { const done = src[g].filter((s) => out.en[s]); console.log(g.padEnd(11), String(done.length).padStart(4), '/', String(src[g].length).padStart(4), '句'); }
const done = all.filter((s) => out.en[s]);
console.log('已翻', done.length, '/', all.length, '句；以字數算', Math.round(chars(done) / chars(all) * 100) + '%');
if (bad.length) { console.log('有問題 ' + bad.length + ' 個：\n  ' + bad.slice(0, 30).join('\n  ')); process.exitCode = 1; }
