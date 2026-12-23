N7.lessons["kaiwa-15"] = {
  goal: "Biết hỏi thăm người đang gặp khó và ngỏ ý giúp, biết cảm ơn khi được giúp.",
  vocab: [
    // Giúp đỡ
    ["{手伝|てつだ}い", "sự giúp đỡ"], ["{申|もう}し{出|で}る", "ngỏ ý, đề nghị"], ["{手伝|てつだ}う", "giúp một tay"], ["{助|たす}かる", "đỡ quá, may quá"], ["～のおかげで", "nhờ có ~"], ["{困|こま}る", "gặp khó khăn"], ["{用|よう}", "việc cần"], ["{大変|たいへん}な", "vất vả"], ["{係|かか}り", "người phụ trách"], ["{得意|とくい}な", "giỏi, có sở trường"], ["{探|さが}す", "tìm"],
    // Mang, dọn, chuẩn bị
    ["{会場作|かいじょうづく}り", "việc chuẩn bị hội trường"], ["{進学説明会|しんがくせつめいかい}", "buổi giới thiệu học lên"], ["{自習室|じしゅうしつ}", "phòng tự học"], ["{机|つくえ}", "bàn"], ["{運|はこ}ぶ", "chuyển, khuân"], ["{持|も}つ", "cầm, xách"], ["{荷物|にもつ}", "hành lý, đồ đạc"], ["{重|おも}い", "nặng"], ["ビデオ", "băng video"], ["{引|ひ}っ{越|こ}し", "việc chuyển nhà"], ["{片付|かたづ}け", "việc dọn dẹp"], ["パソコン{入力|にゅうりょく}", "nhập liệu máy tính"],
    // Chỉ đường
    ["{案内|あんない}する", "dẫn đường"], ["{行|い}き{方|かた}", "cách đi"], ["{道|みち}に{迷|まよ}う", "lạc đường"], ["{信号|しんごう}", "đèn giao thông"], ["{曲|ま}がる", "rẽ"], ["{親切|しんせつ}な", "tốt bụng"],
    // Bạn ốm, bạn bận
    ["{風邪|かぜ}", "cảm"], ["{熱|ねつ}がある", "bị sốt"], ["{寝|ね}ている", "đang nằm, đang ngủ"], ["{具合|ぐあい}", "tình trạng sức khỏe"], ["{飲|の}み{物|もの}", "đồ uống"], ["ゼリー", "thạch"], ["{昼休|ひるやす}み", "giờ nghỉ trưa"], ["{昼|ひる}ご{飯|はん}", "bữa trưa"], ["{面接練習|めんせつれんしゅう}", "luyện phỏng vấn"], ["{単位|たんい}を{取|と}る", "lấy được tín chỉ"]
  ],
  patterns: [
    { group: "Ngỏ ý giúp (lịch sự)", p: "お（ご）～しましょうか", form: "お ＋ V-ます (bỏ ます) ＋ しましょうか", vi: "Để em ~ giúp nhé ạ?", ex: "{先生|せんせい}、{荷物|にもつ}、お{持|も}ちしましょうか。", exvi: "Thưa thầy/cô, để em xách hành lý giúp nhé ạ?", note: "Danh từ Hán Nhật dùng ご: ご{案内|あんない}しましょうか." },
    { group: "Ngỏ ý giúp (lịch sự)", p: "お（ご）～します", form: "お ＋ V-ます (bỏ ます) ＋ します", vi: "Để em ~ ạ", ex: "{駅|えき}までご{案内|あんない}します。", exvi: "Để tôi dẫn đường đến ga ạ.", note: "Chắc chắn hơn ～しましょうか, dùng khi đã biết người kia cần giúp." },
    { group: "Ngỏ ý giúp (lịch sự)", p: "（わたしに）～（さ）せてください", form: "V-(さ)せて ＋ ください", vi: "Xin hãy để em ~", ex: "わたしに{係|かか}りをやらせてください。", exvi: "Xin hãy để em làm người phụ trách." },
    { group: "Ngỏ ý giúp (lịch sự)", p: "わたしでよければ、～ましょうか", vi: "Nếu không ngại thì để em ~ nhé ạ?", ex: "わたしでよければ、お{手伝|てつだ}いしましょうか。", exvi: "Nếu không ngại thì để em giúp nhé ạ?", note: "Cách nói khiêm tốn, có trong mục コラム của sách." },
    { group: "Ngỏ ý giúp (thân mật)", p: "～てあげようか", form: "V-て ＋ あげようか", vi: "Để tớ ~ cho nhé?", ex: "{何|なに}か{作|つく}ってあげようか。", exvi: "Để tớ nấu gì cho cậu nhé?", note: "Không dùng với thầy cô, nghe như ban ơn." },
    { group: "Ngỏ ý giúp (thân mật)", p: "～（よ）うか", form: "V-(よ)う ＋ か", vi: "Để tớ ~ nhé?", ex: "{荷物|にもつ}、{持|も}とうか。", exvi: "Để tớ xách đồ cho nhé?" },
    { group: "Cảm ơn (lịch sự)", p: "～のおかげで、～ました", form: "N の ＋ おかげで", vi: "Nhờ có ~ mà em đã ~", ex: "{先生|せんせい}のおかげで、{面接|めんせつ}がうまくいきました。", exvi: "Nhờ thầy/cô mà em phỏng vấn tốt ạ." },
    { group: "Cảm ơn (lịch sự)", p: "ありがとうございました。{助|たす}かりました。", vi: "Cảm ơn ạ. May quá ạ.", ex: "{先生|せんせい}のおかげで、{日本語|にほんご}が{上手|じょうず}になりました。ありがとうございました。", exvi: "Nhờ thầy/cô mà em giỏi tiếng Nhật hơn. Em cảm ơn thầy/cô ạ." },
    { group: "Cảm ơn (thân mật)", p: "～のおかげで、～た", form: "N の ＋ おかげで", vi: "Nhờ có ~ mà tớ đã ~", ex: "ランさんのおかげで、{単位|たんい}が{取|と}れたよ。", exvi: "Nhờ Lan mà tớ lấy được tín chỉ đấy." },
    { group: "Cảm ơn (thân mật)", p: "ありがとう。{助|たす}かった。", vi: "Cảm ơn cậu. Đỡ quá.", ex: "{引|ひ}っ{越|こ}しの{片付|かたづ}けが{早|はや}く{終|お}わったよ。{助|たす}かった。", exvi: "Dọn nhà xong sớm rồi. Đỡ cho tớ quá." }
  ],
  model: {
    a: "ジョン", b: "{先生|せんせい}", scene: "John nghe tiếng động ở tầng 2, thấy thầy/cô đang chuẩn bị hội trường nên ngỏ ý giúp. John nói thể lịch sự.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "{先生|せんせい}、[[ちょっとよろしいですか]]。", "Thưa thầy/cô, em xin phép một chút được không ạ?"],
        ["B", "ああ、ジョンさん。どうしたんですか。{何|なに}か{用|よう}？", "À, John. Sao thế? Có việc gì à?"]] },
      { step: "{事情|じじょう}を{聞|き}く", vi: "Hỏi chuyện", lines: [
        ["A", "いえ、{今|いま}まで1{階|かい}の{自習室|じしゅうしつ}で{勉強|べんきょう}していたんですが、{何|なに}か{大|おお}きい{音|おと}がしたので…。[[2{階|かい}で{何|なに}かあったんですか]]。", "Dạ không, nãy giờ em học ở phòng tự học tầng 1, mà nghe có tiếng gì to quá… Trên tầng 2 có chuyện gì vậy ạ?"],
        ["B", "あした、{学校|がっこう}で{進学説明会|しんがくせつめいかい}があるので、{先生|せんせい}がたと{会場作|かいじょうづく}りをしているんです。", "Mai trường có buổi giới thiệu học lên nên tôi đang chuẩn bị hội trường với các thầy cô khác."]] },
      { step: "{申|もう}し{出|で}る", vi: "Ngỏ ý giúp", lines: [
        ["A", "ああ、そうですか。{会場作|かいじょうづく}り、{大変|たいへん}そうですねえ。[[わたしもお{手伝|てつだ}いしましょうか]]。", "À, vậy ạ. Chuẩn bị hội trường trông vất vả quá. Để em giúp một tay nhé ạ?"],
        ["B", "ええっ、{本当|ほんとう}？", "Ôi, thật à?"],
        ["A", "はい。ちょうど{勉強|べんきょう}も{終|お}わって、{帰|かえ}ろうと{思|おも}っていたところなんです。", "Vâng. Em vừa học xong, đang định về ạ."],
        ["B", "{助|たす}かるなあ。じゃ、この{机|つくえ}、{運|はこ}んでくれる？", "Đỡ quá. Vậy em chuyển cái bàn này giúp nhé?"],
        ["A", "はい。", "Vâng ạ."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc, sau khi chuẩn bị xong", lines: [
        ["B", "{今日|きょう}は、{本当|ほんとう}にありがとう。[[ジョンさんのおかげで、{早|はや}く{終|お}わったよ。{助|たす}かった]]。", "Hôm nay cảm ơn em nhiều. Nhờ John mà xong sớm đấy. Đỡ quá."],
        ["A", "いいえ。", "Không có gì ạ."],
        ["B", "じゃ、{気|き}をつけて{帰|かえ}ってね。", "Vậy em về cẩn thận nhé."],
        ["A", "はい、[[お{先|さき}に{失礼|しつれい}します]]。さようなら。", "Vâng, em xin phép về trước ạ. Em chào thầy/cô."],
        ["B", "はい、さよなら。またあした。", "Ừ, chào em. Mai gặp."]] }
    ]
  },
  situations: [
    { t: "{先生|せんせい}が{授業|じゅぎょう}で{使|つか}うビデオを{運|はこ}んでいるが、{重|おも}くて{大変|たいへん}そうだ", vi: "Thầy cô đang khuân băng video, trông nặng", dialogue: {
      a: "ラン", b: "{先生|せんせい}", scene: "Lan gặp thầy/cô ở hành lang. Lan nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{先生|せんせい}、こんにちは。", "Em chào thầy/cô ạ."],
          ["B", "ああ、ランさん。こんにちは。", "À, Lan. Chào em."]] },
        { step: "{事情|じじょう}を{聞|き}く", vi: "Hỏi chuyện", lines: [
          ["A", "{重|おも}そうですね。どこまで{運|はこ}ぶんですか。", "Trông nặng quá ạ. Thầy/cô chuyển đến đâu ạ?"],
          ["B", "2{階|かい}の{教室|きょうしつ}までです。{授業|じゅぎょう}で{使|つか}うビデオなんです。", "Đến phòng học tầng 2. Là băng video dùng trong giờ học."]] },
        { step: "{申|もう}し{出|で}る", vi: "Ngỏ ý giúp", lines: [
          ["A", "お{持|も}ちしましょうか。", "Để em cầm giúp nhé ạ?"],
          ["B", "えっ、いいんですか。", "Ồ, được à?"],
          ["A", "はい、わたしも2{階|かい}に{行|い}くところなんです。", "Vâng, em cũng đang lên tầng 2 ạ."],
          ["B", "{助|たす}かります。じゃ、お{願|ねが}いします。", "Đỡ quá. Vậy nhờ em."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc, khi đã đến phòng học", lines: [
          ["B", "ランさんのおかげで、{早|はや}く{運|はこ}べました。ありがとう。", "Nhờ Lan mà chuyển nhanh thật. Cảm ơn em."],
          ["A", "いいえ。じゃ、{失礼|しつれい}します。", "Không có gì ạ. Vậy em xin phép."]] }] } },
    { t: "おじいさんが、{駅|えき}までの{行|い}き{方|かた}が{分|わ}からなくて{困|こま}っている", vi: "Cụ ông không biết đường đến ga", dialogue: {
      a: "ミン", b: "おじいさん", scene: "Minh gặp một cụ ông trên đường. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、すみません。{何|なに}かお{困|こま}りですか。", "Xin lỗi, ông đang gặp khó khăn gì ạ?"],
          ["B", "ええ、ちょっと…。", "Ừ, hơi…"]] },
        { step: "{事情|じじょう}を{聞|き}く", vi: "Hỏi chuyện", lines: [
          ["A", "どうしたんですか。", "Có chuyện gì vậy ạ?"],
          ["B", "{駅|えき}までの{行|い}き{方|かた}が{分|わ}からないんです。", "Tôi không biết đường đến ga."]] },
        { step: "{申|もう}し{出|で}る", vi: "Ngỏ ý giúp", lines: [
          ["A", "わたしでよければ、ご{案内|あんない}しましょうか。", "Nếu ông không ngại thì để cháu dẫn đường nhé ạ?"],
          ["B", "えっ、いいんですか。", "Ồ, được à?"],
          ["A", "はい。わたしも{駅|えき}へ{行|い}くところなんです。", "Vâng. Cháu cũng đang ra ga ạ."],
          ["B", "{助|たす}かります。じゃ、お{願|ねが}いします。", "May quá. Vậy nhờ cháu."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc, khi đã đến ga", lines: [
          ["A", "ここが{駅|えき}です。", "Ga đây ạ."],
          ["B", "おかげさまで、{助|たす}かりました。ありがとうございました。", "Nhờ cháu mà may quá. Cảm ơn cháu."],
          ["A", "いいえ。お{気|き}をつけて。", "Không có gì ạ. Ông đi cẩn thận ạ."]] }] } },
    { t: "パソコン{入力|にゅうりょく}のアルバイトをしてくれる{人|ひと}がいなくて、{先生|せんせい}が{困|こま}っている", vi: "Thầy cô chưa tìm được người làm thêm nhập liệu", dialogue: {
      a: "ハー", b: "{先生|せんせい}", scene: "Hà nói với thầy/cô. Hà nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{先生|せんせい}、{今|いま}、ちょっとよろしいですか。", "Thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、ハーさん。{何|なん}ですか。", "Ừ, Hà. Gì vậy?"]] },
        { step: "{事情|じじょう}を{聞|き}く", vi: "Hỏi chuyện", lines: [
          ["A", "アルバイトの{人|ひと}を{探|さが}していると{聞|き}いたんですが…。", "Em nghe nói thầy/cô đang tìm người làm thêm ạ…"],
          ["B", "ええ、パソコン{入力|にゅうりょく}をしてくれる{人|ひと}がいなくて、{困|こま}っているんです。", "Ừ, không có ai nhập liệu máy tính giúp nên tôi đang khó."]] },
        { step: "{申|もう}し{出|で}る", vi: "Ngỏ ý giúp", lines: [
          ["A", "わたしにやらせてください。パソコンは{得意|とくい}なんです。", "Xin hãy để em làm. Em giỏi máy tính ạ."],
          ["B", "えっ、{本当|ほんとう}ですか。{来週|らいしゅう}からできますか。", "Ồ, thật à? Từ tuần sau em làm được không?"],
          ["A", "はい、{大丈夫|だいじょうぶ}です。", "Vâng, được ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "{助|たす}かります。ありがとう。", "Đỡ quá. Cảm ơn em."],
          ["A", "いいえ。よろしくお{願|ねが}いします。", "Không có gì ạ. Mong thầy/cô giúp đỡ ạ."]] }] } },
    { t: "{友達|ともだち}が{学校|がっこう}を{休|やす}んだ。{電話|でんわ}をしたら、{風邪|かぜ}で{熱|ねつ}があり、{何|なに}もできずに{寝|ね}ていると{言|い}っている", vi: "Bạn nghỉ học vì sốt, gọi điện hỏi thăm", dialogue: {
      a: "リン", b: "ミン", scene: "Rin gọi điện cho Minh. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "もしもし、ミンさん？リンだけど。", "A lô, Minh à? Rin đây."],
          ["B", "ああ、リンさん。", "À, Rin."]] },
        { step: "{事情|じじょう}を{聞|き}く", vi: "Hỏi chuyện", lines: [
          ["A", "{今日|きょう}、{学校|がっこう}を{休|やす}んだよね。どうしたの？", "Hôm nay cậu nghỉ học nhỉ. Sao thế?"],
          ["B", "{風邪|かぜ}で{熱|ねつ}があって、ずっと{寝|ね}ているんだ。{何|なに}もできなくて…。", "Tớ bị cảm, sốt nên nằm suốt. Chẳng làm được gì…"],
          ["A", "えっ、{大変|たいへん}だね。ご{飯|はん}は{食|た}べた？", "Hả, khổ thân cậu. Ăn cơm chưa?"],
          ["B", "ううん、まだ。", "Chưa."]] },
        { step: "{申|もう}し{出|で}る", vi: "Ngỏ ý giúp", lines: [
          ["A", "じゃ、{何|なに}か{買|か}ってこようか。", "Vậy để tớ mua gì mang sang nhé?"],
          ["B", "えっ、いいの？", "Hả, được à?"],
          ["A", "うん。{何|なに}がいい？", "Ừ. Cậu muốn gì?"],
          ["B", "じゃ、{飲|の}み{物|もの}とゼリー、お{願|ねが}い。", "Vậy nhờ cậu mua đồ uống với thạch."],
          ["A", "{分|わ}かった。すぐ{行|い}くね。", "Ừ. Tớ sang ngay nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "ありがとう。{助|たす}かるよ。", "Cảm ơn cậu. Đỡ cho tớ quá."],
          ["A", "ううん。お{大事|だいじ}に。", "Không có gì. Cậu giữ sức khỏe nhé."]] }] } },
    { t: "{昼休|ひるやす}みだが、{友達|ともだち}は{先生|せんせい}と{面接練習|めんせつれんしゅう}があって、{昼|ひる}ご{飯|はん}を{買|か}いに{行|い}けない", vi: "Giờ nghỉ trưa bạn bận luyện phỏng vấn, không đi mua cơm được", dialogue: {
      a: "ラン", b: "{田中|たなか}", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{田中|たなか}さん、{昼|ひる}ご{飯|はん}、{食|た}べに{行|い}かない？", "Tanaka ơi, đi ăn trưa không?"],
          ["B", "ごめん。{今日|きょう}は{行|い}けないんだ。", "Xin lỗi. Hôm nay tớ không đi được."]] },
        { step: "{事情|じじょう}を{聞|き}く", vi: "Hỏi chuyện", lines: [
          ["A", "どうしたの？", "Sao thế?"],
          ["B", "{今|いま}から{先生|せんせい}と{面接練習|めんせつれんしゅう}があって、{昼|ひる}ご{飯|はん}を{買|か}いに{行|い}けないんだ。", "Giờ tớ phải luyện phỏng vấn với thầy cô nên không đi mua cơm trưa được."]] },
        { step: "{申|もう}し{出|で}る", vi: "Ngỏ ý giúp", lines: [
          ["A", "じゃ、わたしが{買|か}ってきてあげようか。", "Vậy để tớ mua về cho nhé?"],
          ["B", "えっ、いいの？", "Hả, được à?"],
          ["A", "うん。{何|なに}がいい？", "Ừ. Cậu muốn ăn gì?"],
          ["B", "じゃ、パンとお{茶|ちゃ}、お{願|ねが}い。", "Vậy nhờ cậu mua bánh mì với trà."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc, sau buổi luyện", lines: [
          ["A", "はい、パンとお{茶|ちゃ}。", "Đây, bánh mì với trà."],
          ["B", "ありがとう。ランさんのおかげで、{昼|ひる}ご{飯|はん}が{食|た}べられるよ。{助|たす}かった。", "Cảm ơn cậu. Nhờ Lan mà tớ có cơm trưa ăn. Đỡ quá."],
          ["A", "ううん、いいよ。", "Không có gì đâu."]] }] } }
  ]
};
