N7.lessons["kaiwa-14"] = {
  goal: "Biết nói với thầy cô về chỗ chấm nhầm, ghi nhầm và nhờ sửa một cách lịch sự.",
  vocab: [
    // Chấm bài, điểm số
    ["{訂正|ていせい}", "đính chính, sửa"], ["{求|もと}める", "yêu cầu"], ["{直|なお}す", "sửa"], ["{間違|まちが}う", "sai, nhầm"], ["{正|ただ}しい", "đúng"], ["{正解|せいかい}", "đáp án đúng"], ["{不正解|ふせいかい}", "sai đáp án"], ["{丸|まる}", "dấu ○ (đúng)"], ["ばつ", "dấu × (sai)"], ["{問|とい}", "câu hỏi, bài (trong đề)"], ["～{番|ばん}", "câu số ~"], ["{答|こた}え", "câu trả lời"], ["マイナス", "trừ"], ["{点数|てんすう}", "điểm số"], ["{合計点|ごうけいてん}", "tổng điểm"], ["{減点|げんてん}する", "trừ điểm"], ["{点|てん}を{引|ひ}く", "trừ điểm"], ["{答|こた}えが{合|あ}っている", "câu trả lời đúng"], ["テスト{用紙|ようし}", "giấy thi"], ["{確認|かくにん}する", "kiểm tra lại"],
    // Chữ viết
    ["{漢字|かんじ}", "chữ Hán"], ["{字|じ}が{汚|きたな}い", "chữ xấu"], ["{読|よ}める", "đọc được"], ["{丁寧|ていねい}に", "cẩn thận, nắn nót"], ["{厳|きび}しい", "nghiêm khắc"],
    // Bài tập, điểm danh
    ["{宿題|しゅくだい}", "bài tập về nhà"], ["{提出|ていしゅつ}する", "nộp"], ["{机|つくえ}の{上|うえ}", "trên bàn"], ["{出席|しゅっせき}", "có mặt"], ["{出席|しゅっせき}を{取|と}る", "điểm danh"], ["{欠席|けっせき}", "vắng mặt"], ["{遅刻|ちこく}", "đi muộn"], ["{数分|すうふん}", "vài phút"], ["{始業時間|しぎょうじかん}", "giờ vào học"], ["{戻|もど}る", "quay lại"], ["{名簿|めいぼ}", "danh sách tên"], ["{気|き}をつける", "chú ý, cẩn thận"]
  ],
  patterns: [
    // Cả bài là nói với thầy cô, sách không chia lịch sự/thân mật
    { group: "Mở lời", p: "あのう、～のことなんですが…", vi: "Dạ, về ~ ạ…", ex: "あのう、テストのことなんですが…。", exvi: "Dạ, về bài kiểm tra ạ…", note: "Mọi mẫu trong bài đều lịch sự, dùng để nói với thầy cô." },
    { group: "Giải thích chỗ nhầm", p: "～となっているんですが、～じゃないかと{思|おも}うんですが…", form: "N ＋ じゃないかと{思|おも}う", vi: "Đang ghi là ~, nhưng em nghĩ là ~ ạ…", ex: "{合計点|ごうけいてん}が79{点|てん}となっているんですが、83{点|てん}じゃないかと{思|おも}うんですが…。", exvi: "Tổng điểm đang ghi là 79, nhưng em nghĩ là 83 ạ…", note: "Nói “em nghĩ là” để không giống như bắt lỗi thầy cô." },
    { group: "Giải thích chỗ nhầm", p: "～んですが、～（ん）じゃないでしょうか", form: "V / A ＋ んじゃないでしょうか", vi: "~, nhưng chẳng phải là ~ sao ạ?", ex: "ばつになっているんですが、{字|じ}が{汚|きたな}いだけで、{正|ただ}しいんじゃないでしょうか。", exvi: "Câu này bị chấm sai, nhưng chỉ là chữ em xấu thôi, chẳng phải vẫn đúng sao ạ?" },
    { group: "Giải thích chỗ nhầm", p: "～のに…", form: "V / A ＋ のに", vi: "Dù ~ mà…", ex: "{提出|ていしゅつ}していないと{言|い}われたんですが、もう{提出|ていしゅつ}したのに…。", exvi: "Em bị bảo là chưa nộp, mà em nộp rồi ạ…", note: "Nói lửng, giọng nhẹ. Nói gắt sẽ thành trách móc." },
    { group: "Giải thích chỗ nhầm", p: "～だけで、～", form: "V-た ＋ だけで", vi: "Chỉ vì ~ mà ~", ex: "{名前|なまえ}を{書|か}かなかっただけで、5{点|てん}{減点|げんてん}されたんですが…。", exvi: "Chỉ vì không ghi tên mà em bị trừ 5 điểm ạ…" },
    { group: "Nhờ sửa", p: "すみませんが、～ていただけないでしょうか", form: "V-て ＋ いただけないでしょうか", vi: "Em xin lỗi, thầy/cô ~ giúp em được không ạ?", ex: "すみませんが、もう{一度|いちど}{見|み}ていただけないでしょうか。", exvi: "Em xin lỗi, thầy/cô xem lại giúp em được không ạ?" },
    { group: "Nhờ sửa", p: "すみませんが、～てもらえないでしょうか", form: "V-て ＋ もらえないでしょうか", vi: "Em xin lỗi, thầy/cô ~ giúp em được không ạ?", ex: "{数分|すうふん}{遅刻|ちこく}しただけなので、{遅刻|ちこく}に{直|なお}してもらえないでしょうか。", exvi: "Em chỉ muộn vài phút nên thầy/cô sửa thành đi muộn giúp em được không ạ?", note: "Kém lịch sự hơn ～ていただけないでしょうか một chút." },
    { group: "Nhờ sửa", p: "～てほしいんですが…", form: "V-て ＋ ほしい", vi: "Em muốn được ~ ạ…", ex: "{名簿|めいぼ}の{名前|なまえ}を{直|なお}してほしいんですが…。", exvi: "Em muốn được sửa tên trong danh sách ạ…", note: "Nói khá thẳng, nên luôn kèm んですが…" }
  ],
  model: {
    a: "{学生|がくせい}", b: "{先生|せんせい}", scene: "Học sinh được trả bài kiểm tra, thấy hai chỗ chấm nhầm nên nhờ thầy/cô sửa. Cả hai nói thể lịch sự.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "あのう、[[{先生|せんせい}、ちょっとよろしいでしょうか]]。", "Dạ, thưa thầy/cô, em xin phép một chút được không ạ?"],
        ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
      { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
        ["A", "あのう、{問|とい}II[[のことなんですが…]]。", "Dạ, về bài II ạ…"],
        ["B", "はい。", "Ừ."]] },
      { step: "{説明|せつめい}1", vi: "Giải thích chỗ thứ nhất", lines: [
        ["A", "この1{番|ばん}、[[{正解|せいかい}なのに、{不正解|ふせいかい}になっているんですが…]]。", "Câu 1 này, em làm đúng mà lại bị chấm sai ạ…"],
        ["B", "ああ、そうですね。", "À, đúng nhỉ."]] },
      { step: "{説明|せつめい}2", vi: "Giải thích chỗ thứ hai", lines: [
        ["A", "あのう、それから、{問|とい}VIIIなんですが…。", "Dạ, còn bài VIII nữa ạ…"],
        ["B", "えっ、{問|とい}VIII？", "Hả, bài VIII?"],
        ["A", "はい、あのう、マイナス6[[となっているんですが、マイナス4じゃないかと{思|おも}うんですが…]]。", "Vâng, đang ghi là trừ 6, nhưng em nghĩ là trừ 4 ạ…"],
        ["B", "えーと、①と⑥が{間違|まちが}っているからマイナス4。ああ、{本当|ほんとう}ですね。そうすると、{点数|てんすう}は{問|とい}IIでマイナス4、{問|とい}IVでマイナス8、{問|とい}VIIIでマイナス4だから、84{点|てん}になるのかな。", "Ừm, câu 1 và câu 6 sai nên trừ 4. À, đúng thật. Vậy thì bài II trừ 4, bài IV trừ 8, bài VIII trừ 4, nên là 84 điểm nhỉ."]] },
      { step: "{訂正|ていせい}を{求|もと}める", vi: "Nhờ sửa", lines: [
        ["A", "ええ、すみませんが、[[{点数|てんすう}を{直|なお}していただけないでしょうか]]。", "Vâng, em xin lỗi, thầy/cô sửa điểm giúp em được không ạ?"],
        ["B", "はい、じゃ、{直|なお}しておきますね。", "Ừ, vậy tôi sẽ sửa nhé."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "では、[[よろしくお{願|ねが}いします。{失礼|しつれい}します]]。", "Vậy nhờ thầy/cô ạ. Em xin phép ạ."]] }
    ]
  },
  situations: [
    { t: "{漢字|かんじ}のテストで、{字|じ}が{汚|きたな}いだけで、ばつにされた", vi: "Bài kiểm tra chữ Hán bị chấm sai chỉ vì chữ xấu", dialogue: {
      a: "ミン", b: "{先生|せんせい}", scene: "Minh nói với thầy/cô. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Dạ, thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "{漢字|かんじ}のテストのことなんですが…。", "Về bài kiểm tra chữ Hán ạ…"],
          ["B", "はい。", "Ừ."]] },
        { step: "{説明|せつめい}1", vi: "Giải thích (1)", lines: [
          ["A", "この3{番|ばん}、ばつになっているんですが…。", "Câu 3 này bị chấm sai ạ…"],
          ["B", "ああ、この{字|じ}ですね。", "À, chữ này nhỉ."]] },
        { step: "{説明|せつめい}2", vi: "Giải thích (2)", lines: [
          ["A", "{字|じ}が{汚|きたな}いだけで、{答|こた}えは{正|ただ}しいのに…。", "Chỉ là chữ em xấu thôi, còn đáp án thì đúng mà…"],
          ["B", "ああ、{本当|ほんとう}ですね。{読|よ}めますね。", "À, đúng thật. Vẫn đọc được nhỉ."]] },
        { step: "{訂正|ていせい}を{求|もと}める", vi: "Nhờ sửa", lines: [
          ["A", "すみませんが、{丸|まる}にしていただけないでしょうか。", "Em xin lỗi, thầy/cô sửa thành đúng giúp em được không ạ?"],
          ["B", "はい、じゃ、{直|なお}しておきますね。", "Ừ, vậy tôi sẽ sửa nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。", "Em cảm ơn thầy/cô ạ."],
          ["B", "{次|つぎ}は、{丁寧|ていねい}に{書|か}いてくださいね。", "Lần sau em viết cẩn thận nhé."],
          ["A", "はい、{気|き}をつけます。", "Vâng, em sẽ chú ý ạ."]] }] } },
    { t: "{宿題|しゅくだい}を{提出|ていしゅつ}したのに、{提出|ていしゅつ}していないと{言|い}われた", vi: "Đã nộp bài tập mà bị bảo chưa nộp", dialogue: {
      a: "ラン", b: "{先生|せんせい}", scene: "Lan nói với thầy/cô. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Dạ, thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "{先週|せんしゅう}の{宿題|しゅくだい}のことなんですが…。", "Về bài tập tuần trước ạ…"],
          ["B", "はい。", "Ừ."]] },
        { step: "{説明|せつめい}1", vi: "Giải thích (1)", lines: [
          ["A", "{提出|ていしゅつ}していないことになっているんですが、{出|だ}したのに…。", "Đang bị ghi là em chưa nộp, mà em nộp rồi ạ…"],
          ["B", "えっ、そうですか。いつ{出|だ}しましたか。", "Ồ, vậy à. Em nộp khi nào?"]] },
        { step: "{説明|せつめい}2", vi: "Giải thích (2)", lines: [
          ["A", "{金曜日|きんようび}に、{先生|せんせい}の{机|つくえ}の{上|うえ}に{置|お}いたんです。", "Thứ Sáu em để trên bàn thầy/cô ạ."],
          ["B", "ちょっと{探|さが}してみますね。…あ、ありました。ごめんなさい。", "Để tôi tìm thử nhé. …À, đây rồi. Xin lỗi em."]] },
        { step: "{訂正|ていせい}を{求|もと}める", vi: "Nhờ sửa", lines: [
          ["A", "いいえ。すみませんが、{提出|ていしゅつ}したことにしていただけないでしょうか。", "Không sao ạ. Em xin lỗi, thầy/cô ghi là em đã nộp giúp em được không ạ?"],
          ["B", "はい、{直|なお}しておきますね。", "Ừ, tôi sẽ sửa nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。", "Em cảm ơn thầy/cô. Nhờ thầy/cô ạ."]] }] } },
    { t: "テストで{名前|なまえ}を{書|か}かなかっただけで、{減点|げんてん}された。{厳|きび}しすぎると{思|おも}う", vi: "Bị trừ điểm chỉ vì quên ghi tên", dialogue: {
      a: "ハー", b: "{先生|せんせい}", scene: "Hà nói với thầy/cô. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Dạ, thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "{昨日|きのう}のテストのことなんですが…。", "Về bài kiểm tra hôm qua ạ…"],
          ["B", "はい。", "Ừ."]] },
        { step: "{説明|せつめい}1", vi: "Giải thích (1)", lines: [
          ["A", "{名前|なまえ}を{書|か}かなかっただけで、5{点|てん}{減点|げんてん}されたんですが…。", "Chỉ vì không ghi tên mà em bị trừ 5 điểm ạ…"],
          ["B", "ええ。{名前|なまえ}は{大事|だいじ}ですからね。", "Ừ. Vì tên rất quan trọng mà."]] },
        { step: "{説明|せつめい}2", vi: "Giải thích (2)", lines: [
          ["A", "はい、すみません。でも、{答|こた}えは{合|あ}っているので、{減点|げんてん}がちょっと{多|おお}いんじゃないかと{思|おも}うんですが…。", "Vâng, em xin lỗi. Nhưng đáp án đúng nên em nghĩ trừ điểm hơi nhiều ạ…"]] },
        { step: "{訂正|ていせい}を{求|もと}める", vi: "Nhờ sửa", lines: [
          ["A", "すみませんが、{点数|てんすう}を{直|なお}していただけないでしょうか。", "Em xin lỗi, thầy/cô sửa điểm giúp em được không ạ?"],
          ["B", "そうですね。じゃ、1{点|てん}だけ{引|ひ}くことにしましょう。", "Để xem. Vậy tôi chỉ trừ 1 điểm nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。{次|つぎ}は{気|き}をつけます。", "Em cảm ơn thầy/cô. Lần sau em sẽ chú ý ạ."]] }] } },
    { t: "{授業中|じゅぎょうちゅう}、トイレに{行|い}ったら、{先生|せんせい}に{欠席|けっせき}にされた", vi: "Đi vệ sinh trong giờ học nên bị ghi vắng", dialogue: {
      a: "ミン", b: "{先生|せんせい}", scene: "Minh nói với thầy/cô. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Dạ, thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "{今日|きょう}の{出席|しゅっせき}のことなんですが…。", "Về điểm danh hôm nay ạ…"],
          ["B", "はい。", "Ừ."]] },
        { step: "{説明|せつめい}1", vi: "Giải thích (1)", lines: [
          ["A", "{欠席|けっせき}になっているんですが、{教室|きょうしつ}に{来|き}ていたのに…。", "Em bị ghi vắng, mà em có đến lớp ạ…"],
          ["B", "えっ、{出席|しゅっせき}を{取|と}ったとき、いませんでしたよ。", "Ồ, lúc tôi điểm danh em không có mặt mà."]] },
        { step: "{説明|せつめい}2", vi: "Giải thích (2)", lines: [
          ["A", "すみません。そのとき、トイレに{行|い}っていたんです。すぐ{戻|もど}りました。", "Em xin lỗi. Lúc đó em đi vệ sinh ạ. Em quay lại ngay."],
          ["B", "ああ、そうだったんですか。", "À, ra là vậy."]] },
        { step: "{訂正|ていせい}を{求|もと}める", vi: "Nhờ sửa", lines: [
          ["A", "すみませんが、{出席|しゅっせき}にしていただけないでしょうか。", "Em xin lỗi, thầy/cô sửa thành có mặt giúp em được không ạ?"],
          ["B", "{分|わ}かりました。{直|なお}しておきますね。", "Tôi hiểu rồi. Tôi sẽ sửa nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。", "Em cảm ơn thầy/cô. Nhờ thầy/cô ạ."]] }] } },
    { t: "{自由|じゆう}に{考|かんが}えよう：{名簿|めいぼ}の{名前|なまえ}が{間違|まちが}っている", vi: "Tự chọn: tên trong danh sách lớp bị ghi sai", dialogue: {
      a: "キム・スジン", b: "{先生|せんせい}", scene: "Kim Su-jin nói với thầy/cô. Tên đúng là スジン, danh sách ghi nhầm thành スヂン. Cả hai nói thể lịch sự.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "あのう、{先生|せんせい}、{今|いま}、ちょっとよろしいでしょうか。", "Dạ, thưa thầy/cô, bây giờ em xin phép một chút được không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Ừ, gì vậy?"]] },
        { step: "{前置|まえお}き", vi: "Mào đầu", lines: [
          ["A", "クラスの{名簿|めいぼ}のことなんですが…。", "Về danh sách lớp ạ…"],
          ["B", "はい。", "Ừ."]] },
        { step: "{説明|せつめい}1", vi: "Giải thích (1)", lines: [
          ["A", "わたしの{名前|なまえ}が{間違|まちが}っているんじゃないでしょうか。", "Chẳng phải tên em bị ghi nhầm sao ạ?"],
          ["B", "えっ、どこですか。", "Ồ, chỗ nào vậy?"]] },
        { step: "{説明|せつめい}2", vi: "Giải thích (2)", lines: [
          ["A", "ここです。「スヂン」となっているんですが、「スジン」なんです。「チ」じゃなくて、「シ」に{点々|てんてん}です。", "Ở đây ạ. Đang ghi là 「スヂン」 nhưng đúng là 「スジン」. Không phải chữ 「チ」 mà là chữ 「シ」 thêm hai chấm ạ."],
          ["B", "ああ、{本当|ほんとう}ですね。ごめんなさい。", "À, đúng thật. Xin lỗi em."]] },
        { step: "{訂正|ていせい}を{求|もと}める", vi: "Nhờ sửa", lines: [
          ["A", "すみませんが、{名前|なまえ}を{直|なお}してもらえないでしょうか。", "Em xin lỗi, thầy/cô sửa tên giúp em được không ạ?"],
          ["B", "はい、すぐ{直|なお}しますね。", "Ừ, tôi sửa ngay nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。", "Em cảm ơn thầy/cô. Nhờ thầy/cô ạ."]] }] } }
  ]
};
