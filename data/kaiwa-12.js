N7.lessons["kaiwa-12"] = {
  goal: "Biết xin phép quản lý nghỉ làm, đổi ngày, và xin phép người quen, bạn bè.",
  vocab: [
    // Xin phép
    ["{許可|きょか}", "sự cho phép"], ["{求|もと}める", "xin, yêu cầu"], ["{変更|へんこう}する", "thay đổi"], ["{日|ひ}にち", "ngày"], ["{曜日|ようび}", "thứ trong tuần"], ["お{願|ねが}い", "điều muốn nhờ"], ["{事情|じじょう}", "hoàn cảnh, lý do"], ["{相談|そうだん}", "sự bàn bạc"], ["どうしても", "bằng mọi giá, nhất định"],
    // Làm thêm
    ["アルバイト{先|さき}", "chỗ làm thêm"], ["{店長|てんちょう}", "quản lý cửa hàng"], ["{店員|てんいん}", "nhân viên cửa hàng"], ["{上司|じょうし}", "cấp trên"], ["{休|やす}む", "nghỉ"], ["{辞|や}める", "nghỉ việc, bỏ"], ["{採用|さいよう}する", "tuyển dụng"], ["{減|へ}らす", "giảm bớt"], ["{人|ひと}が{足|た}りない", "thiếu người"], ["{困|こま}る", "khó xử"], ["しょうがない", "đành chịu"], ["{遅刻|ちこく}する", "đi muộn"], ["{突然|とつぜん}", "đột ngột"],
    // Thời gian, thi cử
    ["{毎週|まいしゅう}", "mỗi tuần"], ["{来月|らいげつ}", "tháng sau"], ["{再来週|さらいしゅう}", "tuần sau nữa"], ["1{週間|しゅうかん}", "một tuần"], ["{今月|こんげつ}の{末|すえ}", "cuối tháng này"], ["{試験|しけん}を{受|う}ける", "dự thi"], ["{大事|だいじ}な", "quan trọng"],
    // Tình huống khác
    ["{気分|きぶん}が{悪|わる}い", "khó chịu trong người"], ["{掃除中|そうじちゅう}", "đang dọn dẹp"], ["{我慢|がまん}する", "chịu đựng, nhịn"], ["{床|ゆか}がぬれている", "sàn nhà bị ướt"], ["たばこを{吸|す}う", "hút thuốc"], ["{大嫌|だいきら}いな", "rất ghét"], ["{招待|しょうたい}される", "được mời"], ["{連|つ}れて{行|い}く", "dẫn theo"], ["{生活|せいかつ}", "cuộc sống"], ["{興味|きょうみ}がある", "có quan tâm, hứng thú"], ["{知|し}り{合|あ}い", "người quen"], ["スピーチの{原稿|げんこう}", "bản thảo bài nói"], ["{人数分|にんずうぶん}", "đủ số người"], ["{至急|しきゅう}", "gấp"], ["{急|いそ}ぐ", "vội, gấp"], ["{職員室|しょくいんしつ}", "phòng giáo viên"], ["コピー{機|き}", "máy photocopy"]
  ],
  patterns: [
    { group: "Mở lời", p: "ちょっとお{願|ねが}いがあるんですが…", vi: "Em có chút việc muốn xin ạ…", ex: "{店長|てんちょう}、すみません。ちょっとお{願|ねが}いがあるんですが…。", exvi: "Quản lý ơi, xin lỗi, em có chút việc muốn xin ạ…", note: "Lịch sự. Với bạn bè: ちょっとお{願|ねが}いがあるんだけど…" },
    { group: "Mở lời", p: "～のことなんですが", vi: "Về chuyện ~ ạ", ex: "{実|じつ}は、アルバイトの{曜日|ようび}のことなんですが。", exvi: "Thật ra là về chuyện ngày làm thêm ạ." },
    { group: "Xin phép làm (lịch sự)", p: "～ので、お～してもよろしいでしょうか", form: "お ＋ V-ます (bỏ ます) ＋ しても", vi: "Vì ~, em xin phép ~ được không ạ?", ex: "{辞書|じしょ}を{忘|わす}れたので、お{借|か}りしてもよろしいでしょうか。", exvi: "Vì em quên từ điển nên em xin mượn được không ạ?", note: "Lịch sự nhất trong nhóm. Dùng khi việc mình làm có liên quan đến người nghe." },
    { group: "Xin phép làm (lịch sự)", p: "～ので、～てもいいでしょうか", form: "V-て ＋ もいいでしょうか", vi: "Vì ~, em ~ được không ạ?", ex: "{気分|きぶん}が{悪|わる}いので、{外|そと}で{少|すこ}し{休|やす}んでもいいでしょうか。", exvi: "Vì em khó chịu trong người nên em ra ngoài nghỉ một chút được không ạ?" },
    { group: "Xin phép làm (lịch sự)", p: "～ので、～てもいいですか", form: "V-て ＋ もいいですか", vi: "Vì ~, tôi ~ được không?", ex: "{暑|あつ}いので、{窓|まど}を{開|あ}けてもいいですか。", exvi: "Vì nóng quá nên tôi mở cửa sổ được không?" },
    { group: "Xin phép làm (thân mật)", p: "～から、～てもいい？／～てもいいかなあ", form: "V-て ＋ もいい？", vi: "Vì ~, tớ ~ được không?", ex: "{疲|つか}れたから、たばこ、1{本|ぽん}だけ{吸|す}ってもいい？", exvi: "Tớ mệt quá, hút một điếu thôi được không?" },
    { group: "Xin cho mình làm (lịch sự)", p: "～ので、～（さ）せていただけませんか／～（さ）せていただきたいんですが", form: "V-(さ)せて ＋ いただけませんか", vi: "Vì ~, xin cho phép em ~ ạ", ex: "{来月|らいげつ}{大学|だいがく}の{試験|しけん}を{受|う}けるので、{今月|こんげつ}の{末|すえ}でバイトを{辞|や}めさせていただきたいんですが。", exvi: "Tháng sau em thi đại học nên em muốn xin nghỉ làm từ cuối tháng này ạ." },
    { group: "Xin cho mình làm (lịch sự)", p: "～ので、～（さ）せてもらえませんか／～（さ）せてもらいたいんですが", form: "V-(さ)せて ＋ もらえませんか", vi: "Vì ~, cho tôi ~ được không ạ?", ex: "{我慢|がまん}できないので、トイレを{使|つか}わせてもらえませんか。", exvi: "Tôi không nhịn được nên cho tôi dùng nhà vệ sinh được không ạ?", note: "Nhẹ hơn ～せていただけませんか một bậc." },
    { group: "Xin cho mình làm (thân mật)", p: "～から、～（さ）せてもらえない？／～（さ）せてもらいたいんだけど", form: "V-(さ)せて ＋ もらえない？", vi: "Vì ~, cho tớ ~ được không?", ex: "このCD、{好|す}きだから、ちょっと{聴|き}かせてもらえない？", exvi: "Tớ thích CD này, cho tớ nghe một chút được không?" }
  ],
  model: {
    a: "{留学生|りゅうがくせい}", b: "{店長|てんちょう}", scene: "Du học sinh làm thêm ở cửa hàng tiện lợi xin nghỉ thứ Năm. Du học sinh nói thể lịch sự, quản lý nói thể thân mật.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "{店長|てんちょう}、すみません。[[{今|いま}、ちょっとよろしいですか]]。", "Quản lý ơi, xin lỗi. Bây giờ em xin phép một chút được không ạ?"],
        ["B", "うん、いいよ。", "Ừ, được."],
        ["A", "ちょっとお{願|ねが}いがあるんですが…。", "Em có chút việc muốn xin ạ…"],
        ["B", "{何|なに}？", "Gì vậy?"]] },
      { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
        ["A", "{実|じつ}は、アルバイトの[[{曜日|ようび}のことなんですが]]。", "Thật ra là về chuyện ngày làm thêm ạ."],
        ["B", "うん。", "Ừ."]] },
      { step: "{許可|きょか}を{求|もと}める", vi: "Xin phép", lines: [
        ["A", "{今|いま}まで{月曜日|げつようび}から{金曜日|きんようび}までアルバイトに{入|はい}っていましたが、{来月|らいげつ}から[[{木曜日|もくようび}は{休|やす}ませていただけませんか]]。", "Đến giờ em làm từ thứ Hai đến thứ Sáu, nhưng từ tháng sau cho em nghỉ thứ Năm được không ạ?"],
        ["B", "えっ、{木曜日|もくようび}！{何|なん}で？", "Hả, thứ Năm! Sao thế?"]] },
      { step: "{事情説明|じじょうせつめい}", vi: "Giải thích lý do", lines: [
        ["A", "ええ、あの…、[[{毎週|まいしゅう}{金曜日|きんようび}に{試験|しけん}があるので、{木曜日|もくようび}は{勉強|べんきょう}したいんです]]。", "Dạ… thứ Sáu tuần nào em cũng có bài kiểm tra nên thứ Năm em muốn học ạ."],
        ["B", "でも、{月曜日|げつようび}から{金曜日|きんようび}までしてくれるって{言|い}うから、{採用|さいよう}したんだよ。{本当|ほんとう}に{困|こま}るなあ！", "Nhưng vì em nói làm được từ thứ Hai đến thứ Sáu nên anh/chị mới nhận. Khó cho anh/chị quá!"],
        ["A", "[[{申|もう}し{訳|わけ}ありません]]。", "Em xin lỗi ạ."],
        ["B", "しょうがないなあ。{勉強|べんきょう}が{大事|だいじ}だからね。でも、これ{以上|いじょう}バイトの{日|ひ}を{減|へ}らさないでね。", "Đành chịu vậy. Học mới quan trọng mà. Nhưng đừng giảm thêm ngày làm nữa nhé."]] },
      { step: "{許可|きょか}へのお{礼|れい}", vi: "Cảm ơn vì được cho phép", lines: [
        ["A", "はい。{木曜日|もくようび}だけでいいんです。[[ありがとうございます]]。", "Vâng. Em chỉ xin nghỉ thứ Năm thôi. Em cảm ơn ạ."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["B", "…{分|わ}かったよ。じゃあ、{来月|らいげつ}からね。", "…Hiểu rồi. Vậy từ tháng sau nhé."],
        ["A", "はい。ありがとうございます。", "Vâng. Em cảm ơn ạ."]] }
    ]
  },
  situations: [
    { t: "{駅|えき}の{掃除|そうじ}のおばさんに：{掃除中|そうじちゅう}だが、{我慢|がまん}できないので、{駅|えき}のトイレをすぐ{使|つか}いたい", vi: "Xin cô lao công cho dùng nhà vệ sinh đang dọn", dialogue: {
      a: "ラン", b: "{掃除|そうじ}の{人|ひと}", scene: "Lan nói với người dọn vệ sinh ở ga. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、すみません。{今|いま}、ちょっとよろしいですか。", "Xin lỗi, bây giờ tôi xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Vâng, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "トイレのことなんですが。", "Về nhà vệ sinh ạ."],
          ["B", "すみません。{今|いま}、{掃除中|そうじちゅう}なんです。", "Xin lỗi, giờ tôi đang dọn."]] },
        { step: "{許可|きょか}を{求|もと}める", vi: "Xin phép", lines: [
          ["A", "すみませんが、{使|つか}わせてもらえませんか。", "Xin lỗi, nhưng cho tôi dùng được không ạ?"],
          ["B", "えっ、{今|いま}ですか。", "Hả, bây giờ à?"]] },
        { step: "{事情説明|じじょうせつめい}", vi: "Giải thích lý do", lines: [
          ["A", "はい。どうしても{我慢|がまん}できないんです。", "Vâng. Tôi không thể nhịn được nữa ạ."],
          ["B", "そうですか。じゃ、いいですよ。どうぞ。", "Vậy à. Thế thì được. Mời vào."]] },
        { step: "{許可|きょか}へのお{礼|れい}", vi: "Cảm ơn vì được cho phép", lines: [
          ["A", "ありがとうございます。{助|たす}かります。", "Cảm ơn cô. May quá ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "{床|ゆか}がぬれていますから、{気|き}をつけてくださいね。", "Sàn ướt nên cẩn thận nhé."],
          ["A", "はい、{分|わ}かりました。", "Vâng ạ."]] }] } },
    { t: "アルバイト{先|さき}の{店長|てんちょう}に：{大学|だいがく}の{試験|しけん}が{再来週|さらいしゅう}あるので、{来週|らいしゅう}1{週間|しゅうかん}{休|やす}みたい", vi: "Xin quản lý nghỉ một tuần để ôn thi đại học", dialogue: {
      a: "ミン", b: "{店長|てんちょう}", scene: "Minh nói với quản lý. Minh nói thể lịch sự, quản lý nói thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{店長|てんちょう}、すみません。{今|いま}、ちょっとよろしいですか。", "Quản lý ơi, xin lỗi. Bây giờ em xin phép một chút được không ạ?"],
          ["B", "うん、いいよ。どうしたの？", "Ừ, được. Sao thế?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{来週|らいしゅう}のアルバイトのことなんですが。", "Về chuyện làm thêm tuần sau ạ."],
          ["B", "うん、{何|なに}？", "Ừ, gì vậy?"]] },
        { step: "{許可|きょか}を{求|もと}める", vi: "Xin phép", lines: [
          ["A", "{来週|らいしゅう}1{週間|しゅうかん}、{休|やす}ませてもらえませんか。", "Tuần sau cho em nghỉ một tuần được không ạ?"],
          ["B", "えっ、1{週間|しゅうかん}も？{何|なん}で？", "Hả, tận một tuần? Sao thế?"]] },
        { step: "{事情説明|じじょうせつめい}", vi: "Giải thích lý do", lines: [
          ["A", "{再来週|さらいしゅう}、{大学|だいがく}の{試験|しけん}があるので、{勉強|べんきょう}したいんです。", "Tuần sau nữa em thi đại học nên em muốn học ạ."],
          ["B", "{今|いま}、{人|ひと}が{足|た}りなくて、{困|こま}っているんだけどなあ。", "Giờ đang thiếu người, khó quá."],
          ["A", "{本当|ほんとう}にすみません。{大事|だいじ}な{試験|しけん}なんです。", "Em thật sự xin lỗi. Kỳ thi này quan trọng lắm ạ."],
          ["B", "しょうがないなあ。じゃ、いいよ。", "Đành chịu vậy. Thôi được."]] },
        { step: "{許可|きょか}へのお{礼|れい}", vi: "Cảm ơn vì được cho phép", lines: [
          ["A", "ありがとうございます。", "Em cảm ơn ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "{試験|しけん}が{終|お}わったら、ちゃんと{来|き}てね。", "Thi xong nhớ đi làm đầy đủ nhé."],
          ["A", "はい、もちろんです。", "Vâng, tất nhiên ạ."]] }] } },
    { t: "{友達|ともだち}に：{友達|ともだち}はたばこが{大嫌|だいきら}いだ。とても{疲|つか}れたので1{本|ぽん}だけ{吸|す}いたい", vi: "Xin bạn (rất ghét thuốc lá) cho hút một điếu", dialogue: {
      a: "{田中|たなか}", b: "リン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、{今|いま}、ちょっといい？", "Này, giờ rảnh chút không?"],
          ["B", "うん、{何|なに}？", "Ừ, gì thế?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "ちょっとお{願|ねが}いがあるんだけど…。", "Tớ có chút việc muốn xin…"],
          ["B", "どうしたの？", "Sao thế?"]] },
        { step: "{許可|きょか}を{求|もと}める", vi: "Xin phép", lines: [
          ["A", "たばこ、1{本|ぽん}だけ{吸|す}ってもいい？", "Tớ hút một điếu thôi được không?"],
          ["B", "えっ、たばこ？たばこは{大嫌|だいきら}いなんだけど。", "Hả, thuốc lá á? Tớ ghét thuốc lá lắm."]] },
        { step: "{事情説明|じじょうせつめい}", vi: "Giải thích lý do", lines: [
          ["A", "ごめん。{今日|きょう}はとても{疲|つか}れたから、1{本|ぽん}だけ{吸|す}わせてもらいたいんだけど。", "Xin lỗi. Hôm nay tớ mệt quá nên muốn hút một điếu thôi."],
          ["B", "しょうがないなあ。じゃ、{外|そと}で{吸|す}ってくれない？", "Đành chịu vậy. Thế cậu ra ngoài hút được không?"]] },
        { step: "{許可|きょか}へのお{礼|れい}", vi: "Cảm ơn vì được cho phép", lines: [
          ["A", "うん、ありがとう。", "Ừ, cảm ơn cậu."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "1{本|ぽん}だけだよ。", "Một điếu thôi đấy."],
          ["A", "うん、{分|わ}かった。", "Ừ, tớ biết rồi."]] }] } },
    { t: "{知|し}り{合|あ}いの{日本人|にほんじん}に：{知|し}り{合|あ}いの{日本人|にほんじん}の{家|いえ}に{招待|しょうたい}された。{自分|じぶん}の{国|くに}の{友達|ともだち}も{連|つ}れて{行|い}きたい", vi: "Xin người quen cho dẫn bạn cùng nước đến nhà", dialogue: {
      a: "ハー", b: "{田中|たなか}", scene: "Hà nói với cô/chú Tanaka, người mời Hà đến nhà. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{田中|たなか}さん、すみません。{今|いま}、ちょっとよろしいですか。", "Cô/chú Tanaka ơi, xin lỗi. Bây giờ cháu xin phép một chút được không ạ?"],
          ["B", "ええ、いいですよ。{何|なん}ですか。", "Ừ, được. Gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{土曜日|どようび}のパーティーのことなんですが。", "Về bữa tiệc thứ Bảy ạ."],
          ["B", "はい。", "Ừ."]] },
        { step: "{許可|きょか}を{求|もと}める", vi: "Xin phép", lines: [
          ["A", "{国|くに}の{友達|ともだち}も{一緒|いっしょ}に{連|つ}れて{行|い}ってもいいでしょうか。", "Cháu dẫn bạn cùng nước đi cùng được không ạ?"],
          ["B", "お{友達|ともだち}は{何人|なんにん}ですか。", "Bạn cháu có mấy người?"]] },
        { step: "{事情説明|じじょうせつめい}", vi: "Giải thích lý do", lines: [
          ["A", "{一人|ひとり}です。{日本|にほん}の{生活|せいかつ}に{興味|きょうみ}があるので、{一緒|いっしょ}に{行|い}きたいと{言|い}っているんです。", "Một người ạ. Bạn ấy quan tâm đến cuộc sống ở Nhật nên nói muốn đi cùng ạ."],
          ["B", "そうですか。もちろん、いいですよ。", "Vậy à. Tất nhiên là được."]] },
        { step: "{許可|きょか}へのお{礼|れい}", vi: "Cảm ơn vì được cho phép", lines: [
          ["A", "ありがとうございます。{友達|ともだち}も{喜|よろこ}びます。", "Cháu cảm ơn ạ. Bạn cháu sẽ vui lắm."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "じゃ、{土曜日|どようび}に{待|ま}っていますね。", "Vậy tôi đợi hai cháu thứ Bảy nhé."],
          ["A", "はい、よろしくお{願|ねが}いします。", "Vâng, cảm ơn cô/chú ạ."]] }] } },
    { t: "{先生|せんせい}に：スピーチの{原稿|げんこう}をクラスの{人数分|にんずうぶん}、{至急|しきゅう}、コピーしなければならないので、{職員室|しょくいんしつ}のコピー{機|き}を{使|つか}いたい", vi: "Xin thầy cô cho dùng máy photocopy ở phòng giáo viên", dialogue: {
      a: "ラン", b: "{先生|せんせい}", scene: "Lan nói với thầy/cô. Lan nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{先生|せんせい}、すみません。{今|いま}、ちょっとよろしいですか。", "Thưa thầy/cô, xin lỗi. Bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{今日|きょう}のスピーチのことなんですが。", "Về bài nói hôm nay ạ."],
          ["B", "はい。", "Ừ."]] },
        { step: "{許可|きょか}を{求|もと}める", vi: "Xin phép", lines: [
          ["A", "{職員室|しょくいんしつ}のコピー{機|き}を{使|つか}わせていただけませんか。", "Cho em dùng máy photocopy ở phòng giáo viên được không ạ?"],
          ["B", "どうしてですか。", "Sao vậy?"]] },
        { step: "{事情説明|じじょうせつめい}", vi: "Giải thích lý do", lines: [
          ["A", "{原稿|げんこう}をクラスの{人数分|にんずうぶん}、コピーしなければならないんです。{次|つぎ}の{授業|じゅぎょう}で{使|つか}うので、{急|いそ}いでいるんです。", "Em phải photo bản thảo đủ cho cả lớp ạ. Tiết sau dùng rồi nên em đang vội."],
          ["B", "{分|わ}かりました。じゃ、{使|つか}ってもいいですよ。", "Tôi hiểu rồi. Vậy em cứ dùng đi."]] },
        { step: "{許可|きょか}へのお{礼|れい}", vi: "Cảm ơn vì được cho phép", lines: [
          ["A", "ありがとうございます。{助|たす}かります。", "Em cảm ơn thầy/cô. May quá ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "じゃ、{一緒|いっしょ}に{行|い}きましょう。", "Vậy cùng đi nào."],
          ["A", "はい、お{願|ねが}いします。", "Vâng, nhờ thầy/cô ạ."]] }] } }
  ]
};
