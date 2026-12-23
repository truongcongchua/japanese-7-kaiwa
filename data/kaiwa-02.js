N7.lessons["kaiwa-2"] = {
  goal: "Biết giải thích các bước làm một việc (như nấu ăn), và biết khen người khác.",
  vocab: [
    // Sơ chế, nấu
    ["{切|き}る", "cắt, thái"], ["{薄切|うすぎ}りにする", "thái mỏng"], ["{割|わ}る", "đập (trứng), làm vỡ"], ["{混|ま}ぜる", "trộn"], ["{包|つつ}む", "gói, cuốn"],
    ["{煮|に}る", "ninh, kho, nấu"], ["ゆでる", "luộc"], ["{焼|や}く", "nướng"], ["{炒|いた}める", "xào"], ["{揚|あ}げる", "chiên, rán"],
    ["{沸騰|ふっとう}させる", "đun sôi"], ["{盛|も}る", "xới, múc ra bát"], ["のせる", "đặt lên trên"], ["つける", "chấm"], ["{冷|さ}ます", "để nguội"], ["でき{上|あ}がり", "xong, hoàn thành (món ăn)"],
    // Nguyên liệu, gia vị
    ["{材料|ざいりょう}", "nguyên liệu"], ["{牛肉|ぎゅうにく}", "thịt bò"], ["{豚肉|ぶたにく}", "thịt lợn"], ["ひき{肉|にく}", "thịt băm"], ["きくらげ", "mộc nhĩ"], ["{春雨|はるさめ}", "miến"], ["{野菜|やさい}", "rau củ"], ["{卵|たまご}", "trứng"], ["たまねぎ", "hành tây"], ["じゃがいも", "khoai tây"], ["にんじん", "cà rốt"],
    ["{油|あぶら}", "dầu ăn"], ["{塩|しお}", "muối"], ["{砂糖|さとう}", "đường"], ["{酒|さけ}", "rượu"], ["しょうゆ", "xì dầu"], ["みそ", "tương miso"], ["スープの{素|もと}", "hạt nêm, cốt súp"], ["{隠|かく}し{味|あじ}", "gia vị bí quyết"], ["ヌクマム", "nước mắm"], ["たれ", "nước chấm"], ["ライスペーパー", "bánh đa nem"],
    // Lượng, dụng cụ, cách làm
    ["{大|おお}さじ", "thìa lớn (15 ml)"], ["{小|こ}さじ", "thìa nhỏ (5 ml)"], ["{少々|しょうしょう}", "một chút"], ["なべ", "nồi"], ["{網|あみ}", "vỉ nướng"], ["どんぶり", "bát tô"], ["{作|つく}り{方|かた}", "cách làm"], ["{手順|てじゅん}", "trình tự, các bước"], ["コツ", "mẹo, bí quyết"], ["{大|おお}きさ", "độ lớn"], ["{細|こま}かく", "nhỏ, vụn"], ["きつね{色|いろ}", "màu vàng ruộm"], ["{軟|やわ}らかい", "mềm"], ["{温|あたた}かい", "ấm, nóng"],
    // Dùng máy
    ["{電子辞書|でんしじしょ}", "từ điển điện tử"], ["{国語辞典|こくごじてん}", "từ điển tiếng Nhật"], ["{例文|れいぶん}", "câu ví dụ"], ["{電源|でんげん}ボタン", "nút nguồn"], ["{決定|けってい}", "quyết định, nút Enter"], ["お{気|き}に{入|い}り", "mục yêu thích"], ["{画面|がめん}", "màn hình"], ["{入力|にゅうりょく}する", "nhập"], ["{押|お}す", "bấm, ấn"], ["{触|ふ}れる", "chạm vào"], ["{引|ひ}き{出|だ}し", "việc rút tiền"], ["キャッシュカード", "thẻ ATM"], ["{暗証番号|あんしょうばんごう}", "mã PIN"], ["{金額|きんがく}", "số tiền"], ["{確認|かくにん}", "xác nhận"],
    // Giấy tờ
    ["{欠席届|けっせきとどけ}", "đơn xin nghỉ học"], ["{届|とど}け{出|で}", "đơn từ khai báo"], ["{事務所|じむしょ}", "văn phòng"], ["{受付|うけつけ}", "quầy tiếp nhận"], ["{日付|ひづけ}", "ngày tháng"], ["{学籍番号|がくせきばんごう}", "mã số sinh viên"], ["{理由|りゆう}", "lý do"], ["サイン", "chữ ký"],
    // Nhà tắm
    ["{銭湯|せんとう}", "nhà tắm công cộng"], ["お{風呂|ふろ}", "bồn tắm"], ["お{湯|ゆ}", "nước nóng"], ["{脱|ぬ}ぐ", "cởi"], ["{体|からだ}を{洗|あら}う", "tắm rửa"], ["タオル", "khăn"], ["マナー", "phép lịch sự"]
  ],
  patterns: [
    { group: "Nói theo thứ tự", p: "まず／{始|はじ}めに／{最初|さいしょ}に", vi: "Đầu tiên", ex: "まず、なべに{水|みず}と{野菜|やさい}を{入|い}れて、{沸騰|ふっとう}させます。", exvi: "Đầu tiên, cho nước và rau vào nồi rồi đun sôi.", note: "Các từ nối này dùng được cho cả lịch sự và thân mật." },
    { group: "Nói theo thứ tự", p: "{次|つぎ}に／それから／そして", vi: "Tiếp theo / sau đó / rồi", ex: "それから、スープの{素|もと}を{入|い}れて、{野菜|やさい}が{軟|やわ}らかくなるまで{煮|に}ます。", exvi: "Sau đó, cho hạt nêm vào và nấu đến khi rau mềm." },
    { group: "Nói theo thứ tự", p: "{最後|さいご}に", vi: "Cuối cùng", ex: "{最後|さいご}に、{画面|がめん}の「{確認|かくにん}」の{所|ところ}を{指|ゆび}で{触|ふ}れると、お{金|かね}が{出|で}てきます。", exvi: "Cuối cùng, chạm vào chữ “Xác nhận” trên màn hình thì tiền sẽ ra." },
    { group: "Giải thích cách làm", p: "～たら、でき{上|あ}がり（です）", form: "V-た ＋ ら", vi: "Làm ~ xong là hoàn thành", ex: "{塩|しお}を{少|すこ}し{入|い}れたら、でき{上|あ}がりです。", exvi: "Cho thêm chút muối là xong.", note: "Chỉ dùng cho món ăn hoặc đồ làm ra. Việc khác thì nói これで{終|お}わり." },
    { group: "Giải thích cách làm", p: "～まで～", form: "V-る ＋ まで", vi: "~ cho đến khi ~", ex: "{野菜|やさい}が{軟|やわ}らかくなるまで{煮|に}ます。", exvi: "Nấu cho đến khi rau mềm." },
    { group: "Giải thích cách làm", p: "～でしょ", vi: "~ đúng không (nói từng bước để người nghe theo kịp)", ex: "なべに{油|あぶら}を{入|い}れて、{牛肉|ぎゅうにく}を{炒|いた}めるでしょ。それから、{水|みず}を{入|い}れるんだ。", exvi: "Cho dầu vào nồi rồi xào thịt bò nhé. Sau đó thì cho nước.", note: "Thân mật, chỉ dùng với bạn bè." },
    { group: "Giải thích cách làm", p: "～のが、コツだよ", form: "V-る／V-ない ＋ のが、コツだ", vi: "Mẹo là ~", ex: "{肉|にく}を{煮|に}すぎないのが、コツだよ。", exvi: "Mẹo là đừng nấu thịt quá lâu.", note: "Thân mật. Lịch sự thì nói コツです." },
    { group: "Mời ăn thử (thân mật)", p: "～なんだけど、～てみてくれる？", vi: "Đây là ~, cậu thử ~ nhé?", ex: "これ、{昨日|きのう}{作|つく}った{料理|りょうり}なんだけど、{食|た}べてみてくれる？", exvi: "Đây là món tớ nấu hôm qua, cậu ăn thử nhé?" },
    { group: "Khen", p: "～、{上手|じょうず}だね", vi: "Cậu ~ giỏi nhỉ", ex: "すごくよかったよ。{日本語|にほんご}、{上手|じょうず}なんだね。", exvi: "Hay lắm. Cậu giỏi tiếng Nhật thật đấy.", note: "Thân mật. Không dùng {上手|じょうず} để khen thầy cô." },
    { group: "Khen", p: "その～、すてきだね", vi: "~ đó đẹp nhỉ", ex: "その{服|ふく}、すてきだね。よく{似合|にあ}うよ。", exvi: "Bộ đồ đó đẹp nhỉ. Hợp với cậu lắm." },
    { group: "Đáp lại lời khen", p: "ありがとう！", vi: "Cảm ơn cậu!", ex: "ありがとう！うれしい。", exvi: "Cảm ơn cậu! Tớ vui quá.", note: "Hay dùng khi được khen đồ đạc, quần áo." },
    { group: "Đáp lại lời khen", p: "そんなことないよ", vi: "Không đến mức đó đâu", ex: "そんなことないよ。まだまだだよ。", exvi: "Đâu có. Tớ còn kém lắm.", note: "Hay dùng khi được khen năng lực. Lịch sự thì nói いいえ、そんなことありません." }
  ],
  model: {
    a: "A", b: "B", scene: "Hai du học sinh. A nấu món cơm thịt bò (gyudon) mời bạn, B khen và hỏi cách làm. Thể thân mật.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "これ、{先週|せんしゅう}、{日本人|にほんじん}の{友達|ともだち}から{教|おし}えてもらった{料理|りょうり}なんだけど、{食|た}べてみてくれる？", "Đây là món tuần trước tớ được một người bạn Nhật chỉ cho, cậu ăn thử nhé?"],
        ["B", "おいしい。{料理|りょうり}、{上手|じょうず}だね。", "Ngon quá. Cậu nấu ăn giỏi thật."],
        ["A", "そんなことないよ。これ、すごく{簡単|かんたん}なんだよ。", "Đâu có. Món này dễ lắm."],
        ["B", "{本当|ほんとう}？[[どうやって{作|つく}るの]]？", "Thật à? Làm thế nào vậy?"]] },
      { step: "{手順|てじゅん}1", vi: "Bước 1: sơ chế", lines: [
        ["A", "あのね。[[まず]]、{牛肉|ぎゅうにく}を{食|た}べやすい{大|おお}きさに{切|き}って、たまねぎは{薄切|うすぎ}りにしてね。", "Thế này nhé. Đầu tiên, cắt thịt bò thành miếng vừa ăn, còn hành tây thì thái mỏng."],
        ["B", "うん、{薄切|うすぎ}りね。", "Ừ, thái mỏng nhé."]] },
      { step: "{手順|てじゅん}2", vi: "Bước 2: nấu và nêm", lines: [
        ["A", "[[{次|つぎ}に]]、なべに{油|あぶら}を{入|い}れて、{牛肉|ぎゅうにく}とたまねぎを{入|い}れて、{炒|いた}めるでしょ。それに、{水|みず}、{酒|さけ}、{砂糖|さとう}、しょうゆ、それから、みそを{少|すこ}し{入|い}れて5、6{分|ぷん}{煮|に}るんだ。", "Tiếp theo, cho dầu vào nồi, cho thịt bò và hành tây vào xào nhé. Rồi cho nước, rượu, đường, xì dầu, và một chút miso, nấu 5, 6 phút."],
        ["B", "みそを{入|い}れるの？", "Cho cả miso à?"],
        ["A", "うん。これが、{隠|かく}し{味|あじ}になるんだ。", "Ừ. Đó là gia vị bí quyết đấy."],
        ["B", "へえ。", "Ồ."]] },
      { step: "{手順|てじゅん}3", vi: "Bước 3: hoàn thành", lines: [
        ["A", "[[{最後|さいご}に]]、それを{温|あたた}かいご{飯|はん}の{上|うえ}にのせて、でき{上|あ}がり。{簡単|かんたん}でしょ？{肉|にく}を{煮|に}すぎないのが、コツだよ。", "Cuối cùng, đặt lên cơm nóng là xong. Dễ nhỉ? Mẹo là đừng nấu thịt quá lâu."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["B", "ふーん、なるほど。ありがとう。{今度|こんど}{作|つく}ってみよう。", "Ừm, ra vậy. Cảm ơn cậu. Hôm nào tớ làm thử."],
        ["A", "うん。{作|つく}ってみて。", "Ừ. Làm thử đi."]] }
    ]
  },
  situations: [
    { t: "{自分|じぶん}の{国|くに}の{料理|りょうり}の{作|つく}り{方|かた}を{説明|せつめい}する", vi: "Chỉ cách nấu món nước mình (nem rán)", dialogue: {
      a: "ラン", b: "{田中|たなか}", scene: "Lan mời bạn ăn nem rán và chỉ cách làm. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "これ、{昨日|きのう}{作|つく}ったベトナムの{揚|あ}げ{春巻|はるま}きなんだけど、{食|た}べてみてくれる？", "Đây là nem rán Việt Nam tớ làm hôm qua, cậu ăn thử nhé?"],
          ["B", "わあ、おいしい！{料理|りょうり}、{上手|じょうず}だね。", "Ồ, ngon quá! Cậu nấu ăn giỏi thật."],
          ["A", "そんなことないよ。すごく{簡単|かんたん}なんだよ。", "Đâu có. Món này dễ lắm."],
          ["B", "{本当|ほんとう}？どうやって{作|つく}るの？", "Thật à? Làm thế nào vậy?"]] },
        { step: "{手順|てじゅん}1", vi: "Bước 1: làm nhân", lines: [
          ["A", "まず、{豚|ぶた}ひき{肉|にく}、きくらげ、{春雨|はるさめ}、{野菜|やさい}を{細|こま}かく{切|き}って、{卵|たまご}と{混|ま}ぜるでしょ。", "Đầu tiên, thái nhỏ thịt băm, mộc nhĩ, miến, rau củ rồi trộn với trứng nhé."],
          ["B", "うん、{細|こま}かく{切|き}って{混|ま}ぜるんだね。", "Ừ, thái nhỏ rồi trộn nhỉ."]] },
        { step: "{手順|てじゅん}2", vi: "Bước 2: cuốn và rán", lines: [
          ["A", "それから、ライスペーパーで{包|つつ}んで、{油|あぶら}で{揚|あ}げるんだ。ヌクマムのたれが、{隠|かく}し{味|あじ}だよ。", "Sau đó cuốn bằng bánh đa nem rồi rán trong dầu. Nước mắm pha là bí quyết đấy."],
          ["B", "へえ、たれも{大事|だいじ}なんだね。", "Ồ, nước chấm cũng quan trọng nhỉ."]] },
        { step: "{手順|てじゅん}3", vi: "Bước 3: ăn và mẹo", lines: [
          ["A", "うん。{最後|さいご}に、きつね{色|いろ}になるまで{揚|あ}げたら、でき{上|あ}がり。2{回|かい}{揚|あ}げるのが、コツだよ。", "Ừ. Cuối cùng, rán đến khi vàng ruộm là xong. Mẹo là rán hai lần."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "なるほど。ありがとう。{今度|こんど}{作|つく}ってみるね。", "Ra vậy. Cảm ơn cậu. Hôm nào tớ làm thử."],
          ["A", "うん、{作|つく}ってみて。", "Ừ, làm thử đi."]] }] } },
    { t: "{電子辞書|でんしじしょ}でことばの{意味|いみ}の{調|しら}べ{方|かた}を{説明|せつめい}する", vi: "Chỉ cách tra nghĩa bằng từ điển điện tử", dialogue: {
      a: "ミン", b: "ハー", scene: "Hà mới mua từ điển điện tử, nhờ Minh chỉ cách dùng. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["B", "{電子辞書|でんしじしょ}を{買|か}ったんだけど、{使|つか}い{方|かた}がよく{分|わ}からないんだ。{教|おし}えてくれない？", "Tớ mua từ điển điện tử mà chưa rõ cách dùng. Cậu chỉ tớ được không?"],
          ["A", "いいよ。すごく{簡単|かんたん}だよ。", "Được chứ. Dễ lắm."],
          ["B", "どうやって{調|しら}べるの？", "Tra thế nào vậy?"]] },
        { step: "{手順|てじゅん}1", vi: "Bước 1: chọn từ điển", lines: [
          ["A", "まず、{電源|でんげん}ボタンを{押|お}して、{国語辞典|こくごじてん}を{選|えら}ぶでしょ。", "Đầu tiên, bấm nút nguồn rồi chọn từ điển tiếng Nhật nhé."],
          ["B", "うん、{辞書|じしょ}を{選|えら}ぶんだね。", "Ừ, chọn từ điển nhỉ."]] },
        { step: "{手順|てじゅん}2", vi: "Bước 2: nhập từ", lines: [
          ["A", "{次|つぎ}に、{調|しら}べたいことばをひらがなで{入力|にゅうりょく}して、「{決定|けってい}」ボタンを{押|お}すんだ。", "Tiếp theo, nhập từ muốn tra bằng hiragana rồi bấm nút “Enter”."],
          ["B", "へえ、ひらがなでいいんだね。", "Ồ, nhập hiragana là được nhỉ."]] },
        { step: "{手順|てじゅん}3", vi: "Bước 3: xem nghĩa", lines: [
          ["A", "うん。{最後|さいご}に、{意味|いみ}や{例文|れいぶん}を{確認|かくにん}したら、{終|お}わり。よく{使|つか}うことばを「お{気|き}に{入|い}り」に{入|い}れておくのが、コツだよ。", "Ừ. Cuối cùng, xem nghĩa và câu ví dụ là xong. Mẹo là lưu từ hay dùng vào mục “Yêu thích”."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "なるほど。ありがとう。{今|いま}、やってみるね。", "Ra vậy. Cảm ơn cậu. Giờ tớ làm thử."],
          ["A", "うん、やってみて。", "Ừ, thử đi."]] }] } },
    { t: "{日本|にほん}へ{来|き}てから{覚|おぼ}えた{料理|りょうり}の{作|つく}り{方|かた}を{説明|せつめい}する", vi: "Chỉ cách nấu món học được ở Nhật (thịt hầm khoai tây)", dialogue: {
      a: "ラン", b: "ミン", scene: "Lan mời bạn ăn món nikujaga học được ở Nhật. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "これ、{日本|にほん}に{来|き}てから{覚|おぼ}えた「{肉|にく}じゃが」なんだけど、{食|た}べてみてくれる？", "Đây là món nikujaga tớ học được từ khi sang Nhật, cậu ăn thử nhé?"],
          ["B", "わあ、おいしい！{料理|りょうり}、{上手|じょうず}だね。", "Ồ, ngon quá! Cậu nấu ăn giỏi thật."],
          ["A", "そんなことないよ。{日本人|にほんじん}の{友達|ともだち}に{教|おし}えてもらったんだ。", "Đâu có. Tớ được bạn người Nhật chỉ cho đấy."],
          ["B", "へえ、どうやって{作|つく}るの？", "Ồ, làm thế nào vậy?"]] },
        { step: "{手順|てじゅん}1", vi: "Bước 1: cắt", lines: [
          ["A", "まず、{牛肉|ぎゅうにく}、じゃがいも、にんじん、たまねぎを{食|た}べやすい{大|おお}きさに{切|き}るでしょ。", "Đầu tiên, cắt thịt bò, khoai tây, cà rốt, hành tây thành miếng vừa ăn nhé."],
          ["B", "うん、{食|た}べやすい{大|おお}きさね。", "Ừ, miếng vừa ăn nhé."]] },
        { step: "{手順|てじゅん}2", vi: "Bước 2: xào và nêm", lines: [
          ["A", "それから、なべで{炒|いた}めて、{水|みず}、しょうゆ、{酒|さけ}、{砂糖|さとう}を{入|い}れるんだ。みそを{少|すこ}し{入|い}れるのが、{隠|かく}し{味|あじ}だよ。", "Sau đó xào trong nồi rồi cho nước, xì dầu, rượu, đường. Thêm chút miso là gia vị bí quyết."],
          ["B", "へえ、みそを{入|い}れるんだね。", "Ồ, cho cả miso nhỉ."]] },
        { step: "{手順|てじゅん}3", vi: "Bước 3: ninh", lines: [
          ["A", "うん。{最後|さいご}に、{野菜|やさい}が{軟|やわ}らかくなるまで{煮|に}たら、でき{上|あ}がり。{一度|いちど}{冷|さ}ますのが、コツだよ。", "Ừ. Cuối cùng, ninh đến khi rau củ mềm là xong. Mẹo là để nguội một lần."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "なるほど。ありがとう。{今度|こんど}{作|つく}ってみるね。", "Ra vậy. Cảm ơn cậu. Hôm nào tớ làm thử."],
          ["A", "うん、{作|つく}ってみて。", "Ừ, làm thử đi."]] }] } },
    { t: "{学校|がっこう}へ{出|だ}す{欠席届|けっせきとどけ}など、いろいろな{届|とど}け{出|で}の{書|か}き{方|かた}を{説明|せつめい}する", vi: "Chỉ cách viết đơn xin nghỉ học", dialogue: {
      a: "ミン", b: "ハー", scene: "Hà bị cảm phải nghỉ học, nhờ Minh chỉ cách viết đơn xin nghỉ. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["B", "{昨日|きのう}、{風邪|かぜ}で{学校|がっこう}を{休|やす}んだんだけど、{欠席届|けっせきとどけ}の{書|か}き{方|かた}が{分|わ}からないんだ。{教|おし}えてくれない？", "Hôm qua tớ bị cảm nên nghỉ học, mà không biết viết đơn xin nghỉ. Cậu chỉ tớ được không?"],
          ["A", "いいよ。すごく{簡単|かんたん}だよ。", "Được chứ. Dễ lắm."],
          ["B", "どうやって{書|か}くの？", "Viết thế nào vậy?"]] },
        { step: "{手順|てじゅん}1", vi: "Bước 1: tên", lines: [
          ["A", "まず、{一番上|いちばんうえ}に{今日|きょう}の{日付|ひづけ}、{学籍番号|がくせきばんごう}、{名前|なまえ}を{書|か}くでしょ。", "Đầu tiên, viết ngày hôm nay, mã số sinh viên và tên ở trên cùng nhé."],
          ["B", "うん、{名前|なまえ}と{番号|ばんごう}ね。", "Ừ, tên và mã số nhé."]] },
        { step: "{手順|てじゅん}2", vi: "Bước 2: lý do", lines: [
          ["A", "{次|つぎ}に、{休|やす}んだ{日|ひ}と{理由|りゆう}を{書|か}くんだ。", "Tiếp theo, viết ngày nghỉ và lý do."],
          ["B", "{理由|りゆう}は「{風邪|かぜ}」だけでいいの？", "Lý do chỉ ghi “bị cảm” là được à?"],
          ["A", "うん、「{風邪|かぜ}を{引|ひ}いたため」って{書|か}けばいいよ。", "Ừ, ghi “vì bị cảm” là được."]] },
        { step: "{手順|てじゅん}3", vi: "Bước 3: nộp", lines: [
          ["A", "{最後|さいご}に、サインをして、{事務所|じむしょ}の{受付|うけつけ}に{出|だ}したら、{終|お}わりだよ。", "Cuối cùng, ký tên rồi nộp ở quầy văn phòng là xong."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "なるほど。ありがとう。すぐ{書|か}いてみるね。", "Ra vậy. Cảm ơn cậu. Tớ viết thử ngay đây."],
          ["A", "うん、{書|か}いてみて。", "Ừ, viết thử đi."]] }] } },
    { t: "（{銭湯|せんとう}や{友達|ともだち}の{家|いえ}での）お{風呂|ふろ}の{入|はい}り{方|かた}を{説明|せつめい}する", vi: "Chỉ cách tắm ở nhà tắm công cộng", dialogue: {
      a: "{田中|たなか}", b: "ラン", scene: "Lan muốn đi nhà tắm công cộng, nhờ Tanaka chỉ cách tắm. Hai người là bạn, thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["B", "{今度|こんど}、{銭湯|せんとう}に{行|い}ってみたいんだけど、{入|はい}り{方|かた}がよく{分|わ}からないんだ。{教|おし}えてくれない？", "Hôm nào tớ muốn đi thử nhà tắm công cộng mà chưa rõ cách tắm. Cậu chỉ tớ được không?"],
          ["A", "いいよ。すごく{簡単|かんたん}だよ。", "Được chứ. Dễ lắm."],
          ["B", "どうやって{入|はい}るの？", "Vào tắm thế nào vậy?"]] },
        { step: "{手順|てじゅん}1", vi: "Bước 1: cởi đồ", lines: [
          ["A", "まず、{服|ふく}を{脱|ぬ}いで、タオルを{持|も}って{中|なか}に{入|はい}るでしょ。", "Đầu tiên, cởi đồ rồi cầm khăn vào trong nhé."],
          ["B", "うん、タオルを{持|も}っていくんだね。", "Ừ, mang khăn theo nhỉ."]] },
        { step: "{手順|てじゅん}2", vi: "Bước 2: tắm trước", lines: [
          ["A", "{次|つぎ}に、お{風呂|ふろ}に{入|はい}る{前|まえ}に、{体|からだ}を{洗|あら}うんだ。これが{大事|だいじ}なマナーだよ。", "Tiếp theo, trước khi vào bồn thì tắm sạch người. Đây là phép lịch sự quan trọng."],
          ["B", "へえ、{先|さき}に{洗|あら}うんだね。", "Ồ, tắm rửa trước nhỉ."]] },
        { step: "{手順|てじゅん}3", vi: "Bước 3: ngâm bồn", lines: [
          ["A", "うん。{最後|さいご}に、お{湯|ゆ}にゆっくり{入|はい}るんだ。タオルはお{湯|ゆ}に{入|い}れないでね。", "Ừ. Cuối cùng, ngâm mình thong thả. Đừng cho khăn vào nước nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "なるほど。ありがとう。{今度|こんど}{行|い}ってみるね。", "Ra vậy. Cảm ơn cậu. Hôm nào tớ đi thử."],
          ["A", "うん、{行|い}ってみて。", "Ừ, đi thử đi."]] }] } }
  ]
};
