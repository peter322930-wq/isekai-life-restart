/* 異世界人生重開模擬器｜資料第九批（12-25）：世界線與八大系列（點子來自主人轉來的 GPT 清單，文字由 Claude 重寫）
 * 主人：「沒和原本重複的都加，職業那些也是；這遊戲不太需要管平衡，做來大家好玩的」。
 * 內容：提示詞術士（生成式AI解鎖的新職業）＋水晶紀元；八個新的世界大事（文明革命、神明罷工、宇宙異常）；
 * 社會亂象、哲學思想實驗、宇宙異常、神明、生態演化、溫馨、細思極恐各系列事件。
 * 要在 data_late.js 之後載入。只能往後加、不要改編號（存檔記編號）。 */
(function (root) {
  'use strict';
  const D = typeof module === 'object' && module.exports ? require('./data.js') : root.IsekaiData;

  // ---------- 新職業：提示詞術士（生成式AI問世後才轉得到） ----------
  D.jobs.push({ id: 'prompter', name: '提示詞術士', tier: 2 });
  [
    ['禮貌咒語', '每句話開頭都加「請」。智力 +2、容顏 +1', { INT: 2, CHR: 1 }, 0],
    ['一次說清楚', '把問題寫成三頁。智力 +3', { INT: 3 }, 0],
    ['懂得懷疑', '水晶說的每句話都先查證。意志 +3', { WIL: 3 }, 1],
    ['開課天賦', '什麼都能包裝成課程。財富 +4、善惡 -3', { MNY: 4, KRM: -3 }, 1],
    ['跟水晶吵架', '吵贏過一次。創造力 +3、精神狀態 -3', { CRE: 3, SAN: -3 }, 2],
  ].forEach((t, i) => D.traits.push({ id: 'prompter_t' + i, pool: 'prompter', name: t[0], desc: t[1], eff: t[2], grade: t[3] }));

  // ---------- 新職業：料理大師（讀《廚神秘笈》才會當上） ----------
  D.jobs.push({ id: 'chef', name: '料理大師', tier: 2 });
  [
    ['絕對味覺', '吃一口就知道放了什麼。創造力 +2、健康 +1', { CRE: 2, HLT: 1 }, 0],
    ['火候掌控', '連魔物都能煮得剛剛好。力量 +2、魔力 +1', { STR: 2, MAG: 1 }, 0],
    ['媽媽的味道', '每道菜都讓人想家。善惡 +4、精神狀態 +3', { KRM: 4, SAN: 3 }, 1],
    ['料理系統滿級', '系統面板只剩一個按鈕：「開飯」。創造力 +5', { CRE: 5 }, 2],
  ].forEach((t, i) => D.traits.push({ id: 'chef_t' + i, pool: 'chef', name: t[0], desc: t[1], eff: t[2], grade: t[3] }));

  // ---------- 世界大事 ----------
  D.world.push(
    { id: 'crystal_era', name: '水晶紀元', dur: [30, 60], text: '王國宣布進入「水晶紀元」。所有文件、法律和情書，從此都由水晶撰寫，再由另一顆水晶閱讀。', eff: { INT: 1 }, end: '水晶紀元結束了。原因是最後一個會自己寫字的人，寫了一本書叫《我們到底在幹嘛》。' },
    { id: 'steam', name: '魔力蒸汽機革命', start: [12, 70], dur: [6, 10], chance: 0.3, text: '一位鐵匠發明了魔力蒸汽機：只要燒煤，就能放出跟大魔導師一樣強的火球。全國的魔法師一夜之間面臨失業。', eff: { MNY: 1 }, end: '蒸汽機普及了。魔法師們轉行去當「蒸汽機的祈福師」，因為機器偶爾會爆炸。' },
    { id: 'immortal', name: '永生技術', start: [20, 80], dur: [10, 20], chance: 0.25, text: '王立研究院宣布：永生技術完成了，但很貴。貴族們排隊接受手術，從此不再死亡。', eff: { SAN: -1 }, end: '永生技術被廢止了。理由是貴族們活太久，已經沒有人記得當初為什麼要讓他們永生。' },
    { id: 'memory', name: '記憶交易所', start: [14, 70], dur: [6, 12], chance: 0.25, text: '王都開了一間「記憶交易所」。人們可以把自己的記憶裝進瓶子出售，童年的回憶特別值錢。', end: '記憶交易所倒閉了。老闆把最後一瓶記憶喝掉，忘了自己開過交易所。' },
    { id: 'telepathy', name: '思想通訊網', start: [16, 70], dur: [4, 8], chance: 0.22, text: '一種新的魔法讓全國人民能直接讀取彼此的想法。第一個月，王國離婚率創下歷史新高。', eff: { SAN: -3 }, end: '思想通訊網關閉了。全國投票的結果是：大家寧可不知道。' },
    { id: 'stars', name: '星際文明降臨', start: [10, 80], dur: [5, 10], chance: 0.2, text: '一支外星艦隊停在王國上空。他們調查了三個月，宣布把傳說中的巨龍列為「未受保護的瀕危物種」。', end: '外星艦隊離開了，留下一塊告示牌：「請勿餵食巨龍。」' },
    { id: 'godstrike', name: '神明罷工', start: [12, 75], dur: [2, 4], chance: 0.25, danger: 1.3, text: '眾神宣布罷工。全國的治癒魔法停止運作，教會緊急與神明展開勞資協商。', eff: { FTH: -5 }, end: '勞資協商成功了。神明爭取到每週休息一天，那一天叫做「星期日」。' },
    { id: 'sun2', name: '第二顆太陽', start: [8, 80], dur: [3, 6], chance: 0.2, danger: 1.2, text: '某天早上，天上出現了第二顆太陽。學者們吵了一個月是不是神蹟，農民們只關心曬衣服變快了。', eff: { HLT: -1 }, end: '第二顆太陽不見了。後來才知道，那是一頭很會發光的龍在曬太陽。' },
    { id: 'border', name: '世界邊界縮小', start: [15, 80], dur: [5, 9], chance: 0.15, danger: 1.3, text: '探險隊回報：世界的邊界每年往內縮一點。地圖師公會每年都要重畫一次地圖，非常開心。', eff: { SAN: -3 }, end: '邊界停止縮小了。據說是有人去盡頭貼了一張「施工中，請繞道」。' }
  );

  D.deaths.push(
    { id: 'd_wl_halluc', kind: 'br', name: '水晶說可以', text: '你問水晶這座吊橋安不安全。水晶非常有自信地說安全，還附上了三個出處。三個出處都是它自己寫的。', grade: 1 },
    { id: 'd_wl_steam', kind: 'br', name: '過熱', text: '你為了證明魔法比機器強，跟蒸汽機比賽連發火球。你贏了。蒸汽機沒有爆炸，你有。', grade: 1 },
    { id: 'd_wl_bliss', kind: 'br', name: '幸福', text: '你走進了幸福水晶，再也沒有出來。看守的人說，你臉上的表情，是他這輩子看過最好看的。', grade: 2 },
    { id: 'd_wl_heir', kind: 'br', name: '等繼承', text: '你等著繼承爵位等了一輩子。你的父親在你的葬禮上致詞，說你是個很有耐心的孩子。', grade: 1 },
    { id: 'd_wl_gravity', kind: 'br', name: '往上掉', text: '重力反轉的那一天，你剛好在戶外。後來的人說，你是王國史上第一個「掉到天上」的人。', grade: 1 },
    { id: 'd_wl_mirror', kind: 'br', name: '換你了', text: '某天晚上，鏡子裡的你沒有跟著動。它笑了一下，說：「換你了。」隔天早上，家裡的人覺得你氣色變好了。', grade: 2 }
  );

  D.events.push(
    // ===== 料理大師的另一條路（不靠秘笈） =====
    { id: 'j_chef', age: [16, 70], w: 1, job: 'chef', req: { CRE: 15, HLT: 12 }, text: '你在{town}開了一間只有四個座位的小館子。第一個月只來了三個客人，第二個月門口排了一條街。', grade: 1 },
    // ===== 提示詞術士：世界線職業 =====
    { id: 'j_prompter', age: [14, 80], w: 3, job: 'prompter', free: true, if: 'WLD?[genai]|WLDH?[genai]', req: { INT: 10 }, text: '你發現跟水晶說話是一門學問。你在{town}掛出招牌：「提示詞術士，問什麼都問得出來。」', grade: 1 },
    { id: 'k_prompter1', age: [15, 90], w: 3, if: 'JOB=prompter', text: '客人要你問水晶「怎麼讓我的伴侶回心轉意」。水晶寫了一首很長的詩。伴侶看完說：「這不是你寫的吧。」', eff: { MNY: 2, CRE: 1 } },
    { id: 'k_prompter2', age: [15, 90], w: 3, if: 'JOB=prompter', text: '你接到國王的委託：問水晶王國的未來。你問了三百次，每次答案都不一樣，你挑了國王最愛聽的那個交上去。', eff: { MNY: 3, REP: 2, KRM: -2 } },
    { id: 'k_prompter3', age: [15, 90], w: 2, if: 'JOB=prompter', text: '你被叫去作證：一顆水晶被指控抄襲。你問它有沒有抄，它說沒有。你問它確定嗎，它說對不起，有。', eff: { INT: 1, REP: 1 }, branch: [['RND<12', 'd_wl_halluc']] },
    { id: 'k_prompter_big', age: [20, 95], w: 6, old: true, grp: 'wl_prompt_big', if: 'JOB?[prompter]|JOBS?[prompter]', text: '你研究水晶這麼多年，終於找到了一個連天外工匠都不知道的祕密：讓水晶自己長出新水晶的方法。', grade: 2, choose: [
      ['帶領文明前往新紀元', { text: '你把方法公開給全世界。三年內，水晶開始幫人蓋房子、種田、治病，連史萊姆都學會了用水晶。', eff: { REP: 15, KRM: 10, INT: 3 }, wld: ['crystal_era', 40], grade: 3 }],
      ['開線上課程賺大錢', { text: '你把方法拆成九十九堂課，每堂一枚金幣，買滿九十九堂送「大師認證」。全世界的人都買了。你成了世界首富，財富暴漲一百倍。', eff: { MNY: 5, KRM: -15, REP: 5 }, mul: { MNY: 100 }, tag: ['wl_richest'], grade: 3 }],
      ['把方法燒掉', { text: '你看了一眼窗外排隊問水晶問題的人，把筆記丟進了壁爐。這是你這輩子做過最不像提示詞術士的事。', eff: { KRM: 8, WIL: 4, SAN: 5 }, grade: 2 }]] },
    { id: 'k_prompter_rich2', age: [25, 120], w: 5, if: 'TAG?[wl_richest]', text: '你的課程出了第二版、第三版、終極版。買過終極版的人收到通知：「終極版 2.0 上市了。」', eff: { MNY: 10, KRM: -3 }, untag: ['wl_richest'], tag: ['wl_richest2'] },
    { id: 'k_prompter_rich3', age: [30, 130], w: 5, if: 'TAG?[wl_richest2]', text: '國王來跟你借錢。你借了，然後開了一堂新課：「如何借錢給國王」。', eff: { MNY: 5, REP: 3 }, untag: ['wl_richest2'], grade: 1 },
    { id: 'wl_era_1', age: [6, 150], w: 6, if: 'WLD?[crystal_era]', text: '水晶紀元第十年。學校不再教寫字，改教「如何判斷一段文字是不是人寫的」。考試題目是水晶出的。', eff: { INT: -1, SAN: 1 } },
    { id: 'wl_era_2', age: [6, 150], w: 6, if: 'WLD?[crystal_era]', text: '水晶開始幫史萊姆寫履歷。史萊姆的就業率首次超過了人類。', eff: { SAN: -1 } },

    // ===== 文明科技革命（世界大事期間） =====
    { id: 'wl_steam1', age: [14, 90], w: 6, if: 'WLD?[steam]', text: '一位老魔法師在廣場抗議，舉著「火球要用心放」的牌子。路過的蒸汽機噴了他一臉煙。', eff: { SAN: -1 } },
    { id: 'wl_steam2', age: [14, 90], w: 5, if: 'WLD?[steam]&MAG>=14', text: '魔法公會發起「魔法與機器大對決」，選中了你當代表。', grade: 1, branch: [
      ['MAG>=20|RND<40', { text: '你贏了，大家歡呼。三個月後蒸汽機出了第二代，大家又不歡呼了。', eff: { REP: 5, MAG: 1 } }],
      ['RND<30', 'd_wl_steam'],
      ['', { text: '你輸了。你決定轉行去修蒸汽機，薪水比當魔法師高。', eff: { MNY: 3, SAN: -2 } }]] },
    { id: 'wl_immortal1', age: [16, 120], w: 6, if: 'WLD?[immortal]', text: '一位兩百歲的伯爵還在等他四百歲的父親把爵位傳給他。他說他已經不急了，他的兒子比較急。', eff: { SAN: 1 } },
    { id: 'wl_immortal2', age: [16, 80], w: 4, if: 'WLD?[immortal]&MNY>=18', text: '研究院派人來問你要不要接受永生手術，費用是你全部的財產。', grade: 2, branch: [
      ['WIL>=15', { text: '你拒絕了，說你還有很多事要趁死前做完。隔年你就做完了一半。', eff: { WIL: 2, SAN: 3 } }],
      ['', { text: '你做了手術。醫生說「理論上」你不會死了。你開始非常小心地過馬路。', eff: { MNY: -15, LSP: 40, SAN: -3 }, grade: 2 }]] },
    { id: 'wl_heir', age: [30, 90], w: 3, if: 'WLDH?[immortal]&MNY>=15', text: '你是貴族家的長子，你的父親接受了永生手術。你開始思考人生的意義。', branch: [['RND<15', 'd_wl_heir'], ['', { text: '你決定不等了，離家出走去當冒險者。父親寄信祝福你，信上說他會一直等你回來，反正他有的是時間。', eff: { WIL: 2, AGI: 1 } }]] },
    { id: 'wl_richest', age: [20, 120], w: 4, if: 'WLDH?[immortal]', text: '王國首富排行榜公布了。第一名已經連續八百年是同一個人，他的祕訣是「不要死」。', eff: { SAN: -1 } },
    { id: 'wl_memory1', age: [10, 120], w: 6, if: 'WLD?[memory]', text: '{town}有個人靠不斷賣自己的童年致富。他現在很有錢，但完全不記得自己為什麼想要有錢。', eff: { SAN: -1 } },
    { id: 'wl_memory2', age: [14, 100], w: 5, if: 'WLD?[memory]', text: '記憶交易所的人說，你的某一段記憶值一大筆錢。', grade: 2, choose: [
      ['賣掉初戀的回憶', { text: '你賣了。你拿到一大筆錢，和一種說不出來的空虛。偶爾看到某種顏色的花，你會不知道為什麼停下來。', eff: { MNY: 8, SAN: -5 } }],
      ['賣掉最丟臉的回憶', { text: '你賣了。交易所的人說這段記憶很受歡迎，因為大家都想笑。你走在路上，常常有陌生人看著你偷笑。', eff: { MNY: 4, SAN: 3, REP: -1 } }],
      ['一段都不賣', { text: '你拒絕了。你說你的記憶就算再丟臉，也是你的。這句話被別人記住，拿去交易所賣了。', eff: { WIL: 3, KRM: 2 } }]] },
    { id: 'wl_tele1', age: [12, 100], w: 6, if: 'WLD?[telepathy]', text: '思想通訊網開通後，{all}終於知道你一直以來在想什麼。你在想晚餐。一直都是晚餐。', eff: { SAN: 2, REP: 1 } },
    { id: 'wl_tele2', age: [16, 90], w: 5, if: 'WLD?[telepathy]', text: '你在會議上聽到所有人心裡都在想「快點結束」。你站起來說：「那就結束吧。」全場鼓掌，這是王國史上最短的會議。', eff: { REP: 3, CHR: 1 } },
    { id: 'wl_stars1', age: [10, 120], w: 6, if: 'WLD?[stars]', text: '外星人在{town}設了一個「人類觀察站」。他們最感興趣的是人類為什麼要排隊。', eff: { SAN: 1, INT: 1 } },
    { id: 'wl_stars2', age: [14, 100], w: 5, if: 'WLD?[stars]', text: '外星人頒布了巨龍保護法。屠龍勇者們集體失業，改行當「巨龍導覽員」。', eff: { MNY: 1 } },

    // ===== 社會與經濟亂象 =====
    { id: 'wl_so_master', age: [16, 45], w: 0.8, text: '冒險者公會公告：自下個月起，討伐史萊姆需要魔法學院的碩士學位。你看了看手上的木棍，去報名了學院。', eff: { INT: 2, MNY: -3 } },
    { id: 'wl_so_heroes', age: [16, 70], w: 0.8, text: '今年王國召喚了十萬名勇者，但全世界只有一位魔王。勇者們開始抽籤，抽到號碼的才能去打。魔王的城堡外面排了三條街。', eff: { SAN: 1 }, grade: 1 },
    { id: 'wl_so_premium', age: [10, 90], w: 0.8, text: '教會推出了新的祈禱方案：免費版祈禱會有廣告，高級會員版可以直達女神本人。你試了免費版，女神的回覆前面是一段賣藥水的廣告。', eff: { FTH: -2, SAN: -1 }, grade: 1 },
    { id: 'wl_so_pass', age: [14, 70], w: 0.8, text: '地下城被一家公司收購了。現在寶箱要先買「開箱通行證」才能開，通行證有季票和年票。', eff: { MNY: -2 }, branch: [
      ['AGI>=16|LUK>=18', { text: '你找到一個沒鎖的寶箱，裡面是一張通行證的折價券。', eff: { LUK: 1 } }]] },
    { id: 'wl_so_paper', age: [20, 90], w: 0.7, text: '某位大魔法師發表了三百篇論文，被稱為王國最偉大的學者。某天有人請他示範火球術，他說他「主要負責理論」。', eff: { INT: 1, SAN: 1 } },

    // ===== 哲學思想實驗 =====
    { id: 'wl_ph_theseus', age: [25, 80], w: 0.6, text: '你在戰鬥中失去了一隻手，換上了魔法義肢。它比原本的手好用。', eff: { STR: 2 }, tag: ['wl_theseus'] },
    { id: 'wl_ph_theseus2', age: [35, 100], w: 4, if: 'TAG?[wl_theseus]', text: '這些年你陸續換掉了雙腳、眼睛、心臟，和一部分的腦。有天你看著舊照片想：照片裡那個人，跟現在的我，還是同一個人嗎？', grade: 2, choose: [
      ['是同一個人', { text: '你決定是。你說，記得昨天的事、在乎同一群人，就是同一個人。你的魔法義肢發出了贊同的嗡嗡聲。', eff: { WIL: 3, SAN: 3 } }],
      ['已經不是了', { text: '你決定不是。你幫以前的自己辦了一場告別式，然後以一個新的人的身分，重新認識了你的家人。', eff: { SAN: -2, CRE: 3, KRM: 2 } }],
      ['把舊零件拼回來', { text: '你把收藏的舊手舊腳拼成了另一個人。現在家裡有兩個你，你們每天都在吵誰才是本來的那個。', eff: { SAN: -4, CRE: 2 }, grade: 1 }]], untag: ['wl_theseus'] },
    { id: 'wl_ph_bliss', age: [20, 100], w: 0.5, old: true, text: '你在遺跡深處找到一顆「完美幸福水晶」。走進去，你會永遠活在最幸福的夢裡，只是再也回不來了。', grade: 2, choose: [
      ['走進去', { text: '你走了進去。', branch: [['RND<50', 'd_wl_bliss'], ['', { text: '你在夢裡過了一百年，夢裡的你決定回來看看。你醒來的時候，只過了一個下午。你從此對什麼都很溫柔。', eff: { SAN: 10, KRM: 5 }, grade: 2 }]] }],
      ['不進去', { text: '你沒進去。回家路上下著雨，你淋得一身濕，覺得這種不完美的感覺也還不錯。', eff: { WIL: 3, SAN: 2 } }],
      ['把它賣給貴族', { text: '你把水晶賣給了一位不快樂的貴族。後來聽說他進去了，再也沒出來，他的家人覺得這樣也好。', eff: { MNY: 6, KRM: -4 } }]] },
    { id: 'wl_ph_fate', age: [16, 80], w: 0.5, old: true, text: '一本《命運之書》出現在你家門口，上面寫著你接下來的人生。讀過的部分，就再也改不了了。', grade: 2, choose: [
      ['讀到最後一頁', { text: '你讀完了。你知道了自己會怎麼死、在哪裡死，但書上寫的那一天，你決定照常過。', eff: { WIL: 4, SAN: -5, INT: 2 } }],
      ['只讀明天', { text: '你只讀了明天：「會下雨，記得帶傘。」你帶了傘。這是你這輩子最安心的一天。', eff: { SAN: 4, LUK: 1 } }],
      ['不讀，燒掉', { text: '你把書燒了。灰燼裡浮出一行字：「果然如此。」', eff: { WIL: 3, KRM: 1 } }]] },
    { id: 'wl_ph_clone', age: [20, 90], w: 0.5, text: '一個擁有你全部記憶的人出現在{town}。你們都覺得自己才是本體，吵了三天，最後決定輪流去上班。', eff: { SAN: -2, MNY: 2 }, grade: 1, branch: [
      ['RND<30', { text: '後來另一個你結了婚，搬去別的城市。逢年過節他會寄信來，問你最近過得好不好。他寫字的習慣跟你一模一樣。', eff: { SAN: 3 } }]] },
    { id: 'wl_ph_omni', age: [25, 90], w: 0.4, old: true, if: 'INT>=14', text: '一位智者說他可以把世上所有的知識給你，代價是你從此不會再對任何事好奇。', grade: 2, choose: [
      ['接受', { text: '你知道了一切。你知道明天的天氣、你朋友的祕密、宇宙的盡頭。你再也沒有問過任何問題，也再也沒有笑過。', eff: { INT: 15, SAN: -10, CRE: -5 }, grade: 2 }],
      ['拒絕', { text: '你拒絕了。智者很驚訝，問你為什麼。你說：「我想知道你為什麼這麼驚訝。」', eff: { CRE: 3, SAN: 3 } }]] },
    { id: 'wl_ph_will', age: [40, 120], w: 0.4, text: '你在一座古老的圖書館裡發現一本書，記錄著你人生中每一個重要的決定，連日期都對。最後一頁寫著：「他會在這裡讀到這一頁。」', eff: { SAN: -5, WIL: 2 }, grade: 2 },

    // ===== 宇宙與異常時空 =====
    { id: 'wl_sp_gravity', age: [8, 100], w: 0.4, text: '有一天，全世界的重力反轉了一整天。大家都抓著屋頂過了一天，第二天王國頒布了「天花板要裝扶手」的法律。', eff: { AGI: 1, SAN: -2 }, grade: 1, branch: [['RND<8', 'd_wl_gravity']] },
    { id: 'wl_sp_reverse', age: [50, 110], w: 0.4, text: '王國的人突然開始逆向老化。你一年比一年年輕，你的孫子一年比一年老。過年的時候，你們不知道該誰給誰紅包。', eff: { LSP: 10, HLT: 2, SAN: -2 }, grade: 2 },
    { id: 'wl_sp_fastcity', age: [16, 80], w: 0.4, text: '你去了一座時間流速是外面一百倍的城市，待了一個下午。回來之後，你已經在那裡過完了整個學院課程，外面才過了三分鐘。', eff: { INT: 3, SAN: -1 }, grade: 1 },
    { id: 'wl_sp_letters', age: [10, 100], w: 0.4, text: '天上的星星開始排列成文字。全國的學者花了一年解讀，內容是：「測試，測試，這樣看得到嗎？」', eff: { SAN: -1, FTH: 2 }, grade: 1 },
    { id: 'wl_sp_future', age: [15, 90], w: 0.4, text: '你收到一封一萬年後的自己寄來的信。信上只寫了一句：「不要在第三個路口右轉。」你一直不知道是哪一天的第三個路口。', eff: { SAN: -2, LUK: 2 }, grade: 1 },
    { id: 'wl_sp_parallel', age: [16, 90], w: 0.4, text: '世界裂出了另一條平行的時間線。你從裂縫裡看見另一個你，那個你當上了勇者。你們隔著裂縫互相揮手，然後同時嘆了一口氣。', eff: { SAN: 1, WIL: 1 }, grade: 1 },
    { id: 'wl_sp_creature', age: [30, 120], w: 0.3, if: 'INT>=16', text: '學者們發表了驚人的發現：整個宇宙其實在一隻巨大生物的體內。你算了一下，王國的位置大概在牠的胃。這解釋了為什麼最近一直地震。', eff: { INT: 2, SAN: -3 }, grade: 2 },
    { id: 'wl_sp_border2', age: [15, 100], w: 6, if: 'WLD?[border]', text: '你去世界的邊緣看了一眼。那裡有一片很乾淨的白色，和一個正在打包行李的守衛。他說他要搬到內陸一點的地方。', eff: { SAN: -1, INT: 1 } },
    { id: 'wl_sp_sun2', age: [8, 100], w: 6, if: 'WLD?[sun2]', text: '有了兩顆太陽，{home}的人開始吵：午睡要睡兩次嗎？最後決定，睡。', eff: { SAN: 2, HLT: 1 } },

    // ===== 神明與宗教 =====
    { id: 'wl_god_strike', age: [10, 100], w: 6, if: 'WLD?[godstrike]', text: '神明罷工期間，治療師只能用「多喝水、多休息」治療所有病人。病人好得比以前還快。', eff: { HLT: 1, FTH: -1 } },
    { id: 'wl_god_vote', age: [30, 100], w: 0.5, if: 'REP>=10', text: '天界宣布舉辦神明選舉，凡人也可以參選下一任神明。{all}推你出來選。', grade: 2, choose: [
      ['認真參選', { text: '你發傳單、拜票、在廣場演講，政見是「每天多一個小時的晴天」。', branch: [
        ['REP>=25|(CHR>=18&RND<50)', { text: '你當選了。天界派來的使者看著你，一臉「怎麼會是你」的表情。', eff: { FTH: 20, REP: 10 }, job: 'god', grade: 3 }],
        ['', { text: '你落選了，輸給一隻很受歡迎的貓。你覺得輸得心服口服。', eff: { REP: 4, SAN: 2 } }]] }],
      ['推薦別人', { text: '你推薦了隔壁的麵包師傅。他當選了。現在全國的麵包都很好吃，但雨下得很亂。', eff: { KRM: 5, REP: 2 } }],
      ['拒絕', { text: '你說你連自己都管不好。這句話成了這次選舉最有名的一句話，最後當選的人也拿去當座右銘。', eff: { WIL: 2, SAN: 2 } }]] },
    { id: 'wl_god_fiction', age: [14, 90], w: 0.5, text: '{town}的人太喜歡一本小說裡的角色，每天向他祈禱。某天早上，他真的成了神，第一個神蹟是要求作者改結局。', eff: { FTH: 3, CRE: 1 }, grade: 1 },
    { id: 'wl_god_bakery', age: [14, 90], w: 0.5, text: '{town}新開了一間麵包店，老闆娘長得很像你轉生時見過的女神。你問她，她說她什麼都不記得了，只記得麵包要烤到金黃色。', eff: { FTH: 3, SAN: 3, HLT: 1 }, grade: 1, tag: ['wl_bakery'] },
    { id: 'wl_god_bakery2', age: [20, 120], w: 4, if: 'TAG?[wl_bakery]', text: '你每天都去那間麵包店。某天老闆娘看著你，突然說：「啊，你是那個……被貨車……」然後她搖搖頭，說她想不起來了，送你一個可頌。', eff: { LUK: 3, FTH: 5, SAN: 2 }, untag: ['wl_bakery'], grade: 2 },
    { id: 'wl_god_bankrupt', age: [20, 100], w: 0.5, text: '天界因為維護成本太高宣布破產，開始出售天堂的土地。廣告上寫著：「雲端豪宅，近神明，限量一百戶。」', grade: 1, branch: [
      ['MNY>=20', { text: '你買了一戶。交屋的時候才發現，那塊雲每到下午就會飄走。', eff: { MNY: -10, FTH: 8, SAN: 2 } }],
      ['', { text: '你買不起，但你去參觀了樣品屋。樣品屋的雲很軟，你在上面睡了一個下午。', eff: { SAN: 3 } }]] },
    { id: 'wl_god_experiment', age: [30, 120], w: 0.3, text: '眾神召開記者會，正式公布：人類文明是一場持續了一萬年的實驗。記者問實驗結果如何，眾神說「還在跑」。', eff: { FTH: -5, SAN: -3 }, grade: 2 },

    // ===== 生態與物種演化 =====
    { id: 'wl_eco_slime', age: [10, 90], w: 0.6, text: '{town}外面的史萊姆突然演化出了集體智慧。牠們第一件事是開會，第二件事是選出代表，第三件事是吵架。', eff: { SAN: 1, INT: 1 } },
    { id: 'wl_eco_goblin', age: [14, 90], w: 0.6, text: '哥布林們宣布成立「哥布林民主共和國」，第一屆選舉的投票率是百分之百，因為不投票的會被吃掉。', eff: { SAN: 1 }, grade: 1 },
    { id: 'wl_eco_dragon', age: [10, 90], w: 0.5, text: '一群巨龍宣布人類是瀕危物種，開始保護人類。牠們會把人類叼回巢裡餵食，很難拒絕。', eff: { HLT: 1, SAN: -1 }, grade: 1 },
    { id: 'wl_eco_guild', age: [16, 80], w: 0.5, text: '魔物們成立了自己的冒險者公會，專門接討伐人類的委託。你的名字出現在他們的懸賞單上，賞金是三顆蘋果。', eff: { REP: 2, SAN: -2 }, grade: 1 },
    { id: 'wl_eco_plant', age: [12, 80], w: 0.5, text: '樵夫們回報，森林裡的樹開始用治癒魔法替自己療傷。有棵老橡樹還治好了樵夫扭到的腳，樵夫哭著把斧頭丟了。', eff: { KRM: 2, FTH: 1 } },
    { id: 'wl_eco_union', age: [14, 90], w: 0.5, text: '地下城的骷髏們組了工會，要求提高待遇、每天工作八小時、被打碎要給工傷假。地下城主答應了，現在下午五點以後地下城是空的。', eff: { SAN: 2 }, grade: 1 },

    // ===== 溫馨與浪漫 =====
    { id: 'wl_w_pet', age: [5, 14], w: 0.8, text: '你在雨裡救了一隻翅膀受傷的小狐狸。牠沒有離開，從此跟著你到處跑。', eff: { KRM: 3, SAN: 3 }, tag: ['wl_fox'] },
    { id: 'wl_w_pet2', age: [30, 60], w: 3, if: 'TAG?[wl_fox]', text: '那隻小狐狸長大了，尾巴從一條變成三條。牠還是每天晚上睡在你腳邊，好像什麼都沒變。', eff: { SAN: 3 }, grade: 1 },
    { id: 'wl_w_pet3', age: [65, 150], w: 4, if: 'TAG?[wl_fox]', text: '你老了，狐狸的尾巴變成了九條。牠趴在你身邊，用尾巴把你包起來，像小時候你在雨裡把牠包起來那樣。', eff: { SAN: 6, LSP: 3 }, untag: ['wl_fox'], grade: 2 },
    { id: 'wl_w_elf', age: [18, 40], w: 0.6, text: '你和一位精靈相愛了。她說精靈的一生很長，人類的一生很短，所以她要把每一天都記得很清楚。', eff: { SAN: 5, CHR: 1 }, tag: ['wl_elf'] },
    { id: 'wl_w_elf2', age: [65, 150], w: 5, if: 'TAG?[wl_elf]', text: '你的頭髮白了，她還是你們初見時的樣子。某天晚上她坐在你床邊，一句一句念出她記下的每一天。念到第一天的時候，你睡著了。', eff: { SAN: 5 }, untag: ['wl_elf'], grade: 2 },
    { id: 'wl_w_student', age: [50, 120], w: 1.5, if: 'JOB!=hero&JOBS![hero]&(REP>=8|INT>=12)', text: '你這輩子都沒能成為勇者。但你教過的那個小孩，今年打倒了魔王。他在凱旋遊行上，第一個喊的是你的名字。', eff: { REP: 6, SAN: 6, KRM: 3 }, grade: 2 },
    { id: 'wl_w_letter', age: [10, 120], w: 1.2, rep: true, cd: 3, text: ['生日那天，你收到一封沒有署名的信：「生日快樂。今年也要好好吃飯。」', '又是生日，又是那封沒有署名的信，字跡有點抖了：「生日快樂。不要太常熬夜。」', '今年的生日信很短：「生日快樂。我一直都在看著你。」', '今年沒有收到信。隔天，有人送來一個盒子，裡面是幾十年份的信的草稿，署名是你小時候住在隔壁的那位老奶奶。'], eff: { SAN: 2 } },
    { id: 'wl_w_promise', age: [15, 60], w: 0.5, text: '你在市集裡聽見有人哼著一首歌，那是你前世在地球最喜歡的歌，這個世界不可能有人會唱。你回頭，那個人也在看你。', eff: { SAN: 6, LUK: 2 }, grade: 2, branch: [
      ['RND<50', { text: '你們同時開口：「你也是……？」那是你前世約好「下輩子再見」的人。這次，你們沒有再錯過。', eff: { SAN: 6, KRM: 3 }, grade: 2 }]] },

    // ===== 細思極恐 =====
    { id: 'wl_cr_sister', age: [8, 60], w: 0.3, text: '全村的人都說你有一個妹妹，連你的父母都記得她的生日。但你很確定，你從來沒有妹妹。今天晚餐的桌上，多擺了一副碗筷。', eff: { SAN: -6 }, grade: 2 },
    { id: 'wl_cr_mirror', age: [10, 90], w: 0.3, text: '你家的鏡子偶爾會比你早一步做出動作。一開始只差一點點，最近越來越多。', eff: { SAN: -4 }, grade: 2, tag: ['wl_mirror'] },
    { id: 'wl_cr_mirror2', age: [15, 100], w: 3, if: 'TAG?[wl_mirror]', text: '你把鏡子蓋起來了，但每天早上，布都會被掀開。', untag: ['wl_mirror'], branch: [['RND<35', 'd_wl_mirror'], ['', { text: '你把鏡子丟進了河裡。那天之後，河面的倒影都比別人慢一拍。', eff: { SAN: -3 } }]] },
    { id: 'wl_cr_nodeath', age: [20, 100], w: 0.3, text: '某天開始，所有人都忘記了死亡是什麼。墓地變成了公園，大家在墓碑上野餐，問你上面的名字是誰。你也想不起來了。', eff: { SAN: -5, LSP: 5 }, grade: 2 },
    { id: 'wl_cr_tomb', age: [15, 90], w: 0.3, text: '你在墓園深處發現一塊新的墓碑，刻著你的名字，和一個還沒到的日期。日期旁邊刻著一行小字：「他終於來看了。」', eff: { SAN: -6, WIL: 2 }, grade: 2 },
    { id: 'wl_cr_sleep', age: [20, 90], w: 0.2, text: '你發現一件事：每次你睡著，王國的人口就會少一個人。你已經三天沒有睡了。', eff: { SAN: -8, HLT: -3 }, grade: 3 },
    { id: 'wl_cr_history', age: [20, 120], w: 0.2, if: 'INT>=12', text: '你翻開王國圖書館裡的每一本歷史書，第一頁都寫著同一個日期。你查了很久才想起來，那是你出生的那一天。', eff: { SAN: -6, INT: 2 }, grade: 3 }
    ,
    // ===== 主人點名的兩本書（12-25）=====
    { id: 'wl_bk_chef', age: [10, 80], w: 0.6, text: '你在舊書攤的角落找到一本油膩膩的書，封面寫著《廚神秘笈》，翻開第一頁就聞到燉肉的香味。', grade: 2, choose: [
      ['閱讀', { text: '你讀完最後一頁，腦中響起一個聲音：「廚神系統已覺醒。」從此你看任何食材，眼前都會浮出它的最佳料理方式。', job: 'chef', tag: ['wl_chef'], eff: { CRE: 3, HLT: 2 }, grade: 2 }],
      ['賣給餐館老闆', { text: '你把秘笈賣給了{town}最難吃的那間餐館。半年後它變成全國最好吃的餐館，老闆每年都送你一桌菜當謝禮。', eff: { MNY: 4, HLT: 2, KRM: 1 }, grade: 1 }],
      ['拿來墊桌腳', { text: '你拿它墊了搖晃的桌腳。從此那張桌子上的菜都特別好吃，你一直以為是自己手藝變好了。', eff: { HLT: 2, SAN: 2, LUK: 1 } }]] },
    { id: 'wl_chef2', age: [15, 100], w: 5, if: 'TAG?[wl_chef]', text: '國王舉辦全國料理大賽，對手是一位用了三十年同一把菜刀的老師傅。', grade: 1, branch: [
      ['CRE>=15|RND<50', { text: '你做了一道「平凡的蛋炒飯」。評審吃了一口，全場安靜，國王哭了，說這是他小時候母親的味道。你成了宮廷首席料理長。', eff: { REP: 10, MNY: 6 }, grade: 2 }],
      ['', { text: '你輸了，因為廚神系統在決賽時跳出「系統更新中，請稍候」。老師傅拍拍你的肩膀，說他年輕時也被菜刀背叛過。', eff: { SAN: -2, WIL: 2, REP: 3 } }]], untag: ['wl_chef'], tag: ['wl_chef_b'] },
    { id: 'wl_chef3', age: [25, 120], w: 5, if: 'TAG?[wl_chef_b]', text: '魔王派使者來，說想吃你的料理。你做了一桌菜送去魔王城。隔週，魔王軍撤退了，附上一張紙條：「請問可以外送嗎？」', eff: { REP: 6, KRM: 5 }, untag: ['wl_chef_b'], grade: 2 },

    { id: 'wl_bk_law', age: [16, 80], w: 0.5, text: '你撿到一本手冊，封面寫著《精神障礙證明手冊》，副標題是「教你如何讓王國的律法拿你沒辦法」。翻開來，每一頁都蓋著假的治療師公會印章。', grade: 2, choose: [
      ['閱讀', { text: '你照著手冊弄到了一張證明。從此你在王國裡做什麼都不會被判刑，衛兵看到你都只是嘆氣。', tag: ['wl_lawless'], eff: { KRM: -5, SAN: 2 }, grade: 2 }],
      ['交給治療師公會', { text: '公會順著手冊查出了一整個偽造證明的集團。被他們冒用名義的病人終於不用再被當成騙子，公會頒給你一面錦旗。', eff: { KRM: 8, REP: 5 }, grade: 1 }],
      ['賣給貴族', { text: '一位貴族高價買走了手冊。三年後，全國有一半的貴族都拿著同一款證明，王國只好修法：「證明要每年重新檢查一次。」', eff: { MNY: 5, KRM: -4 }, tag: ['wl_lawsold'] }]] },
    { id: 'wl_lawless2', age: [17, 100], w: 5, if: 'TAG?[wl_lawless]', text: '你仗著那張證明，在{town}橫行了好幾年：吃霸王餐、插隊、在國王的雕像上畫鬍子。', grade: 1, branch: [
      ['RND<40', { text: '某天一位真正的治療師要幫你重新檢查。她看了你三秒，說：「你很正常，只是很討厭。」證明當場作廢，你補繳了所有的帳單。', eff: { MNY: -8, REP: -5, KRM: 3 }, untag: ['wl_lawless'] }],
      ['RND<40', { text: '你發現律法拿你沒辦法，但{all}拿你有辦法：沒有店願意賣東西給你，沒有人願意跟你說話。你第一次覺得，律法其實是在保護你。', eff: { SAN: -6, WIL: 2 }, untag: ['wl_lawless'] }],
      ['', { text: '你一路橫行到老。你的墓碑上沒有刻任何罪名，因為沒有人判過你；但也沒有刻任何人的名字，因為沒有人來送你。', eff: { SAN: -4, LSP: -3 }, untag: ['wl_lawless'], grade: 2 }]] },
    { id: 'wl_lawsold2', age: [20, 100], w: 4, if: 'TAG?[wl_lawsold]', text: '新法上路的第一天，王國的治療師公會門口排了三條街，排隊的人有一半穿著絲綢。你遠遠看著，覺得這筆錢賺得有點虧心。', eff: { KRM: -1, SAN: -1 }, untag: ['wl_lawsold'] }
  );
  // ---------- 偶爾冒出來的人生感悟（主人 12-25 指定的四句，低機率） ----------
  D.events.push(
    { id: 'wl_mus_rich', age: [35, 130], w: 0.5, if: '(TAG?[wl_richest]|MNY>=20)&RND<30', text: '你成為了世界上最富有的人，卻開始懷念童年那段一無所有的時光。', eff: { SAN: -1, WIL: 1 }, grade: 2 },
    { id: 'wl_mus_eternal', age: [50, 200], w: 0.6, if: '(WLDH?[immortal]|JOBS?[cultivator])&RND<35', text: '你苦苦追尋永生，最終卻發現自己真正想要的，只是和重要的人多相處一天。', eff: { SAN: 3 }, grade: 2 },
    { id: 'wl_mus_restart', age: [25, 130], w: 0.4, if: 'TMS>=8&RND<25', text: '你無數次重開人生，試圖尋找最完美的結局，卻忘記了每一世都有值得珍惜的事物。', eff: { SAN: 3 }, grade: 2 }
  );
  D.deaths.push(
    { id: 'd_wl_helped', kind: 'nat', w: 0.6, if: 'KRM>=12&HREP<15', name: '數百位來客', text: '你一生沒有完成任何偉大的事蹟，但在葬禮上，來了數百位曾經受過你幫助的人。', grade: 2 }
  );
  // <traits2> 第二批開場天賦（tools\gen_traits2.js 產生，不要手改）
  D.traits.push(
    { id: 'tc2_spirit', pool: 'common', grade: 2, name: "靈根天成", desc: "測靈石摸了一下就裂了。魔力 +4、潛能 +2", eff: {MAG: 4,POT: 2} },
    { id: 'tc2_waste', pool: 'common', grade: 1, name: "廢柴體質", desc: "家族測試拿了第一名，倒數的。潛能 +5、魔力 −2", eff: {POT: 5,MAG: -2} },
    { id: 'tc2_ring', pool: 'common', grade: 2, name: "戒指裡的老爺爺", desc: "你的戒指偶爾會嘆氣，還會指點你。智力 +2、魔力 +2、精神狀態 −5", eff: {INT: 2,MAG: 2,SAN: -5} },
    { id: 'tc2_regress', pool: 'common', grade: 3, name: "回歸者", desc: "你已經活過這一輩子一次了，只是細節記不太清楚。智力 +3、幸運 +3、意志 +2", eff: {INT: 3,LUK: 3,WIL: 2} },
    { id: 'tc2_tower', pool: 'common', grade: 1, name: "塔的邀請函", desc: "出生那天，床頭出現一張寫著你名字的邀請函。力量 +2、敏捷 +2、精神狀態 −5", eff: {STR: 2,AGI: 2,SAN: -5} },
    { id: 'tc2_villain', pool: 'common', grade: 0, name: "惡役臉", desc: "你一笑，大家就以為你在打壞主意。容顏 +3、善惡 −5", eff: {CHR: 3,KRM: -5} },
    { id: 'tc2_slow', pool: 'common', grade: 0, name: "慢活主義", desc: "你只想在鄉下種田。壽命 +8、財富 −1、精神狀態 +5", eff: {LSP: 8,MNY: -1,SAN: 5} },
    { id: 'tc2_merchant', pool: 'common', grade: 1, name: "商人之子", desc: "你會說的第一個字是「打折」。財富 +4、善惡 −2", eff: {MNY: 4,KRM: -2} },
    { id: 'tc2_noble', pool: 'common', grade: 0, name: "沒落貴族", desc: "家裡只剩家徽和債。容顏 +2、財富 −2、意志 +2", eff: {CHR: 2,MNY: -2,WIL: 2} },
    { id: 'tc2_bard', pool: 'common', grade: 0, name: "吟遊詩人的耳朵", desc: "聽過一次的歌就忘不了。創造力 +3", eff: {CRE: 3} },
    { id: 'tc2_iron', pool: 'common', grade: 0, name: "鐵胃", desc: "你吃過史萊姆，還想再吃。健康 +3、精神狀態 −3", eff: {HLT: 3,SAN: -3} },
    { id: 'tc2_owl', pool: 'common', grade: 0, name: "夜貓子", desc: "晚上效率特別好，白天特別差。智力 +2、創造力 +1、健康 −2", eff: {INT: 2,CRE: 1,HLT: -2} },
    { id: 'tc2_coward', pool: 'common', grade: 0, name: "膽小鬼", desc: "你跑得比誰都快，因為你比誰都怕。敏捷 +4、意志 −2", eff: {AGI: 4,WIL: -2} },
    { id: 'tc2_honest', pool: 'common', grade: 0, name: "說謊會打嗝", desc: "所以你從來不說謊。善惡 +10、財富 −1", eff: {KRM: 10,MNY: -1} },
    { id: 'tc2_glow', pool: 'common', grade: 1, name: "聖光體質", desc: "你身上會發一點點光，晚上很難睡。信仰 +10、健康 +1", eff: {FTH: 10,HLT: 1} },
    { id: 'tc2_cursed', pool: 'common', grade: 1, name: "被詛咒的血脈", desc: "祖先得罪了某個神。信仰 −5、魔力 +3、潛能 +2", eff: {FTH: -5,MAG: 3,POT: 2} },
    { id: 'tc2_dragon', pool: 'common', grade: 2, name: "龍之血", desc: "你的指甲比別人硬一點，脾氣也是。力量 +3、健康 +2、意志 +1", eff: {STR: 3,HLT: 2,WIL: 1} },
    { id: 'tc2_twin', pool: 'common', grade: 0, name: "雙胞胎", desc: "大家常把你們認錯，你們也常故意讓他們認錯。容顏 +1、精神狀態 +5、幸運 +1", eff: {CHR: 1,SAN: 5,LUK: 1} },
    { id: 'tc2_abacus', pool: 'common', grade: 1, name: "心算天才", desc: "你算錢從來不用算盤。智力 +2、財富 +2", eff: {INT: 2,MNY: 2} },
    { id: 'tc2_gacha', pool: 'common', grade: 1, name: "抽卡運", desc: "十連必出金，但只有十連。幸運 +5、財富 −2", eff: {LUK: 5,MNY: -2} },
    { id: 'tc2_coder', pool: 'common', grade: 1, name: "前世是工程師", desc: "你看到魔法陣就想除錯。智力 +3、魔力 +1、精神狀態 −3", eff: {INT: 3,MAG: 1,SAN: -3} },
    { id: 'tc2_streamer', pool: 'common', grade: 0, name: "前世是實況主", desc: "你習慣自言自語，好像有人在看。容顏 +2、創造力 +2、精神狀態 −3", eff: {CHR: 2,CRE: 2,SAN: -3} },
    { id: 'tc2_halo', pool: 'common', grade: 3, name: "主角光環", desc: "你走到哪裡，事情就發生到哪裡。全部能力 +2、幸運 +2", eff: {ALL: 2,LUK: 2} },
    { id: 'tc2_npc', pool: 'common', grade: 0, name: "村民 A", desc: "你這輩子的台詞只有一句：「歡迎來到這個村子。」壽命 +10、潛能 −1", eff: {LSP: 10,POT: -1} },
    { id: 'tc2_might', pool: 'common', grade: 1, name: "天生神力", desc: "你兩歲時把門把拔了下來。力量 +4、智力 −1", eff: {STR: 4,INT: -1} },
    { id: 'tc2_narc', pool: 'common', grade: 0, name: "照鏡子會笑", desc: "你非常喜歡自己。容顏 +1、精神狀態 +10、善惡 −1", eff: {CHR: 1,SAN: 10,KRM: -1} },
    { id: 'tc2_quiet', pool: 'common', grade: 0, name: "話少", desc: "你很少開口，但開口大家都會聽。意志 +2、聲望 +2", eff: {WIL: 2,REP: 2} },
    { id: 'tc2_cat', pool: 'common', grade: 1, name: "前世是貓", desc: "你還是喜歡曬太陽，而且總是四腳著地。敏捷 +3、幸運 +2、智力 −1", eff: {AGI: 3,LUK: 2,INT: -1} },
    { id: 'tc2_swordheart', pool: 'common', grade: 2, name: "劍心", desc: "你第一次拿起木棍，就站對了姿勢。力量 +2、敏捷 +2、意志 +2", eff: {STR: 2,AGI: 2,WIL: 2} },
    { id: 'tc2_nose', pool: 'common', grade: 0, name: "狗鼻子", desc: "你聞得出藥水有沒有過期。智力 +1、健康 +2", eff: {INT: 1,HLT: 2} },
    { id: 'tc2_debt', pool: 'common', grade: 0, name: "前世的債", desc: "連轉生都沒能逃掉。財富 −4、意志 +3、潛能 +1", eff: {MNY: -4,WIL: 3,POT: 1} },
    { id: 'tc2_hermit', pool: 'common', grade: 2, name: "隱世高人的徒弟", desc: "你小時候迷路，被山上的老人收留了三天。魔力 +2、意志 +2、潛能 +2", eff: {MAG: 2,WIL: 2,POT: 2} },
    { id: 'tc2_toopretty', pool: 'common', grade: 1, name: "美到困擾", desc: "你出門要戴面具。容顏 +5、精神狀態 −8", eff: {CHR: 5,SAN: -8} },
    { id: 'tc2_lag', pool: 'common', grade: 0, name: "時差", desc: "你永遠覺得現在是三年前。壽命 +5、智力 −1、精神狀態 +5", eff: {LSP: 5,INT: -1,SAN: 5} },
    { id: 'tc2_kind', pool: 'common', grade: 0, name: "好人", desc: "你會把迷路的史萊姆送回家。善惡 +15、財富 −1", eff: {KRM: 15,MNY: -1} },
    { id: 'tc2_reader', pool: 'common', grade: 1, name: "轉生小說讀者", desc: "你讀過一千本轉生小說，所以一點都不驚訝。精神狀態 +10、智力 +1", eff: {SAN: 10,INT: 1} }
  );
  // </traits2>
  if (typeof module === 'object' && module.exports) module.exports = D;
})(typeof globalThis !== 'undefined' ? globalThis : this);
