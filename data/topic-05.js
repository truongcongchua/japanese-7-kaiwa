N7.lessons["topic-5"] = {
  goal: "Đọc hiểu bài về thời đại truyền thông, nêu được mặt tốt, mặt xấu và ý kiến của mình.",
  // Từ thứ 3 = true: từ có dấu * trong sách (hay dùng, cần nhớ)
  vocab: [
    // Bảng ことば, trang in 80–81
    ["メディア", "phương tiện truyền thông", true], ["{時代|じだい}", "thời đại", true], ["{最近|さいきん}", "gần đây", true], ["{平均|へいきん}", "trung bình", true],
    ["{種類|しゅるい}", "loại, chủng loại", true], ["{放送|ほうそう}する", "phát sóng", true], ["{様子|ようす}", "tình hình, dáng vẻ", true], ["リアルタイム", "thời gian thực, trực tiếp"],
    ["{伝|つた}える", "truyền đạt, đưa tin", true], ["{情報|じょうほう}", "thông tin", true], ["{平等|びょうどう}（な）", "bình đẳng"], ["{育|そだ}てる", "nuôi dưỡng, bồi dưỡng"],
    ["{暴力|ぼうりょく}", "bạo lực"], ["シーン", "cảnh (phim)"], ["{影響|えいきょう}", "ảnh hưởng", true], ["{議論|ぎろん}", "tranh luận", true],
    // Sách in くり返す là V-II, đúng ra là động từ nhóm 1 (くり返して, くり返さない)
    ["くり{返|かえ}す", "lặp lại (động từ nhóm 1)", true], ["{場面|ばめん}", "cảnh, tình huống", true], ["Vチップ", "chip chặn cảnh bạo lực trên TV"], ["{半導体|はんどうたい}", "chất bán dẫn"],
    ["{部品|ぶひん}", "linh kiện"], ["{自動的|じどうてき}に", "một cách tự động"], ["{画面|がめん}", "màn hình"], ["{事件|じけん}", "vụ việc, vụ án", true],
    ["{増|ふ}える", "tăng lên", true], ["{意見|いけん}", "ý kiến", true], ["だが", "nhưng (văn viết)"], ["{解決|かいけつ}する", "giải quyết", true],
    ["{出版|しゅっぱん}する", "xuất bản", true], ["{広告|こうこく}", "quảng cáo", true], ["パソコン", "máy tính cá nhân", true], ["{向|む}かう", "hướng về, ngồi trước (máy tính)"],
    ["インターネット", "Internet", true], ["{必要|ひつよう}（な）", "cần thiết", true], ["{面|めん}", "mặt, khía cạnh"], ["{理解|りかい}する", "hiểu", true],
    ["{立場|たちば}", "lập trường"], ["{現実|げんじつ}", "hiện thực", true], ["{非常|ひじょう}に", "vô cùng", true],
    // Truyền hình, báo chí (はじめに)
    ["{番組|ばんぐみ}", "chương trình (TV, radio)"], ["{衛星放送|えいせいほうそう}", "truyền hình vệ tinh"], ["デジタル{放送|ほうそう}", "truyền hình kỹ thuật số"], ["ニュース", "tin tức"], ["ドキュメンタリー", "phim tài liệu"],
    ["ドラマ", "phim truyền hình"], ["コマーシャル", "quảng cáo trên TV"], ["{記者|きしゃ}", "nhà báo"], ["{記事|きじ}", "bài báo"], ["{見出|みだ}し", "tiêu đề báo"],
    ["コラム", "chuyên mục ngắn"], ["{投書|とうしょ}", "thư bạn đọc"], ["{天気予報|てんきよほう}", "dự báo thời tiết"],
    // Biểu đồ, khảo sát
    ["{割合|わりあい}", "tỉ lệ"], ["{睡眠|すいみん}", "giấc ngủ"], ["{変化|へんか}する", "biến đổi"], ["{減|へ}る", "giảm đi"], ["{娯楽|ごらく}", "giải trí"], ["{教養|きょうよう}", "kiến thức, văn hóa"], ["{実際|じっさい}に", "trên thực tế"],
    ["{正確|せいかく}（な）", "chính xác"], ["{公平|こうへい}（な）", "công bằng"], ["{信頼度|しんらいど}", "độ tin cậy"], ["プライバシー", "sự riêng tư"], ["{長所|ちょうしょ}", "điểm mạnh"], ["{短所|たんしょ}", "điểm yếu"], ["{目的|もくてき}", "mục đích"]
  ],
  patterns: [
    { group: "Ngữ pháp trong bài", p: "～とともに", form: "N ＋ とともに", vi: "Cùng với ~", ex: "{久|ひさ}しぶりに{国|くに}に{帰|かえ}り、{家族|かぞく}とともに{楽|たの}しい{夏休|なつやす}みを{過|す}ごした。", exvi: "Lâu lắm mới về nước, tôi đã nghỉ hè vui vẻ cùng gia đình.", note: "Nghĩa như といっしょに nhưng trang trọng hơn, hay dùng khi viết." },
    { group: "Ngữ pháp trong bài", p: "{確|たし}かに～。しかし／でも～", form: "{確|たし}かに ＋ câu", vi: "Đúng là ~. Nhưng ~", ex: "この{店|みせ}は{確|たし}かに{高|たか}い。でも、{味|あじ}はほかのどの{店|みせ}よりもいい。", exvi: "Quán này đúng là đắt. Nhưng vị ngon hơn mọi quán khác.", note: "Công nhận ý kia trước, rồi nêu ý chính của mình sau しかし, でも, が. Rất tiện khi nêu ý kiến." },
    { group: "Ngữ pháp trong bài", p: "～ようにする", form: "V-る／V-ない ＋ ようにする", vi: "Cố gắng ~, chú ý để ~", ex: "{忙|いそが}しくても、{子|こ}どもの{話|はなし}を{聞|き}くようにしています。", exvi: "Dù bận tôi vẫn cố gắng nghe con nói chuyện.", note: "ようにしている: đang cố giữ thành thói quen. ようにしてください: lời nhắc nhẹ nhàng." },
    { group: "Ngữ pháp trong bài", p: "～ために〈{目的|もくてき}〉", form: "Nの／V-る ＋ ために", vi: "Để ~, vì ~", ex: "{留学|りゅうがく}するために、{一年間|いちねんかん}アルバイトをした。", exvi: "Tôi đã làm thêm một năm để đi du học.", note: "Trước ために là việc mình chủ động làm. Việc không điều khiển được, hoặc V-ない, thì dùng ように (bài 3). Với V-た thì ために chỉ nguyên nhân (bài 2)." },
    { group: "Ngữ pháp trong bài", p: "～ようになる（～なくなる）", form: "V-る ＋ ようになる／V-ない → V-なくなる", vi: "Trở nên ~, bắt đầu ~ / không còn ~ nữa", ex: "このごろテレビのニュースがわかるようになった。", exvi: "Dạo này tôi đã hiểu được tin tức trên TV.", note: "Hay đi với thể khả năng. Phủ định: {読|よ}まない → {読|よ}まなくなる. ようにする là cố gắng, ようになる là kết quả thay đổi." },
    { group: "Ngữ pháp trong bài", p: "（{疑問語|ぎもんご}）～ても", form: "だれ・いつ・どこ・どんなに・いくら ＋ V-ても／Aくても／Naでも", vi: "Dù ~ (ai, khi nào, đâu, bao nhiêu) cũng ~", ex: "いくらお{金|かね}があっても、{幸|しあわ}せは{買|か}えない。", exvi: "Dù có bao nhiêu tiền cũng không mua được hạnh phúc." },
    { group: "Nêu ý kiến và dẫn nguồn", p: "～と{思|おも}います・～と{考|かんが}えます", form: "{普通形|ふつうけい} ＋ と{思|おも}います（N・Na → だ）", vi: "Tôi nghĩ rằng ~", ex: "{子|こ}どもにとって{遊|あそ}びは{必要|ひつよう}だと{思|おも}います。", exvi: "Tôi nghĩ vui chơi là cần thiết đối với trẻ em." },
    { group: "Nêu ý kiến và dẫn nguồn", p: "～のではないでしょうか", form: "{普通形|ふつうけい}（N・Na → な）＋ のではないでしょうか", vi: "Chẳng phải là ~ hay sao, có lẽ ~", ex: "{子|こ}どもにとって{遊|あそ}びは{必要|ひつよう}なのではないでしょうか。", exvi: "Chẳng phải vui chơi là cần thiết với trẻ em hay sao?", note: "Nêu ý kiến một cách mềm mỏng, không phải câu phủ định." },
    { group: "Nêu ý kiến và dẫn nguồn", p: "～によると、～そうです", form: "N によると、{普通形|ふつうけい} ＋ そうです", vi: "Theo ~ thì nghe nói ~", ex: "NHKのニュースによると、{新宿|しんじゅく}で{火事|かじ}があったそうです。", exvi: "Theo tin của NHK thì có hỏa hoạn ở Shinjuku.", note: "Có thể thay そうです bằng らしいです, ということです." }
  ],
  exercises: [
    { title: "「メディア{時代|じだい}」", vi: "Bài đọc trang 74–75 trong sách. Chỗ gạch chân là ngữ pháp của bài. Muốn tự dịch thì tắt nút Nghĩa Việt ở đầu trang.", type: "read", items: [
      ["わたしたちは、{生|う}まれたときからずっとテレビ[[とともに]]{生活|せいかつ}している。{最近|さいきん}の{中学生|ちゅうがくせい}や{高校生|こうこうせい}は{一日|いちにち}{平均|へいきん}{二|に}、{三時間|さんじかん}テレビを{見|み}ているそうだ。{番組|ばんぐみ}の{種類|しゅるい}も{多|おお}く、{夜中|よなか}でも{放送|ほうそう}している。テレビは{世界|せかい}のいろいろな{様子|ようす}をリアルタイムで{伝|つた}えてくれる{情報|じょうほう}の{箱|はこ}だ。そして、みんなが{平等|びょうどう}にその{情報|じょうほう}を{見|み}ることができる。", "Từ khi sinh ra chúng ta đã luôn sống cùng TV. Nghe nói học sinh cấp hai, cấp ba gần đây xem TV trung bình hai, ba tiếng một ngày. Chương trình cũng nhiều loại, nửa đêm vẫn phát. TV là chiếc hộp thông tin đưa tin về mọi tình hình trên thế giới theo thời gian thực. Và mọi người đều xem được thông tin ấy như nhau."],
      ["しかし、「{考|かんが}える{力|ちから}を{育|そだ}てない」とか、「{暴力|ぼうりょく}シーンがよくない」とか、テレビは{子|こ}どもに{悪|わる}い{影響|えいきょう}があるという{議論|ぎろん}もくり{返|かえ}されてきた。[[{確|たし}かに]]、テレビを{見|み}ていると{子|こ}どもに{見|み}せたくない{場面|ばめん}も{多|おお}い。ある{国|くに}では{子|こ}どもにテレビの{暴力|ぼうりょく}シーンを{見|み}せない[[ようにする]][[ために]]Vチップ（バイオレンス・チップ）が{使|つか}われている。Vチップというのは{半導体|はんどうたい}の{部品|ぶひん}で、{番組|ばんぐみ}の{始|はじ}めに「{暴力|ぼうりょく}シーンがある」という{情報|じょうほう}を{読|よ}み{取|と}って{自動的|じどうてき}に{画面|がめん}を{消|け}すものだ。{最近|さいきん}、{子|こ}どもの{暴力事件|ぼうりょくじけん}が{増|ふ}えたので、{暴力的|ぼうりょくてき}なテレビ{番組|ばんぐみ}の{影響|えいきょう}が{心配|しんぱい}される[[ようになった]]。それで、{日本|にほん}でもVチップを{使|つか}おうという{意見|いけん}が{出|で}てきている。", "Nhưng cũng có những tranh luận lặp đi lặp lại rằng TV ảnh hưởng xấu đến trẻ em, như “không nuôi dưỡng khả năng suy nghĩ” hay “cảnh bạo lực không tốt”. Đúng là khi xem TV có nhiều cảnh ta không muốn cho trẻ xem. Ở một nước nọ, chip V (violence chip) được dùng để trẻ không xem cảnh bạo lực trên TV. Chip V là linh kiện bán dẫn, đọc thông tin “có cảnh bạo lực” ở đầu chương trình rồi tự động tắt hình. Gần đây các vụ bạo lực ở trẻ em tăng lên, nên người ta bắt đầu lo về ảnh hưởng của chương trình TV bạo lực. Vì vậy ở Nhật cũng đang có ý kiến nên dùng chip V."],
      ["だが、それだけでは{問題|もんだい}は{解決|かいけつ}しない。メディアはテレビだけではなく、ほかにもいろいろあるからだ。{本|ほん}や{雑誌|ざっし}やマンガは{毎日|まいにち}{出版|しゅっぱん}されるし、[[どこへ{行|い}っても]]{広告|こうこく}が{目|め}に{入|はい}る。また、パソコンに{向|む}かえばインターネットからいろいろな{情報|じょうほう}をすぐに{手|て}に{入|い}れることができる。このように、{今|いま}、わたしたちは{情報|じょうほう}のシャワーの{中|なか}にいる。", "Nhưng chỉ như vậy thì chưa giải quyết được vấn đề, vì truyền thông không chỉ có TV mà còn nhiều loại khác. Sách, tạp chí, truyện tranh được xuất bản mỗi ngày, đi đâu cũng thấy quảng cáo. Ngồi vào máy tính thì có ngay nhiều thông tin từ Internet. Như vậy, hiện nay chúng ta đang ở trong cơn mưa thông tin."],
      ["これからの{時代|じだい}、メディアといっしょに{生活|せいかつ}していくためには、{情報|じょうほう}をいろいろな{面|めん}から{理解|りかい}する{力|ちから}が{必要|ひつよう}だ。たとえば、テレビで{放送|ほうそう}されていることが{本当|ほんとう}かどうか{考|かんが}えながら{見|み}たり、その{番組|ばんぐみ}がどんな{立場|たちば}から{作|つく}られているか{知|し}ることが{大切|たいせつ}である。{子|こ}どものころからメディアを{読|よ}む{力|ちから}を{育|そだ}てれば、{現実|げんじつ}の{社会|しゃかい}を{生|い}きていくときに、{非常|ひじょう}に{役|やく}に{立|た}つだろう。", "Trong thời đại sắp tới, để sống cùng truyền thông, ta cần khả năng hiểu thông tin từ nhiều mặt. Ví dụ, điều quan trọng là vừa xem vừa nghĩ xem điều phát trên TV có thật không, và biết chương trình đó được làm từ lập trường nào. Nếu nuôi dưỡng khả năng đọc hiểu truyền thông từ khi còn nhỏ, chắc sẽ rất có ích khi sống trong xã hội thực tế."]] },
    { title: "「メディア{時代|じだい}」を{読|よ}んで (1)", vi: "Dựa vào bài đọc ở trên. Đúng chọn ○, sai chọn ×.", type: "tf", items: [
      ["{最近|さいきん}、{日本人|にほんじん}はみんな{一日|いちにち}{平均|へいきん}{二|に}、{三時間|さんじかん}テレビを{見|み}ている。", false, "Trong bài chỉ nói học sinh cấp hai và cấp ba ({中学生|ちゅうがくせい}や{高校生|こうこうせい}), không phải mọi người Nhật."],
      ["テレビはいつでも、みんなに{情報|じょうほう}を{伝|つた}えてくれる。", true, "Nửa đêm vẫn phát sóng, và mọi người đều xem được thông tin như nhau ({平等|びょうどう}に)."],
      ["Vチップは、{子|こ}どもに{暴力|ぼうりょく}シーンを{見|み}せないために{作|つく}られた。", true, "Chip đọc thông tin 「{暴力|ぼうりょく}シーンがある」 rồi tự động tắt hình."],
      ["{子|こ}どもの{暴力事件|ぼうりょくじけん}が{増|ふ}えたのは{暴力的|ぼうりょくてき}なテレビ{番組|ばんぐみ}が{原因|げんいん}かもしれない。", true, "Các vụ bạo lực ở trẻ em tăng nên người ta lo về ảnh hưởng của TV. かもしれない chỉ là khả năng nên hợp với bài."],
      ["{今|いま}、わたしたちはシャワーのように、たくさん{良|よ}い{情報|じょうほう}を{手|て}に{入|い}れることができる。", false, "Bài nói thông tin nhiều như vòi sen, nhưng không nói đều là thông tin tốt. Vì vậy mới cần khả năng tự đánh giá."],
      ["Vチップを{使|つか}えば、{子|こ}どもは{正|ただ}しい{情報|じょうほう}を{手|て}に{入|い}れることができる。", false, "Bài viết それだけでは{問題|もんだい}は{解決|かいけつ}しない: chip chỉ tắt cảnh bạo lực trên TV, còn nhiều phương tiện khác."],
      ["ひとつの{情報|じょうほう}はいろいろな{理解|りかい}のしかたがある。", true, "Đoạn cuối nói cần hiểu thông tin từ nhiều mặt (いろいろな{面|めん}から{理解|りかい}する)."]] },
    { title: "「メディア{時代|じだい}」を{読|よ}んで (2)", vi: "Tự trả lời, rồi mở đáp án gợi ý.", type: "open", items: [
      ["テレビのいいところは{何|なん}ですか。", "{世界|せかい}の{様子|ようす}をリアルタイムで{伝|つた}えてくれること。みんなが{平等|びょうどう}に{情報|じょうほう}を{見|み}られること。", "Đưa tin về thế giới theo thời gian thực, và ai cũng xem được thông tin như nhau."],
      ["テレビの{悪|わる}いところは{何|なん}ですか。", "{子|こ}どもの{考|かんが}える{力|ちから}を{育|そだ}てないこと。{暴力|ぼうりょく}シーンなど、{子|こ}どもに{見|み}せたくない{場面|ばめん}が{多|おお}いこと。", "Không nuôi dưỡng khả năng suy nghĩ của trẻ, và có nhiều cảnh không muốn cho trẻ xem như cảnh bạo lực."],
      ["{毎日|まいにち}たくさんの{情報|じょうほう}がある{中|なか}で、わたしたちはどのように{生活|せいかつ}すればいいでしょうか。", "{情報|じょうほう}が{本当|ほんとう}かどうか{考|かんが}えながら{見|み}ることが{大切|たいせつ}です。{番組|ばんぐみ}がどんな{立場|たちば}から{作|つく}られているかも{知|し}るようにします。", "Cần vừa xem vừa nghĩ xem thông tin có thật không, và cố gắng biết chương trình được làm từ lập trường nào."]] },
    { title: "{文|ぶん}を{完成|かんせい}させる", vi: "Hoàn thành câu trong phần ひょうげん, rồi mở đáp án gợi ý.", type: "open", items: [
      ["わたしは、＿＿＿＿とともに{暮|く}らしている。", "わたしは、{両親|りょうしん}とともに{暮|く}らしている。", "Tôi sống cùng bố mẹ."],
      ["{確|たし}かに{漢字|かんじ}は＿＿＿＿。しかし、{漢字|かんじ}の{意味|いみ}や{読|よ}み{方|かた}を{勉強|べんきょう}すると{読|よ}むときにとても{役|やく}に{立|た}つ。", "{確|たし}かに{漢字|かんじ}は{覚|おぼ}えるのが{大変|たいへん}だ。しかし、{漢字|かんじ}の{意味|いみ}や{読|よ}み{方|かた}を{勉強|べんきょう}すると{読|よ}むときにとても{役|やく}に{立|た}つ。", "Đúng là chữ Hán khó nhớ. Nhưng học nghĩa và cách đọc thì rất có ích khi đọc."],
      ["{妻|つま}も{働|はたら}いているので、できるだけ＿＿＿＿ようにしています。", "{妻|つま}も{働|はたら}いているので、できるだけ{家事|かじ}を{手伝|てつだ}うようにしています。", "Vợ tôi cũng đi làm nên tôi cố gắng giúp việc nhà."],
      ["＿＿＿＿ようにしている。（～ようにする）", "{毎日|まいにち}、{日本語|にほんご}のニュースを{聞|き}くようにしている。", "Tôi cố gắng nghe tin tức tiếng Nhật mỗi ngày."],
      ["{健康|けんこう}のために＿＿＿＿ようにしている。", "{健康|けんこう}のために{野菜|やさい}をたくさん{食|た}べるようにしている。", "Vì sức khỏe, tôi cố gắng ăn nhiều rau."],
      ["＿＿＿＿ために＿＿＿＿。（～ために〈{目的|もくてき}〉）", "{日本|にほん}で{働|はたら}くために、{日本語|にほんご}を{勉強|べんきょう}している。", "Tôi học tiếng Nhật để làm việc ở Nhật."],
      ["{日本|にほん}へ{来|き}てから＿＿＿＿ようになった。", "{日本|にほん}へ{来|き}てから{自分|じぶん}で{料理|りょうり}を{作|つく}るようになった。", "Từ khi sang Nhật tôi bắt đầu tự nấu ăn."],
      ["＿＿＿＿ようになった。（～ようになる）", "{日本語|にほんご}で{電話|でんわ}がかけられるようになった。", "Tôi đã gọi điện được bằng tiếng Nhật."],
      ["どこへ{行|い}っても＿＿＿＿。", "{日曜日|にちようび}は、どこへ{行|い}っても{込|こ}んでいる。", "Chủ nhật đi đâu cũng đông."],
      ["＿＿＿＿ても＿＿＿＿。（{疑問語|ぎもんご}＋ても）", "{何回|なんかい}{読|よ}んでも、{意味|いみ}がわからない。", "Đọc bao nhiêu lần cũng không hiểu nghĩa."]] },
    { title: "グラフを{説明|せつめい}する", vi: "Xem biểu đồ ở trang 72–73 trong sách, tự nói rồi mở câu mẫu.", type: "open", items: [
      ["A：メディア{利用|りよう}（{年|ねん}1{回|かい}{以上|いじょう}{使用|しよう}している{人|ひと}の{割合|わりあい}）", "テレビは、ほとんどの{年代|ねんだい}で{一番|いちばん}{多|おお}く{使|つか}われています。これに{対|たい}して、パソコンは50{代|だい}から{急|きゅう}に{少|すく}なくなっています。", "TV được dùng nhiều nhất ở hầu hết các độ tuổi. Trong khi đó, máy tính giảm nhanh từ độ tuổi 50."],
      ["B：インターネットの{利用|りよう}で{変化|へんか}した{時間|じかん}", "{睡眠時間|すいみんじかん}が「{減|へ}った」{人|ひと}は49％で、{一番|いちばん}{多|おお}いです。テレビを{見|み}る{時間|じかん}も48.7％の{人|ひと}が「{減|へ}った」と{答|こた}えています。{家族|かぞく}と{話|はな}す{時間|じかん}は、84％の{人|ひと}が「{変|か}わらない」と{答|こた}えています。", "49% số người bị giảm giờ ngủ, nhiều nhất. 48,7% giảm giờ xem TV. 84% trả lời giờ nói chuyện với gia đình không đổi."],
      ["C：テレビ{番組|ばんぐみ}の{調査|ちょうさ}", "{放送|ほうそう}してほしい{番組|ばんぐみ}は、ニュースが42％で{一番|いちばん}{多|おお}いです。しかし、{見|み}ている{番組|ばんぐみ}は{娯楽|ごらく}が51％で{一番|いちばん}です。", "Chương trình muốn được phát thì tin tức nhiều nhất với 42%. Nhưng chương trình đang xem thì giải trí đứng đầu với 51%."],
      ["D：{新聞|しんぶん}の{信頼度|しんらいど}", "「{新聞|しんぶん}は{正確|せいかく}に{伝|つた}えている」と{思|おも}う{人|ひと}は73.2％です。これに{対|たい}して、「{公平|こうへい}に{意見|いけん}を{取|と}り{上|あ}げている」と{思|おも}う{人|ひと}は50.4％です。", "73,2% nghĩ báo đưa tin chính xác. Trong khi đó 50,4% nghĩ báo nêu ý kiến một cách công bằng."]] },
    { title: "{話|はな}してみましょう・{発表|はっぴょう}", vi: "Câu hỏi thảo luận ở trang 71 và phần khảo sát ở trang 84. Câu trả lời mẫu do web tự soạn.", type: "open", items: [
      ["{一日|いちにち}に{何時間|なんじかん}ぐらいテレビを{見|み}ますか。", "{一時間|いちじかん}ぐらい{見|み}ます。{最近|さいきん}はインターネットを{使|つか}うので、あまりテレビを{見|み}なくなりました。", "Tôi xem khoảng một tiếng. Gần đây tôi dùng Internet nên không còn xem TV mấy."],
      ["どんな{内容|ないよう}の{番組|ばんぐみ}がいい／{悪|わる}いと{思|おも}いますか。", "ニュースやドキュメンタリーはいいと{思|おも}います。{確|たし}かにドラマはおもしろいですが、{暴力|ぼうりょく}シーンが{多|おお}い{番組|ばんぐみ}は{子|こ}どもによくないと{思|おも}います。", "Tôi nghĩ tin tức và phim tài liệu là tốt. Đúng là phim truyền hình hay, nhưng chương trình nhiều cảnh bạo lực thì không tốt cho trẻ em."],
      ["{何|なに}か{知|し}りたいとき、どうやって{情報|じょうほう}を{手|て}に{入|い}れますか。", "たいていインターネットで{調|しら}べます。いつ{調|しら}べても、すぐにわかるからです。でも、{本当|ほんとう}かどうか{考|かんが}えるようにしています。", "Tôi thường tra trên Internet, vì tra lúc nào cũng biết ngay. Nhưng tôi cố gắng nghĩ xem có đúng không."],
      ["インターネットの{長所|ちょうしょ}と{短所|たんしょ}について{意見|いけん}を{言|い}ってください。（{発表|はっぴょう}）", "わたしはインターネットについて{発表|はっぴょう}します。インターネットを{使|つか}えば、どこにいても{情報|じょうほう}を{手|て}に{入|い}れることができます。{確|たし}かにとても{便利|べんり}です。しかし、{正|ただ}しくない{情報|じょうほう}もあります。{正|ただ}しく{使|つか}うために、よく{考|かんが}えることが{必要|ひつよう}なのではないでしょうか。これで{発表|はっぴょう}を{終|お}わります。", "Dùng Internet thì ở đâu cũng có được thông tin. Đúng là rất tiện, nhưng cũng có thông tin sai. Để dùng cho đúng, chẳng phải ta cần suy nghĩ kỹ hay sao?"]] }
  ]
};
