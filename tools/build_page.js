/* 產生創意廣場上線用的頁面：node tools\build_page.js <輸出資料夾>（必填，例如 wujie-site\ideas\works\isekai）
 * 樣式取自本機原型 game\index.html（只有一份樣式要維護），外框套創意廣場標準頁（語言選單、工具列、意見回饋、分享）。
 * 遊戲本體目前只有中文：#app 和選擇卡都標 translate="no"，多語字典只翻外框那幾句。 */
'use strict';
const fs = require('fs'), path = require('path');
const out = process.argv[2];
if (!out) { console.error('用法：node tools\\build_page.js <輸出資料夾>'); process.exit(1); }
const V = 33;                  // 遊戲 JS 的版本：改了 engine／data／ui 就加一
const I18N_V = 78, BAR_V = 19, SHARE_V = 7;   // 跟其他作品頁用同一個版本
const game = path.join(__dirname, '..', 'game');
const proto = fs.readFileSync(path.join(game, 'index.html'), 'utf8');
let css = proto.slice(proto.indexOf('<style>') + 7, proto.indexOf('</style>')).trim();
// 工具列（bar.js）會讀 --ink／--line／--surface 當深色主題的顏色，跟這裡的羊皮紙配色撞名，所以改名
css = css.replace(/--ink\b/g, '--txt').replace(/--line\b/g, '--rule');
// 按鈕、滑桿的樣式只套在遊戲裡，不要影響工具列和分享列的按鈕
css = css.replace(/(^|[,}]\s*)(button|input)(?=[.:\[ {])/gm, '$1:where(#app,.veil) $2');
css += `
/* ---- 創意廣場外框（深色桌面上放一本羊皮紙書） ---- */
html, body { background: #0f0c09; color: #e9e4dc; }
body { display: block; min-height: 0; }
#app { margin: 0 auto; flex: none; min-height: calc(100dvh - 52px); color: var(--txt); }
.veil { color: var(--txt); }
.hd { max-width: 560px; margin: 0 auto; padding: 10px 16px 8px; min-height: 52px; }
.hd::after { content: ""; display: block; clear: both; }
.hd-tag { font-family: var(--sans); font-size: 14px; color: #8f8a84; line-height: 34px; }
.hd-tag a { color: #c79743; font-weight: 600; text-decoration: none; }
.hd-tag a:first-child::before { content: ""; display: inline-block; width: 27px; height: 25px; margin-right: 7px; vertical-align: -6px; background: url(/intro/ideas/icon/mark.svg) center/contain no-repeat; }
.hd-note { clear: both; font-size: 13px; color: #b9b2a8; padding-bottom: 6px; }
footer { width: auto; max-width: 560px; margin: 40px auto 0; padding: 20px 16px 32px; font-size: 13px; line-height: 1.7; color: #8f8a84; text-align: left; background: none; border: 0; border-top: 1px solid #2a2520; }
footer a { color: #c79743; }
/* 右下角工具列在的時候，底部的按鈕和選擇卡往上讓 */
body:has(.wjbar) .screen:not(.play) { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
body:has(.wjbar) .ctrl { padding-bottom: calc(60px + env(safe-area-inset-bottom)); }
body:has(.wjbar) .sheet { padding-bottom: calc(66px + env(safe-area-inset-bottom)); }
`;
const title = '異世界人生重開模擬器', desc = '分配 100 點天生資質、抽三個詞條，然後看你在異世界怎麼過完這一生，或者怎麼死掉。35 種職業、191 種死法，每次重開都不一樣。',
  short = '分配資質、抽詞條，看你在異世界怎麼過完這一生，或者怎麼死掉。35 種職業、191 種死法。';
const html = `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<script>if(location.hostname==="wujiegames.com"&&location.pathname.indexOf("/intro/ideas/works/isekai")===0)location.replace("/isekai/"+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}｜無界創意工作室</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0f0c09">
<link rel="canonical" href="https://wujiegames.com/isekai/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="無界創意工作室">
<meta property="og:locale" content="zh_TW">
<meta property="og:url" content="https://wujiegames.com/isekai/">
<meta property="og:title" content="${title}｜無界創意工作室">
<meta property="og:description" content="${short}">
<meta property="og:image" content="https://wujiegames.com/intro/ideas/og/isekai.jpg?v=20261230">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="異世界人生進行到 14 歲：上面是各項能力數值，下面是每一年發生的事">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}｜無界創意工作室">
<meta name="twitter:description" content="${short}">
<meta name="twitter:image" content="https://wujiegames.com/intro/ideas/og/isekai.jpg?v=20261230">
<meta name="twitter:image:alt" content="異世界人生進行到 14 歲：上面是各項能力數值，下面是每一年發生的事">
<script src="/intro/ideas/i18n.js?v=${I18N_V}" data-pack="isekai"></script>
<link rel="icon" href="/intro/ideas/icon/favicon-32.png?v=2" sizes="32x32" type="image/png"><link rel="icon" href="/intro/ideas/icon/favicon-192.png?v=2" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/intro/ideas/icon/apple-touch-icon.png?v=2">
<style>
${css}
</style>
</head>
<body data-share-name="${title}">
<header class="hd"><div data-langbox></div>
  <div class="hd-tag"><a href="/intro/ideas/">無界創意工作室</a> · <a href="/games/">小遊戲</a></div>
  <p class="hd-note" id="zhonly" hidden>遊戲內文還在翻譯中，還沒翻好的部分會先顯示繁體中文。</p>
</header>


<main id="app" translate="no"></main>

<footer>這個小遊戲全部在你的瀏覽器裡跑，紀錄只存在你自己的裝置上，不會上傳。<p>遊戲架構參考 <a href="https://github.com/VickScarlet/remake" target="_blank" rel="noopener">VickScarlet/remake</a>（MIT）；事件、死法、詞條都是自己寫的。</p><p><a href="/intro/ideas/">← 回無界創意工作室</a></p></footer>

<script src="engine.js?v=${V}"></script>
<script src="data.js?v=${V}"></script>
<script src="data_jobs.js?v=${V}"></script>
<script src="data_more.js?v=${V}"></script>
<script src="data_jobs2.js?v=${V}"></script>
<script src="data_xiuxian.js?v=${V}"></script>
<script src="data_late.js?v=${V}"></script>
<script src="data_worldline.js?v=${V}"></script>
<script>if (window.WJ_LANG && WJ_LANG !== "zh-Hant") document.write('<script src="lang.' + WJ_LANG + '.js?v=${V}"><\\/script>');</script>
<script>if (window.WJ_LANG && WJ_LANG !== "zh-Hant" && !(window.IsekaiLangPct >= 100)) document.getElementById("zhonly").hidden = false;</script>
<script src="/intro/ideas/lib/wj-base.js?v=1"></script>
<script src="ui.js?v=${V}"></script>
<script src="/intro/ideas/share.js?v=${SHARE_V}" defer></script>
<script src="/intro/ideas/works/bar.js?v=${BAR_V}" data-id="isekai"></script>
</body>
</html>
`;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
for (const f of ['engine.js', 'data.js', 'data_jobs.js', 'data_more.js', 'data_jobs2.js', 'data_xiuxian.js', 'data_late.js', 'data_worldline.js', 'ui.js']) fs.copyFileSync(path.join(game, f), path.join(out, f));
// 語言包：i18n\<語言>.json → lang.<語言>.js（window.IsekaiLang＝{原文: 譯文}；IsekaiLangPct＝翻了百分之幾，不到 100 頁首會提示）
const I18N = path.join(__dirname, '..', 'i18n'), src = Object.values(JSON.parse(fs.readFileSync(path.join(I18N, 'src.json'), 'utf8'))).flat();
const total = src.reduce((n, s) => n + s.length, 0), pcts = [];
for (const L of ['zh-Hans', 'en', 'ja', 'ko']) {
  const p = path.join(I18N, L + '.json'), d = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
  const pct = L === 'zh-Hans' ? 100 : Math.floor(src.filter((s) => d[s]).reduce((n, s) => n + s.length, 0) / total * 100);
  fs.writeFileSync(path.join(out, 'lang.' + L + '.js'), 'window.IsekaiLang=' + JSON.stringify(d) + ';window.IsekaiLangPct=' + pct + ';');
  pcts.push(L + ' ' + pct + '%');
}
console.log('已產生', out, '（index.html＋7 個 JS＋4 個語言包，版本 v' + V + '；翻譯進度 ' + pcts.join('、') + '）');
