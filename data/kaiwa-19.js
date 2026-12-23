N7.lessons["kaiwa-19"] = {
  goal: "Biết đưa ra đề nghị, nêu lý do và cùng mọi người bàn bạc để chốt một phương án.",
  vocab: [
    // Bàn bạc
    ["{相談|そうだん}する", "bàn bạc, hỏi ý kiến"], ["{提案|ていあん}する", "đề xuất, đề nghị"], ["{意見|いけん}", "ý kiến"], ["{理由|りゆう}", "lý do"], ["{条件|じょうけん}", "điều kiện"], ["{決|き}める", "quyết định"], ["{決|き}まり", "chốt, quyết định xong"], ["{選|えら}ぶ", "chọn"], ["{係|かか}り", "người phụ trách"], ["{話|はな}し{合|あ}う", "thảo luận với nhau"], ["{参加|さんか}する", "tham gia"], ["{確|たし}かに", "đúng là, quả là"], ["{何|なん}て{言|い}っても", "nói gì thì nói"],
    // Đi tập trung, nơi ở
    ["{合宿|がっしゅく}", "đi tập trung ở lại vài ngày"], ["{場所|ばしょ}", "địa điểm"], ["サークル", "câu lạc bộ sinh viên"], ["{1泊|いっぱく}", "một đêm (nghỉ lại)"], ["{宿泊代|しゅくはくだい}", "tiền ở trọ"], ["{食事代|しょくじだい}", "tiền ăn"], ["{朝食|ちょうしょく}", "bữa sáng"], ["{夕食|ゆうしょく}", "bữa tối"], ["～{込|こ}み", "đã bao gồm ~"], ["3{食付|しょくつ}き", "kèm ba bữa ăn"], ["{温泉|おんせん}", "suối nước nóng"], ["{体育館|たいいくかん}", "nhà thi đấu"], ["{宴会場|えんかいじょう}", "phòng tiệc"], ["{消灯時間|しょうとうじかん}", "giờ tắt đèn"], ["{汗|あせ}をかく", "đổ mồ hôi"], ["{泳|およ}ぐ", "bơi"],
    // So sánh
    ["{経済的|けいざいてき}に", "về mặt kinh tế"], ["{余裕|よゆう}がある", "dư dả, thoải mái"], ["{格安|かくやす}", "giá rất rẻ"], ["{費用|ひよう}", "chi phí"], ["{不便|ふべん}な", "bất tiện"], ["{珍|めずら}しい", "hiếm có"], ["{魅力|みりょく}", "sức hấp dẫn"], ["{遠|とお}い", "xa"], ["{近|ちか}い", "gần"],
    // Tiệc, du lịch
    ["お{別|わか}れパーティー", "tiệc chia tay"], ["{留学生|りゅうがくせい}", "du học sinh"], ["{忘年会|ぼうねんかい}", "tiệc tất niên"], ["{食|た}べ{放題|ほうだい}", "ăn thoải mái không giới hạn"], ["{飲|の}み{放題|ほうだい}", "uống thoải mái không giới hạn"], ["にぎやかな", "đông vui, nhộn nhịp"], ["{誕生日|たんじょうび}", "sinh nhật"], ["{卒業旅行|そつぎょうりょこう}", "chuyến du lịch tốt nghiệp"], ["{思|おも}い{出|で}", "kỷ niệm"],
    // Lớp học, nhóm nghiên cứu
    ["ゼミ", "nhóm học chuyên đề ở đại học"], ["{勉強会|べんきょうかい}", "buổi học nhóm"], ["{研究室|けんきゅうしつ}", "phòng nghiên cứu"], ["{担当|たんとう}", "người đảm nhiệm"], ["{持|も}ち{回|まわ}り", "luân phiên nhau"], ["{交流会|こうりゅうかい}", "buổi giao lưu"], ["{発表|はっぴょう}", "bài phát biểu"], ["{課題|かだい}", "bài tập được giao"], ["{会議|かいぎ}", "cuộc họp"], ["{予約|よやく}する", "đặt chỗ"], ["{賛成|さんせい}", "tán thành"], ["{都合|つごう}", "sự thuận tiện về thời gian"]
  ],
  patterns: [
    { group: "Đề nghị (thân mật)", p: "～てみない？", form: "V-て ＋ みない？", vi: "thử ~ không?", ex: "どの{辞書|じしょ}がいいか、{先生|せんせい}に{聞|き}いてみない？", exvi: "Hay thử hỏi thầy cô xem từ điển nào tốt đi?" },
    { group: "Đề nghị (thân mật)", p: "～（よ）うよ。", form: "V-(よ)う ＋ よ", vi: "~ đi", ex: "みんなでテニスをしようよ。", exvi: "Mọi người cùng chơi tennis đi." },
    { group: "Đề nghị (thân mật)", p: "～はどう？", form: "N ＋ はどう？", vi: "~ thì sao?", ex: "アンさんの{誕生日|たんじょうび}プレゼントは、{花|はな}はどう？", exvi: "Quà sinh nhật An, tặng hoa thì sao?" },
    { group: "Đề nghị (thân mật)", p: "～なんかどうかな。", form: "N ＋ なんかどうかな", vi: "chẳng hạn ~ thì thế nào nhỉ?", ex: "お{別|わか}れパーティーは、{日曜|にちよう}なんかどうかな。", exvi: "Tiệc chia tay, chẳng hạn Chủ nhật thì thế nào nhỉ?", note: "Nhẹ hơn ～はどう？, đưa ra như một ví dụ." },
    { group: "Đề nghị (thân mật)", p: "～たらどう？", form: "V-た ＋ らどう？", vi: "hay là ~ xem?", ex: "もっと{安|やす}い{所|ところ}を{探|さが}したらどう？", exvi: "Hay là tìm chỗ rẻ hơn xem?", note: "Thường là khuyên người nghe làm." },
    { group: "Đề nghị (thân mật)", p: "～がいいんじゃない？", form: "N ＋ がいいんじゃない？", vi: "~ thì hơn chứ nhỉ?", ex: "{駅|えき}に{近|ちか}い{店|みせ}がいいんじゃない？", exvi: "Quán gần ga thì hơn chứ nhỉ?" },
    { group: "Đề nghị (thân mật)", p: "やっぱり～が～じゃない？", vi: "quả nhiên ~ vẫn ~ chứ nhỉ?", ex: "{今年|ことし}の{忘年会|ぼうねんかい}は、やっぱり{食|た}べ{放題|ほうだい}がいいんじゃない？", exvi: "Tất niên năm nay thì ăn thoải mái vẫn là nhất chứ nhỉ?", note: "やっぱり: nghĩ đi nghĩ lại thì vẫn thế." },
    { group: "Đề nghị (lịch sự)", p: "～てみませんか。", form: "V-て ＋ みませんか", vi: "thử ~ không ạ?", ex: "{先生|せんせい}にも{来|き}ていただいて、クラスの{交流会|こうりゅうかい}をしてみませんか。", exvi: "Mình mời cả thầy cô đến rồi thử tổ chức giao lưu lớp không ạ?" },
    { group: "Đề nghị (lịch sự)", p: "～ましょうよ。", form: "V-ます (bỏ ます) ＋ ましょうよ", vi: "~ đi ạ", ex: "みんなで{相談|そうだん}して{決|き}めましょうよ。", exvi: "Mọi người cùng bàn rồi quyết định đi ạ." },
    { group: "Đề nghị (lịch sự)", p: "～はどうでしょう。", form: "N ＋ はどうでしょう", vi: "~ thì sao ạ?", ex: "{場所|ばしょ}は、{研究室|けんきゅうしつ}はどうでしょう。", exvi: "Địa điểm thì phòng nghiên cứu được không ạ?" },
    { group: "Đề nghị (lịch sự)", p: "～などはいかがでしょうか。", form: "N ＋ などはいかがでしょうか", vi: "chẳng hạn ~ thì thế nào ạ?", ex: "ゼミの{課題|かだい}の{本|ほん}のことなんですが、みんなで{勉強会|べんきょうかい}などはいかがでしょうか。", exvi: "Về cuốn sách bài tập của nhóm, mọi người cùng học nhóm chẳng hạn thì thế nào ạ?", note: "Lịch sự nhất trong các mẫu của bài." },
    { group: "Đề nghị (lịch sự)", p: "～たらどうでしょうか。", form: "V-た ＋ らどうでしょうか", vi: "hay là ~ ạ?", ex: "グループ{発表|はっぴょう}は、{1人|ひとり}{1章|いっしょう}ずつ{担当|たんとう}したらどうでしょうか。", exvi: "Bài phát biểu nhóm, hay là mỗi người đảm nhiệm một chương ạ?" },
    { group: "Đề nghị (lịch sự)", p: "～がいいのではないでしょうか。", form: "N ＋ がいいのではないでしょうか", vi: "tôi nghĩ ~ thì hơn ạ", ex: "みんな{忙|いそが}しいので、{近|ちか}い{所|ところ}がいいのではないでしょうか。", exvi: "Mọi người đều bận nên tôi nghĩ chỗ gần thì hơn ạ." },
    { group: "Đề nghị (lịch sự)", p: "やはり～が～ではないでしょうか。", vi: "tôi nghĩ ~ vẫn ~ ạ", ex: "{卒業旅行|そつぎょうりょこう}は、やはり{箱根|はこね}がいいのではないでしょうか。", exvi: "Du lịch tốt nghiệp thì tôi nghĩ Hakone vẫn là hợp nhất ạ.", note: "やはり là dạng lịch sự của やっぱり." },
    { group: "Mở lời và chốt (thân mật)", p: "～のことなんだけど、～", form: "N ＋ のことなんだけど", vi: "về chuyện ~ ấy", ex: "{合宿|がっしゅく}のことなんだけど、{今|いま}、{話|はな}せる？", exvi: "Về chuyện đi tập trung ấy, giờ nói chuyện được không?" },
    { group: "Mở lời và chốt (thân mật)", p: "～にしよう。", form: "N ＋ にしよう", vi: "chọn ~ đi", ex: "じゃ、{駅前|えきまえ}の{店|みせ}にしよう。", exvi: "Vậy chọn quán trước ga đi.", note: "Câu chốt sau khi bàn xong." },
    { group: "Mở lời và chốt (lịch sự)", p: "～のことなんですが、～", form: "N ＋ のことなんですが", vi: "về chuyện ~ ạ", ex: "{卒業旅行|そつぎょうりょこう}のことなんですが、ちょっといいですか。", exvi: "Về chuyện du lịch tốt nghiệp, cho tôi nói một chút được không ạ?" },
    { group: "Mở lời và chốt (lịch sự)", p: "～にしましょう。", form: "N ＋ にしましょう", vi: "chọn ~ nhé ạ", ex: "じゃ、{来週|らいしゅう}の{金曜日|きんようび}にしましょう。", exvi: "Vậy chọn thứ Sáu tuần sau nhé ạ." },
    { group: "Nêu lý do", p: "～わけじゃない", form: "V, A-い thể thường, A-な ＋ な ＋ わけじゃない", vi: "không hẳn là ~", ex: "みんながお{金|かね}に{余裕|よゆう}があるわけじゃないし。", exvi: "Đâu phải ai cũng dư dả tiền bạc.", note: "Lịch sự: ～わけではありません." }
  ],
  model: {
    a: "ミン", b: "{田中|たなか}", scene: "Hai bạn cùng câu lạc bộ tennis bàn chỗ đi tập trung mùa hè. Thể thân mật.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "ねえ、{夏休|なつやす}みの{合宿|がっしゅく}のことだけどさあ…。", "Này, về chuyện đi tập trung hè ấy…"]] },
      { step: "{提案|ていあん}する", vi: "Đề nghị", lines: [
        ["A", "このひまわり{荘|そう}[[なんかどうかな]]？", "Nhà nghỉ Himawari này thì thế nào nhỉ?"],
        ["B", "へえ、3{食付|しょくつ}いて5,500{円|えん}なんて{安|やす}いね。", "Ồ, kèm ba bữa mà có 5.500 yên, rẻ nhỉ."]] },
      { step: "{理由|りゆう}を{言|い}う", vi: "Nêu lý do", lines: [
        ["A", "うん、{今|いま}どき{珍|めずら}しいよね。できるだけ[[{安|やす}い{所|ところ}がいいと{思|おも}うんだ]]。それにバスで2{時間半|じかんはん}だし。", "Ừ, thời buổi này hiếm đấy. Tớ nghĩ càng rẻ càng tốt. Với lại đi xe buýt có hai tiếng rưỡi."],
        ["B", "そうだね。でも、この{青山湖|あおやまこ}はどう？もっと{近|ちか}いよ。", "Ừ nhỉ. Nhưng hồ Aoyama này thì sao? Gần hơn đấy."],
        ["A", "バスで1{時間半|じかんはん}か。それに{温泉|おんせん}もあるんだ！いいね。でも、[[ちょっと{高|たか}いんじゃない]]？", "Xe buýt một tiếng rưỡi à. Lại có cả suối nước nóng! Thích nhỉ. Nhưng hơi đắt thì phải?"],
        ["B", "うん。それはそうなんだけど、[[{近|ちか}い{所|ところ}がいいんじゃない]]？みんなバイトなんかで{忙|いそが}しいから。", "Ừ. Đúng là thế, nhưng chỗ gần thì hơn chứ nhỉ? Mọi người bận làm thêm này nọ mà."],
        ["A", "{確|たし}かにそうだけどね。", "Đúng là vậy thật."],
        ["B", "そうそう、それにここはプールもあるんだよ。テニスして{汗|あせ}かいたあとで{泳|およ}ぐのもいいんじゃない？", "À đúng rồi, ở đây còn có hồ bơi nữa. Chơi tennis đổ mồ hôi xong đi bơi cũng thích chứ nhỉ?"]] },
      { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
        ["A", "うん…{暑|あつ}いし、プールも{魅力|みりょく}があるけどね…。でも、やっぱり[[{安|やす}い{所|ところ}がいいんじゃない]]？みんながみんなお{金|かね}に{余裕|よゆう}があるわけじゃないし。", "Ừ… trời nóng, hồ bơi cũng hấp dẫn đấy… Nhưng chỗ rẻ vẫn hơn chứ nhỉ? Đâu phải ai cũng dư dả."],
        ["B", "そうか。そうだね。{富士|ふじ}ヴィレッジは{安|やす}いけどちょっと{遠|とお}すぎるし。{何|なん}て{言|い}ってもこの5,500{円|えん}は{格安|かくやす}だしね。", "Vậy à. Ừ nhỉ. Fuji Village thì rẻ nhưng hơi xa quá. Nói gì thì nói, 5.500 yên này là rẻ lắm rồi."],
        ["A", "そう。{経済的|けいざいてき}に{大変|たいへん}な{学生|がくせい}だって{多|おお}いし。", "Đúng vậy. Sinh viên khó khăn về kinh tế cũng nhiều mà."],
        ["B", "うん、{分|わ}かった。じゃ、ひまわり{荘|そう}にしよう！", "Ừ, tớ hiểu rồi. Vậy chọn nhà nghỉ Himawari đi!"]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "うん、じゃあ、これで{決|き}まり！", "Ừ, vậy chốt thế nhé!"]] }
    ]
  },
  situations: [
    { t: "{友達|ともだち}に：{日曜日|にちようび}に{留学生|りゅうがくせい}の{友達|ともだち}のお{別|わか}れパーティーをしたい", vi: "Rủ bạn tổ chức tiệc chia tay cho bạn du học sinh vào Chủ nhật", dialogue: {
      a: "ラン", b: "{田中|たなか}", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、キムさんのお{別|わか}れパーティーのことなんだけど…。", "Này, về chuyện tiệc chia tay Kim ấy…"],
          ["B", "うん、いつにする？", "Ừ, chọn hôm nào?"]] },
        { step: "{提案|ていあん}する", vi: "Đề nghị", lines: [
          ["A", "{日曜日|にちようび}なんかどうかな。", "Chẳng hạn Chủ nhật thì thế nào nhỉ?"],
          ["B", "{土曜日|どようび}はどう？", "Thứ Bảy thì sao?"]] },
        { step: "{理由|りゆう}を{言|い}う", vi: "Nêu lý do", lines: [
          ["A", "{土曜日|どようび}はバイトの{人|ひと}が{多|おお}いから、{日曜日|にちようび}がいいんじゃない？", "Thứ Bảy nhiều người đi làm thêm nên Chủ nhật thì hơn chứ nhỉ?"],
          ["B", "そうか。そうだね。", "Vậy à. Ừ nhỉ."]] },
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["B", "{場所|ばしょ}はどうする？", "Còn địa điểm?"],
          ["A", "わたしの{部屋|へや}でしようよ。お{金|かね}がかからないし。", "Làm ở phòng tớ đi. Đỡ tốn tiền."],
          ["B", "いいね。じゃ、{日曜日|にちようび}にしよう。", "Hay đấy. Vậy chọn Chủ nhật đi."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、これで{決|き}まり！", "Ừ, chốt thế nhé!"]] }] } },
    { t: "{友達|ともだち}に：{今年|ことし}の{忘年会|ぼうねんかい}は、{食|た}べ{放題|ほうだい}、{飲|の}み{放題|ほうだい}の{店|みせ}で、にぎやかにしたい", vi: "Tất niên năm nay muốn làm ở quán ăn uống thoải mái cho vui", dialogue: {
      a: "ミン", b: "リン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "ねえ、{今年|ことし}の{忘年会|ぼうねんかい}のことなんだけど…。", "Này, về chuyện tất niên năm nay ấy…"],
          ["B", "うん、どこがいいかな。", "Ừ, chỗ nào được nhỉ?"]] },
        { step: "{提案|ていあん}する", vi: "Đề nghị", lines: [
          ["A", "{食|た}べ{放題|ほうだい}、{飲|の}み{放題|ほうだい}の{店|みせ}はどう？", "Quán ăn uống thoải mái thì sao?"],
          ["B", "いいけど、ちょっと{高|たか}いんじゃない？", "Cũng được, nhưng hơi đắt thì phải?"]] },
        { step: "{理由|りゆう}を{言|い}う", vi: "Nêu lý do", lines: [
          ["A", "{駅前|えきまえ}の{店|みせ}は3,000{円|えん}だよ。それに、みんなたくさん{食|た}べるし。", "Quán trước ga có 3.000 yên thôi. Với lại ai cũng ăn nhiều mà."],
          ["B", "へえ、{安|やす}いね。", "Ồ, rẻ nhỉ."]] },
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "{忘年会|ぼうねんかい}は、やっぱりにぎやかなほうがいいんじゃない？", "Tất niên thì đông vui vẫn hơn chứ nhỉ?"],
          ["B", "{確|たし}かにそうだね。じゃ、その{店|みせ}にしよう。", "Đúng là vậy. Thế chọn quán đó đi."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、これで{決|き}まり！{予約|よやく}しておくね。", "Ừ, chốt thế nhé! Tớ đặt chỗ trước cho."]] }] } },
    { t: "ゼミで：{勉強会|べんきょうかい}をしたい。{1週間|いっしゅうかん}に{1回|いっかい}、5{時|じ}から2{時間|じかん}、{研究室|けんきゅうしつ}で、{担当|たんとう}は{持|も}ち{回|まわ}り", vi: "Đề nghị nhóm học mỗi tuần một lần, 5 giờ, hai tiếng, ở phòng nghiên cứu, luân phiên phụ trách", dialogue: {
      a: "ハー", b: "{森|もり}", scene: "Hà nói trong giờ sinh hoạt nhóm chuyên đề, Mori đại diện mọi người trả lời. Thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{皆|みな}さん、ゼミの{課題|かだい}の{本|ほん}のことなんですが、ちょっといいですか。", "Mọi người ơi, về cuốn sách bài tập của nhóm, cho tôi nói một chút được không ạ?"],
          ["B", "はい、{何|なん}でしょう。", "Vâng, gì vậy ạ?"]] },
        { step: "{提案|ていあん}する", vi: "Đề nghị", lines: [
          ["A", "{1週間|いっしゅうかん}に{1回|いっかい}、{勉強会|べんきょうかい}をしてみませんか。", "Mình thử học nhóm mỗi tuần một lần không ạ?"],
          ["B", "{勉強会|べんきょうかい}ですか。いいですね。", "Học nhóm ạ? Hay đấy."]] },
        { step: "{理由|りゆう}を{言|い}う", vi: "Nêu lý do", lines: [
          ["A", "{難|むずか}しい{本|ほん}なので、みんなで{読|よ}むのがいいのではないでしょうか。", "Sách khó nên tôi nghĩ mọi người cùng đọc thì hơn ạ."],
          ["B", "そうですね。{時間|じかん}と{場所|ばしょ}はどうしますか。", "Đúng vậy. Thời gian và địa điểm thì sao ạ?"]] },
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "5{時|じ}から2{時間|じかん}、{研究室|けんきゅうしつ}はどうでしょう。", "Từ 5 giờ, hai tiếng, ở phòng nghiên cứu được không ạ?"],
          ["B", "いいと{思|おも}います。{担当|たんとう}は？", "Tôi thấy được. Còn người phụ trách?"],
          ["A", "{持|も}ち{回|まわ}りにしたらどうでしょうか。", "Hay là luân phiên nhau ạ?"],
          ["B", "いいですね。そうしましょう。", "Được đấy. Làm vậy đi ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "じゃ、{来週|らいしゅう}から{始|はじ}めましょう。よろしくお{願|ねが}いします。", "Vậy tuần sau bắt đầu nhé. Mong mọi người giúp đỡ ạ."]] }] } },
    { t: "クラスで：{卒業旅行|そつぎょうりょこう}をする。{場所|ばしょ}は{箱根|はこね}、{1泊|いっぱく}。{費用|ひよう}などの{条件|じょうけん}は{相談|そうだん}して{決|き}めたい", vi: "Du lịch tốt nghiệp ở Hakone một đêm, bàn thêm về chi phí", dialogue: {
      a: "リン", b: "{山田|やまだ}", scene: "Rin nói trước lớp, Yamada đại diện mọi người trả lời. Thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{皆|みな}さん、{卒業旅行|そつぎょうりょこう}のことなんですが、ちょっといいですか。", "Mọi người ơi, về chuyện du lịch tốt nghiệp, cho tôi nói một chút được không ạ?"],
          ["B", "はい、どうぞ。", "Vâng, mời bạn."]] },
        { step: "{提案|ていあん}する", vi: "Đề nghị", lines: [
          ["A", "{箱根|はこね}に{1泊|いっぱく}などはいかがでしょうか。", "Đi Hakone một đêm chẳng hạn thì thế nào ạ?"],
          ["B", "{箱根|はこね}ですか。どうしてですか。", "Hakone ạ? Vì sao vậy?"]] },
        { step: "{理由|りゆう}を{言|い}う", vi: "Nêu lý do", lines: [
          ["A", "{東京|とうきょう}から{近|ちか}いですし、{温泉|おんせん}もあります。", "Gần Tokyo, lại có suối nước nóng ạ."],
          ["B", "いいですね。{費用|ひよう}はどのくらいですか。", "Hay đấy. Chi phí khoảng bao nhiêu ạ?"]] },
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến (số tiền tự chọn)", lines: [
          ["A", "{1人|ひとり}{1万円|いちまんえん}ぐらいはどうでしょう。", "Mỗi người khoảng 10.000 yên thì sao ạ?"],
          ["B", "やはり{安|やす}いほうがいいのではないでしょうか。みんなお{金|かね}に{余裕|よゆう}があるわけではありませんから。", "Tôi nghĩ rẻ vẫn hơn ạ. Đâu phải ai cũng dư dả."],
          ["A", "そうですね。じゃ、8,000{円|えん}までの{所|ところ}にしましょう。", "Đúng vậy. Thế chọn chỗ tối đa 8.000 yên nhé."],
          ["B", "はい、{賛成|さんせい}です。", "Vâng, tôi tán thành."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "じゃ、{探|さが}しておきます。ありがとうございました。", "Vậy tôi sẽ tìm trước. Cảm ơn mọi người ạ."]] }] } },
    { t: "クラスで：{先生|せんせい}も{呼|よ}んでクラスのみんなで{交流会|こうりゅうかい}をする。{曜日|ようび}や{時間|じかん}は{相談|そうだん}して{決|き}めたい", vi: "Giao lưu cả lớp, mời cả thầy cô, bàn thứ và giờ", dialogue: {
      a: "ミン", b: "{山田|やまだ}", scene: "Minh nói trước lớp, Yamada đại diện mọi người trả lời. Thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "{皆|みな}さん、クラスの{交流会|こうりゅうかい}のことなんですが、ちょっといいですか。", "Mọi người ơi, về chuyện giao lưu lớp, cho tôi nói một chút được không ạ?"],
          ["B", "はい、どうぞ。", "Vâng, mời bạn."]] },
        { step: "{提案|ていあん}する", vi: "Đề nghị", lines: [
          ["A", "{今度|こんど}は{先生|せんせい}も{呼|よ}んでみませんか。", "Lần này mình thử mời cả thầy cô không ạ?"],
          ["B", "いいですね。{何曜日|なんようび}にしますか。", "Hay đấy. Chọn thứ mấy ạ?"]] },
        { step: "{理由|りゆう}を{言|い}う", vi: "Nêu lý do", lines: [
          ["A", "{金曜日|きんようび}はどうでしょう。{次|つぎ}の{日|ひ}が{休|やす}みですから。", "Thứ Sáu thì sao ạ? Vì hôm sau được nghỉ."],
          ["B", "でも、{金曜日|きんようび}は{先生|せんせい}の{会議|かいぎ}がありますよ。", "Nhưng thứ Sáu thầy cô có họp đấy ạ."]] },
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "そうですか。じゃ、{木曜日|もくようび}の6{時|じ}からにしたらどうでしょうか。", "Vậy ạ. Thế hay là từ 6 giờ thứ Năm ạ?"],
          ["B", "{木曜日|もくようび}なら、みんな{大丈夫|だいじょうぶ}だと{思|おも}います。", "Thứ Năm thì tôi nghĩ ai cũng được ạ."],
          ["A", "じゃ、{木曜日|もくようび}にしましょう。", "Vậy chọn thứ Năm nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "{先生|せんせい}には、わたしが{話|はな}しておきます。よろしくお{願|ねが}いします。", "Để tôi nói trước với thầy cô. Mong mọi người giúp đỡ ạ."]] }] } }
  ]
};
