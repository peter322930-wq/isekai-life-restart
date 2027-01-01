# 異世界人生重開模擬器（isekai-life-restart）

線上版：[wujiegames.com/isekai](https://wujiegames.com/isekai/)

分配 100 點天生資質、抽三個詞條，然後看你在異世界怎麼過完這一生，或者怎麼死掉。
35 種職業、一百多種死法，每次重開都不一樣。

2021 年有一款「人生重開模擬器」紅到不行，大家在群組裡一直貼自己的人生。
我很喜歡那種一年一行字、看自己莫名其妙死掉的感覺，就想說來做一個異世界版的。

我不會寫程式，這個遊戲是用 vibe coding 做的（我講要什麼、AI 寫，我自己玩、自己改方向）。
事件、死法、詞條都是我們自己寫的，架構參考了原版的開源專案（下面有寫）。

開源出來主要是比較好維護，也歡迎拿去改著玩。

## 怎麼玩（本機）

最簡單：直接用瀏覽器打開 `game/index.html`，就是繁體中文版。

想要五種語言（繁中、簡中、英文、日文、韓文）：

```
node tools/build_standalone.js
```

會產生 `dist/`，打開 `dist/index.html`。網址後面加 `?lang=en`、`?lang=ja`、`?lang=ko`、`?lang=zh-Hans` 可以切語言，沒加就照瀏覽器語言。

不用裝任何套件，Node 18 以上就可以。紀錄只存在你自己的瀏覽器（localStorage），不會上傳。

## 資料夾

```
game/            遊戲本體（純 HTML／CSS／JavaScript，沒有框架）
  engine.js      年齡迴圈、條件判斷、事件分支、詞條
  data*.js       事件、死法、詞條、職業、世界線（文字都在這裡）
  ui.js          畫面
i18n/            翻譯字典（用原文當鑰匙）
  parts/         一批一批的人工翻譯，格式 { "原文": ["英", "日", "韓"] }
  GLOSSARY.md    固定譯名和語氣規則
tools/
  build_standalone.js  產生五語版 dist/
  build_page.js        我們網站用的版本（會載網站的工具列和分享，本機用不到）
  sim.js               自動跑很多次人生，看數值平不平衡
  i18n_*.js / .py      抽原文、合併翻譯、轉簡體
  *_stats.js           各種統計（職業、死因、節奏…）
  family_time_check.js 檢查結婚、小孩相關事件的時間對不對
  job_repeat.js        量連續幾輩子職業重複的比例
```

## 改文字或加事件

1. 改 `game/data*.js`
2. `node tools/sim.js` 跑一萬次看有沒有壞掉，`node tools/sim.js --life 123` 看一整段人生讀起來順不順
3. 有改到句子的話，翻譯要跟著補（字典是用原文當鑰匙，原文改一個字那句就會變回沒翻譯）：`node tools/i18n_build.js` 會列出漏翻的
4. 簡體用 `python tools/i18n_zhs.py` 自動轉（要先 `pip install opencc-python-reimplemented`）

## 授權

PolyForm Noncommercial 1.0.0，不可商用。個人、學習、非營利的改作都可以，要保留上面那行 Required Notice。

遊戲架構參考 [VickScarlet/remake](https://github.com/VickScarlet/remake)（人生重開模擬器，MIT，Copyright (c) 2021-2026 神戸小鳥、神户小德）：年齡迴圈、條件式、事件分支、詞條這套做法。程式碼和文字都是重寫的，沒有直接複製。

---

## English

Isekai Life Restart Simulator. Spend 100 points on your starting stats, pick three traits, then watch your life in another world play out one year at a time. Or watch how you die. 35 jobs, 100+ ways to die.

It's inspired by the Chinese "Life Restart Simulator" that went super viral in 2021. I don't code, this was vibe coded. The game structure follows [VickScarlet/remake](https://github.com/VickScarlet/remake) (MIT), but all the events, deaths and traits are our own writing.

Play: open `game/index.html` (Traditional Chinese), or run `node tools/build_standalone.js` and open `dist/index.html?lang=en` (also `ja`, `ko`, `zh-Hans`).

License: PolyForm Noncommercial 1.0.0. No commercial use.
