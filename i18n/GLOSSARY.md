# 翻譯詞彙表和規則（英／日／韓）

## 怎麼做
- 原文清單：`node tools\i18n_extract.js` → `i18n\src.json`（分組）。翻譯寫在 `i18n\parts\NN_名稱.json`，格式 `{ "原文": ["英", "日", "韓"] }`，一批一個檔。
- `node tools\i18n_build.js` 合併並檢查（原文對不上、漏翻、{0}／{home} 這類記號不一致都會列出來）→ `python -I -X utf8 tools\i18n_zhs.py`（簡體自動轉）→ `node tools\build_standalone.js` 產生可以直接玩的 `dist\`。
- 遊戲是「用原文當鑰匙」查字典：資料檔改了一個字，那句就變回沒翻譯，要跟著改 parts 裡的鑰匙。
- 建議順序（依分組）：traits → deaths → ev_base → ev_jobs → ev_more → ev_jobs2 → ev_xiuxian。

## 語氣
- 原文是日式異世界輕小說的冷面幽默：短句、第二句才是笑點。譯文要保留「先鋪陳、再一句冷冷的收尾」，不要加驚嘆號、不要解釋笑點。
- 英文用 you、過去式或現在式跟原文一致；日文用「あなた」開頭只在必要時、常體（だ・である）；韓文用 평서체（-다）。

## 固定譯名
| 原文 | 英 | 日 | 韓 |
|---|---|---|---|
| 詞條 | trait | 特性 | 특성 |
| 轉生 | reincarnation | 転生 | 환생 |
| 轉職 | new job / change jobs | 転職 | 전직 |
| 女神 | the goddess | 女神 | 여신 |
| 勇者／魔王／魔王軍 | the Hero／the Demon Lord／the Demon Lord's army | 勇者／魔王／魔王軍 | 용사／마왕／마왕군 |
| 公會 | guild | ギルド | 길드 |
| 地下城 | dungeon | ダンジョン | 던전 |
| 史萊姆／寶箱怪／哥布林 | slime／mimic／goblin | スライム／ミミック／ゴブリン | 슬라임／미믹／고블린 |
| 神殿／神官 | temple／priest | 神殿／神官 | 신전／신관 |
| 灰咳病 | the Grey Cough | 灰咳病 | 잿빛 기침병 |
| 王都 | the capital | 王都 | 왕도 |
| 宗門／長老／掌門 | sect／elder／sect master | 宗門／長老／宗主 | 종문／장로／장문인 |
| 靈石／丹藥／飛劍／心魔／天劫／飛升 | spirit stone／pill／flying sword／inner demon／heavenly tribulation／ascension | 霊石／丹薬／飛剣／心魔／天劫／飛昇 | 영석／단약／비검／심마／천겁／비승 |
| 屬性、職業、境界 | 見 parts\01_core.json | | |

## {home} {all} {chief} {town} 的規則（會依出生地換成村或城）
- 英：the village／the city、the whole village／the whole street、the village chief／the ward chief、the village／the neighborhood。**不要放在句首**（沒辦法自動大寫）。
- 日：村／街、村じゅうの人／通りじゅうの人、村長／町内会長、村／この界隈。
- 韓：마을／도시、온 마을 사람들／온 거리 사람들、촌장／동장、마을／이 동네。**{home}、{town} 後面只接 에／에서／의／도**（兩個詞的收尾音不同，이/가、을/를 會錯）；{all}、{chief} 收尾音一致可以接 이／은／을。
| 小史（史萊姆的名字） | Slimy | スラちゃん | 슬라 |
| 三頭犬 | the three-headed dog | 三つ首の犬 | 머리 셋 달린 개 |
| 神／祂 | 英文用 they（命運女神用 she） | 神／神様 | 신 |
| 神識／真氣／經脈 | divine sense／qi／meridians | 神識／真気／経脈 | 신식／진기／경맥 |

