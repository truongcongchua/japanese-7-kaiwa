N7.lessons["kaiwa-3"] = {
  goal: "Biết mời bạn bè, thầy cô đi ăn uống, và đổi cách nói theo người nghe.",
  vocab: [
    // Tiệc
    ["{誘|さそ}う", "mời, rủ"], ["{飲|の}み{会|かい}", "buổi nhậu, liên hoan"], ["{幹事|かんじ}", "người đứng ra tổ chức"], ["{囲|かこ}む", "vây quanh, quây quần"], ["{交流|こうりゅう}する", "giao lưu"], ["{新入生歓迎会|しんにゅうせいかんげいかい}", "tiệc chào tân sinh viên"], ["{送別会|そうべつかい}", "tiệc chia tay"], ["{忘年会|ぼうねんかい}", "tiệc tất niên"], ["{居酒屋|いざかや}", "quán nhậu"], ["ごちそうする", "đãi, khao"], ["{招待|しょうたい}する", "mời (đến nhà, đến tiệc)"],
    // Hẹn ngày giờ
    ["{都合|つごう}", "sự thuận tiện về thời gian"], ["{予定|よてい}", "dự định, lịch"], ["{日時|にちじ}", "ngày giờ"], ["{空|あ}いている", "rảnh, trống lịch"], ["{来週中|らいしゅうちゅう}", "trong tuần sau"], ["{再来週|さらいしゅう}", "tuần sau nữa"], ["{週末|しゅうまつ}", "cuối tuần"], ["{今度|こんど}", "lần tới, sắp tới"], ["{今晩|こんばん}", "tối nay"], ["{場所|ばしょ}", "địa điểm"], ["{未定|みてい}", "chưa quyết định"], ["{決|き}まる", "được quyết định"], ["{知|し}らせる", "báo cho biết"], ["{待|ま}ち{合|あ}わせ", "hẹn gặp"], ["{改札|かいさつ}", "cửa soát vé"], ["{楽|たの}しみにする", "mong chờ"],
    // Trường học
    ["{前期|ぜんき}", "học kỳ đầu"], ["{帰省|きせい}する", "về quê"], ["{会議|かいぎ}", "cuộc họp"], ["{卒業生|そつぎょうせい}", "người đã tốt nghiệp"], ["{先輩|せんぱい}", "đàn anh, đàn chị"], ["{後輩|こうはい}", "đàn em"], ["{目上|めうえ}の{人|ひと}", "người bề trên"], ["{親|した}しい", "thân thiết"], ["{知|し}り{合|あ}い", "người quen"], ["お{世話|せわ}になる", "được giúp đỡ"], ["お{礼|れい}", "lời cảm ơn, quà cảm ơn"],
    // Sự kiện
    ["お{祭|まつ}り", "lễ hội"], ["{文化祭|ぶんかさい}", "lễ hội văn hóa của trường"], ["コンサート", "buổi hòa nhạc"], ["チケット", "vé"], ["{試合|しあい}", "trận đấu"], ["{映画|えいが}", "phim"], ["{話題|わだい}の～", "~ đang được nhắc đến nhiều"]
  ],
  patterns: [
    { group: "Mời tham gia (lịch sự)", p: "～んですが、～ていただけませんか／～てもらえませんか", vi: "~, (thầy/cô) có thể ~ không ạ?", ex: "{来週|らいしゅう}、{家|いえ}でパーティーをする{予定|よてい}なんですが、{先生|せんせい}、{来|き}ていただけませんか。", exvi: "Tuần sau em định mở tiệc ở nhà, thầy/cô đến được không ạ?", note: "～ていただけませんか lịch sự hơn ～てもらえませんか." },
    { group: "Mời tham gia (lịch sự)", p: "～んですが、～てくださいませんか／～てくれませんか", vi: "~, (anh/chị) ~ giúp được không ạ?", ex: "{今度|こんど}、パーティーをするんですが、{来|き}てくださいませんか。", exvi: "Sắp tới em mở tiệc, anh/chị đến dự được không ạ?", note: "～てくださいませんか lịch sự hơn ～てくれませんか." },
    { group: "Mời tham gia (thân mật)", p: "～んだけど、～てもらえない？／～てくれない？", vi: "~, cậu ~ được không?", ex: "{来週|らいしゅう}、{家|いえ}でパーティーをするんだけど、{来|き}てくれない？", exvi: "Tuần sau tớ mở tiệc ở nhà, cậu đến nhé?" },
    { group: "Rủ cùng làm (lịch sự)", p: "～ませんか", form: "V-ます ＋ ませんか", vi: "~ cùng không ạ?", ex: "{来週|らいしゅう}、{家|いえ}でパーティーをするんですが、{来|き}ませんか。", exvi: "Tuần sau tôi mở tiệc ở nhà, anh/chị đến không ạ?" },
    { group: "Rủ cùng làm (thân mật)", p: "～（し）ない？", form: "V-ない？", vi: "~ không?", ex: "{今度|こんど}の{日曜日|にちようび}、{横浜|よこはま}でお{祭|まつ}りがあるんだけど、{一緒|いっしょ}に{行|い}かない？", exvi: "Chủ nhật tới có lễ hội ở Yokohama, đi cùng tớ không?" },
    { group: "Rủ cùng làm (thân mật)", p: "～（よ）う", form: "V-(よ)う", vi: "~ đi, cùng ~ nào", ex: "{今晩|こんばん}、{一緒|いっしょ}にご{飯|はん}を{食|た}べに{行|い}こう。ごちそうするよ。", exvi: "Tối nay cùng đi ăn đi. Tớ khao." },
    { group: "Gợi ý nhẹ nhàng (lịch sự)", p: "～、ご{一緒|いっしょ}にいかがですか", vi: "Thầy/cô cùng ~ với chúng em nhé ạ?", ex: "{今度|こんど}、4、5{人|にん}でテニスをするんですが、{先生|せんせい}もご{一緒|いっしょ}にいかがですか。", exvi: "Sắp tới 4, 5 người chúng em chơi tennis, thầy/cô cùng chơi nhé ạ?" },
    { group: "Gợi ý nhẹ nhàng (thân mật)", p: "～、{一緒|いっしょ}にどう？", vi: "~ cùng nhé?", ex: "{週末|しゅうまつ}の{飲|の}み{会|かい}、{一緒|いっしょ}にどう？", exvi: "Buổi nhậu cuối tuần, cậu đi cùng nhé?" },
    { group: "Nêu ý định trước khi mời (lịch sự)", p: "～かと{思|おも}いまして", form: "V-(よ)う ＋ かと{思|おも}いまして", vi: "Chúng em đang tính ~", ex: "クラスの{飲|の}み{会|かい}をしようかと{思|おも}いまして…。", exvi: "Chúng em đang tính tổ chức liên hoan lớp…" },
    { group: "Nêu ý định trước khi mời (thân mật)", p: "～かと{思|おも}って", form: "V-(よ)う ＋ かと{思|おも}って", vi: "Tớ đang tính ~", ex: "みんなで{居酒屋|いざかや}に{行|い}こうかと{思|おも}って…。", exvi: "Tớ đang tính cùng mọi người đi quán nhậu…" },
    { group: "Hỏi lịch, báo lại", p: "ご{都合|つごう}はいかがでしょうか", vi: "Thời gian có tiện cho thầy/cô không ạ?", ex: "{先生|せんせい}、{来週|らいしゅう}のご{都合|つごう}はいかがでしょうか。", exvi: "Thưa thầy/cô, tuần sau thầy/cô có tiện không ạ?", note: "Lịch sự. Với bạn bè thì hỏi {都合|つごう}、どう？" },
    { group: "Hỏi lịch, báo lại", p: "～{次第|しだい}、お{知|し}らせします", form: "V-ます (bỏ ます) ＋ {次第|しだい}", vi: "Ngay khi ~ em sẽ báo ạ", ex: "{場所|ばしょ}は{決|き}まり{次第|しだい}お{知|し}らせします。", exvi: "Địa điểm thì ngay khi chốt em sẽ báo ạ.", note: "Lịch sự, có trong kaiwa mẫu. Nói dễ hơn: {決|き}まったら、お{知|し}らせします." }
  ],
  model: {
    a: "{学生|がくせい}", b: "{先生|せんせい}", scene: "Học sinh đứng ra tổ chức liên hoan lớp và mời thầy/cô. Học sinh nói thể lịch sự.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "あのう、{先生|せんせい}、{今|いま}、[[ちょっとよろしいでしょうか]]。", "Thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
        ["B", "ええ、いいですよ。", "Ừ, được chứ."]] },
      { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
        ["A", "あの、{前期|ぜんき}の{授業|じゅぎょう}も{終|お}わるので、クラスの{飲|の}み{会|かい}[[をしようかと{思|おも}いまして…]]。", "Dạ, học kỳ đầu cũng sắp hết nên chúng em đang tính tổ chức liên hoan lớp…"],
        ["B", "そう、それはいいですね。", "Vậy à, hay đấy."]] },
      { step: "{誘|さそ}う", vi: "Mời", lines: [
        ["A", "{先生|せんせい}、[[ご{一緒|いっしょ}にいかがですか]]。", "Thầy/cô tham gia cùng chúng em nhé ạ?"],
        ["B", "そうですねえ。いつごろ？", "Để xem nào. Khoảng khi nào?"]] },
      { step: "{相手|あいて}の{都合|つごう}を{聞|き}く", vi: "Hỏi lịch", lines: [
        ["A", "{実|じつ}は、{再来週|さらいしゅう}は{帰省|きせい}する{学生|がくせい}が{多|おお}いので、{来週中|らいしゅうちゅう}にしたいと{思|おも}っているんですが。{先生|せんせい}、{来週|らいしゅう}[[のご{都合|つごう}はいかがでしょうか]]。", "Thật ra tuần sau nữa nhiều bạn về quê nên chúng em muốn làm trong tuần sau ạ. Tuần sau thầy/cô có tiện không ạ?"],
        ["B", "そうですねえ、{何時|なんじ}から？", "Để xem, từ mấy giờ?"]] },
      { step: "{日時|にちじ}を{決|き}める", vi: "Chốt ngày giờ, địa điểm", lines: [
        ["A", "はい、{夜|よる}、6{時|じ}ごろから[[なんですが…]]。", "Dạ, từ khoảng 6 giờ tối ạ…"],
        ["B", "じゃ、{火曜|かよう}の{会議|かいぎ}は4{時|じ}で{終|お}わるから、{火曜|かよう}はどうかな。", "Thứ Ba tôi họp đến 4 giờ là xong, vậy thứ Ba thì sao?"],
        ["A", "はい、けっこうです。", "Vâng, được ạ."],
        ["B", "{場所|ばしょ}はどこ？", "Ở đâu vậy?"],
        ["A", "{場所|ばしょ}は[[まだ{決|き}まっていないんです]]。", "Địa điểm thì chúng em vẫn chưa quyết ạ."],
        ["B", "じゃ、{場所|ばしょ}が{決|き}まったら、{教|おし}えてください。{来週|らいしゅう}{火曜日|かようび}ですね。{楽|たの}しみにしています。", "Vậy khi nào có địa điểm thì cho tôi biết. Thứ Ba tuần sau nhỉ. Tôi mong lắm."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "はい、{場所|ばしょ}は{決|き}まり{次第|しだい}お{知|し}らせします。じゃ、{火曜日|かようび}、[[よろしくお{願|ねが}いします]]。", "Vâng, chốt địa điểm xong em sẽ báo ngay ạ. Hẹn thầy/cô thứ Ba ạ."]] }
    ]
  },
  situations: [
    { t: "{同|おな}じ{国|くに}の{友達|ともだち}とパーティーをすることになったので、{先生|せんせい}を{誘|さそ}う", vi: "Mời thầy cô dự tiệc với các bạn cùng nước", dialogue: {
      a: "ラン", b: "{先生|せんせい}", scene: "Lan mời thầy/cô. Lan nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "ええ、いいですよ。どうしましたか。", "Ừ, được chứ. Có chuyện gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{実|じつ}は、{今週|こんしゅう}の{土曜日|どようび}に、{同|おな}じ{国|くに}の{友達|ともだち}とパーティーをすることになりまして…。", "Thật ra thứ Bảy tuần này em tổ chức tiệc với các bạn cùng nước ạ…"],
          ["B", "そうですか。いいですね。", "Vậy à. Hay nhỉ."]] },
        { step: "{誘|さそ}う", vi: "Mời", lines: [
          ["A", "{先生|せんせい}、ご{一緒|いっしょ}にいかがですか。", "Thầy/cô tham gia cùng chúng em nhé ạ?"],
          ["B", "ありがとう。{何時|なんじ}からですか。", "Cảm ơn em. Từ mấy giờ vậy?"]] },
        { step: "{相手|あいて}の{都合|つごう}を{聞|き}く", vi: "Hỏi lịch", lines: [
          ["A", "{午後|ごご}5{時|じ}からなんですが、ご{都合|つごう}はいかがでしょうか。", "Từ 5 giờ chiều ạ, thầy/cô có tiện không ạ?"]] },
        { step: "{日時|にちじ}を{決|き}める", vi: "Chốt ngày giờ", lines: [
          ["B", "{土曜日|どようび}の5{時|じ}ですね。{大丈夫|だいじょうぶ}ですよ。", "5 giờ thứ Bảy nhỉ. Được đấy."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。{場所|ばしょ}は{決|き}まり{次第|しだい}お{知|し}らせします。", "Em cảm ơn thầy/cô ạ. Chốt địa điểm xong em sẽ báo ngay ạ."],
          ["B", "はい、{楽|たの}しみにしています。", "Ừ, tôi mong lắm."],
          ["A", "じゃ、{土曜日|どようび}、よろしくお{願|ねが}いします。", "Vậy hẹn thầy/cô thứ Bảy ạ."]] }] } },
    { t: "コンサートのチケットをもらったので、いつも{世話|せわ}になっている{日本人|にほんじん}の{知|し}り{合|あ}いを{誘|さそ}う", vi: "Mời người quen người Nhật đi nghe hòa nhạc", dialogue: {
      a: "ミン", b: "{田中|たなか}", scene: "Minh mời cô/chú Tanaka, người hay giúp đỡ mình. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{田中|たなか}さん、{今|いま}、ちょっとよろしいでしょうか。", "Cô/chú Tanaka ơi, bây giờ cháu xin phép một chút được không ạ?"],
          ["B", "ええ、いいですよ。", "Ừ, được chứ."]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{実|じつ}は、コンサートのチケットを2{枚|まい}もらったんです。", "Thật ra cháu được tặng 2 vé hòa nhạc ạ."],
          ["B", "へえ、いいですね。", "Ồ, thích nhỉ."]] },
        { step: "{誘|さそ}う", vi: "Mời", lines: [
          ["A", "いつもお{世話|せわ}になっているお{礼|れい}に、{一緒|いっしょ}に{行|い}っていただけませんか。", "Để cảm ơn cô/chú luôn giúp đỡ cháu, cô/chú đi cùng cháu được không ạ?"],
          ["B", "えっ、いいんですか。うれしいです。いつですか。", "Ôi, được à? Vui quá. Hôm nào vậy?"]] },
        { step: "{相手|あいて}の{都合|つごう}を{聞|き}く", vi: "Hỏi lịch", lines: [
          ["A", "{来週|らいしゅう}の{金曜日|きんようび}、{夜|よる}7{時|じ}からなんですが、ご{都合|つごう}はいかがでしょうか。", "7 giờ tối thứ Sáu tuần sau ạ, cô/chú có tiện không ạ?"]] },
        { step: "{日時|にちじ}を{決|き}める", vi: "Chốt ngày giờ", lines: [
          ["B", "{金曜日|きんようび}なら、{大丈夫|だいじょうぶ}ですよ。", "Thứ Sáu thì được đấy."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "よかったです。{場所|ばしょ}は、{後|あと}でメールでお{知|し}らせします。", "May quá ạ. Địa điểm thì lát nữa cháu báo qua email ạ."],
          ["B", "ありがとう。{楽|たの}しみにしています。", "Cảm ơn cháu. Tôi mong lắm."],
          ["A", "じゃ、{金曜日|きんようび}、よろしくお{願|ねが}いします。", "Vậy hẹn cô/chú thứ Sáu ạ."]] }] } },
    { t: "{今度|こんど}の{土曜日|どようび}、おもしろそうな{映画|えいが}があるので、クラスの{友達|ともだち}を{誘|さそ}う", vi: "Rủ bạn cùng lớp đi xem phim thứ Bảy", dialogue: {
      a: "ハー", b: "リン", scene: "Hai bạn cùng lớp. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、リンさん、{今|いま}、ちょっといい？", "Này Rin, giờ rảnh chút không?"],
          ["B", "うん、どうしたの？", "Ừ, sao thế?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{今度|こんど}の{土曜日|どようび}、おもしろそうな{映画|えいが}があるんだけど。", "Thứ Bảy tới có phim này trông hay lắm."],
          ["B", "へえ、{何|なん}の{映画|えいが}？", "Ồ, phim gì vậy?"]] },
        { step: "{誘|さそ}う", vi: "Rủ", lines: [
          ["A", "{今|いま}{話題|わだい}のアニメ{映画|えいが}。{一緒|いっしょ}に{見|み}に{行|い}かない？", "Phim hoạt hình đang nổi ấy. Đi xem cùng tớ không?"],
          ["B", "いいね！{行|い}きたい。", "Hay đấy! Tớ muốn đi."]] },
        { step: "{相手|あいて}の{都合|つごう}を{聞|き}く", vi: "Hỏi lịch", lines: [
          ["A", "2{時|じ}からなんだけど、{都合|つごう}、どう？", "Phim bắt đầu lúc 2 giờ, cậu tiện không?"],
          ["B", "うん、{午後|ごご}は{空|あ}いているよ。", "Ừ, buổi chiều tớ rảnh."]] },
        { step: "{日時|にちじ}を{決|き}める", vi: "Chốt giờ hẹn", lines: [
          ["A", "よかった。じゃ、1{時半|じはん}に{駅|えき}で{待|ま}ち{合|あ}わせしよう。", "May quá. Vậy 1 rưỡi gặp ở ga nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "うん、{楽|たの}しみにしてるね。", "Ừ, tớ mong lắm."]] }] } },
    { t: "{来週|らいしゅう}の{週末|しゅうまつ}、{朝倉大学|あさくらだいがく}の{文化祭|ぶんかさい}がある。{土曜日|どようび}か{日曜日|にちようび}のどちらかに{親|した}しい{友達|ともだち}を{誘|さそ}う", vi: "Rủ bạn thân đi lễ hội Đại học Asakura, thứ Bảy hoặc Chủ nhật", dialogue: {
      a: "ラン", b: "ハー", scene: "Hai người bạn thân. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、ハーさん、{今|いま}、ちょっといい？", "Này Hà, giờ rảnh chút không?"],
          ["B", "うん、{何|なに}？", "Ừ, gì thế?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{来週|らいしゅう}の{週末|しゅうまつ}、{朝倉大学|あさくらだいがく}の{文化祭|ぶんかさい}に{行|い}こうかと{思|おも}って…。", "Cuối tuần sau tớ đang tính đi lễ hội văn hóa của Đại học Asakura…"],
          ["B", "へえ、{文化祭|ぶんかさい}。いいね。", "Ồ, lễ hội à. Hay nhỉ."]] },
        { step: "{誘|さそ}う", vi: "Rủ", lines: [
          ["A", "{一緒|いっしょ}にどう？", "Đi cùng tớ nhé?"],
          ["B", "うん、{行|い}きたい！", "Ừ, tớ muốn đi!"]] },
        { step: "{相手|あいて}の{都合|つごう}を{聞|き}く", vi: "Hỏi lịch", lines: [
          ["A", "{土曜日|どようび}と{日曜日|にちようび}と、どっちがいい？", "Thứ Bảy với Chủ nhật, hôm nào được?"],
          ["B", "{土曜日|どようび}はバイトだから、{日曜日|にちようび}がいいな。", "Thứ Bảy tớ đi làm thêm nên Chủ nhật thì hơn."]] },
        { step: "{日時|にちじ}を{決|き}める", vi: "Chốt ngày giờ", lines: [
          ["A", "じゃ、{日曜日|にちようび}にしよう。10{時|じ}ごろからどう？", "Vậy Chủ nhật đi. Từ khoảng 10 giờ nhé?"],
          ["B", "うん、{大丈夫|だいじょうぶ}。", "Ừ, được."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "よかった。じゃ、{日曜日|にちようび}ね。", "May quá. Hẹn Chủ nhật nhé."],
          ["B", "うん、{楽|たの}しみにしてるね。", "Ừ, tớ mong lắm."]] }] } },
    { t: "{自由|じゆう}に{誘|さそ}う：{先輩|せんぱい}をサッカーの{試合|しあい}に{誘|さそ}う", vi: "Tự chọn: mời đàn anh đi xem bóng đá", dialogue: {
      a: "ミン", b: "{先輩|せんぱい}", scene: "Minh mời đàn anh. Minh nói thể lịch sự, đàn anh nói thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先輩|せんぱい}、{今|いま}、ちょっとよろしいでしょうか。", "Anh ơi, bây giờ em xin phép một chút được không ạ?"],
          ["B", "うん、いいよ。どうしたの？", "Ừ, được. Sao thế?"]] },
        { step: "{前置|まえお}き", vi: "Dẫn vào chuyện", lines: [
          ["A", "{実|じつ}は、サッカーの{試合|しあい}のチケットを2{枚|まい}もらったんです。", "Thật ra em được tặng 2 vé xem bóng đá ạ."],
          ["B", "へえ、いいなあ。", "Ồ, thích thế."]] },
        { step: "{誘|さそ}う", vi: "Mời", lines: [
          ["A", "{先輩|せんぱい}、{一緒|いっしょ}に{行|い}きませんか。", "Anh đi cùng em không ạ?"],
          ["B", "えっ、いいの？{行|い}きたい！いつ？", "Hả, được à? Anh muốn đi! Hôm nào?"]] },
        { step: "{相手|あいて}の{都合|つごう}を{聞|き}く", vi: "Hỏi lịch", lines: [
          ["A", "{日曜日|にちようび}の{午後|ごご}2{時|じ}からなんですが、ご{都合|つごう}はいかがでしょうか。", "Từ 2 giờ chiều Chủ nhật ạ, anh có tiện không ạ?"],
          ["B", "うん、{日曜日|にちようび}は{空|あ}いているよ。", "Ừ, Chủ nhật anh rảnh."]] },
        { step: "{日時|にちじ}を{決|き}める", vi: "Chốt giờ hẹn", lines: [
          ["A", "よかったです。じゃ、1{時|じ}に{駅|えき}の{改札|かいさつ}で{待|ま}っています。", "May quá ạ. Vậy 1 giờ em đợi ở cửa soát vé nhà ga ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "うん、{楽|たの}しみにしてるよ。", "Ừ, anh mong lắm."],
          ["A", "よろしくお{願|ねが}いします。", "Hẹn gặp anh ạ."]] }] } }
  ]
};
