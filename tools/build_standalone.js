/* 產生不靠網站外框、直接打開就能玩的五語版：node tools/build_standalone.js [輸出資料夾=dist]
 * 跟 build_page.js 的差別：不載創意廣場的 i18n.js／工具列／分享，語言用網址 ?lang=en|ja|ko|zh-Hans 或瀏覽器語言決定。 */
'use strict';
const fs = require('fs'), path = require('path');
const out = path.resolve(process.argv[2] || path.join(__dirname, '..', 'dist'));
const game = path.join(__dirname, '..', 'game'), I18N = path.join(__dirname, '..', 'i18n');
const LANGS = ['zh-Hans', 'en', 'ja', 'ko'];
const loader = `<script>(function () {
  var L = ${JSON.stringify(LANGS)}, m = location.search.match(/[?&]lang=([\\w-]+)/), q = m ? m[1] : '';
  if (!m) { var n = (navigator.language || '').toLowerCase(); q = n.indexOf('zh') === 0 ? (/(tw|hk|mo|hant)/.test(n) ? '' : 'zh-Hans') : n.slice(0, 2); }
  if (L.indexOf(q) >= 0) { window.WJ_LANG = q; document.documentElement.lang = q; document.write('<script src="lang.' + q + '.js"><\\/script>'); }
})();</script>
`;
const links = '<p>語言 Language：<a href="?lang=zh-Hant">繁體中文</a> · <a href="?lang=zh-Hans">简体中文</a> · <a href="?lang=en">English</a> · <a href="?lang=ja">日本語</a> · <a href="?lang=ko">한국어</a></p>';
let html = fs.readFileSync(path.join(game, 'index.html'), 'utf8');
if (!html.includes('<script src="ui.js"></script>') || !html.includes('</footer>')) { console.error('game/index.html 的結構變了，找不到 ui.js 或 footer'); process.exit(1); }
html = html.replace('<script src="ui.js"></script>', loader + '<script src="ui.js"></script>').replace('</footer>', links + '</footer>');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
const files = fs.readdirSync(game).filter((f) => f.endsWith('.js'));
for (const f of files) fs.copyFileSync(path.join(game, f), path.join(out, f));
const src = Object.values(JSON.parse(fs.readFileSync(path.join(I18N, 'src.json'), 'utf8'))).flat();
for (const L of LANGS) {
  const d = JSON.parse(fs.readFileSync(path.join(I18N, L + '.json'), 'utf8'));
  // 頁首的「還沒翻完」提示只在網站版有，這裡只要字典
  fs.writeFileSync(path.join(out, 'lang.' + L + '.js'), 'window.IsekaiLang=' + JSON.stringify(d) + ';');
}
console.log('已產生', out, '（index.html＋' + files.length + ' 個 JS＋' + LANGS.length + ' 個語言包；原文 ' + src.length + ' 句）');
