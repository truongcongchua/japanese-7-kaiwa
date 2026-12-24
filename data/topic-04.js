// Sách chỉ có trang bìa bài 4 (trang in 51). Toàn bộ nội dung dưới đây là tự soạn theo đề tài, không lấy từ sách.
N7.lessons["topic-4"] = {
  goal: "Nói về thói quen tặng quà và viết đoạn văn ngắn về một món quà đáng nhớ. Bài này tự soạn theo đề tài, vì file sách chỉ có trang bìa của bài 4.",
  vocab: [
    // Quà và người tặng
    ["{贈|おく}り{物|もの}", "quà tặng"], ["{贈|おく}る", "tặng"], ["プレゼント", "quà"], ["{渡|わた}す", "trao, đưa"], ["{受|う}け{取|と}る", "nhận"],
    ["{相手|あいて}", "đối phương, người nhận"], ["{選|えら}ぶ", "chọn"], ["{喜|よろこ}ぶ", "vui mừng"], ["{喜|よろこ}ばれる", "được (người nhận) thích"],
    ["{気持|きも}ち", "tấm lòng, cảm xúc"], ["{心|こころ}がこもった", "chứa đựng tấm lòng"], ["{感謝|かんしゃ}する", "biết ơn"], ["{世話|せわ}になる", "được giúp đỡ, chăm sóc"], ["{親|した}しい", "thân thiết"],
    // Dịp tặng quà
    ["お{祝|いわ}い", "việc chúc mừng, quà mừng"], ["お{礼|れい}", "lời cảm ơn, quà cảm ơn"], ["お{返|かえ}し", "quà đáp lễ"], ["お{見舞|みま}い", "việc thăm bệnh, quà thăm bệnh"], ["お{土産|みやげ}", "quà đi chơi về"],
    ["お{中元|ちゅうげん}", "quà biếu giữa năm (mùa hè)"], ["お{歳暮|せいぼ}", "quà biếu cuối năm"], ["お{年玉|としだま}", "tiền lì xì năm mới"],
    ["{誕生日|たんじょうび}", "sinh nhật"], ["{結婚式|けっこんしき}", "đám cưới"], ["{入学|にゅうがく}", "nhập học"], ["{卒業|そつぎょう}", "tốt nghiệp"], ["{記念日|きねんび}", "ngày kỷ niệm"], ["{母|はは}の{日|ひ}", "Ngày của Mẹ"], ["バレンタインデー", "lễ Tình nhân"],
    // Món quà
    ["{品物|しなもの}", "món đồ"], ["{手作|てづく}り", "đồ tự làm"], ["{花束|はなたば}", "bó hoa"], ["{商品券|しょうひんけん}", "phiếu mua hàng"], ["{現金|げんきん}", "tiền mặt"], ["カード", "thiệp"], ["{値段|ねだん}", "giá tiền"], ["{予算|よさん}", "ngân sách, số tiền dự định"],
    ["{包|つつ}む", "gói"], ["{包装紙|ほうそうし}", "giấy gói"], ["リボン", "ruy băng"], ["{届|とど}く", "được gửi đến"], ["{送|おく}る", "gửi"],
    // Nói về phong tục, kỷ niệm
    ["{習慣|しゅうかん}", "phong tục, thói quen"], ["{季節|きせつ}", "mùa"], ["{失礼|しつれい}（な）", "thất lễ"], ["{思|おも}い{出|で}", "kỷ niệm"], ["{大切|たいせつ}にする", "giữ gìn, trân trọng"], ["{驚|おどろ}く", "ngạc nhiên"], ["{文集|ぶんしゅう}", "tập bài viết của lớp"]
  ],
  patterns: [
    { group: "Cho và nhận", p: "あげる・くれる・もらう", form: "（{人|ひと}）に ＋ N ＋ をあげる・くれる・もらう", vi: "Tặng / tặng cho mình / được tặng", ex: "{友|とも}だちがわたしに{本|ほん}をくれた。", exvi: "Bạn tặng tôi quyển sách.", note: "あげる: mình hoặc người khác tặng người khác. くれる: người khác tặng mình hoặc người nhà mình. もらう: người nhận là chủ ngữ." },
    { group: "Cho và nhận", p: "さしあげる・くださる・いただく", form: "（{人|ひと}）に ＋ N ＋ をさしあげる・くださる・いただく", vi: "Biếu / (người trên) cho mình / được (người trên) cho", ex: "{先生|せんせい}に{辞書|じしょ}をいただきました。", exvi: "Em được thầy tặng quyển từ điển.", note: "Dạng lịch sự của あげる, くれる, もらう, dùng khi người kia là thầy cô, cấp trên, khách." },
    { group: "Cho và nhận", p: "～てくれる・～てもらう", form: "V-て ＋ くれる・もらう", vi: "Ai đó làm giúp mình / mình được ai làm cho", ex: "{母|はは}がケーキを{作|つく}ってくれた。", exvi: "Mẹ đã làm bánh cho tôi.", note: "Chủ ngữ của てくれる là người giúp; chủ ngữ của てもらう là người được giúp: {母|はは}にケーキを{作|つく}ってもらった." },
    { group: "Lý do tặng quà", p: "～のお{祝|いわ}いに・～のお{礼|れい}に", form: "N ＋ のお{祝|いわ}いに／のお{礼|れい}に", vi: "Để mừng ~ / để cảm ơn ~", ex: "{卒業|そつぎょう}のお{祝|いわ}いに、{時計|とけい}をもらった。", exvi: "Tôi được tặng đồng hồ mừng tốt nghiệp." },
    { group: "Lý do tặng quà", p: "～ことにしている", form: "V-る／V-ない ＋ ことにしている", vi: "Tự đặt lệ là ~, có thói quen ~", ex: "{母|はは}の{日|ひ}には、{花|はな}を{贈|おく}ることにしている。", exvi: "Cứ đến Ngày của Mẹ là tôi tặng hoa.", note: "Việc mình tự quyết và làm đều. Lệ do nơi khác quy định thì dùng ことになっている." },
    { group: "Lý do tặng quà", p: "～{代|か}わりに", form: "N の／V-る ＋ {代|か}わりに", vi: "Thay cho ~, thay vì ~", ex: "{品物|しなもの}の{代|か}わりに{商品券|しょうひんけん}を{贈|おく}る{人|ひと}もいる。", exvi: "Cũng có người tặng phiếu mua hàng thay cho đồ vật." },
    { group: "Nêu suy nghĩ", p: "～ば～ほど", form: "V-ば ＋ V-る ＋ ほど（Aければ ＋ Aい ＋ ほど）", vi: "Càng ~ càng ~", ex: "{考|かんが}えれば{考|かんが}えるほど、{何|なに}を{贈|おく}ればいいかわからなくなる。", exvi: "Càng nghĩ càng không biết nên tặng gì.", note: "Nhắc lại cùng một từ hai lần: {高|たか}ければ{高|たか}いほど." },
    { group: "Nêu suy nghĩ", p: "～とは{限|かぎ}らない", form: "{普通形|ふつうけい} ＋ とは{限|かぎ}らない", vi: "Không hẳn là ~, chưa chắc ~", ex: "{値段|ねだん}が{高|たか}いプレゼントが{喜|よろこ}ばれるとは{限|かぎ}らない。", exvi: "Quà đắt tiền chưa chắc đã được thích.", note: "Hay đi với いつも, {必|かなら}ずしも, みんなが." }
  ],
  exercises: [
    { title: "{短|みじか}い{文|ぶん}を{読|よ}んで", vi: "Bài tự soạn. Đọc đoạn ngắn trong ngoặc 「」 rồi xét câu sau mũi tên. Đúng chọn ○, sai chọn ×.", type: "tf", items: [
      ["「{先週|せんしゅう}、リンさんはわたしに{花束|はなたば}をくれました。」→ {花束|はなたば}をもらったのは「わたし」だ。", true, "くれる: người khác tặng mình, nên người nhận là わたし.", "“Tuần trước, Linh đã tặng tôi bó hoa.” → Người nhận bó hoa là “tôi”."],
      ["「{父|ちち}は{山田|やまだ}さんにネクタイをもらいました。」→ {父|ちち}が{山田|やまだ}さんにネクタイをあげた。", false, "もらう: chủ ngữ là người nhận. Anh/chị Yamada mới là người tặng.", "“Bố tôi được Yamada tặng cà vạt.” → Bố tôi đã tặng cà vạt cho Yamada."],
      ["「{日本|にほん}では、{世話|せわ}になった{人|ひと}に{夏|なつ}はお{中元|ちゅうげん}、{年|とし}の{終|お}わりはお{歳暮|せいぼ}を{贈|おく}る{習慣|しゅうかん}がある。」→ お{歳暮|せいぼ}は{夏|なつ}の{贈|おく}り{物|もの}だ。", false, "Quà mùa hè là お{中元|ちゅうげん}; お{歳暮|せいぼ} là quà cuối năm.", "“Ở Nhật có phong tục tặng ochugen vào mùa hè và oseibo vào cuối năm cho người đã giúp đỡ mình.” → Oseibo là quà mùa hè."],
      ["「{高|たか}い{物|もの}がいつも{喜|よろこ}ばれるとは{限|かぎ}らない。」→ {高|たか}い{物|もの}でも、{喜|よろこ}ばれないことがある。", true, "～とは{限|かぎ}らない: không phải lúc nào cũng vậy, có trường hợp ngược lại.", "“Đồ đắt tiền không phải lúc nào cũng được thích.” → Có khi đồ đắt tiền cũng không được thích."],
      ["「{姉|あね}に{荷物|にもつ}を{持|も}ってもらった。」→ {荷物|にもつ}を{持|も}ったのは{姉|あね}だ。", true, "V-てもらう: người đứng trước に là người làm giúp.", "“Tôi đã được chị gái xách đồ giúp.” → Người xách đồ là chị gái."],
      ["「{友|とも}だちの{誕生日|たんじょうび}には、カードを{書|か}くことにしている。」→ カードを{書|か}いたのは{一度|いちど}だけだ。", false, "ことにしている là thói quen tự đặt ra và làm đều, không phải chỉ một lần.", "“Tôi giữ lệ viết thiệp vào sinh nhật bạn.” → Người này chỉ viết thiệp một lần."]] },
    { title: "{文|ぶん}を{完成|かんせい}させる", vi: "Bài tự soạn. Hoàn thành câu, rồi mở đáp án gợi ý.", type: "open", items: [
      ["{誕生日|たんじょうび}に、{友|とも}だちがわたしに＿＿＿＿くれた。", "{誕生日|たんじょうび}に、{友|とも}だちがわたしに{手作|てづく}りのケーキをくれた。", "Vào sinh nhật, bạn tặng tôi bánh tự làm.", "Vào sinh nhật, bạn đã tặng tôi …."],
      ["{先生|せんせい}に＿＿＿＿いただきました。", "{先生|せんせい}に{本|ほん}をいただきました。", "Em được thầy tặng quyển sách.", "Em đã được thầy/cô tặng …."],
      ["{入学|にゅうがく}のお{祝|いわ}いに＿＿＿＿。", "{入学|にゅうがく}のお{祝|いわ}いに、{祖父|そふ}がかばんを{買|か}ってくれた。", "Mừng tôi nhập học, ông mua cặp cho tôi.", "Mừng nhập học, …."],
      ["{毎年|まいとし}、＿＿＿＿ことにしている。", "{毎年|まいとし}、{両親|りょうしん}の{結婚記念日|けっこんきねんび}に{花|はな}を{贈|おく}ることにしている。", "Năm nào tôi cũng tặng hoa vào ngày kỷ niệm cưới của bố mẹ.", "Năm nào tôi cũng giữ lệ …."],
      ["{手紙|てがみ}の{代|か}わりに＿＿＿＿。", "{手紙|てがみ}の{代|か}わりに、メールでお{礼|れい}を{言|い}った。", "Tôi cảm ơn bằng email thay cho thư.", "Thay cho thư, …."],
      ["プレゼントは、＿＿＿＿ば＿＿＿＿ほどいい。", "プレゼントは、{気持|きも}ちが{伝|つた}われば{伝|つた}わるほどいい。", "Quà thì càng truyền được tấm lòng càng tốt.", "Quà thì càng … càng tốt."],
      ["＿＿＿＿とは{限|かぎ}らない。", "{自分|じぶん}が{好|す}きな{物|もの}を{相手|あいて}も{好|す}きだとは{限|かぎ}らない。", "Thứ mình thích chưa chắc người kia cũng thích.", "… chưa chắc đã …."]] },
    { title: "あげる・くれる・もらうで{言|い}い{換|か}える", vi: "Bài tự soạn. Đổi câu theo từ trong ngoặc mà vẫn giữ nghĩa.", type: "open", items: [
      ["{友|とも}だちがわたしに{傘|かさ}をくれた。（もらう）", "わたしは{友|とも}だちに{傘|かさ}をもらった。", "Tôi đã được bạn tặng cái ô. (Người nhận lên làm chủ ngữ.)", "Bạn đã tặng tôi cái ô. (đổi sang もらう)"],
      ["{先生|せんせい}がわたしに{辞書|じしょ}をくださいました。（いただく）", "わたしは{先生|せんせい}に{辞書|じしょ}をいただきました。", "Em đã được thầy/cô tặng quyển từ điển. (Dạng lịch sự, người nhận làm chủ ngữ.)", "Thầy/cô đã tặng em quyển từ điển. (đổi sang いただく)"],
      ["わたしは{兄|あに}に{料理|りょうり}を{教|おし}えてもらった。（てくれる）", "{兄|あに}がわたしに{料理|りょうり}を{教|おし}えてくれた。", "Anh trai đã dạy tôi nấu ăn. (Người giúp lên làm chủ ngữ.)", "Tôi đã được anh trai dạy nấu ăn. (đổi sang てくれる)"]] },
    { title: "{話|はな}してみましょう", vi: "Bài tự soạn. Tự trả lời theo ý mình, rồi mở câu mẫu.", type: "open", items: [
      ["あなたの{国|くに}では、どんなときに{贈|おく}り{物|もの}をしますか。", "ベトナムでは、{誕生日|たんじょうび}や{結婚式|けっこんしき}に{贈|おく}り{物|もの}をします。11{月|がつ}20{日|はつか}の「{先生|せんせい}の{日|ひ}」には、{先生|せんせい}に{花|はな}をさしあげます。", "Ở Việt Nam người ta tặng quà vào sinh nhật, đám cưới. Ngày Nhà giáo 20/11 thì tặng hoa thầy cô.", "Ở nước bạn, người ta tặng quà vào những dịp nào?"],
      ["プレゼントを{選|えら}ぶとき、{何|なに}が{大切|たいせつ}だと{思|おも}いますか。", "{値段|ねだん}より{気持|きも}ちが{大切|たいせつ}だと{思|おも}います。{高|たか}い{物|もの}がいいとは{限|かぎ}りません。{相手|あいて}が{好|す}きな{物|もの}をよく{考|かんが}えて{選|えら}びます。", "Em nghĩ tấm lòng quan trọng hơn giá tiền. Đồ đắt chưa chắc đã tốt. Em nghĩ kỹ xem người kia thích gì rồi mới chọn.", "Khi chọn quà, bạn nghĩ điều gì quan trọng?"],
      ["{現金|げんきん}を{贈|おく}ることをどう{思|おも}いますか。", "{便利|べんり}だと{思|おも}います。{相手|あいて}が{好|す}きな{物|もの}を{買|か}えるからです。でも、{親|した}しい{友|とも}だちには、{現金|げんきん}の{代|か}わりに{手作|てづく}りの{物|もの}を{贈|おく}りたいです。", "Em thấy tiện, vì người nhận mua được thứ mình thích. Nhưng với bạn thân, em muốn tặng đồ tự làm thay cho tiền.", "Bạn nghĩ gì về việc tặng tiền mặt?"]] },
    { title: "{文集作|ぶんしゅうづく}り：{思|おも}い{出|で}のプレゼント", vi: "Trang bìa bài 4 có mục làm tập bài viết của lớp. Đề và bài mẫu ở đây là tự soạn: trả lời ba câu đầu, rồi ghép thành một đoạn.", type: "open", items: [
      ["①いつ、だれに、{何|なに}をもらいましたか。", "{高校|こうこう}を{卒業|そつぎょう}したとき、{祖母|そぼ}に{時計|とけい}をもらいました。", "Khi tốt nghiệp cấp ba, tôi được bà tặng đồng hồ.", "① Bạn đã được ai tặng gì, khi nào?"],
      ["②そのとき、どんな{気持|きも}ちでしたか。", "とても{驚|おどろ}きましたが、うれしかったです。", "Tôi rất ngạc nhiên nhưng vui.", "② Khi đó bạn cảm thấy thế nào?"],
      ["③{今|いま}、それをどうしていますか。", "{大切|たいせつ}な{試験|しけん}の{日|ひ}には、いつもその{時計|とけい}を{使|つか}うことにしています。", "Vào ngày thi quan trọng, lúc nào tôi cũng giữ lệ dùng chiếc đồng hồ đó.", "③ Bây giờ bạn dùng món đó thế nào?"],
      ["「{思|おも}い{出|で}のプレゼント」という{作文|さくぶん}を{書|か}いてください。", "{高校|こうこう}を{卒業|そつぎょう}したとき、お{祝|いわ}いに{祖母|そぼ}が{時計|とけい}をくれました。{高|たか}い{物|もの}ではありませんが、{祖母|そぼ}の{気持|きも}ちがうれしかったです。{大切|たいせつ}な{試験|しけん}の{日|ひ}には、その{時計|とけい}を{使|つか}うことにしています。{時計|とけい}を{見|み}れば{見|み}るほど、がんばろうと{思|おも}います。これがわたしの{一番|いちばん}の{思|おも}い{出|で}のプレゼントです。", "Khi tốt nghiệp cấp ba, bà đã tặng tôi chiếc đồng hồ để chúc mừng. Không phải đồ đắt tiền nhưng tôi vui vì tấm lòng của bà. Vào ngày thi quan trọng, tôi giữ lệ dùng chiếc đồng hồ đó. Càng nhìn đồng hồ, tôi càng muốn cố gắng. Đây là món quà kỷ niệm đáng nhớ nhất của tôi.", "Hãy viết bài văn “Món quà kỷ niệm”."]] }
  ]
};
