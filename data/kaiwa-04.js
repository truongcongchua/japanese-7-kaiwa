N7.lessons["kaiwa-4"] = {
  goal: "Biết từ chối khéo lời mời, lời nhờ, và nói lịch sự với người bề trên.",
  vocab: [
    // Mời, nhờ, từ chối
    ["{誘|さそ}い", "lời mời"], ["{依頼|いらい}", "lời nhờ"], ["{誘|さそ}う", "mời, rủ"], ["{頼|たの}む", "nhờ"], ["{断|ことわ}る", "từ chối"], ["{招待|しょうたい}する", "mời (đến nhà, đến tiệc)"], ["{手伝|てつだ}う", "giúp một tay"], ["{貸|か}す", "cho mượn"], ["{紹介|しょうかい}する", "giới thiệu"],
    // Lý do
    ["{理由|りゆう}", "lý do"], ["{約束|やくそく}", "lời hẹn"], ["{予定|よてい}", "dự định, lịch"], ["{都合|つごう}が{悪|わる}い", "bận, không tiện"], ["{代|か}わり", "sự làm thay"], ["{休|やす}めない", "không nghỉ được"], ["バイトが{入|はい}っている", "có ca làm thêm"], ["{風邪|かぜ}を{引|ひ}く", "bị cảm"], ["{調子|ちょうし}が{悪|わる}い", "không khỏe"], ["{苦手|にがて}な", "kém, không giỏi"], ["{急|きゅう}な", "gấp, đột ngột"], ["{授業|じゅぎょう}の{課題|かだい}", "bài tập của môn học"],
    // Cảm xúc, xin lỗi
    ["{残念|ざんねん}な", "đáng tiếc"], ["{申|もう}し{訳|わけ}ない", "có lỗi, áy náy"], ["お{役|やく}に{立|た}てない", "không giúp ích được"], ["しかたがない", "đành chịu"], ["{気|き}にしないで", "đừng bận tâm"],
    // Bối cảnh
    ["{機会|きかい}", "cơ hội, dịp"], ["{食事|しょくじ}", "bữa ăn"], ["{卒業生|そつぎょうせい}", "người đã tốt nghiệp"], ["{目上|めうえ}の{人|ひと}", "người bề trên"], ["{倉庫|そうこ}", "nhà kho"], ["{整理|せいり}", "việc sắp xếp, dọn"], ["{寮|りょう}", "ký túc xá"], ["{引|ひ}っ{越|こ}し", "việc chuyển nhà"], ["{片付|かたづ}け", "việc dọn dẹp"], ["カラオケ", "karaoke"], ["カメラ", "máy ảnh"], ["ビデオ", "video"], ["{電子辞書|でんしじしょ}", "từ điển điện tử"]
  ],
  patterns: [
    { group: "Nêu lý do (lịch sự)", p: "～ものですから…", form: "V / A / Nな ＋ ものですから", vi: "Vì ~ (nên…)", ex: "{前|まえ}から{約束|やくそく}しているものですから…。", exvi: "Vì em đã hẹn từ trước rồi ạ…", note: "Nói lửng cuối câu để lời từ chối nhẹ đi." },
    { group: "Nêu lý do (lịch sự)", p: "～ので…／～んです", vi: "Vì ~ / thật ra là ~", ex: "すみません。{来週|らいしゅう}、テストがあるので…。", exvi: "Em xin lỗi. Tuần sau em có bài kiểm tra nên…" },
    { group: "Nêu lý do (lịch sự)", p: "～ことになっていまして…", form: "V-る ＋ ことになっていまして", vi: "Đã có lịch ~ rồi ạ", ex: "ちょっとあしたは、{国|くに}の{友達|ともだち}が{遊|あそ}びに{来|く}ることになっていまして…。", exvi: "Ngày mai em có hẹn bạn cùng nước đến chơi rồi ạ…" },
    { group: "Nêu lý do (lịch sự)", p: "～て…／それが（～ので）…", vi: "Chuyện là ~ nên…", ex: "すみません。それが…。{歌|うた}は{苦手|にがて}なので…。お{役|やく}に{立|た}てなくて、すみません。", exvi: "Em xin lỗi. Chuyện là… em hát kém nên… Em xin lỗi vì không giúp được ạ.", note: "それが báo trước câu trả lời không như ý người nghe." },
    { group: "Nêu lý do (thân mật)", p: "～ものだから…", form: "V / A / Nな ＋ ものだから", vi: "Vì ~ (nên…)", ex: "{前|まえ}から{約束|やくそく}しているものだから…。", exvi: "Vì tớ đã hẹn từ trước rồi…" },
    { group: "Nêu lý do (thân mật)", p: "～から…／～んだ", vi: "Vì ~ / thật ra là ~", ex: "{悪|わる}いけど、{来週|らいしゅう}、テストがあるから、{貸|か}せないんだ。", exvi: "Xin lỗi nhé, tuần sau tớ có bài kiểm tra nên không cho mượn được." },
    { group: "Nêu lý do (thân mật)", p: "～ことになっていて…", form: "V-る ＋ ことになっていて", vi: "Đã có lịch ~ rồi", ex: "あしたは{友達|ともだち}が{来|く}ることになっていて…。", exvi: "Mai bạn tớ đến chơi rồi…" },
    { group: "Nêu lý do (thân mật)", p: "～て…／それが（～から）…", vi: "Chuyện là ~ nên…", ex: "ごめん、それが{風邪|かぜ}を{引|ひ}いて、{調子|ちょうし}が{悪|わる}くて…。", exvi: "Xin lỗi, chuyện là tớ bị cảm, người không khỏe nên…" },
    { group: "Tiếc và xin lỗi (lịch sự)", p: "{申|もう}し{訳|わけ}ないのですが…", vi: "Em rất xin lỗi nhưng…", ex: "{申|もう}し{訳|わけ}ないのですが、あしたはちょっと…。", exvi: "Em rất xin lỗi nhưng ngày mai thì hơi…" },
    { group: "Tiếc và xin lỗi (lịch sự)", p: "ぜひ、～（さ）せていただきたいんですが…", vi: "Em rất muốn ~ nhưng…", ex: "ぜひ、{行|い}かせていただきたいんですが…。", exvi: "Em rất muốn đi ạ, nhưng…" },
    { group: "Tiếc và xin lỗi (lịch sự)", p: "また{今度|こんど}、{誘|さそ}っていただければと{思|おも}います", vi: "Mong lần sau thầy/cô lại rủ em ạ", ex: "また{今度|こんど}、{誘|さそ}っていただければと{思|おも}います。", exvi: "Mong lần sau thầy/cô lại rủ em ạ." },
    { group: "Tiếc và xin lỗi (lịch sự)", p: "～なら、{大丈夫|だいじょうぶ}なんですが…", vi: "Nếu ~ thì em đi được ạ", ex: "{土曜日|どようび}なら、{大丈夫|だいじょうぶ}なんですが…。", exvi: "Nếu là thứ Bảy thì em đi được ạ…" },
    { group: "Tiếc và xin lỗi (thân mật)", p: "{悪|わる}いんだけど…", vi: "Xin lỗi nhé, nhưng…", ex: "{悪|わる}いんだけど、あしたはちょっと…。", exvi: "Xin lỗi nhé, ngày mai thì hơi…" },
    { group: "Tiếc và xin lỗi (thân mật)", p: "ぜひ、～たいんだけど…", vi: "Tớ rất muốn ~ nhưng…", ex: "ぜひ、{行|い}きたいんだけど…。", exvi: "Tớ rất muốn đi, nhưng…" },
    { group: "Tiếc và xin lỗi (thân mật)", p: "また{今度|こんど}、{誘|さそ}ってね", vi: "Lần sau lại rủ tớ nhé", ex: "また{今度|こんど}、{誘|さそ}ってね。", exvi: "Lần sau lại rủ tớ nhé." },
    { group: "Tiếc và xin lỗi (thân mật)", p: "～なら、{大丈夫|だいじょうぶ}なんだけど…", vi: "Nếu ~ thì tớ đi được", ex: "{土曜日|どようび}なら、{大丈夫|だいじょうぶ}なんだけど…。", exvi: "Nếu là thứ Bảy thì tớ đi được…" }
  ],
  model: {
    a: "{先生|せんせい}", b: "イー", scene: "Thầy/cô mời Yi đi ăn với cựu học sinh, Yi có việc nên từ chối. Yi nói thể lịch sự.",
    flow: [
      { step: "{誘|さそ}いを{断|ことわ}る", vi: "Nghe lời mời", lines: [
        ["A", "イーさん、{今|いま}、ちょっといい？", "Yi ơi, giờ em rảnh chút không?"],
        ["B", "はい。", "Vâng ạ."],
        ["A", "あした、{早明大学|そうめいだいがく}に{行|い}っている{卒業生|そつぎょうせい}と{一緒|いっしょ}に{食事|しょくじ}をすることになっているんだけどね。いい{機会|きかい}だから、イーさんも{一緒|いっしょ}にどうかなと{思|おも}って…。", "Mai thầy/cô đi ăn với một cựu học sinh đang học Đại học Somei. Dịp tốt nên thầy/cô muốn rủ em đi cùng…"]] },
      { step: "{誘|さそ}いに{対|たい}するお{礼|れい}", vi: "Cảm ơn lời mời", lines: [
        ["B", "ありがとうございます。", "Em cảm ơn thầy/cô ạ."]] },
      { step: "{断|ことわ}りの{前置|まえお}き", vi: "Ngập ngừng", lines: [
        ["B", "でも、あのう、あしたですか。", "Nhưng mà, dạ, ngày mai ạ?"],
        ["A", "うん。ちょっと、{急|きゅう}なんだけど。", "Ừ. Hơi gấp một chút."]] },
      { step: "{理由|りゆう}の{説明|せつめい}", vi: "Nêu lý do", lines: [
        ["B", "それが、あしたは[[{前|まえ}から{友達|ともだち}にアルバイトの{代|か}わりを{頼|たの}まれていまして…]]。", "Chuyện là ngày mai em được bạn nhờ từ trước làm thêm thay ạ…"],
        ["A", "あ、そう。", "À, vậy à."]] },
      { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う1", vi: "Tỏ ý tiếc (lần 1)", lines: [
        ["B", "[[ぜひ、{行|い}かせていただきたいんですが]]、{前|まえ}から{約束|やくそく}しているものですから…。", "Em rất muốn đi, nhưng em đã hẹn từ trước rồi ạ…"],
        ["A", "そうか。じゃ、しかたないね。{一度|いちど}{紹介|しょうかい}したいと{思|おも}っていたんだけどね。", "Vậy à. Thế thì đành chịu. Thầy/cô định giới thiệu hai em với nhau."]] },
      { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う2", vi: "Tỏ ý tiếc (lần 2)", lines: [
        ["B", "とても{残念|ざんねん}なんですけど…。", "Em tiếc lắm ạ…"],
        ["A", "まあ、{急|きゅう}な{話|はなし}だったから。また、{今度|こんど}。", "Thôi, tại thầy/cô rủ gấp quá. Để lần sau nhé."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["B", "[[また{今度|こんど}、{誘|さそ}っていただければと{思|おも}います]]。{申|もう}し{訳|わけ}ありません。", "Mong lần sau thầy/cô lại rủ em ạ. Em xin lỗi thầy/cô."]] }
    ]
  },
  situations: [
    { t: "{友達|ともだち}から{寮|りょう}の{部屋|へや}で{一緒|いっしょ}にビデオを{見|み}ないかと{誘|さそ}われた。でも、あしたテストがあって、{勉強|べんきょう}しなければならない", vi: "Từ chối bạn rủ xem video vì mai có bài kiểm tra", dialogue: {
      a: "リン", b: "ラン", scene: "Rin rủ Lan xem video. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{誘|さそ}いを{断|ことわ}る", vi: "Nghe lời mời", lines: [
          ["A", "ねえ、{今晩|こんばん}、{寮|りょう}の{部屋|へや}で{一緒|いっしょ}にビデオを{見|み}ない？", "Này, tối nay sang phòng tớ ở ký túc xá xem video không?"]] },
        { step: "{誘|さそ}いに{対|たい}するお{礼|れい}", vi: "Cảm ơn lời mời", lines: [
          ["B", "わあ、ありがとう。", "Ôi, cảm ơn cậu."]] },
        { step: "{断|ことわ}りの{前置|まえお}き", vi: "Ngập ngừng", lines: [
          ["B", "でも、{今晩|こんばん}？{今晩|こんばん}はちょっと…。", "Nhưng tối nay á? Tối nay thì hơi…"],
          ["A", "{都合|つごう}が{悪|わる}いの？", "Cậu bận à?"]] },
        { step: "{理由|りゆう}の{説明|せつめい}", vi: "Nêu lý do", lines: [
          ["B", "うん、あしたテストがあって、{勉強|べんきょう}しなければならないんだ。", "Ừ, mai có bài kiểm tra nên tớ phải học."],
          ["A", "そうか。じゃ、しかたないね。", "Vậy à. Thế thì đành chịu."]] },
        { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う", vi: "Tỏ ý tiếc", lines: [
          ["B", "ぜひ、{見|み}たいんだけど…。ごめんね。", "Tớ rất muốn xem, nhưng… Xin lỗi nhé."],
          ["A", "いいよ。{気|き}にしないで。", "Không sao. Đừng bận tâm."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "また{今度|こんど}、{誘|さそ}ってね。", "Lần sau lại rủ tớ nhé."],
          ["A", "うん。テスト、{頑張|がんば}ってね。", "Ừ. Thi tốt nhé."]] }] } },
    { t: "{先輩|せんぱい}から、{土曜日|どようび}みんなで{一緒|いっしょ}にカラオケに{行|い}かないかと{誘|さそ}われた", vi: "Từ chối đàn anh rủ karaoke (lý do tự chọn: có ca làm thêm)", dialogue: {
      a: "{先輩|せんぱい}", b: "ミン", scene: "Đàn anh rủ Minh. Minh nói thể lịch sự, đàn anh nói thể thân mật.",
      flow: [
        { step: "{誘|さそ}いを{断|ことわ}る", vi: "Nghe lời mời", lines: [
          ["A", "ミンさん、{土曜日|どようび}、みんなで{一緒|いっしょ}にカラオケに{行|い}かない？", "Minh ơi, thứ Bảy mọi người đi karaoke, em đi cùng không?"]] },
        { step: "{誘|さそ}いに{対|たい}するお{礼|れい}", vi: "Cảm ơn lời mời", lines: [
          ["B", "ありがとうございます。", "Em cảm ơn anh ạ."]] },
        { step: "{断|ことわ}りの{前置|まえお}き", vi: "Ngập ngừng", lines: [
          ["B", "でも、あのう、{土曜日|どようび}ですか。", "Nhưng mà, dạ, thứ Bảy ạ?"],
          ["A", "うん。{都合|つごう}が{悪|わる}い？", "Ừ. Em bận à?"]] },
        { step: "{理由|りゆう}の{説明|せつめい}", vi: "Nêu lý do", lines: [
          ["B", "はい、それが、{土曜日|どようび}は{前|まえ}からアルバイトが{入|はい}っていまして…。", "Vâng, chuyện là thứ Bảy em có ca làm thêm từ trước rồi ạ…"],
          ["A", "そうか。じゃ、しかたないね。", "Vậy à. Thế thì đành chịu."]] },
        { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う", vi: "Tỏ ý tiếc", lines: [
          ["B", "ぜひ、{行|い}かせていただきたいんですが…。{申|もう}し{訳|わけ}ありません。", "Em rất muốn đi ạ, nhưng… Em xin lỗi anh."],
          ["A", "いいよ。また{今度|こんど}ね。", "Không sao. Để lần sau nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい。また{今度|こんど}、{誘|さそ}っていただければと{思|おも}います。", "Vâng. Mong lần sau anh lại rủ em ạ."]] }] } },
    { t: "{来週|らいしゅう}の{土曜日|どようび}に、{先生|せんせい}の{家|いえ}に{招待|しょうたい}された", vi: "Từ chối lời mời đến nhà thầy cô (lý do tự chọn: bạn đến chơi)", dialogue: {
      a: "{先生|せんせい}", b: "ラン", scene: "Thầy/cô mời Lan đến nhà. Lan nói thể lịch sự.",
      flow: [
        { step: "{誘|さそ}いを{断|ことわ}る", vi: "Nghe lời mời", lines: [
          ["A", "ランさん、{来週|らいしゅう}の{土曜日|どようび}、うちでパーティーをするんですが、{来|き}ませんか。", "Lan ơi, thứ Bảy tuần sau thầy/cô mở tiệc ở nhà, em đến không?"]] },
        { step: "{誘|さそ}いに{対|たい}するお{礼|れい}", vi: "Cảm ơn lời mời", lines: [
          ["B", "ありがとうございます。", "Em cảm ơn thầy/cô ạ."]] },
        { step: "{断|ことわ}りの{前置|まえお}き", vi: "Ngập ngừng", lines: [
          ["B", "でも、あのう、{来週|らいしゅう}の{土曜日|どようび}ですか。", "Nhưng mà, dạ, thứ Bảy tuần sau ạ?"],
          ["A", "ええ。{都合|つごう}が{悪|わる}いですか。", "Ừ. Em bận à?"]] },
        { step: "{理由|りゆう}の{説明|せつめい}", vi: "Nêu lý do", lines: [
          ["B", "それが、その{日|ひ}は、{国|くに}の{友達|ともだち}が{遊|あそ}びに{来|く}ることになっていまして…。", "Chuyện là hôm đó em có hẹn bạn cùng nước đến chơi rồi ạ…"],
          ["A", "そうですか。じゃ、しかたないですね。", "Vậy à. Thế thì đành chịu nhỉ."]] },
        { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う", vi: "Tỏ ý tiếc", lines: [
          ["B", "とても{残念|ざんねん}なんですけど…。{申|もう}し{訳|わけ}ありません。", "Em tiếc lắm ạ… Em xin lỗi thầy/cô."],
          ["A", "いいえ。{友達|ともだち}と{楽|たの}しんでくださいね。", "Không sao. Em chơi vui với bạn nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい。また{今度|こんど}、{誘|さそ}っていただければと{思|おも}います。", "Vâng. Mong lần sau thầy/cô lại rủ em ạ."]] }] } },
    { t: "{友達|ともだち}から{来月|らいげつ}の{初|はじ}めに{引|ひ}っ{越|こ}しをするので、{手伝|てつだ}ってくれないかと{頼|たの}まれた。でも、その{日|ひ}はアルバイトが{休|やす}めない", vi: "Từ chối giúp bạn chuyển nhà vì không nghỉ làm thêm được", dialogue: {
      a: "リン", b: "ミン", scene: "Rin nhờ Minh giúp chuyển nhà. Hai người là bạn, thể thân mật. Đây là lời nhờ nên không cần bước cảm ơn.",
      flow: [
        { step: "{依頼|いらい}を{断|ことわ}る", vi: "Nghe lời nhờ", lines: [
          ["A", "ねえ、{来月|らいげつ}の{三日|みっか}に{引|ひ}っ{越|こ}しをするんだけど、{手伝|てつだ}ってくれない？", "Này, mùng 3 tháng sau tớ chuyển nhà, cậu giúp tớ được không?"]] },
        { step: "{断|ことわ}りの{前置|まえお}き", vi: "Ngập ngừng", lines: [
          ["B", "えっ、{三日|みっか}？{三日|みっか}はちょっと…。", "Hả, mùng 3 á? Mùng 3 thì hơi…"],
          ["A", "{都合|つごう}が{悪|わる}いの？", "Cậu bận à?"]] },
        { step: "{理由|りゆう}の{説明|せつめい}", vi: "Nêu lý do", lines: [
          ["B", "うん、{悪|わる}いんだけど、その{日|ひ}はアルバイトが{休|やす}めないんだ。", "Ừ, xin lỗi nhé, hôm đó tớ không nghỉ làm thêm được."],
          ["A", "そうか。じゃ、しかたないね。", "Vậy à. Thế thì đành chịu."]] },
        { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う", vi: "Tỏ ý tiếc", lines: [
          ["B", "{役|やく}に{立|た}てなくて、ごめんね。{四日|よっか}なら、{大丈夫|だいじょうぶ}なんだけど…。", "Xin lỗi vì không giúp được cậu nhé. Nếu là mùng 4 thì tớ giúp được…"],
          ["A", "{本当|ほんとう}？じゃ、{四日|よっか}に{片付|かたづ}けを{手伝|てつだ}ってくれる？", "Thật à? Vậy mùng 4 cậu giúp tớ dọn dẹp nhé?"]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "うん、いいよ。", "Ừ, được."],
          ["A", "ありがとう。{助|たす}かるよ。", "Cảm ơn cậu. Đỡ cho tớ quá."]] }] } },
    { t: "{先輩|せんぱい}からあしたカメラを{貸|か}してくれないかと{頼|たの}まれた", vi: "Từ chối cho đàn anh mượn máy ảnh (lý do tự chọn: mình cũng cần dùng)", dialogue: {
      a: "{先輩|せんぱい}", b: "ハー", scene: "Đàn anh hỏi mượn máy ảnh. Hà nói thể lịch sự, đàn anh nói thể thân mật. Đây là lời nhờ nên không cần bước cảm ơn.",
      flow: [
        { step: "{依頼|いらい}を{断|ことわ}る", vi: "Nghe lời nhờ", lines: [
          ["A", "ハーさん、あした、カメラを{貸|か}してくれない？", "Hà ơi, mai cho anh mượn máy ảnh được không?"]] },
        { step: "{断|ことわ}りの{前置|まえお}き", vi: "Ngập ngừng", lines: [
          ["B", "あのう、あしたですか。{申|もう}し{訳|わけ}ないのですが、あしたはちょっと…。", "Dạ, ngày mai ạ? Em rất xin lỗi nhưng ngày mai thì hơi…"],
          ["A", "あ、{使|つか}うの？", "À, em dùng à?"]] },
        { step: "{理由|りゆう}の{説明|せつめい}", vi: "Nêu lý do", lines: [
          ["B", "はい。わたしも{授業|じゅぎょう}の{課題|かだい}で{使|つか}う{予定|よてい}がありまして…。", "Vâng. Em cũng có việc phải dùng cho bài tập trên lớp ạ…"],
          ["A", "そうか。じゃ、しかたないね。", "Vậy à. Thế thì đành chịu."]] },
        { step: "{残念|ざんねん}な{気持|きも}ちを{言|い}う", vi: "Tỏ ý tiếc", lines: [
          ["B", "お{役|やく}に{立|た}てなくて、すみません。あさってなら、{大丈夫|だいじょうぶ}なんですが…。", "Em xin lỗi vì không giúp được anh. Nếu là ngày kia thì được ạ…"],
          ["A", "ううん、いいよ。{急|きゅう}に{頼|たの}んで、ごめんね。", "Không sao. Anh hỏi gấp quá, xin lỗi nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "いいえ。{申|もう}し{訳|わけ}ありません。", "Không ạ. Em xin lỗi anh."]] }] } }
  ]
};
