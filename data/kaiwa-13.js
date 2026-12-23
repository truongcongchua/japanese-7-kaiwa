N7.lessons["kaiwa-13"] = {
  goal: "Biết nói rõ hoàn cảnh rồi nhờ người khác giúp những việc trong đời sống hằng ngày.",
  vocab: [
    // Nhờ vả
    ["{依頼|いらい}する", "nhờ, yêu cầu"], ["{頼|たの}む", "nhờ"], ["お{願|ねが}い", "điều muốn nhờ"], ["{事情|じじょう}", "hoàn cảnh, lý do"], ["{助|たす}かる", "đỡ quá, may quá"], ["{忙|いそが}しい", "bận"], ["{直|なお}す", "sửa"], ["{間違|まちが}い", "lỗi sai"],
    // Bài hát, tiếng Nhật
    ["{歌詞|かし}", "lời bài hát"], ["ポップス", "nhạc pop"], ["はやっている", "đang thịnh hành"], ["{辞書|じしょ}を{引|ひ}く", "tra từ điển"], ["{意味|いみ}", "ý nghĩa"], ["かなり", "khá là, khá nhiều"],
    // Việc làm, nhà ở
    ["{紹介|しょうかい}する", "giới thiệu"], ["{見|み}つかる", "tìm thấy, tìm được"], ["{探|さが}す", "tìm"], ["{引|ひ}っ{越|こ}す", "chuyển nhà"], ["{不安|ふあん}な", "bất an, lo"], ["{不動産屋|ふどうさんや}", "văn phòng nhà đất"], ["{大家|おおや}さん", "chủ nhà"], ["{家賃|やちん}", "tiền thuê nhà"], ["{支払|しはら}い", "việc thanh toán"], ["{払|はら}う", "trả tiền"], ["アルバイト{代|だい}", "tiền lương làm thêm"], ["{振|ふ}り{込|こ}み", "việc chuyển khoản"], ["{遅|おく}れる", "chậm, muộn"],
    // Học lên cao
    ["{進学|しんがく}する", "học lên"], ["{受験|じゅけん}する", "dự thi (vào trường)"], ["{面接|めんせつ}", "phỏng vấn"], ["{練習|れんしゅう}", "luyện tập"], ["{日|ひ}にち", "ngày"], ["{変更|へんこう}する", "thay đổi"], ["のどが{痛|いた}い", "đau họng"], ["{声|こえ}が{出|で}ない", "không nói ra tiếng"], ["{保証人|ほしょうにん}", "người bảo lãnh"], ["{必要|ひつよう}な", "cần thiết"], ["{専門学校|せんもんがっこう}", "trường nghề"], ["{入試課|にゅうしか}", "phòng tuyển sinh"], ["{担当者|たんとうしゃ}", "người phụ trách"], ["{願書|がんしょ}", "đơn xin nhập học"], ["{入試要項|にゅうしようこう}", "thông tin tuyển sinh"], ["{学校案内|がっこうあんない}", "giới thiệu trường"], ["パンフレット", "tờ giới thiệu"], ["{志望理由書|しぼうりゆうしょ}", "bài viết lý do ứng tuyển"], ["{今年度|こんねんど}", "năm học này"], ["{送|おく}る", "gửi"], ["{住所|じゅうしょ}", "địa chỉ"]
  ],
  patterns: [
    { group: "Mào đầu (lịch sự)", p: "お{忙|いそが}しいところすみませんが", vi: "Xin lỗi vì làm phiền lúc thầy/cô bận", ex: "お{忙|いそが}しいところすみませんが、{志望理由書|しぼうりゆうしょ}の{書|か}き{方|かた}を{教|おし}えていただきたいんですが。", exvi: "Xin lỗi vì làm phiền lúc thầy/cô bận, em muốn nhờ thầy/cô chỉ cách viết lý do ứng tuyển ạ." },
    { group: "Mào đầu (lịch sự)", p: "ちょっとお{願|ねが}いがあるんですが…", vi: "Em có chút việc muốn nhờ ạ…", ex: "{先生|せんせい}、ちょっとお{願|ねが}いがあるんですが…。", exvi: "Thưa thầy/cô, em có chút việc muốn nhờ ạ…" },
    { group: "Mào đầu (lịch sự)", p: "{頼|たの}みにくいことなんですが／こんなこと{頼|たの}んでもよろしいでしょうか", vi: "Việc này hơi khó nói / em nhờ việc thế này có được không ạ?", ex: "{頼|たの}みにくいことなんですが、{保証人|ほしょうにん}になっていただけないでしょうか。", exvi: "Việc này hơi khó nói, nhưng anh/chị làm người bảo lãnh cho tôi được không ạ?", note: "Dùng khi nhờ việc lớn hoặc khó mở lời." },
    { group: "Mào đầu (thân mật)", p: "{悪|わる}いんだけど", vi: "Phiền cậu nhé", ex: "{悪|わる}いんだけど、アニメのビデオ、{貸|か}してもらえる？", exvi: "Phiền cậu nhé, cho tớ mượn video hoạt hình được không?" },
    { group: "Mào đầu (thân mật)", p: "ちょっとお{願|ねが}いがあるんだけど…", vi: "Tớ có chút việc muốn nhờ…", ex: "ねえ、ちょっとお{願|ねが}いがあるんだけど…。", exvi: "Này, tớ có chút việc muốn nhờ…" },
    { group: "Nhờ (lịch sự)", p: "～ので、～てもらえませんか／～てもらいたいんですが", form: "V-て ＋ もらえませんか", vi: "Vì ~, anh/chị ~ giúp được không ạ?", ex: "{分|わ}からないことばがあるので、{教|おし}えてもらえませんか。", exvi: "Có từ tôi không hiểu, anh/chị chỉ giúp được không ạ?" },
    { group: "Nhờ (lịch sự)", p: "～ので、～ていただけませんか／～ていただきたいんですが", form: "V-て ＋ いただけませんか", vi: "Vì ~, nhờ thầy/cô ~ giúp em ạ", ex: "もっと{上手|じょうず}に{話|はな}したいので、{間違|まちが}いを{直|なお}していただけませんか。", exvi: "Em muốn nói giỏi hơn nên thầy/cô sửa lỗi giúp em được không ạ?", note: "Lịch sự hơn ～てもらえませんか." },
    { group: "Nhờ (lịch sự)", p: "～ので、～ていただけないでしょうか", form: "V-て ＋ いただけないでしょうか", vi: "Vì ~, không biết thầy/cô có thể ~ giúp em không ạ?", ex: "{大学|だいがく}に{進学|しんがく}するとき{保証人|ほしょうにん}が{必要|ひつよう}なので、{保証人|ほしょうにん}になっていただけないでしょうか。", exvi: "Khi vào đại học em cần người bảo lãnh, không biết anh/chị có thể làm giúp em không ạ?", note: "Lịch sự nhất trong nhóm, hợp với việc lớn." },
    { group: "Nhờ (thân mật)", p: "～から、～てもらえる？／～てもらえない？", form: "V-て ＋ もらえる？", vi: "Vì ~, cậu ~ giúp tớ được không?", ex: "もっと{上手|じょうず}に{話|はな}したいから、{間違|まちが}いを{直|なお}してもらえる？", exvi: "Tớ muốn nói giỏi hơn nên cậu sửa lỗi giúp tớ được không?" }
  ],
  model: {
    a: "{留学生|りゅうがくせい}", b: "{先生|せんせい}", scene: "Du học sinh nhờ thầy/cô giải thích lời một bài hát. Cả hai nói thể lịch sự.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "{先生|せんせい}、{今|いま}、[[ちょっとよろしいでしょうか]]。", "Thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
        ["B", "いいですよ。{何|なん}ですか。", "Được chứ. Gì vậy?"]] },
      { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
        ["A", "{実|じつ}は、{日本語|にほんご}の{勉強|べんきょう}のために{最近|さいきん}[[{日本|にほん}の{歌|うた}をよく{聞|き}いているんです]]。", "Thật ra dạo này em hay nghe nhạc Nhật để học tiếng Nhật ạ."],
        ["B", "「{日本|にほん}の{歌|うた}」ですか。それはいいですね。どんな{歌|うた}ですか。", "Nhạc Nhật à. Hay đấy. Bài như thế nào?"],
        ["A", "ポップスなんですが…。これなんです。", "Nhạc pop ạ… Là bài này ạ."],
        ["B", "ああ、これ、{今|いま}すごくはやっている{歌|うた}ですよね。", "À, bài này giờ đang nổi lắm nhỉ."]] },
      { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
        ["A", "ええ。それで、[[ちょっとお{願|ねが}いがあるんですが…]]。", "Vâng. Vì vậy em có chút việc muốn nhờ ạ…"],
        ["B", "{何|なん}でしょうか。", "Việc gì vậy?"]] },
      { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
        ["A", "{歌詞|かし}の{中|なか}で{辞書|じしょ}を{引|ひ}いても[[{意味|いみ}が{分|わ}からないことばがときどきあるんです]]。", "Trong lời bài hát thỉnh thoảng có những từ em tra từ điển rồi mà vẫn không hiểu ạ."]] },
      { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
        ["A", "それで、{先生|せんせい}のお{時間|じかん}があるときでけっこうですので、[[{意味|いみ}を{教|おし}えていただけないでしょうか]]。", "Nên khi nào thầy/cô có thời gian, thầy/cô chỉ nghĩa giúp em được không ạ?"],
        ["B", "{今日|きょう}は{時間|じかん}があるから、{今|いま}{見|み}てみましょう。どのくらいあるんですか。", "Hôm nay tôi có thời gian nên xem luôn nhé. Có khoảng bao nhiêu chỗ?"],
        ["A", "{分|わ}からないところが、かなりあるんですけど…。", "Chỗ em không hiểu cũng khá nhiều ạ…"],
        ["B", "{大丈夫|だいじょうぶ}ですよ。", "Không sao đâu."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "[[ありがとうございます。お{願|ねが}いします]]。", "Em cảm ơn thầy/cô. Nhờ thầy/cô ạ."]] }
    ]
  },
  situations: [
    { t: "{友達|ともだち}に：アルバイトがなかなか{見|み}つからないので、{紹介|しょうかい}してもらいたい", vi: "Nhờ bạn giới thiệu việc làm thêm", dialogue: {
      a: "ミン", b: "ラン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、ランさん、{今|いま}、ちょっといい？", "Này Lan, giờ rảnh chút không?"],
          ["B", "うん、どうしたの？", "Ừ, sao thế?"]] },
        { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
          ["A", "{今|いま}、アルバイトを{探|さが}しているんだ。", "Giờ tớ đang tìm việc làm thêm."],
          ["B", "へえ、そうなんだ。", "Ồ, vậy à."]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "それで、ちょっとお{願|ねが}いがあるんだけど…。", "Nên tớ có chút việc muốn nhờ…"],
          ["B", "うん、{何|なに}？", "Ừ, gì thế?"]] },
        { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
          ["A", "{自分|じぶん}で{探|さが}しても、なかなか{見|み}つからないんだ。", "Tớ tự tìm mãi mà không được."]] },
        { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
          ["A", "いいアルバイトがあったら、{紹介|しょうかい}してもらえない？", "Có chỗ nào tốt thì cậu giới thiệu cho tớ được không?"],
          ["B", "いいよ。{知|し}り{合|あ}いに{聞|き}いてみるね。", "Được chứ. Để tớ hỏi người quen xem."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとう。{助|たす}かるよ。", "Cảm ơn cậu. Đỡ cho tớ quá."],
          ["B", "うん、{分|わ}かったら{連絡|れんらく}するね。", "Ừ, có tin gì tớ báo nhé."]] }] } },
    { t: "{友達|ともだち}に：アパートを{一緒|いっしょ}に{探|さが}してもらいたい", vi: "Nhờ bạn cùng đi tìm căn hộ", dialogue: {
      a: "ハー", b: "リン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、リンさん、{今|いま}、ちょっといい？", "Này Rin, giờ rảnh chút không?"],
          ["B", "うん、どうしたの？", "Ừ, sao thế?"]] },
        { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
          ["A", "{来月|らいげつ}、{引|ひ}っ{越|こ}したいんだ。", "Tháng sau tớ muốn chuyển nhà."],
          ["B", "へえ、そうなんだ。", "Ồ, vậy à."]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "それで、{悪|わる}いんだけど、ちょっとお{願|ねが}いがあって…。", "Nên phiền cậu nhé, tớ có chút việc muốn nhờ…"],
          ["B", "うん、{何|なに}？", "Ừ, gì thế?"]] },
        { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
          ["A", "{日本|にほん}のアパートのことがよく{分|わ}からなくて、{一人|ひとり}で{探|さが}すのは{不安|ふあん}なんだ。", "Tớ không rõ về căn hộ ở Nhật nên tìm một mình thì lo lắm."]] },
        { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
          ["A", "アパートを{一緒|いっしょ}に{探|さが}してもらえる？", "Cậu tìm căn hộ cùng tớ được không?"],
          ["B", "いいよ。{今度|こんど}の{日曜日|にちようび}はどう？", "Được chứ. Chủ nhật tới thì sao?"]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、{大丈夫|だいじょうぶ}。ありがとう。{助|たす}かるよ。", "Ừ, được. Cảm ơn cậu. Đỡ cho tớ quá."],
          ["B", "じゃ、{日曜日|にちようび}ね。", "Vậy hẹn Chủ nhật nhé."]] }] } },
    { t: "{先生|せんせい}に：{風邪|かぜ}でのどが{痛|いた}いので、{面接|めんせつ}の{練習|れんしゅう}の{日|ひ}にちを、{今日|きょう}からあしたに{変更|へんこう}してもらいたい", vi: "Xin thầy cô đổi buổi luyện phỏng vấn từ hôm nay sang mai", dialogue: {
      a: "ラン", b: "{先生|せんせい}", scene: "Lan nói với thầy/cô. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、どうしましたか。", "Ừ, có chuyện gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
          ["A", "{実|じつ}は、{風邪|かぜ}を{引|ひ}いて、のどが{痛|いた}いんです。", "Thật ra em bị cảm, đau họng ạ."],
          ["B", "それは{大変|たいへん}ですね。", "Khổ thân em."]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "お{忙|いそが}しいところすみませんが、ちょっとお{願|ねが}いがあるんです。", "Xin lỗi vì làm phiền lúc thầy/cô bận, em có chút việc muốn nhờ ạ."],
          ["B", "{何|なん}でしょうか。", "Việc gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
          ["A", "{今日|きょう}、{面接|めんせつ}の{練習|れんしゅう}があるんですが、{声|こえ}がうまく{出|で}ないんです。", "Hôm nay có buổi luyện phỏng vấn mà em nói không ra tiếng ạ."]] },
        { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
          ["A", "{練習|れんしゅう}の{日|ひ}にちを{今日|きょう}からあしたに{変更|へんこう}していただけませんか。", "Thầy/cô đổi buổi luyện từ hôm nay sang ngày mai giúp em được không ạ?"],
          ["B", "いいですよ。じゃ、あしたの3{時|じ}にしましょう。", "Được chứ. Vậy 3 giờ ngày mai nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。", "Em cảm ơn thầy/cô. Nhờ thầy/cô ạ."],
          ["B", "お{大事|だいじ}に。", "Em giữ sức khỏe nhé."]] }] } },
    { t: "{大家|おおや}さんに：{今月|こんげつ}はアルバイト{代|だい}の{振|ふ}り{込|こ}みが{遅|おく}れているので、{家賃|やちん}の{支払|しはら}いを{待|ま}ってもらいたい", vi: "Xin chủ nhà cho trả tiền nhà muộn", dialogue: {
      a: "ミン", b: "{大家|おおや}さん", scene: "Minh nói với chủ nhà. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{大家|おおや}さん、{今|いま}、ちょっとよろしいでしょうか。", "Cô/chú chủ nhà ơi, bây giờ cháu xin phép một chút được không ạ?"],
          ["B", "ええ、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
          ["A", "{実|じつ}は、{今月|こんげつ}はアルバイト{代|だい}の{振|ふ}り{込|こ}みが{遅|おく}れているんです。", "Thật ra tháng này tiền làm thêm của cháu bị chuyển chậm ạ."],
          ["B", "そうですか。", "Vậy à."]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "それで、ちょっとお{願|ねが}いがあるんですが…。", "Nên cháu có chút việc muốn nhờ ạ…"],
          ["B", "{何|なん}でしょうか。", "Việc gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
          ["A", "{今|いま}、{家賃|やちん}が{払|はら}えないんです。", "Giờ cháu chưa trả được tiền nhà ạ."]] },
        { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
          ["A", "すみませんが、{来週|らいしゅう}まで{待|ま}っていただきたいんですが。", "Cháu xin lỗi, cháu muốn nhờ cô/chú chờ đến tuần sau ạ."],
          ["B", "いつごろ{払|はら}えますか。", "Khoảng khi nào thì trả được?"],
          ["A", "{来週|らいしゅう}には{払|はら}えると{思|おも}います。", "Cháu nghĩ tuần sau sẽ trả được ạ."],
          ["B", "{分|わ}かりました。じゃ、{待|ま}ちますよ。", "Tôi hiểu rồi. Vậy tôi chờ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。", "Cháu cảm ơn cô/chú ạ."]] }] } },
    { t: "{大学|だいがく}や{専門学校|せんもんがっこう}の{入試担当者|にゅうしたんとうしゃ}に：{願書|がんしょ}、{入試要項|にゅうしようこう}、{学校案内|がっこうあんない}のパンフレットを{送|おく}ってもらいたい", vi: "Gọi điện nhờ trường gửi hồ sơ và tờ giới thiệu", dialogue: {
      a: "ハー", b: "{担当者|たんとうしゃ}", scene: "Hà gọi điện đến phòng tuyển sinh. Cả hai nói thể lịch sự. Tên trường và địa chỉ là tự đặt.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "もしもし、さくら{大学|だいがく}の{入試課|にゅうしか}でしょうか。", "A lô, phòng tuyển sinh Đại học Sakura phải không ạ?"],
          ["B", "はい、そうです。", "Vâng, đúng rồi."]] },
        { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
          ["A", "{留学生|りゅうがくせい}のハーと{申|もう}します。{来年|らいねん}、そちらの{大学|だいがく}を{受験|じゅけん}したいと{思|おも}っているんです。", "Em là Hà, du học sinh ạ. Sang năm em muốn thi vào trường mình."],
          ["B", "そうですか。ありがとうございます。", "Vậy à. Cảm ơn em."]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "お{忙|いそが}しいところすみませんが、お{願|ねが}いがあるんですが…。", "Xin lỗi vì làm phiền lúc anh/chị bận, em có việc muốn nhờ ạ…"],
          ["B", "はい、{何|なん}でしょうか。", "Vâng, việc gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
          ["A", "{大学|だいがく}のことがまだよく{分|わ}からないんです。", "Em vẫn chưa hiểu rõ về trường ạ."]] },
        { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
          ["A", "{願書|がんしょ}と{入試要項|にゅうしようこう}と{学校案内|がっこうあんない}のパンフレットを{送|おく}っていただけませんか。", "Anh/chị gửi giúp em đơn nhập học, thông tin tuyển sinh và tờ giới thiệu trường được không ạ?"],
          ["B", "{分|わ}かりました。ご{住所|じゅうしょ}をお{願|ねが}いします。", "Tôi hiểu rồi. Cho tôi xin địa chỉ."],
          ["A", "{東京都|とうきょうと}{北区|きたく}1の2の3です。", "Số 1-2-3, quận Kita, Tokyo ạ."],
          ["B", "はい。では、{今日|きょう}{送|おく}ります。", "Vâng. Vậy hôm nay tôi gửi."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。{失礼|しつれい}します。", "Em cảm ơn anh/chị. Nhờ anh/chị ạ. Em xin phép."]] }] } },
    { t: "{自由|じゆう}に{考|かんが}えよう：{知|し}り{合|あ}いの{日本人|にほんじん}に{保証人|ほしょうにん}を{頼|たの}む", vi: "Tự chọn: nhờ người quen người Nhật làm người bảo lãnh", dialogue: {
      a: "ラン", b: "{田中|たなか}", scene: "Lan nhờ cô/chú Tanaka. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{田中|たなか}さん、{今|いま}、ちょっとよろしいでしょうか。", "Cô/chú Tanaka ơi, bây giờ cháu xin phép một chút được không ạ?"],
          ["B", "ええ、いいですよ。{何|なん}ですか。", "Ừ, được chứ. Gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}1", vi: "Nói hoàn cảnh (1)", lines: [
          ["A", "{実|じつ}は、{来年|らいねん}、{大学|だいがく}に{進学|しんがく}したいんです。", "Thật ra sang năm cháu muốn vào đại học ạ."],
          ["B", "そうですか。いいですね。", "Vậy à. Hay nhỉ."]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "それで、{頼|たの}みにくいことなんですが…。", "Vì vậy, việc này hơi khó nói ạ…"],
          ["B", "{何|なん}でしょうか。", "Việc gì vậy?"]] },
        { step: "{事情説明|じじょうせつめい}2", vi: "Nói hoàn cảnh (2)", lines: [
          ["A", "{進学|しんがく}するとき、{保証人|ほしょうにん}が{必要|ひつよう}なんです。でも、{日本人|にほんじん}の{知|し}り{合|あ}いが{少|すく}なくて…。", "Khi nhập học cháu cần người bảo lãnh. Nhưng cháu ít người quen người Nhật…"]] },
        { step: "{依頼|いらい}する", vi: "Nhờ", lines: [
          ["A", "{保証人|ほしょうにん}になっていただけないでしょうか。", "Không biết cô/chú có thể làm người bảo lãnh cho cháu không ạ?"],
          ["B", "わたしでよければ、いいですよ。", "Nếu cháu thấy tôi được thì tôi đồng ý."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "{本当|ほんとう}にありがとうございます。よろしくお{願|ねが}いします。", "Cháu thật sự cảm ơn cô/chú. Nhờ cô/chú ạ."],
          ["B", "{勉強|べんきょう}、{頑張|がんば}ってくださいね。", "Cháu học tốt nhé."]] }] } }
  ]
};
