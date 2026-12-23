N7.lessons["kaiwa-16"] = {
  goal: "Biết phàn nàn lịch sự khi quán làm nhầm món, và khi gặp chuyện không ổn ở những nơi khác.",
  vocab: [
    // Phàn nàn
    ["{苦情|くじょう}", "lời phàn nàn (~を{言|い}う: phàn nàn)"], ["{注文|ちゅうもん}", "việc gọi món, đặt hàng"], ["{間違|まちが}い", "nhầm lẫn, chỗ sai"], ["{違|ちが}う", "khác, không đúng"], ["{頼|たの}む", "gọi (món), nhờ"], ["{確認|かくにん}する", "kiểm tra lại, xác nhận"], ["{困|こま}る", "khó xử, phiền"], ["{何|なん}とかする", "tìm cách giải quyết"], ["おかしい", "lạ, không đúng"], ["{念|ねん}を{押|お}す", "nhắc lại cho chắc"],
    // Ở quán nhậu
    ["{居酒屋|いざかや}", "quán nhậu kiểu Nhật"], ["{店員|てんいん}", "nhân viên cửa hàng"], ["お{客様|きゃくさま}", "quý khách"], ["{親睦会|しんぼくかい}", "buổi giao lưu cho thân nhau"], ["{幹事|かんじ}", "người đứng ra tổ chức"], ["{注文票|ちゅうもんひょう}", "phiếu gọi món"], ["{控|ひか}え", "bản lưu, liên giữ lại"], ["{済|す}み", "đã xong"], ["{数|かず}", "số lượng"], ["{運|はこ}ぶ", "mang ra, chuyển"], ["{込|こ}む", "đông"], ["{雰囲気|ふんいき}", "không khí"], ["{割引券|わりびきけん}", "phiếu giảm giá"], ["{少々|しょうしょう}お{待|ま}ちください", "xin vui lòng chờ một chút"], ["お{待|ま}たせしました", "xin lỗi đã để quý khách chờ"],
    // Món ăn trong phiếu
    ["{生|なま}ビール", "bia tươi"], ["{焼鳥|やきとり}", "gà xiên nướng"], ["お{好|この}み{焼|や}き", "bánh xèo Nhật"], ["{焼|や}きうどん", "mì udon xào"], ["{鳥唐揚|とりからあ}げ", "gà rán kiểu Nhật"], ["おでん", "món hầm oden"], ["ポテトフライ", "khoai tây chiên"], ["{揚|あ}げ{出|だ}し{豆腐|どうふ}", "đậu phụ chiên chan nước dùng"], ["{和風|わふう}サラダ", "salad kiểu Nhật"],
    // Siêu thị, cửa hàng
    ["みかん", "quýt"], ["{一袋|ひとふくろ}", "một túi"], ["～{個入|こい}り", "loại có ~ cái"], ["{傷|いた}む", "hỏng, dập (đồ ăn)"], ["レシート", "hóa đơn"], ["{取|と}り{替|か}える", "đổi cái khác"], ["{靴|くつ}", "giày"], ["サイズ", "cỡ"],
    // Căn hộ
    ["{管理人|かんりにん}", "người quản lý tòa nhà"], ["{自転車|じてんしゃ}", "xe đạp"], ["じゃまになる", "vướng, cản lối"], ["{注意|ちゅうい}する", "nhắc nhở"], ["{貼|は}り{紙|がみ}", "giấy thông báo dán tường"],
    // Đặt chỗ, tiền điện thoại
    ["{予約|よやく}", "đặt chỗ"], ["{先日|せんじつ}", "hôm trước"], ["{席|せき}", "chỗ ngồi"], ["{用意|ようい}する", "chuẩn bị"], ["{電話会社|でんわがいしゃ}", "công ty điện thoại"], ["{料金|りょうきん}", "tiền cước, phí"], ["{使用料金|しようりょうきん}", "phí sử dụng"], ["{振|ふ}り{込|こ}む", "chuyển khoản, nộp tiền"], ["{督促状|とくそくじょう}", "giấy đòi nợ, giấy nhắc nộp tiền"], ["{届|とど}く", "được gửi đến"], ["{調|しら}べる", "tra, xem lại"], ["{捨|す}てる", "vứt, bỏ đi"], ["{申|もう}し{訳|わけ}ありません", "thành thật xin lỗi"]
  ],
  patterns: [
    { group: "Phàn nàn", p: "あのう、～んですけど…。", form: "V thể thường, A-い ＋ んですけど ／ N, A-な ＋ なんですけど", vi: "Xin lỗi, ~ ạ…", ex: "あのう、ここで{買|か}った{野菜|やさい}が{少|すこ}し{傷|いた}んでいたんですけど…。", exvi: "Xin lỗi, rau tôi mua ở đây bị hỏng một chút ạ…", note: "Chỉ nêu sự việc rồi nói lửng, người nghe tự hiểu là mình phàn nàn." },
    { group: "Phàn nàn", p: "～じゃなくて、～んですけど…。", form: "N1 じゃなくて、N2 なんですけど", vi: "Không phải ~ mà là ~ ạ…", ex: "あのう、すみません、{焼|や}きうどんは{三|みっ}つじゃなくて、{四|よっ}つなんですけど…。", exvi: "Xin lỗi, mì udon xào không phải ba mà là bốn suất ạ…", note: "Cái sai đứng trước, cái đúng đứng sau." },
    { group: "Phàn nàn", p: "（～と{困|こま}るので）{何|なん}とかしてもらえませんか。", form: "V thể từ điển, V-ない ＋ と{困|こま}るので", vi: "(~ thì phiền lắm nên) giải quyết giúp tôi được không ạ?", ex: "ドアの{前|まえ}に{自転車|じてんしゃ}があると{困|こま}るので、{何|なん}とかしてもらえませんか。", exvi: "Có xe đạp trước cửa thì phiền lắm, giải quyết giúp tôi được không ạ?" },
    { group: "Phàn nàn", p: "～んですが、どうなっているんでしょうか。", form: "V thể thường ＋ んですが", vi: "~, vậy tình hình thế nào ạ?", ex: "{先日|せんじつ}{電話|でんわ}で{予約|よやく}したんですが、どうなっているんでしょうか。", exvi: "Hôm trước tôi đã gọi điện đặt chỗ rồi, vậy tình hình thế nào ạ?", note: "Dùng khi việc đáng lẽ phải xong mà chưa xong." },
    { group: "Phàn nàn", p: "どうしてなんでしょうか。", vi: "Tại sao lại thế ạ?", ex: "{料金|りょうきん}を{振|ふ}り{込|こ}んだのに{督促状|とくそくじょう}が{届|とど}いたんです。どうしてなんでしょうか。", exvi: "Tôi đã nộp tiền rồi mà lại nhận được giấy đòi nợ. Tại sao lại thế ạ?", note: "Hỏi lý do lịch sự, nhẹ hơn どうしてですか." },
    { group: "Nêu sự việc", p: "～のに、～", form: "V thể thường ＋ のに", vi: "đã ~ vậy mà", ex: "{四|よっ}つ{頼|たの}んだのに、{三|みっ}つしか{来|こ}ないんです。", exvi: "Tôi gọi bốn suất vậy mà chỉ có ba suất ra.", note: "Kết quả trái với điều mình nghĩ." },
    { group: "Nêu sự việc", p: "～しか～ない", form: "số lượng, N ＋ しか ＋ V-ない", vi: "chỉ có ~", ex: "ビールが{三|みっ}つしか{来|き}ていません。", exvi: "Bia mới ra có ba cốc.", note: "Luôn đi với phủ định, có ý là ít hơn mong đợi." },
    { group: "Nhắc cho chắc", p: "～たいので、{早|はや}く～てもらえませんか。", form: "V-たい ＋ ので、V-て ＋ もらえませんか", vi: "Vì muốn ~ nên ~ nhanh giúp tôi được không ạ?", ex: "そろそろ{帰|かえ}りたいので、{早|はや}く{持|も}ってきてもらえませんか。", exvi: "Chúng tôi sắp về rồi nên mang ra nhanh giúp được không ạ?" }
  ],
  model: {
    a: "ミン", b: "{店員|てんいん}", scene: "Minh tổ chức buổi giao lưu của lớp ở quán nhậu. Món mang ra sai số lượng và còn thiếu. Thể lịch sự.",
    flow: [
      { step: "{苦情|くじょう}を{言|い}う", vi: "Bắt đầu: món được mang ra", lines: [
        ["A", "あのう…。あっ、{来|き}た{来|き}た。", "Xin lỗi… À, ra rồi ra rồi."],
        ["B", "お{待|ま}たせしました。「{鳥唐揚|とりからあ}げ」{三|みっ}つと「{焼|や}きうどん」{三|みっ}つです。", "Xin lỗi đã để quý khách chờ. Ba gà rán và ba mì udon xào ạ."]] },
      { step: "{苦情|くじょう}1", vi: "Phàn nàn 1: sai số lượng", lines: [
        ["A", "「{焼|や}きうどん」{三|みっ}つ？あれっ、おかしいなあ。ちょっと{待|ま}って。あのう、「{焼|や}きうどん」は[[{三|みっ}つじゃなくて、{四|よっ}つ]]です。", "Ba mì udon xào? Ủa, lạ nhỉ. Chờ chút. (Xem phiếu lưu) Xin lỗi, mì udon xào không phải ba mà là bốn ạ."],
        ["B", "えっ？そうですか。", "Ơ? Vậy ạ?"]] },
      { step: "{苦情|くじょう}2", vi: "Phàn nàn 2: món chưa ra", lines: [
        ["A", "それにあのう、「ポテトフライ」が[[まだ{来|き}ていないんですけど…]]。", "Với lại, khoai tây chiên vẫn chưa ra ạ…"],
        ["B", "あのう、こちらの{注文票|ちゅうもんひょう}では「{済|す}み」になっているんですけど、まだ{来|き}ていませんか。", "Dạ, trên phiếu của quán ghi là đã xong, vẫn chưa ra ạ?"]] },
      { step: "{苦情|くじょう}3", vi: "Phàn nàn 3: còn món khác nữa", lines: [
        ["A", "ええ。そのほかにも[[「{和風|わふう}サラダ」{三|みっ}つがまだなんですけど…]]。", "Vâng. Ngoài ra còn ba salad kiểu Nhật cũng chưa có ạ…"],
        ["B", "あっ、そうでしたか。えーと、それでは、もう{一度|いちど}、{確認|かくにん}させていただきます。「{鳥唐揚|とりからあ}げ」{三|みっ}つ、「{焼|や}きうどん」が{三|みっ}つじゃなくて、{四|よっ}つですね。", "À, vậy ạ. Vậy tôi xin phép xác nhận lại. Gà rán ba, mì udon xào không phải ba mà là bốn ạ."],
        ["B", "あと、まだお{持|も}ちしていないのは、「ポテトフライ」が{三|みっ}つ、「{和風|わふう}サラダ」が{三|みっ}つですね。", "Còn món chưa mang ra là khoai tây chiên ba, salad kiểu Nhật ba ạ."],
        ["A", "えーと、「ポテトフライ」は、[[{三|みっ}つじゃなくて]]、{四|よっ}つです。", "À, khoai tây chiên không phải ba mà là bốn ạ."],
        ["B", "はい、{四|よっ}つですね。", "Vâng, bốn ạ."]] },
      { step: "{念|ねん}を{押|お}す", vi: "Nhắc lại cho chắc", lines: [
        ["A", "あのう、そろそろ{親睦会|しんぼくかい}を[[{終|お}わらせたい]]ので、{早|はや}く[[{持|も}ってきてもらえませんか]]。", "Xin lỗi, chúng tôi sắp kết thúc buổi giao lưu nên mang ra nhanh giúp được không ạ?"],
        ["B", "はい、わかりました。{本当|ほんとう}にいろいろすみません。すぐ{持|も}ってまいりますので、もう{少々|しょうしょう}お{待|ま}ちください。{本当|ほんとう}に{申|もう}し{訳|わけ}ありませんでした。", "Vâng, tôi hiểu rồi ạ. Thật sự xin lỗi quý khách. Tôi sẽ mang ra ngay, xin vui lòng chờ thêm một chút. Thành thật xin lỗi ạ."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "じゃ、よろしくお{願|ねが}いします。", "Vậy nhờ anh/chị nhé."]] }
    ]
  },
  situations: [
    { t: "スーパーの{店員|てんいん}に：{昨日|きのう}みかん（{一袋|ひとふくろ}10{個入|こい}り）を{買|か}ったが、3{個|こ}も{傷|いた}んでいた", vi: "Mua túi quýt 10 quả ở siêu thị, có tới 3 quả bị hỏng", dialogue: {
      a: "ラン", b: "{店員|てんいん}", scene: "Lan mang túi quýt quay lại siêu thị. Thể lịch sự.",
      flow: [
        { step: "{苦情|くじょう}を{言|い}う", vi: "Mở lời", lines: [
          ["A", "あのう、すみません。", "Xin lỗi ạ."],
          ["B", "はい、いらっしゃいませ。", "Vâng, xin chào quý khách."]] },
        { step: "{苦情|くじょう}1", vi: "Phàn nàn 1", lines: [
          ["A", "{昨日|きのう}、ここでみかんを{買|か}ったんですけど…。", "Hôm qua tôi có mua quýt ở đây ạ…"],
          ["B", "はい。", "Vâng."]] },
        { step: "{苦情|くじょう}2", vi: "Phàn nàn 2", lines: [
          ["A", "10{個入|こい}りなのに、3{個|こ}も{傷|いた}んでいたんです。", "Túi có 10 quả mà tới 3 quả bị hỏng."],
          ["B", "えっ、{本当|ほんとう}ですか。{申|もう}し{訳|わけ}ありません。レシートはありますか。", "Ôi, thật ạ? Thành thật xin lỗi. Quý khách có hóa đơn không ạ?"],
          ["A", "はい、これです。", "Có, đây ạ."]] },
        { step: "{念|ねん}を{押|お}す", vi: "Nhắc cho chắc", lines: [
          ["A", "あのう、{新|あたら}しいのと{取|と}り{替|か}えてもらえませんか。", "Xin lỗi, đổi túi mới giúp tôi được không ạ?"],
          ["B", "はい、すぐお{取|と}り{替|か}えします。{少々|しょうしょう}お{待|ま}ちください。", "Vâng, tôi đổi ngay ạ. Xin vui lòng chờ một chút."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "お{待|ま}たせしました。{本当|ほんとう}にすみませんでした。", "Xin lỗi đã để quý khách chờ. Thật sự xin lỗi ạ."],
          ["A", "いいえ。ありがとうございました。", "Không sao. Cảm ơn ạ."]] }] } },
    { t: "アパートの{管理人|かんりにん}さんに：ドアの{前|まえ}にいつも{自転車|じてんしゃ}が{置|お}いてあって、じゃまになる", vi: "Trước cửa nhà lúc nào cũng có xe đạp để chắn lối", dialogue: {
      a: "リン", b: "{管理人|かんりにん}", scene: "Rin nói với người quản lý tòa nhà. Thể lịch sự.",
      flow: [
        { step: "{苦情|くじょう}を{言|い}う", vi: "Mở lời", lines: [
          ["A", "あのう、すみません。{今|いま}、ちょっとよろしいですか。", "Xin lỗi, bây giờ chú/cô có rảnh một chút không ạ?"],
          ["B", "はい、{何|なん}ですか。", "Vâng, gì vậy cháu?"]] },
        { step: "{苦情|くじょう}1", vi: "Phàn nàn 1", lines: [
          ["A", "わたしの{部屋|へや}のドアの{前|まえ}に、いつも{自転車|じてんしゃ}が{置|お}いてあるんですけど…。", "Trước cửa phòng cháu lúc nào cũng có xe đạp để đó ạ…"],
          ["B", "えっ、だれの{自転車|じてんしゃ}ですか。", "Ủa, xe của ai vậy?"]] },
        { step: "{苦情|くじょう}2", vi: "Phàn nàn 2", lines: [
          ["A", "{分|わ}からないんです。じゃまになって、ドアがよく{開|あ}かないんです。", "Cháu không biết ạ. Vướng nên cửa không mở hẳn được."],
          ["B", "それは{困|こま}りますね。", "Thế thì phiền thật."]] },
        { step: "{念|ねん}を{押|お}す", vi: "Nhắc cho chắc", lines: [
          ["A", "{毎日|まいにち}だと{困|こま}るので、{何|なん}とかしてもらえませんか。", "Ngày nào cũng thế thì phiền lắm, chú/cô giải quyết giúp cháu được không ạ?"],
          ["B", "{分|わ}かりました。すぐ{注意|ちゅうい}の{貼|は}り{紙|がみ}をしますね。", "Tôi hiểu rồi. Tôi sẽ dán giấy nhắc ngay."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "ありがとうございます。よろしくお{願|ねが}いします。", "Cháu cảm ơn ạ. Nhờ chú/cô giúp cháu."]] }] } },
    { t: "{居酒屋|いざかや}の{店員|てんいん}に：{先週|せんしゅう}10{人|にん}で{予約|よやく}したのに、{店|みせ}に{来|き}たら{予約|よやく}ができていなかった", vi: "Tuần trước đặt chỗ 10 người, đến quán thì không có tên", dialogue: {
      a: "ミン", b: "{店員|てんいん}", scene: "Minh đến quán nhậu cùng cả nhóm. Thể lịch sự.",
      flow: [
        { step: "{苦情|くじょう}を{言|い}う", vi: "Mở lời", lines: [
          ["A", "すみません、{予約|よやく}したミンですけど…。", "Xin lỗi, tôi là Minh, có đặt chỗ ạ…"],
          ["B", "ミン{様|さま}ですね。{少々|しょうしょう}お{待|ま}ちください。…あのう、お{名前|なまえ}がないんですが…。", "Anh/chị Minh ạ. Xin chờ một chút. … Dạ, không có tên quý khách ạ…"]] },
        { step: "{苦情|くじょう}1", vi: "Phàn nàn 1", lines: [
          ["A", "えっ？{先週|せんしゅう}、{電話|でんわ}で{予約|よやく}したんですが、どうなっているんでしょうか。", "Ơ? Tuần trước tôi đã gọi điện đặt rồi, vậy tình hình thế nào ạ?"],
          ["B", "{申|もう}し{訳|わけ}ありません。{何人|なんにん}で{予約|よやく}しましたか。", "Thành thật xin lỗi. Quý khách đặt cho mấy người ạ?"]] },
        { step: "{苦情|くじょう}2", vi: "Phàn nàn 2", lines: [
          ["A", "10{人|にん}です。もうみんな{来|き}ているんですけど…。", "10 người ạ. Mọi người đến cả rồi ạ…"],
          ["B", "そうですか。すぐ{席|せき}を{調|しら}べます。", "Vậy ạ. Tôi xem chỗ ngay."]] },
        { step: "{念|ねん}を{押|お}す", vi: "Nhắc cho chắc", lines: [
          ["A", "{席|せき}がないと{困|こま}るので、{何|なん}とかしてもらえませんか。", "Không có chỗ thì khó cho chúng tôi, giải quyết giúp được không ạ?"],
          ["B", "はい、2{階|かい}に{席|せき}を{用意|ようい}します。5{分|ふん}お{待|ま}ちください。", "Vâng, tôi sẽ chuẩn bị chỗ ở tầng 2. Xin chờ 5 phút ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "{分|わ}かりました。じゃ、よろしくお{願|ねが}いします。", "Tôi hiểu rồi. Vậy nhờ anh/chị nhé."]] }] } },
    { t: "{電話会社|でんわがいしゃ}に：{先月|せんげつ}の{使用料金|しようりょうきん}をコンビニから{振|ふ}り{込|こ}んだのに、{督促状|とくそくじょう}が{届|とど}いた", vi: "Đã nộp tiền điện thoại ở cửa hàng tiện lợi mà vẫn nhận giấy đòi nợ", dialogue: {
      a: "ハー", b: "{電話会社|でんわがいしゃ}の{人|ひと}", scene: "Hà gọi điện đến công ty điện thoại. Thể lịch sự.",
      flow: [
        { step: "{苦情|くじょう}を{言|い}う", vi: "Mở lời", lines: [
          ["A", "もしもし、{料金|りょうきん}のことなんですけど…。", "A lô, tôi gọi về chuyện tiền cước ạ…"],
          ["B", "はい、どうしましたか。", "Vâng, có chuyện gì vậy ạ?"]] },
        { step: "{苦情|くじょう}1", vi: "Phàn nàn 1", lines: [
          ["A", "{今日|きょう}、{督促状|とくそくじょう}が{届|とど}いたんですけど…。", "Hôm nay tôi nhận được giấy đòi nợ ạ…"],
          ["B", "はい。{先月|せんげつ}の{使用料金|しようりょうきん}ですね。", "Vâng. Là phí sử dụng tháng trước ạ."]] },
        { step: "{苦情|くじょう}2", vi: "Phàn nàn 2", lines: [
          ["A", "でも、もうコンビニから{振|ふ}り{込|こ}んだんです。どうしてなんでしょうか。", "Nhưng tôi đã nộp ở cửa hàng tiện lợi rồi. Tại sao lại thế ạ?"],
          ["B", "いつ{振|ふ}り{込|こ}みましたか。", "Quý khách nộp khi nào ạ?"],
          ["A", "{先週|せんしゅう}の{金曜日|きんようび}です。レシートもあります。", "Thứ Sáu tuần trước ạ. Tôi có cả hóa đơn."]] },
        { step: "{念|ねん}を{押|お}す", vi: "Nhắc cho chắc", lines: [
          ["A", "すみませんが、もう{一度|いちど}{確認|かくにん}してもらえませんか。", "Xin lỗi, kiểm tra lại giúp tôi một lần nữa được không ạ?"],
          ["B", "はい。…{確認|かくにん}できました。{申|もう}し{訳|わけ}ありません。{督促状|とくそくじょう}は{捨|す}ててください。", "Vâng. … Tôi đã kiểm tra được rồi. Thành thật xin lỗi. Quý khách cứ bỏ giấy đó đi ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "{分|わ}かりました。ありがとうございました。", "Tôi hiểu rồi. Cảm ơn ạ."]] }] } },
    { t: "{自由|じゆう}に{考|かんが}えよう：{靴屋|くつや}の{店員|てんいん}に、{注文|ちゅうもん}した{靴|くつ}のサイズが{違|ちが}うと{言|い}う", vi: "Tự chọn: đặt giày cỡ 25 mà nhận cỡ 23", dialogue: {
      a: "ラン", b: "{店員|てんいん}", scene: "Lan gọi điện đến cửa hàng giày. Thể lịch sự.",
      flow: [
        { step: "{苦情|くじょう}を{言|い}う", vi: "Mở lời", lines: [
          ["A", "もしもし、{注文|ちゅうもん}した{靴|くつ}のことなんですけど…。", "A lô, tôi gọi về đôi giày đã đặt ạ…"],
          ["B", "はい、ありがとうございます。", "Vâng, cảm ơn quý khách ạ."]] },
        { step: "{苦情|くじょう}1", vi: "Phàn nàn 1", lines: [
          ["A", "{今日|きょう}{届|とど}いたんですけど、サイズが{違|ちが}うんです。", "Hôm nay tôi nhận được rồi nhưng không đúng cỡ ạ."],
          ["B", "えっ、そうですか。23センチですよね。", "Ơ, vậy ạ? Cỡ 23 đúng không ạ?"]] },
        { step: "{苦情|くじょう}2", vi: "Phàn nàn 2", lines: [
          ["A", "いえ、23センチじゃなくて、25センチなんですけど…。", "Không, không phải 23 mà là 25 ạ…"],
          ["B", "{少々|しょうしょう}お{待|ま}ちください。…{申|もう}し{訳|わけ}ありません。こちらの{間違|まちが}いです。", "Xin chờ một chút. … Thành thật xin lỗi. Là lỗi của cửa hàng ạ."]] },
        { step: "{念|ねん}を{押|お}す", vi: "Nhắc cho chắc", lines: [
          ["A", "{土曜日|どようび}に{履|は}きたいので、{早|はや}く{送|おく}ってもらえませんか。", "Tôi muốn đi vào thứ Bảy nên gửi sớm giúp tôi được không ạ?"],
          ["B", "はい、{今日|きょう}すぐ{送|おく}ります。", "Vâng, hôm nay tôi gửi ngay ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "じゃ、よろしくお{願|ねが}いします。", "Vậy nhờ anh/chị nhé."]] }] } }
  ]
};
