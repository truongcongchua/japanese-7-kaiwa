N7.lessons["kaiwa-8"] = {
  goal: "Biết tả triệu chứng cho bác sĩ, hiểu chỉ dẫn và hỏi lại điều mình lo.",
  vocab: [
    // Khám bệnh
    ["{医者|いしゃ}", "bác sĩ"], ["{看護師|かんごし}", "y tá"], ["{患者|かんじゃ}", "bệnh nhân"], ["{症状|しょうじょう}", "triệu chứng"], ["{診察|しんさつ}する", "khám bệnh"], ["{診断|しんだん}", "chẩn đoán"], ["{治療|ちりょう}", "điều trị"], ["{検査|けんさ}", "xét nghiệm, kiểm tra"], ["レントゲンを{撮|と}る", "chụp X-quang"], ["{治|なお}る", "khỏi bệnh"], ["{関係|かんけい}がある", "có liên quan"], ["{原因|げんいん}", "nguyên nhân"],
    // Các khoa
    ["{内科|ないか}", "khoa nội"], ["{外科|げか}", "khoa ngoại"], ["{整形外科|せいけいげか}", "khoa chấn thương chỉnh hình"], ["{皮膚科|ひふか}", "khoa da liễu"], ["{耳鼻科|じびか}", "khoa tai mũi"], ["{眼科|がんか}（{目医者|めいしゃ}）", "khoa mắt"], ["{歯医者|はいしゃ}", "nha sĩ"],
    // Triệu chứng
    ["{風邪|かぜ}を{引|ひ}く", "bị cảm"], ["せきが{出|で}る", "ho"], ["くしゃみ", "hắt hơi"], ["{鼻水|はなみず}", "nước mũi"], ["{熱|ねつ}が{出|で}る", "bị sốt"], ["{微熱|びねつ}", "sốt nhẹ"], ["{寒気|さむけ}がする", "ớn lạnh"], ["{吐|は}き{気|け}がする", "buồn nôn"], ["{吐|は}く", "nôn; thở ra"], ["{食欲|しょくよく}", "cảm giác thèm ăn"], ["{胃|い}", "dạ dày"], ["{調子|ちょうし}が{悪|わる}い", "không khỏe"], ["{下痢|げり}", "tiêu chảy"], ["{便秘|べんぴ}", "táo bón"], ["{湿|しっ}しん", "mẩn ngứa"], ["かゆい", "ngứa"], ["{腫|は}れる", "sưng"], ["{虫歯|むしば}", "răng sâu"], ["{眠|ねむ}れない", "không ngủ được"], ["{真|ま}っ{赤|か}", "đỏ ửng"],
    // Chấn thương
    ["{転|ころ}ぶ", "ngã"], ["{階段|かいだん}", "cầu thang"], ["{指|ゆび}", "ngón tay"], ["ねんざ", "bong gân"], ["やけど", "bỏng"], ["{血|ち}が{止|と}まらない", "máu không ngừng chảy"], ["{骨|ほね}が{折|お}れる", "gãy xương"], ["{曲|ま}げる", "gập, bẻ cong"], ["{足首|あしくび}", "cổ chân"], ["{背中|せなか}", "lưng"], ["{薬指|くすりゆび}", "ngón áp út"], ["{奥歯|おくば}", "răng hàm"], ["{体中|からだじゅう}", "khắp người"],
    // Thuốc và chỉ dẫn
    ["{目薬|めぐすり}を{差|さ}す", "nhỏ thuốc mắt"], ["かゆみ{止|ど}め", "thuốc chống ngứa"], ["{痛|いた}み{止|ど}め", "thuốc giảm đau"], ["{薬|くすり}を{付|つ}ける", "bôi thuốc"], ["{息|いき}を{吸|す}う", "hít vào"], ["うつぶせ", "nằm sấp"], ["{横|よこ}になる", "nằm xuống"], ["ようすをみる", "theo dõi tình hình"], ["{不安|ふあん}", "nỗi lo"], ["{納得|なっとく}する", "hiểu ra, chấp nhận"], ["お{大事|だいじ}に", "chúc mau khỏe"]
  ],
  patterns: [
    { group: "Tả triệu chứng", p: "～んです", vi: "Tôi bị ~ (giải thích tình trạng)", ex: "1{週間|しゅうかん}ぐらい{前|まえ}から、{吐|は}き{気|け}がするんです。", exvi: "Khoảng một tuần nay tôi bị buồn nôn.", note: "Nói với bác sĩ dùng ～んです. Kể với bạn thì dùng ～んだ." },
    { group: "Tả triệu chứng", p: "～たり～たりで", form: "V-た ＋ り", vi: "Lúc ~ lúc ~ nên", ex: "{下痢|げり}になったり{便秘|べんぴ}になったりで、おなかがおかしいんです。", exvi: "Lúc tiêu chảy lúc táo bón nên bụng tôi thấy lạ." },
    { group: "Tả triệu chứng", p: "～と、～が{痛|いた}い", form: "V-る ＋ と", vi: "Cứ ~ là đau ~", ex: "コンタクトレンズを{入|い}れると、{目|め}が{痛|いた}いんです。", exvi: "Cứ đeo kính áp tròng là mắt tôi đau.", note: "Khám ở {眼科|がんか}." },
    { group: "Tả triệu chứng", p: "～が{止|と}まりません", vi: "~ không ngừng", ex: "せきとくしゃみと{鼻水|はなみず}が{止|と}まりません。", exvi: "Tôi ho, hắt hơi và chảy nước mũi không ngừng.", note: "Khám ở {耳鼻科|じびか}. Nếu đứt tay {血|ち}が{止|と}まらない thì đến {外科|げか}." },
    { group: "Từ láy tả cảm giác", p: "ズキズキする／ヒリヒリする", vi: "đau nhức theo nhịp / rát", ex: "{歯|は}がズキズキ{痛|いた}いんです。", exvi: "Răng tôi đau nhức.", note: "ズキズキ hay dùng cho răng, vết thương. ヒリヒリ cho vết bỏng, da rát." },
    { group: "Từ láy tả cảm giác", p: "ガンガンする", vi: "đầu đau như búa bổ", ex: "{頭|あたま}がガンガンするんです。", exvi: "Đầu tôi đau như búa bổ." },
    { group: "Từ láy tả cảm giác", p: "ムカムカする／キリキリ{痛|いた}む", vi: "nôn nao / đau quặn", ex: "{胃|い}がムカムカするんです。", exvi: "Dạ dày tôi thấy nôn nao." },
    { group: "Từ láy tả cảm giác", p: "ゾクゾクする", vi: "ớn lạnh, rùng mình", ex: "{寒気|さむけ}がして、ゾクゾクするんです。", exvi: "Tôi bị ớn lạnh, rùng mình." },
    { group: "Từ láy tả cảm giác", p: "フラフラする／ボーッとする", vi: "choáng váng / lơ mơ", ex: "{熱|ねつ}があって、フラフラするんです。", exvi: "Tôi bị sốt nên người choáng váng." },
    { group: "Từ láy tả cảm giác", p: "コンコン／ゴホンゴホン", vi: "tiếng ho", ex: "{昨日|きのう}からコンコンせきが{出|で}るんです。", exvi: "Từ hôm qua tôi cứ ho khù khụ." },
    { group: "Hỏi bác sĩ", p: "～でしょうか", vi: "Có phải ~ không ạ?", ex: "{虫歯|むしば}でしょうか。", exvi: "Có phải răng sâu không ạ?" },
    { group: "Hỏi bác sĩ", p: "～は{何|なに}か{関係|かんけい}がありますか", vi: "~ có liên quan gì không ạ?", ex: "{胃|い}の{調子|ちょうし}が{悪|わる}いのと{風邪|かぜ}は、{何|なに}か{関係|かんけい}がありますか。", exvi: "Dạ dày khó chịu và bị cảm có liên quan gì không ạ?" },
    { group: "Hỏi bác sĩ", p: "～のせいでしょうか／～からでしょうか", vi: "Có phải do ~ không ạ?", ex: "{薬|くすり}のせいでしょうか。", exvi: "Có phải do thuốc không ạ?" },
    { group: "Khuyên đi khám", p: "～たほうがいいよ", form: "V-た ＋ ほうがいい", vi: "Nên ~ đi", ex: "{早|はや}く{内科|ないか}に{行|い}ったほうがいいよ。", exvi: "Cậu nên đi khám khoa nội sớm đi.", note: "Câu trong sách nói với bạn bè. Lịch sự thì thêm ですよ." },
    { group: "Hiểu lời bác sĩ", p: "{上|うえ}だけ{脱|ぬ}いでください", vi: "Hãy chỉ cởi áo trên", ex: "{診察|しんさつ}しますから、{上|うえ}だけ{脱|ぬ}いでください。", exvi: "Tôi sẽ khám, anh/chị cởi áo trên thôi." },
    { group: "Hiểu lời bác sĩ", p: "{息|いき}を{吸|す}ったり{吐|は}いたりしてください", vi: "Hãy hít vào thở ra", ex: "ゆっくり{息|いき}を{吸|す}ったり{吐|は}いたりしてください。", exvi: "Hãy hít vào thở ra từ từ." },
    { group: "Hiểu lời bác sĩ", p: "うつぶせに{寝|ね}てください", vi: "Hãy nằm sấp", ex: "ここにうつぶせに{寝|ね}てください。", exvi: "Hãy nằm sấp xuống đây." },
    { group: "Hiểu lời bác sĩ", p: "{目薬|めぐすり}を{差|さ}してください", vi: "Hãy nhỏ thuốc mắt", ex: "{目薬|めぐすり}を1{日|にち}に3{回|かい}{差|さ}してください。", exvi: "Hãy nhỏ thuốc mắt ngày 3 lần." },
    { group: "Hiểu lời bác sĩ", p: "{薬|くすり}を{付|つ}けてください", vi: "Hãy bôi thuốc", ex: "かゆみ{止|ど}めの{薬|くすり}を{付|つ}けてください。", exvi: "Hãy bôi thuốc chống ngứa." }
  ],
  model: {
    a: "{医者|いしゃ}", b: "{患者|かんじゃ}", scene: "Bệnh nhân bị khó chịu dạ dày và sốt nhẹ, đi khám khoa nội. Cả hai nói thể lịch sự.",
    flow: [
      { step: "{症状|しょうじょう}1", vi: "Triệu chứng 1", lines: [
        ["A", "どうぞ。どうしましたか。", "Mời vào. Anh/chị bị sao vậy?"],
        ["B", "あのう、1{週間|しゅうかん}ぐらい{前|まえ}から、{吐|は}き{気|け}がして{胃|い}[[がムカムカするんです]]。", "Dạ, khoảng một tuần nay tôi buồn nôn, dạ dày cứ nôn nao."]] },
      { step: "{症状|しょうじょう}2", vi: "Triệu chứng 2", lines: [
        ["A", "{食欲|しょくよく}はありますか。", "Anh/chị có thèm ăn không?"],
        ["B", "ちょっと{食|た}べても[[{吐|は}いてしまうんです]]。", "Ăn một chút thôi tôi cũng nôn ra."]] },
      { step: "{不安|ふあん}を{話|はな}す", vi: "Nói điều mình lo", lines: [
        ["A", "{熱|ねつ}はありますか。", "Có sốt không?"],
        ["B", "はい、{昨日|きのう}から{少|すこ}し[[{熱|ねつ}が{出|で}てきたんです]]。", "Có ạ, từ hôm qua tôi bắt đầu hơi sốt."],
        ["A", "{何度|なんど}ぐらいありますか。", "Khoảng bao nhiêu độ?"],
        ["B", "{今日|きょう}は37{度|ど}2{分|ぶ}なんですけど…。", "Hôm nay là 37 độ 2 ạ…"],
        ["A", "のどを{見|み}せてください。…ああ、すこし{腫|は}れていますね。{今|いま}、はやりの{風邪|かぜ}でしょう。", "Cho tôi xem họng nào. …À, hơi sưng nhỉ. Chắc là bệnh cảm đang lây lan."]] },
      { step: "{質問|しつもん}する", vi: "Hỏi bác sĩ", lines: [
        ["B", "{胃|い}の{調子|ちょうし}が{悪|わる}いのと{風邪|かぜ}は[[{何|なに}か{関係|かんけい}がありますか]]。", "Dạ dày khó chịu và bị cảm có liên quan gì không ạ?"],
        ["A", "ええ、{関係|かんけい}あります。{吐|は}き{気|け}がして{微熱|びねつ}が{出|で}る{風邪|かぜ}がはやっていますから。{胃|い}の{調子|ちょうし}が{悪|わる}くなる{人|ひと}が{多|おお}いですね。", "Có đấy. Đang có dịch cảm gây buồn nôn và sốt nhẹ. Nhiều người bị khó chịu dạ dày lắm."]] },
      { step: "{納得|なっとく}する", vi: "Hiểu ra", lines: [
        ["B", "へえ、[[そうなんですか]]。", "Ồ, vậy ạ."],
        ["A", "{一応|いちおう}、おなかの{状態|じょうたい}もみてみましょう。はい、そこに{横|よこ}になって。{下痢|げり}はしていませんか。", "Tôi xem cả bụng cho chắc nhé. Nào, nằm xuống đó. Có bị tiêu chảy không?"],
        ["B", "いいえ、[[していません]]。", "Không ạ."],
        ["A", "うん、{心配|しんぱい}ありません。{風邪|かぜ}の{引|ひ}き{始|はじ}めですね。すぐ{治|なお}りますよ。{薬|くすり}を{飲|の}んでようすをみてください。", "Ừm, không có gì đáng lo. Mới chớm cảm thôi. Sẽ khỏi nhanh. Anh/chị uống thuốc và theo dõi nhé."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["B", "はい、どうもありがとうございました。", "Vâng, cảm ơn bác sĩ ạ."],
        ["A", "お{大事|だいじ}に。", "Chúc anh/chị mau khỏe."]] }
    ]
  },
  situations: [
    { t: "{風邪|かぜ}を{引|ひ}いたので{薬|くすり}を{買|か}って{飲|の}んだ。{風邪|かぜ}は{治|なお}ったが、{体中|からだじゅう}、{湿|しっ}しんができてかゆい", vi: "Uống thuốc cảm xong bị nổi mẩn khắp người", dialogue: {
      a: "{医者|いしゃ}", b: "{患者|かんじゃ}", scene: "Khám khoa da liễu. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{症状|しょうじょう}1", vi: "Triệu chứng 1", lines: [
          ["A", "どうしましたか。", "Anh/chị bị sao vậy?"],
          ["B", "{体中|からだじゅう}に{湿|しっ}しんができて、かゆいんです。", "Tôi bị nổi mẩn khắp người, ngứa lắm."]] },
        { step: "{症状|しょうじょう}2", vi: "Triệu chứng 2", lines: [
          ["A", "いつからですか。", "Từ khi nào vậy?"],
          ["B", "{昨日|きのう}からです。{風邪|かぜ}の{薬|くすり}を{買|か}って{飲|の}んだんです。{風邪|かぜ}は{治|なお}りましたが、その{後|あと}、{湿|しっ}しんが{出|で}ました。", "Từ hôm qua ạ. Tôi mua thuốc cảm uống. Cảm thì khỏi rồi nhưng sau đó bị nổi mẩn."]] },
        { step: "{不安|ふあん}を{話|はな}す", vi: "Nói điều mình lo", lines: [
          ["A", "ちょっと{見|み}せてください。…ああ、{赤|あか}くなっていますね。", "Cho tôi xem nào. …À, đỏ lên rồi nhỉ."],
          ["B", "はい。かゆくて、{夜|よる}も{眠|ねむ}れないんです。", "Vâng. Ngứa quá nên ban đêm tôi cũng không ngủ được."]] },
        { step: "{質問|しつもん}する", vi: "Hỏi bác sĩ", lines: [
          ["B", "{薬|くすり}のせいでしょうか。", "Có phải do thuốc không ạ?"],
          ["A", "ええ、その{薬|くすり}が{体|からだ}に{合|あ}わなかったようですね。", "Đúng, có vẻ thuốc đó không hợp với cơ thể anh/chị."]] },
        { step: "{納得|なっとく}する", vi: "Hiểu ra", lines: [
          ["B", "そうなんですか。", "Vậy ạ."],
          ["A", "その{薬|くすり}は、もう{飲|の}まないでください。かゆみ{止|ど}めの{薬|くすり}を{出|だ}しますから、1{日|にち}に2{回|かい}{付|つ}けてください。", "Đừng uống thuốc đó nữa. Tôi kê thuốc chống ngứa, ngày bôi 2 lần nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい、{分|わ}かりました。どうもありがとうございました。", "Vâng, tôi hiểu rồi. Cảm ơn bác sĩ ạ."],
          ["A", "お{大事|だいじ}に。", "Chúc anh/chị mau khỏe."]] }] } },
    { t: "ゆうべ{夜遅|よるおそ}くまで{勉強|べんきょう}して{寝|ね}た。{朝|あさ}{起|お}きたら{目|め}が{真|ま}っ{赤|か}で{痛|いた}い", vi: "Học khuya, sáng dậy mắt đỏ và đau", dialogue: {
      a: "{医者|いしゃ}", b: "{患者|かんじゃ}", scene: "Khám khoa mắt. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{症状|しょうじょう}1", vi: "Triệu chứng 1", lines: [
          ["A", "どうしましたか。", "Anh/chị bị sao vậy?"],
          ["B", "{朝|あさ}{起|お}きたら、{目|め}が{真|ま}っ{赤|か}で{痛|いた}いんです。", "Sáng dậy mắt tôi đỏ ửng và đau."]] },
        { step: "{症状|しょうじょう}2", vi: "Triệu chứng 2", lines: [
          ["A", "かゆみはありますか。", "Có ngứa không?"],
          ["B", "いいえ、かゆくないんですが、ヒリヒリするんです。", "Không ngứa ạ, nhưng rát."]] },
        { step: "{不安|ふあん}を{話|はな}す", vi: "Nói điều mình lo", lines: [
          ["A", "ちょっと{見|み}せてください。…ああ、{赤|あか}いですね。", "Cho tôi xem nào. …À, đỏ nhỉ."],
          ["B", "あした{試験|しけん}があるので、{心配|しんぱい}なんですけど…。", "Mai tôi có bài thi nên lo quá…"]] },
        { step: "{質問|しつもん}する", vi: "Hỏi bác sĩ", lines: [
          ["B", "ゆうべ{遅|おそ}くまで{勉強|べんきょう}しました。{勉強|べんきょう}しすぎたからでしょうか。", "Tối qua tôi học đến khuya. Có phải vì học quá nhiều không ạ?"],
          ["A", "ええ、{目|め}が{疲|つか}れているんですよ。", "Đúng, mắt anh/chị đang mỏi đấy."]] },
        { step: "{納得|なっとく}する", vi: "Hiểu ra", lines: [
          ["B", "そうなんですか。", "Vậy ạ."],
          ["A", "{心配|しんぱい}ありませんよ。{目薬|めぐすり}を1{日|にち}に3{回|かい}{差|さ}してください。{今日|きょう}は{早|はや}く{寝|ね}てくださいね。", "Không đáng lo đâu. Nhỏ thuốc mắt ngày 3 lần. Hôm nay ngủ sớm nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい、{分|わ}かりました。どうもありがとうございました。", "Vâng, tôi hiểu rồi. Cảm ơn bác sĩ ạ."],
          ["A", "お{大事|だいじ}に。", "Chúc anh/chị mau khỏe."]] }] } },
    { t: "2、3{日前|にちまえ}から{歯|は}がズキズキ{痛|いた}くて、{夜|よる}{眠|ねむ}れない", vi: "Đau răng 2, 3 ngày nay, đêm không ngủ được", dialogue: {
      a: "{歯医者|はいしゃ}", b: "{患者|かんじゃ}", scene: "Khám răng. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{症状|しょうじょう}1", vi: "Triệu chứng 1", lines: [
          ["A", "どうしましたか。", "Anh/chị bị sao vậy?"],
          ["B", "2、3{日前|にちまえ}から、{歯|は}がズキズキ{痛|いた}いんです。", "2, 3 ngày nay răng tôi đau nhức."]] },
        { step: "{症状|しょうじょう}2", vi: "Triệu chứng 2", lines: [
          ["A", "どの{歯|は}ですか。", "Răng nào vậy?"],
          ["B", "{右|みぎ}の{奥歯|おくば}です。{冷|つめ}たいものを{飲|の}むと、もっと{痛|いた}いんです。", "Răng hàm bên phải ạ. Uống đồ lạnh thì còn đau hơn."]] },
        { step: "{不安|ふあん}を{話|はな}す", vi: "Nói điều mình lo", lines: [
          ["A", "{夜|よる}は{眠|ねむ}れますか。", "Đêm có ngủ được không?"],
          ["B", "いいえ、{痛|いた}くて{眠|ねむ}れないんです。", "Không ạ, đau quá không ngủ được."],
          ["A", "{口|くち}を{開|あ}けてください。", "Há miệng ra nào."]] },
        { step: "{質問|しつもん}する", vi: "Hỏi bác sĩ", lines: [
          ["B", "{虫歯|むしば}でしょうか。", "Có phải răng sâu không ạ?"],
          ["A", "ええ、{虫歯|むしば}ですね。", "Đúng, răng sâu rồi."]] },
        { step: "{納得|なっとく}する", vi: "Hiểu ra", lines: [
          ["B", "そうなんですか。", "Vậy ạ."],
          ["A", "{今日|きょう}から{治療|ちりょう}しましょう。{痛|いた}み{止|ど}めの{薬|くすり}も{出|だ}しますね。", "Mình điều trị từ hôm nay nhé. Tôi kê cả thuốc giảm đau."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい、お{願|ねが}いします。どうもありがとうございました。", "Vâng, nhờ bác sĩ ạ. Cảm ơn bác sĩ."],
          ["A", "お{大事|だいじ}に。", "Chúc anh/chị mau khỏe."]] }] } },
    { t: "{日本|にほん}に{来|き}てからずっとおなかの{調子|ちょうし}が{悪|わる}い。{下痢|げり}ぎみで{困|こま}っている", vi: "Từ khi sang Nhật bụng không khỏe, hay tiêu chảy", dialogue: {
      a: "{医者|いしゃ}", b: "{患者|かんじゃ}", scene: "Khám khoa nội. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{症状|しょうじょう}1", vi: "Triệu chứng 1", lines: [
          ["A", "どうしましたか。", "Anh/chị bị sao vậy?"],
          ["B", "{日本|にほん}に{来|き}てから、ずっとおなかの{調子|ちょうし}が{悪|わる}いんです。", "Từ khi sang Nhật, bụng tôi cứ không khỏe."]] },
        { step: "{症状|しょうじょう}2", vi: "Triệu chứng 2", lines: [
          ["A", "どんな{症状|しょうじょう}ですか。", "Triệu chứng thế nào?"],
          ["B", "{下痢|げり}ぎみで、{困|こま}っているんです。", "Tôi hay bị tiêu chảy, khó chịu lắm."]] },
        { step: "{不安|ふあん}を{話|はな}す", vi: "Nói điều mình lo", lines: [
          ["A", "{日本|にほん}には、いつ{来|き}ましたか。", "Anh/chị sang Nhật khi nào?"],
          ["B", "1か{月前|げつまえ}です。なかなか{治|なお}らないので、{心配|しんぱい}なんですけど…。", "Một tháng trước ạ. Mãi không khỏi nên tôi lo…"],
          ["A", "じゃ、おなかをみてみましょう。{横|よこ}になってください。", "Vậy để tôi xem bụng. Anh/chị nằm xuống nhé."]] },
        { step: "{質問|しつもん}する", vi: "Hỏi bác sĩ", lines: [
          ["B", "{日本|にほん}の{食|た}べ{物|もの}が{原因|げんいん}でしょうか。", "Có phải do đồ ăn Nhật không ạ?"],
          ["A", "ええ、{食|た}べ{物|もの}が{変|か}わったので、おなかが{疲|つか}れているんでしょう。", "Đúng, đồ ăn thay đổi nên chắc bụng đang bị mệt."]] },
        { step: "{納得|なっとく}する", vi: "Hiểu ra", lines: [
          ["B", "そうなんですか。", "Vậy ạ."],
          ["A", "{心配|しんぱい}ありませんよ。{薬|くすり}を{飲|の}んで、ようすをみてください。", "Không đáng lo đâu. Uống thuốc rồi theo dõi nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい、{分|わ}かりました。どうもありがとうございました。", "Vâng, tôi hiểu rồi. Cảm ơn bác sĩ ạ."],
          ["A", "お{大事|だいじ}に。", "Chúc anh/chị mau khỏe."]] }] } },
    { t: "{駅|えき}の{階段|かいだん}で{転|ころ}んで{手|て}や{足|あし}が{痛|いた}い。{右手|みぎて}の{薬指|くすりゆび}が{痛|いた}くて{曲|ま}げられない", vi: "Ngã cầu thang ở ga, đau tay chân, ngón áp út không gập được", dialogue: {
      a: "{医者|いしゃ}", b: "{患者|かんじゃ}", scene: "Khám khoa chấn thương chỉnh hình. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{症状|しょうじょう}1", vi: "Triệu chứng 1", lines: [
          ["A", "どうしましたか。", "Anh/chị bị sao vậy?"],
          ["B", "{駅|えき}の{階段|かいだん}で{転|ころ}んで、{手|て}や{足|あし}が{痛|いた}いんです。", "Tôi ngã ở cầu thang nhà ga, tay chân đều đau."]] },
        { step: "{症状|しょうじょう}2", vi: "Triệu chứng 2", lines: [
          ["A", "どこが{一番|いちばん}{痛|いた}いですか。", "Chỗ nào đau nhất?"],
          ["B", "{右手|みぎて}の{薬指|くすりゆび}です。{痛|いた}くて{曲|ま}げられないんです。", "Ngón áp út tay phải ạ. Đau đến mức không gập được."]] },
        { step: "{不安|ふあん}を{話|はな}す", vi: "Nói điều mình lo", lines: [
          ["A", "ちょっと{見|み}せてください。…ああ、{腫|は}れていますね。", "Cho tôi xem nào. …À, sưng rồi nhỉ."],
          ["B", "{字|じ}も{書|か}けないので、{困|こま}っているんですけど…。", "Tôi không viết được chữ nên khổ quá…"]] },
        { step: "{質問|しつもん}する", vi: "Hỏi bác sĩ", lines: [
          ["B", "{骨|ほね}が{折|お}れているんでしょうか。", "Có phải gãy xương không ạ?"],
          ["A", "レントゲンを{撮|と}ってみましょう。…ええ、{骨|ほね}が{折|お}れていますね。", "Mình chụp X-quang nhé. …Đúng, xương bị gãy rồi."]] },
        { step: "{納得|なっとく}する", vi: "Hiểu ra", lines: [
          ["B", "そうなんですか。", "Vậy ạ."],
          ["A", "{痛|いた}み{止|ど}めの{薬|くすり}を{出|だ}しますね。1か{月|げつ}ぐらい、{指|ゆび}を{使|つか}わないでください。", "Tôi kê thuốc giảm đau nhé. Khoảng một tháng đừng dùng ngón tay đó."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい、{分|わ}かりました。どうもありがとうございました。", "Vâng, tôi hiểu rồi. Cảm ơn bác sĩ ạ."],
          ["A", "お{大事|だいじ}に。", "Chúc anh/chị mau khỏe."]] }] } }
  ]
};
