N7.lessons["topic-3"] = {
  goal: "Đọc hiểu bài về lễ hội Gion ở Kyoto và giới thiệu được một lễ hội của nước mình.",
  // Từ thứ 3 = true: từ có dấu * trong sách (hay dùng, cần nhớ)
  vocab: [
    // Bảng ことば, trang in 44–45
    ["{祇園祭|ぎおんまつり}", "lễ hội Gion (Kyoto)"], ["{都|みやこ}", "kinh đô"], ["{中心|ちゅうしん}", "trung tâm", true],
    ["{伝統|でんとう}", "truyền thống", true], ["{伝統的|でんとうてき}（な）", "mang tính truyền thống"], ["{数多|かずおお}く", "rất nhiều"], ["{今日|こんにち}", "ngày nay (đọc là こんにち, không phải きょう)"],
    ["{伝|つた}える", "truyền lại, truyền đạt", true], ["{現代|げんだい}", "hiện đại, thời nay"], ["ふるさと", "quê hương, cội nguồn"],
    ["{八坂神社|やさかじんじゃ}", "đền Yasaka"], ["{代表|だいひょう}する", "đại diện, tiêu biểu cho", true], ["{伝染病|でんせんびょう}", "bệnh truyền nhiễm"],
    ["{流行|りゅうこう}する", "lan rộng, thịnh hành", true], ["{当時|とうじ}", "hồi đó, thời đó"], ["はやる", "lan ra (bệnh), thịnh hành (mốt)"],
    ["{神|かみ}", "thần", true], ["{苦|くる}しめる", "làm khổ, hành hạ"], ["また", "ngoài ra, hơn nữa", true],
    ["{政治|せいじ}", "chính trị", true], ["{権力|けんりょく}", "quyền lực"], ["あらそい", "sự tranh giành, xung đột"],
    ["{戦争|せんそう}", "chiến tranh", true], ["{負|ま}ける", "thua", true], ["たましい", "linh hồn"],
    ["{原因|げんいん}", "nguyên nhân", true], ["{不安|ふあん}", "bất an, lo lắng", true], ["{一般的|いっぱんてき}に", "nói chung, thông thường", true],
    ["{行|おこな}う", "tổ chức, tiến hành", true], ["{収穫|しゅうかく}", "thu hoạch"], ["いのる", "cầu nguyện"],
    ["{感謝|かんしゃ}する", "biết ơn, cảm tạ"], ["よろこび", "niềm vui"], ["{農村|のうそん}", "làng nông nghiệp"], ["{漁村|ぎょそん}", "làng chài"],
    ["{最大|さいだい}", "lớn nhất"], ["{都会|とかい}", "đô thị, thành phố lớn", true], ["おそれ", "nỗi sợ"],
    ["{山車|だし}", "xe kiệu diễu hành"], ["{屋台|やたい}", "bệ có mái trên xe rước; quán hàng rong"], ["シンボル", "biểu tượng", true],
    ["かざる", "trang trí, bày"], ["{大|おお}ぜい", "đông người", true], ["ひく", "kéo", true],
    ["{道具|どうぐ}", "dụng cụ", true], ["{肩|かた}", "vai", true], ["のせる", "đặt lên, chất lên", true],
    ["{規模|きぼ}", "quy mô"], ["ずっと", "hơn hẳn (khi so sánh)", true], ["{祇園|ぎおん}ばやし", "nhạc của lễ hội Gion"],
    ["{独特|どくとく}（な）", "độc đáo, riêng có", true], ["ふえ", "sáo"], ["かね", "chuông, chiêng"], ["たいこ", "trống"],
    ["{場面|ばめん}", "cảnh, tình huống", true], ["リズム", "nhịp điệu"], ["メロディー", "giai điệu"],
    ["{演奏|えんそう}する", "biểu diễn (nhạc cụ)"], ["{各地|かくち}", "các nơi"], ["{影響|えいきょう}", "ảnh hưởng", true], ["{与|あた}える", "đem lại, gây ra (ảnh hưởng)", true],
    // Thứ có ở lễ hội, ý nghĩa lễ hội (はじめに)
    ["おみこし", "kiệu thần khiêng trên vai"], ["{出店|でみせ}", "quầy hàng ở lễ hội"], ["{行列|ぎょうれつ}", "đoàn diễu hành, hàng người"], ["{仮装|かそう}", "hóa trang"],
    ["{宗教的|しゅうきょうてき}（な）", "mang tính tôn giáo"], ["{祝|いわ}う", "chúc mừng, ăn mừng"], ["{記念|きねん}する", "kỷ niệm"], ["{踊|おど}り", "điệu múa"],
    // Tài liệu về các lễ hội (資料)
    ["{起源|きげん}", "nguồn gốc"], ["{時期|じき}", "thời gian, thời kỳ"], ["{特徴|とくちょう}", "đặc điểm"], ["{田植|たう}え", "cấy lúa"], ["{鈴|すず}", "chuông nhỏ, lục lạc"],
    ["{人形|にんぎょう}", "búp bê, hình nhân"], ["{流|なが}す", "thả trôi"], ["お{城|しろ}", "lâu đài, thành"], ["{龍踊|りゅうおど}り", "múa rồng"],
    // Phát biểu
    ["{紹介|しょうかい}する", "giới thiệu"], ["{資料|しりょう}", "tài liệu"], ["{準備|じゅんび}", "chuẩn bị"], ["{調|しら}べる", "tìm hiểu, tra cứu"], ["{発表|はっぴょう}する", "phát biểu, thuyết trình"]
  ],
  patterns: [
    { group: "Ngữ pháp trong bài", p: "～として", form: "N ＋ として", vi: "Với tư cách là ~, như là ~", ex: "フランスのボルドーはワインの{産地|さんち}として{有名|ゆうめい}だ。", exvi: "Bordeaux của Pháp nổi tiếng là vùng sản xuất rượu vang.", note: "Chỉ tư cách, vai trò, lập trường. Muốn đối chiếu thì dùng としては: {歌手|かしゅ}としてはいい." },
    { group: "Ngữ pháp trong bài", p: "～のは～からだ", form: "{普通形|ふつうけい}（N・Na → な）＋ のは ＋ {普通形|ふつうけい} ＋ からだ", vi: "Sở dĩ ~ là vì ~", ex: "{力|ちから}が{出|で}ないのは、{朝|あさ}ご{飯|はん}を{食|た}べなかったからだ。", exvi: "Sở dĩ không có sức là vì đã không ăn sáng.", note: "Kết quả đứng trước, lý do đứng sau và được nhấn mạnh. Không thay からだ bằng のでだ." },
    { group: "Ngữ pháp trong bài", p: "～ように〈{目的|もくてき}〉", form: "V-る／V-ない ＋ ように", vi: "Để (được, không bị) ~", ex: "{忘|わす}れないようにメモをしておきましょう。", exvi: "Hãy ghi lại để khỏi quên.", note: "Trước ように là việc không điều khiển được bằng ý chí: thể khả năng, {見|み}える, わかる, なくなる, hoặc V-ない. Việc mình chủ động làm thì dùng ために (bài 5)." },
    { group: "Ngữ pháp trong bài", p: "～という{点|てん}で", form: "N／{普通形|ふつうけい} ＋ という{点|てん}で", vi: "Xét về điểm ~, ở chỗ ~", ex: "{漢字|かんじ}は{音|おん}も{意味|いみ}も{両方|りょうほう}{表|あらわ}すことができるという{点|てん}で{便利|べんり}な{文字|もじ}である。", exvi: "Chữ Hán là loại chữ tiện lợi ở chỗ thể hiện được cả âm lẫn nghĩa.", note: "Dùng khi đánh giá, so sánh theo một mặt cụ thể." },
    { group: "Ngữ pháp trong bài", p: "～によって", form: "N ＋ によって", vi: "Tùy theo ~ (mà khác nhau)", ex: "{同|おな}じ{料理|りょうり}でも{作|つく}る{人|ひと}によって{味|あじ}が{違|ちが}う。", exvi: "Cùng một món nhưng tùy người nấu mà vị khác nhau.", note: "Vế sau thường là {違|ちが}う, {変|か}わる, いろいろだ. Trong bài còn có によって ở câu bị động, nghĩa là “bởi”: {都会|とかい}の{人々|ひとびと}によって{始|はじ}められた." },
    { group: "Ngữ pháp trong bài", p: "～と{言|い}われている", form: "{普通形|ふつうけい} ＋ と{言|い}われている（N・Na → だ）", vi: "Người ta nói rằng ~, được cho là ~", ex: "ここには{千年前|せんねんまえ}、{村|むら}があったと{言|い}われている。", exvi: "Người ta nói rằng nghìn năm trước ở đây từng có một ngôi làng.", note: "Dùng cho điều nhiều người tin, không nêu ai nói. Rất hợp khi kể nguồn gốc lễ hội." }
  ],
  exercises: [
    { title: "「{祇園祭|ぎおんまつり}」", vi: "Bài đọc trang 38–39 trong sách. Chỗ gạch chân là ngữ pháp của bài. Muốn tự dịch thì tắt nút Nghĩa Việt ở đầu trang.", type: "read", items: [
      ["{京都|きょうと}は{日本|にほん}の{都|みやこ}[[として]]、{長|なが}いあいだ{歴史|れきし}の{中心|ちゅうしん}でした。{日本|にほん}の{伝統|でんとう}のよいものや{美|うつく}しいものを{数多|かずおお}く{今日|こんにち}に{伝|つた}えています。{現代|げんだい}の{日本人|にほんじん}にとっては{文化|ぶんか}のふるさとと{言|い}えるでしょう。", "Với tư cách là kinh đô của Nhật Bản, Kyoto trong thời gian dài là trung tâm của lịch sử. Nơi đây truyền lại đến ngày nay rất nhiều điều tốt đẹp của truyền thống Nhật. Với người Nhật hiện đại, có thể nói đây là cội nguồn văn hóa."],
      ["{京都|きょうと}には{昔|むかし}から{伝|つた}えられてきた{伝統的|でんとうてき}な{祭|まつ}りがたくさんあります。そのなかでも{八坂神社|やさかじんじゃ}の「{祇園祭|ぎおんまつり}」は{京都|きょうと}を{代表|だいひょう}する{祭|まつ}りです。", "Kyoto có nhiều lễ hội truyền thống được truyền lại từ xưa. Trong đó, lễ hội Gion của đền Yasaka là lễ hội tiêu biểu cho Kyoto."],
      ["{祇園祭|ぎおんまつり}は、869{年|ねん}に{始|はじ}まりましたが、この{年|とし}は{京都|きょうと}に{住|す}む{人々|ひとびと}にとってたいへんな{年|とし}でした。{夏|なつ}に{伝染病|でんせんびょう}が{流行|りゅうこう}し、たくさんの{人々|ひとびと}が{死|し}んだのです。{当時|とうじ}の{人々|ひとびと}は、{伝染病|でんせんびょう}がはやる[[のは]]、{病気|びょうき}で{死|し}んだ{人|ひと}や{動物|どうぶつ}が{悪|わる}い{神|かみ}になって{人々|ひとびと}を{苦|くる}しめる[[からだ]]と{考|かんが}えていました。また、{京都|きょうと}は{政治|せいじ}の{中心地|ちゅうしんち}であり、いつも{権力|けんりょく}のあらそいがありました。{権力|けんりょく}のあらそいや{戦争|せんそう}に{負|ま}けて{死|し}んだ{人|ひと}のたましいも、{生|い}きている{人々|ひとびと}に{悪|わる}いことをすると{思|おも}われ、{体|からだ}や{心|こころ}の{病気|びょうき}の{原因|げんいん}と{考|かんが}えられたのです。このような{社会不安|しゃかいふあん}がなくなる[[ように]]、{八坂神社|やさかじんじゃ}の{祇園祭|ぎおんまつり}が{始|はじ}められました。", "Lễ hội Gion bắt đầu từ năm 869, một năm rất khó khăn với người dân Kyoto. Mùa hè, bệnh truyền nhiễm lan ra và rất nhiều người chết. Người thời đó nghĩ rằng sở dĩ bệnh lan ra là vì người và động vật chết vì bệnh hóa thành thần xấu, làm khổ mọi người. Ngoài ra, Kyoto là trung tâm chính trị nên luôn có tranh giành quyền lực. Linh hồn của người thua và chết trong các cuộc tranh giành, chiến tranh cũng bị cho là làm hại người sống, là nguyên nhân gây bệnh cho cơ thể và tâm hồn. Lễ hội Gion của đền Yasaka được khởi xướng để những bất an xã hội ấy mất đi."],
      ["{一般的|いっぱんてき}に、{神社|じんじゃ}で{行|おこな}われる{春|はる}や{秋|あき}の{祭|まつ}りは、{米|こめ}や{魚|さかな}などの{収穫|しゅうかく}をいのったり、{感謝|かんしゃ}したりする「よろこび」の{祭|まつ}りです。このような{祭|まつ}りは{農村|のうそん}や{漁村|ぎょそん}で{始|はじ}められました。しかし、{祇園祭|ぎおんまつり}は{京都|きょうと}という、{当時|とうじ}{日本最大|にほんさいだい}の{都会|とかい}の{人々|ひとびと}によって{始|はじ}められた{夏|なつ}の{祭|まつ}りです。この{祭|まつ}りは「よろこび」の{祭|まつ}りではなく、「おそれ」から{生|う}まれた{祭|まつ}りです。", "Nói chung, các lễ hội mùa xuân và mùa thu ở đền thần là lễ hội của “niềm vui”, cầu mong hoặc tạ ơn vì thu hoạch được gạo, cá. Những lễ hội này bắt đầu từ làng nông nghiệp và làng chài. Nhưng lễ hội Gion là lễ hội mùa hè do người dân Kyoto, đô thị lớn nhất Nhật Bản thời đó, khởi xướng. Đây không phải lễ hội của “niềm vui” mà là lễ hội sinh ra từ “nỗi sợ”."],
      ["{祇園祭|ぎおんまつり}は{形|かたち}[[という{点|てん}で]]も{新|あたら}しい{祭|まつ}りでした。{第一|だいいち}に、{山車|だし}という{車|くるま}のついた{屋台|やたい}を{作|つく}り、{神|かみ}さまのシンボルをかざり、{人|ひと}も{大|おお}ぜいのってひいたことです。それまでの{祭|まつ}りでは、{人|ひと}が{祭|まつ}りの{道具|どうぐ}を{手|て}に{持|も}ったり{肩|かた}にのせたりして{歩|ある}いていました。それで、{祭|まつ}りの{規模|きぼ}がずっと{大|おお}きくなりました。{第二|だいに}に、「{祇園|ぎおん}ばやし」という{独特|どくとく}な{音楽|おんがく}を{使|つか}ったことです。ふえやかね、たいこを{使|つか}い、{場面|ばめん}[[によって]]ちがうリズムやメロディーを{演奏|えんそう}しました。", "Lễ hội Gion cũng mới mẻ xét về hình thức. Thứ nhất, người ta làm xe kiệu có bánh gọi là dashi, trang trí biểu tượng của thần, đông người ngồi lên và kéo đi. Ở các lễ hội trước đó, người ta đi bộ, cầm đồ lễ trên tay hoặc vác trên vai. Nhờ vậy quy mô lễ hội lớn hơn hẳn. Thứ hai, người ta dùng loại nhạc riêng gọi là Gion-bayashi, với sáo, chuông, trống, và chơi nhịp điệu, giai điệu khác nhau tùy từng cảnh."],
      ["{京都|きょうと}の{人々|ひとびと}は、{不安|ふあん}な{気持|きも}ちを、{美|うつく}しくすばらしい{祭|まつ}りの{形|かたち}にしました。{八坂神社|やさかじんじゃ}の{祇園祭|ぎおんまつり}は「おそれ」から{生|う}まれた{夏祭|なつまつ}りの{始|はじ}まりだ[[と{言|い}われています]]。そして{祇園祭|ぎおんまつり}の{形|かたち}は{日本各地|にほんかくち}の{祭|まつ}りに{大|おお}きな{影響|えいきょう}を{与|あた}えました。", "Người dân Kyoto đã biến nỗi bất an thành một lễ hội đẹp và tuyệt vời. Người ta nói lễ hội Gion của đền Yasaka là khởi đầu của các lễ hội mùa hè sinh ra từ “nỗi sợ”. Và hình thức của lễ hội Gion đã ảnh hưởng lớn đến lễ hội khắp nơi ở Nhật."]] },
    { title: "「{祇園祭|ぎおんまつり}」を{読|よ}んで (1)", vi: "Dựa vào bài đọc ở trên. Đúng chọn ○, sai chọn ×.", type: "tf", items: [
      ["{祇園祭|ぎおんまつり}は、{京都|きょうと}の{伝統的|でんとうてき}な{祭|まつ}りだ。", true, "Bài gọi đây là lễ hội tiêu biểu trong số các lễ hội truyền thống của Kyoto."],
      ["869{年|ねん}に{祭|まつ}りで{使|つか}われた{動物|どうぶつ}が{伝染病|でんせんびょう}になった。", false, "Năm 869 dịch bệnh lan ra và nhiều người chết. Bài không nói đến động vật dùng trong lễ hội."],
      ["{病気|びょうき}で{死|し}んだ{人|ひと}や、あらそいに{負|ま}けて{死|し}んだ{人|ひと}が{悪|わる}いことをすると{人々|ひとびと}は{考|かんが}えていた。", true, "Người chết vì bệnh hóa thành thần xấu, linh hồn người thua trận cũng làm hại người sống."],
      ["{京都|きょうと}の{人々|ひとびと}は、{戦争|せんそう}をやめるために{祭|まつ}りを{行|おこな}った。", false, "Mục đích là để hết nỗi bất an trong xã hội: {社会不安|しゃかいふあん}がなくなるように."],
      ["{夏|なつ}の{祭|まつ}りは{一般的|いっぱんてき}に「よろこび」の{祭|まつ}りだった。", false, "Lễ hội mùa xuân và mùa thu mới là lễ hội của niềm vui. Lễ hội Gion mùa hè sinh ra từ nỗi sợ (おそれ)."],
      ["{山車|だし}はそれまでの{祭|まつ}りには{使|つか}われなかった。", true, "Trước đó người ta cầm đồ lễ trên tay hoặc vác trên vai. Xe kiệu là điểm mới."],
      ["{今|いま}の{日本全国|にほんぜんこく}のいろいろな{祭|まつ}りには、{祇園祭|ぎおんまつり}と{似|に}ているところがある。", true, "Hình thức của lễ hội Gion ảnh hưởng lớn đến lễ hội các nơi."],
      ["{日本各地|にほんかくち}の{農村|のうそん}や{漁村|ぎょそん}の{祭|まつ}りから、{祇園祭|ぎおんまつり}の{形|かたち}がつくられた。", false, "Ngược lại: lễ hội Gion ảnh hưởng đến các nơi, và do người ở đô thị khởi xướng."]] },
    { title: "「{祇園祭|ぎおんまつり}」を{読|よ}んで (2)", vi: "Tự trả lời, rồi mở đáp án gợi ý.", type: "open", items: [
      ["{祇園祭|ぎおんまつり}が{始|はじ}まったころ、{伝染病|でんせんびょう}がはやる{原因|げんいん}は{何|なん}だと{考|かんが}えられていましたか。", "{病気|びょうき}で{死|し}んだ{人|ひと}や{動物|どうぶつ}が{悪|わる}い{神|かみ}になって、{人々|ひとびと}を{苦|くる}しめるからだと{考|かんが}えられていました。", "Người ta cho rằng người và động vật chết vì bệnh hóa thành thần xấu, làm khổ mọi người."],
      ["{日本|にほん}の{祭|まつ}りを{大|おお}きく{二|ふた}つに{分|わ}けるとどのようになりますか。", "{一|ひと}つは、{春|はる}や{秋|あき}に{収穫|しゅうかく}をいのったり{感謝|かんしゃ}したりする「よろこび」の{祭|まつ}りです。もう{一|ひと}つは、{祇園祭|ぎおんまつり}のように「おそれ」から{生|う}まれた{夏|なつ}の{祭|まつ}りです。", "Một là lễ hội niềm vui vào xuân và thu, cầu mùa và tạ ơn. Hai là lễ hội mùa hè sinh ra từ nỗi sợ như lễ hội Gion."],
      ["{祇園祭|ぎおんまつり}から{始|はじ}まった{祭|まつ}りの{新|あたら}しい{形|かたち}を{二|ふた}つ{書|か}いてください。", "①{山車|だし}を{作|つく}って、{人|ひと}も{大|おお}ぜいのってひいたこと。②「{祇園|ぎおん}ばやし」という{独特|どくとく}な{音楽|おんがく}を{使|つか}ったこと。", "Làm xe kiệu cho đông người lên và kéo đi; dùng loại nhạc riêng gọi là Gion-bayashi."]] },
    { title: "{文|ぶん}を{完成|かんせい}させる", vi: "Hoàn thành câu trong phần ひょうげん, rồi mở đáp án gợi ý.", type: "open", items: [
      ["{中田|なかた}さんは＿＿＿＿としてはすばらしいが、{父親|ちちおや}としては{問題|もんだい}がある。", "{中田|なかた}さんは{医者|いしゃ}としてはすばらしいが、{父親|ちちおや}としては{問題|もんだい}がある。", "Anh Nakata là một bác sĩ tuyệt vời, nhưng làm cha thì có vấn đề."],
      ["このアパートが{安|やす}いのは＿＿＿＿からだ。", "このアパートが{安|やす}いのは、{駅|えき}から{遠|とお}いからだ。", "Căn hộ này rẻ là vì xa ga."],
      ["＿＿＿＿のは＿＿＿＿からだ。（～のは～からだ）", "{日本語|にほんご}を{勉強|べんきょう}しているのは、{日本|にほん}で{働|はたら}きたいからだ。", "Tôi học tiếng Nhật là vì muốn làm việc ở Nhật."],
      ["あとで{困|こま}らないように、{今|いま}＿＿＿＿。", "あとで{困|こま}らないように、{今|いま}よく{調|しら}べておきます。", "Để sau này khỏi gặp khó, bây giờ tôi sẽ tìm hiểu kỹ."],
      ["＿＿＿＿ように＿＿＿＿。（～ように〈{目的|もくてき}〉）", "{朝|あさ}{早|はや}く{起|お}きられるように、{早|はや}く{寝|ね}ます。", "Tôi đi ngủ sớm để sáng có thể dậy sớm."],
      ["{人|ひと}によって＿＿＿＿はいろいろだ。", "{人|ひと}によって{考|かんが}え{方|かた}はいろいろだ。", "Tùy người mà cách nghĩ khác nhau."],
      ["＿＿＿＿と{言|い}われている。（～と{言|い}われている）", "お{茶|ちゃ}は{体|からだ}にいいと{言|い}われている。", "Người ta nói rằng trà tốt cho sức khỏe."]] },
    { title: "{資料|しりょう}：{日本|にほん}の{祭|まつ}り", vi: "Xem bốn lễ hội ở trang 48 trong sách, tự nói rồi mở câu mẫu.", type: "open", items: [
      ["チャグチャグ{馬|うま}コはどんな{祭|まつ}りですか。", "{岩手県|いわてけん}の{祭|まつ}りで、6{月|がつ}15{日|にち}に{行|おこな}われます。{田植|たう}えの{前|まえ}に、{馬|うま}が{元気|げんき}で{働|はたら}くようにいのる{祭|まつ}りです。{馬|うま}を{鈴|すず}などでかざって、{子|こ}どもをのせて{歩|ある}きます。", "Lễ hội ở tỉnh Iwate, ngày 15/6. Trước vụ cấy, người ta cầu cho ngựa khỏe để làm việc. Ngựa được trang trí chuông, chở trẻ em đi."],
      ["おくんちはどんな{祭|まつ}りですか。", "{長崎県|ながさきけん}の{祭|まつ}りで、{秋|あき}の{収穫|しゅうかく}を{祝|いわ}います。1643{年|ねん}に{始|はじ}まりました。10メートルの{龍|りゅう}を{使|つか}う{龍踊|りゅうおど}りが{有名|ゆうめい}です。", "Lễ hội ở tỉnh Nagasaki, mừng vụ thu hoạch mùa thu, có từ năm 1643. Nổi tiếng với màn múa rồng dài 10 mét."],
      ["ねぶたはどんな{祭|まつ}りですか。", "{悪|わる}いことを{人形|にんぎょう}といっしょに{川|かわ}や{海|うみ}へ{流|なが}す{祭|まつ}りです。{青森県|あおもりけん}のねぶたが{有名|ゆうめい}です。400{年|ねん}ぐらい{前|まえ}に{始|はじ}まったと{言|い}われています。", "Lễ hội thả điều xấu trôi theo hình nhân ra sông, biển. Nebuta ở Aomori là nổi tiếng. Người ta nói lễ hội có từ khoảng 400 năm trước."],
      ["{阿波踊|あわおど}りはどんな{祭|まつ}りですか。", "{徳島県|とくしまけん}の{祭|まつ}りで、8{月|がつ}に{行|おこな}われます。1587{年|ねん}に、お{城|しろ}ができたお{祝|いわ}いに{踊|おど}ったのが{始|はじ}まりです。{音楽|おんがく}にあわせて{踊|おど}ります。", "Lễ hội ở tỉnh Tokushima, vào tháng 8. Bắt đầu từ việc nhảy múa mừng xây xong thành năm 1587. Mọi người múa theo nhạc."]] },
    { title: "{話|はな}してみましょう・{発表|はっぴょう}", vi: "Câu hỏi ở trang 37 và phần phát biểu ở trang 49–50. Câu trả lời mẫu do web tự soạn, lấy Tết Trung thu làm ví dụ.", type: "open", items: [
      ["あなたが{住|す}んでいた{所|ところ}には、どんなお{祭|まつ}りがありましたか。いつありますか。", "ベトナムの「{中秋節|ちゅうしゅうせつ}」です。{毎年|まいとし}、{秋|あき}に{行|おこな}われます。{子|こ}どもの{祭|まつ}りとして{有名|ゆうめい}です。", "Tết Trung thu của Việt Nam, tổ chức vào mùa thu hằng năm, nổi tiếng là lễ hội của trẻ em."],
      ["{特別|とくべつ}な{服|ふく}や{料理|りょうり}、{音楽|おんがく}がありますか。", "「{月餅|げっぺい}」というおかしを{食|た}べます。{家|いえ}によって{好|す}きな{味|あじ}が{違|ちが}います。たいこの{音楽|おんがく}もあります。", "Có bánh trung thu, tùy nhà mà thích vị khác nhau. Có cả tiếng trống."],
      ["どんなことをしますか。", "{子|こ}どもたちはきれいな{明|あ}かりを{持|も}って{歩|ある}きます。{獅子舞|ししまい}も{見|み}ます。", "Trẻ em cầm đèn đẹp đi rước, và xem múa lân."],
      ["あなたの{国|くに}のお{祭|まつ}りを{紹介|しょうかい}してください。（{発表|はっぴょう}）", "わたしはベトナムの{中秋節|ちゅうしゅうせつ}を{紹介|しょうかい}します。この{祭|まつ}りは{昔|むかし}、{秋|あき}の{収穫|しゅうかく}に{感謝|かんしゃ}する{祭|まつ}りだったと{言|い}われています。{今|いま}は{子|こ}どもの{祭|まつ}りとして{人気|にんき}があります。わたしがこの{祭|まつ}りを{好|す}きなのは、{家族|かぞく}がみんな{集|あつ}まるからです。これで{発表|はっぴょう}を{終|お}わります。", "Em xin giới thiệu Tết Trung thu. Người ta nói xưa kia đây là lễ tạ ơn mùa màng, nay được yêu thích như lễ hội của trẻ em. Em thích lễ này vì cả nhà cùng quây quần."]] }
  ]
};
