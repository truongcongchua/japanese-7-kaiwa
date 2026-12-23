N7.lessons["kaiwa-22"] = {
  goal: "Biết công nhận ý kiến của người khác rồi mới nêu ý mình, phản biện mà không làm mất lòng.",
  vocab: [
    // Trao đổi ý kiến
    ["{意見|いけん}を{出|だ}し{合|あ}う", "cùng đưa ra ý kiến"], ["{反論|はんろん}する", "phản biện"], ["{賛成|さんせい}する", "tán thành"], ["{受|う}け{入|い}れる", "tiếp nhận, chấp nhận"], ["まとめる", "tổng hợp, thống nhất"], ["{対立|たいりつ}する", "đối lập, bất đồng"], ["{相手|あいて}", "đối phương, người đối thoại"], ["{人間関係|にんげんかんけい}", "quan hệ giữa người với người"], ["{案|あん}", "phương án, ý tưởng"], ["{討論会|とうろんかい}", "buổi thảo luận, tranh luận"], ["{説得力|せっとくりょく}", "sức thuyết phục"], ["{立場|たちば}", "lập trường, vị trí"], ["{絶対|ぜったい}に", "tuyệt đối, nhất định"], ["{必要|ひつよう}な", "cần thiết"],
    // Giao lưu lớp
    ["{交流会|こうりゅうかい}", "buổi giao lưu"], ["グループ{対抗|たいこう}", "thi đấu giữa các nhóm"], ["ボーリング{大会|たいかい}", "giải bowling"], ["{卓球|たっきゅう}", "bóng bàn"], ["バーベキュー", "tiệc nướng ngoài trời"], ["{盛|も}り{上|あ}がる", "sôi nổi, vui hết mình"], ["のびのびする", "thoải mái, thư thái"], ["{室内|しつない}", "trong nhà"], ["{野外|やがい}", "ngoài trời"], ["{自然|しぜん}", "thiên nhiên"], ["{空気|くうき}を{吸|す}う", "hít thở không khí"], ["{前回|ぜんかい}", "lần trước"], ["サービス{期間|きかん}", "thời gian khuyến mãi"], ["{準備|じゅんび}", "việc chuẩn bị"], ["{気|き}になる", "lo, bận tâm"], ["{悲惨|ひさん}な", "thê thảm"], ["お{金|かね}がかかる", "tốn tiền"],
    // Nói dối
    ["うそをつく", "nói dối"], ["{傷|きず}つける", "làm tổn thương"], ["{信|しん}じる", "tin"], ["{正直|しょうじき}に", "một cách thành thật"],
    // Gia đình, công việc
    ["{結婚|けっこん}", "kết hôn"], ["{専業主婦|せんぎょうしゅふ}", "nội trợ toàn thời gian"], ["{仕事|しごと}を{続|つづ}ける", "tiếp tục công việc"], ["{女性|じょせい}", "phụ nữ"], ["{男性|だんせい}", "đàn ông"], ["{母親|ははおや}", "người mẹ"], ["{幸|しあわ}せ", "hạnh phúc"], ["{育|そだ}つ", "lớn lên"], ["{教育|きょういく}", "giáo dục"], ["{田舎|いなか}", "nông thôn, quê"], ["{都会|とかい}", "thành phố"], ["{健康|けんこう}", "sức khỏe"], ["{文化施設|ぶんかしせつ}", "cơ sở văn hóa (bảo tàng, nhà hát…)"], ["{人|ひと}によって{違|ちが}う", "tùy người mỗi khác"],
    // Thầy cô, hẹn hò, đồng phục
    ["{厳|きび}しい", "nghiêm khắc"], ["{優|やさ}しい", "hiền, dịu dàng"], ["{怒|おこ}る", "nổi giận, mắng"], ["やる{気|き}", "hứng thú, động lực"], ["デート{代|だい}", "tiền hẹn hò"], ["{払|はら}う", "trả tiền"], ["{割|わ}り{勘|かん}", "chia đều tiền"], ["{交代|こうたい}で", "thay phiên nhau"], ["{制服|せいふく}", "đồng phục"], ["{服装|ふくそう}", "trang phục"], ["おしゃれ", "ăn diện, chưng diện"], ["センス", "gu, khiếu thẩm mỹ"], ["{気|き}を{遣|つか}う", "để ý, bận tâm giữ ý"], ["{自由|じゆう}な", "tự do"]
  ],
  patterns: [
    { group: "Công nhận rồi phản biện (thân mật)", p: "それは／そりゃ、そうだけど、～", vi: "Thì đúng là vậy, nhưng ~", ex: "それはそうだけど、{準備|じゅんび}が{大変|たいへん}だよ。", exvi: "Thì đúng là vậy, nhưng chuẩn bị mệt lắm.", note: "そりゃ là cách nói nhanh của それは, chỉ dùng với bạn bè." },
    { group: "Công nhận rồi phản biện (thân mật)", p: "そうかもしれないけど、～", vi: "Có lẽ là vậy, nhưng ~", ex: "そうかもしれないけど、うそをついたほうがいいときもあると{思|おも}うな。", exvi: "Có lẽ là vậy, nhưng tớ nghĩ cũng có lúc nói dối thì hơn." },
    { group: "Công nhận rồi phản biện (thân mật)", p: "Aもいいけど、やっぱりBのほうが～", vi: "A cũng được, nhưng B vẫn ~ hơn", ex: "バーベキューもいいけど、やっぱりボーリングのほうが{楽|たの}しいよ。", exvi: "Tiệc nướng cũng được, nhưng bowling vẫn vui hơn." },
    { group: "Công nhận rồi phản biện (thân mật)", p: "なるほど～けど、～っていうこともあるよ。", form: "thể thường ＋ っていうこともある", vi: "Ra là vậy, ~ nhưng cũng có khi ~", ex: "なるほど、{制服|せいふく}は{便利|べんり}だけど、{自分|じぶん}で{服|ふく}を{選|えら}ぶとセンスがよくなるっていうこともあるよ。", exvi: "Ra là vậy, đồng phục thì tiện, nhưng tự chọn quần áo cũng có khi giúp gu tốt lên đấy." },
    { group: "Công nhận rồi phản biện (thân mật)", p: "{確|たし}かに～だけど、～とはかぎらないよ。", form: "thể thường ＋ とはかぎらない", vi: "Đúng là ~, nhưng chưa chắc đã ~", ex: "{確|たし}かに{都会|とかい}は{便利|べんり}だけど、{住|す}みやすいとはかぎらないよ。", exvi: "Đúng là thành phố tiện, nhưng chưa chắc đã dễ sống.", note: "Hay đi với いつも, みんな, {全部|ぜんぶ}." },
    { group: "Công nhận rồi phản biện (lịch sự)", p: "それは、そうですが、～", vi: "Đúng là vậy ạ, nhưng ~", ex: "それはそうですが、お{金|かね}がかかると{思|おも}います。", exvi: "Đúng là vậy ạ, nhưng tôi nghĩ sẽ tốn tiền." },
    { group: "Công nhận rồi phản biện (lịch sự)", p: "そうかもしれませんが、～", vi: "Có lẽ là vậy ạ, nhưng ~", ex: "そうかもしれませんが、{厳|きび}しいだけではよくないと{思|おも}います。", exvi: "Có lẽ là vậy ạ, nhưng tôi nghĩ chỉ nghiêm khắc thôi thì không tốt." },
    { group: "Công nhận rồi phản biện (lịch sự)", p: "Aもいいと{思|おも}いますが、やはりBのほうが～です。", vi: "Tôi thấy A cũng được, nhưng B vẫn ~ hơn ạ", ex: "{田舎|いなか}もいいと{思|おも}いますが、{子供|こども}の{教育|きょういく}には、やはり{都会|とかい}のほうがいいです。", exvi: "Tôi thấy nông thôn cũng tốt, nhưng với việc giáo dục con cái thì thành phố vẫn hơn ạ." },
    { group: "Công nhận rồi phản biện (lịch sự)", p: "なるほど～ですが、～ということもあります。", form: "thể thường ＋ ということもある", vi: "Ra là vậy, ~ nhưng cũng có khi ~ ạ", ex: "なるほど{田舎|いなか}は{空気|くうき}がきれいですが、{病院|びょういん}が{遠|とお}いということもあります。", exvi: "Ra là vậy, nông thôn không khí trong lành, nhưng cũng có khi bệnh viện ở xa ạ." },
    { group: "Công nhận rồi phản biện (lịch sự)", p: "{確|たし}かに～ですが、～とはかぎりません。", form: "thể thường, N ＋ とはかぎりません", vi: "Đúng là ~, nhưng chưa chắc đã ~ ạ", ex: "{確|たし}かにそういう{意見|いけん}もありますが、いつも{母親|ははおや}といることが{子供|こども}の{幸|しあわ}せとはかぎりません。", exvi: "Đúng là cũng có ý kiến như vậy, nhưng lúc nào cũng ở bên mẹ chưa chắc đã là hạnh phúc của con ạ." },
    { group: "Nêu ý kiến", p: "～ほうがいいと{思|おも}う／{思|おも}います", form: "V-る, V-た, V-ない ＋ ほうがいい", vi: "tôi nghĩ nên ~ thì hơn", ex: "{子供|こども}は{田舎|いなか}で{育|そだ}つほうがいいと{思|おも}います。", exvi: "Tôi nghĩ trẻ con lớn lên ở nông thôn thì hơn ạ.", note: "{思|おも}う với bạn bè, {思|おも}います khi thảo luận trong lớp." },
    { group: "Nêu ý kiến", p: "なぜなら、～からです。", form: "なぜなら ＋ thể thường ＋ からです", vi: "Bởi vì ~", ex: "なぜなら、{田舎|いなか}は{空気|くうき}がきれいで、{健康|けんこう}にいいからです。", exvi: "Bởi vì nông thôn không khí trong lành, tốt cho sức khỏe ạ.", note: "Hợp với thảo luận, phát biểu. Nói với bạn thì chỉ cần ～から." },
    { group: "Nêu ý kiến", p: "～し、～", form: "thể thường ＋ し", vi: "vì ~, lại còn ~", ex: "{安|やす}いし、{駅|えき}からも{近|ちか}いし、ボーリングにしよう。", exvi: "Vừa rẻ lại vừa gần ga, chọn bowling đi.", note: "Dùng để kể nhiều lý do." }
  ],
  model: {
    a: "ミン", b: "{田中|たなか}", scene: "Hai bạn bàn nội dung buổi giao lưu lớp: Minh muốn bowling, Tanaka muốn tiệc nướng. Thể thân mật.",
    flow: [
      { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
        ["A", "あのさ、{今度|こんど}の{交流会|こうりゅうかい}は、グループ{対抗|たいこう}のボーリング{大会|たいかい}がいいと{思|おも}うんだけど…。", "Này, buổi giao lưu tới, tớ nghĩ thi bowling giữa các nhóm thì hay…"],
        ["B", "[[それもいいけど]]、たまには{外|そと}でのびのびしたいなあ。{近|ちか}くの{川|かわ}でバーベキューっていう{案|あん}はどう？", "Thế cũng được, nhưng thỉnh thoảng tớ muốn ra ngoài cho thoải mái. Làm tiệc nướng ở con sông gần đây thì sao?"]] },
      { step: "{反論|はんろん}し{合|あ}う", vi: "Phản biện nhau", lines: [
        ["A", "バーベキューも[[いいけど]]、やっぱりボーリング{大会|たいかい}のほうが{盛|も}り{上|あ}がるよ。", "Tiệc nướng cũng được, nhưng thi bowling vẫn sôi nổi hơn."],
        ["B", "[[そうかもしれないけど]]、{前回|ぜんかい}も{卓球大会|たっきゅうたいかい}で{室内|しつない}だったし、{今度|こんど}は、{自然|しぜん}の{空気|くうき}を{吸|す}おうよ。バーベキューやゲームで{盛|も}り{上|あ}がるよ。", "Có lẽ vậy, nhưng lần trước thi bóng bàn cũng ở trong nhà rồi, lần này ra hít thở không khí thiên nhiên đi. Nướng thịt rồi chơi trò chơi là vui ngay."],
        ["A", "[[それはそうだけど]]、{今月|こんげつ}は、{駅前|えきまえ}のボーリング{場|じょう}が1ゲーム350{円|えん}で[[{安|やす}いんだよ]]。バーベキューは、{次|つぎ}にしようよ。", "Thì đúng là vậy, nhưng tháng này chỗ bowling trước ga có 350 yên một ván, rẻ lắm. Tiệc nướng để lần sau đi."],
        ["B", "んー、そうだねぇ…。でも、ボーリングはほかにもお{金|かね}がかかりそうだし、バーベキューのほうが[[{安|やす}いんじゃない]]？", "Ừm, cũng phải… Nhưng bowling có vẻ còn tốn khoản khác nữa, tiệc nướng rẻ hơn chứ nhỉ?"],
        ["A", "[[{確|たし}かにそうだけど]]、{外|そと}は{天気|てんき}が{気|き}になるよね。{雨|あめ}が{降|ふ}ったら{悲惨|ひさん}だよ。{準備|じゅんび}だって{大変|たいへん}だしさ。", "Đúng là thế, nhưng ở ngoài thì lo thời tiết. Mưa một cái là thê thảm. Chuẩn bị cũng mệt nữa."]] },
      { step: "{意見|いけん}をまとめる", vi: "Thống nhất ý kiến", lines: [
        ["B", "そうだね、{最近|さいきん}、{雨|あめ}が{多|おお}いしね。じゃ、[[{今度|こんど}はボーリングにしようか]]。", "Ừ nhỉ, dạo này hay mưa. Vậy lần này chọn bowling nhé."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "うん、そうしよう。", "Ừ, làm vậy đi."]] }
    ]
  },
  situations: [
    { t: "うそは　A：{時|とき}には{必要|ひつよう}　B：{絶対|ぜったい}よくない", vi: "Nói dối: A cho là có lúc cần, B cho là tuyệt đối không tốt", dialogue: {
      a: "ラン", b: "{田中|たなか}", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "あのさ、うそは{時|とき}には{必要|ひつよう}だと{思|おも}うんだけど…。", "Này, tớ nghĩ có lúc nói dối cũng cần…"],
          ["B", "えっ、うそは{絶対|ぜったい}によくないよ。", "Hả, nói dối là tuyệt đối không tốt đâu."]] },
        { step: "{反論|はんろん}し{合|あ}う", vi: "Phản biện nhau", lines: [
          ["A", "そうかもしれないけど、{本当|ほんとう}のことを{言|い}って、{人|ひと}を{傷|きず}つけるっていうこともあるよ。", "Có lẽ vậy, nhưng cũng có khi nói thật lại làm người ta tổn thương đấy."],
          ["B", "それはそうだけど、うそをつく{人|ひと}は{信|しん}じられないよ。", "Thì đúng là vậy, nhưng người nói dối thì không tin được."],
          ["A", "{確|たし}かにそうだけど、{悪|わる}いうそとはかぎらないよ。{例|たと}えば、「{料理|りょうり}、おいしいよ」って{言|い}うとか。", "Đúng là thế, nhưng chưa chắc đã là lời nói dối xấu. Ví dụ như nói “Món này ngon lắm”."],
          ["B", "ああ、なるほどね。", "À, ra là vậy."]] },
        { step: "{意見|いけん}をまとめる", vi: "Thống nhất ý kiến", lines: [
          ["B", "じゃ、{人|ひと}のためのうそは、いいことにしようか。", "Vậy coi như nói dối vì người khác thì được nhé."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、そうだね。", "Ừ, đúng vậy."]] }] } },
    { t: "{女性|じょせい}は　A：{結婚後|けっこんご}も{仕事|しごと}を{続|つづ}けたほうがいい　B：{専業主婦|せんぎょうしゅふ}になったほうがいい", vi: "Phụ nữ sau khi kết hôn: A cho là nên đi làm tiếp, B cho là nên ở nhà nội trợ", dialogue: {
      a: "ハー", b: "{山田|やまだ}", scene: "Buổi thảo luận của lớp. Thể lịch sự.",
      flow: [
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "{女性|じょせい}は{結婚後|けっこんご}も{仕事|しごと}を{続|つづ}けたほうがいいと{思|おも}います。なぜなら、{生活|せいかつ}にお{金|かね}がかかるからです。", "Tôi nghĩ phụ nữ sau khi kết hôn nên tiếp tục đi làm ạ. Bởi vì cuộc sống tốn kém."],
          ["B", "わたしは、{専業主婦|せんぎょうしゅふ}になったほうがいいと{思|おも}います。", "Tôi thì nghĩ nên ở nhà làm nội trợ ạ."]] },
        { step: "{反論|はんろん}し{合|あ}う", vi: "Phản biện nhau", lines: [
          ["B", "{子供|こども}は、いつもお{母|かあ}さんと{一緒|いっしょ}にいるほうが{幸|しあわ}せですから。", "Vì trẻ con được ở bên mẹ suốt thì hạnh phúc hơn ạ."],
          ["A", "{確|たし}かにそういう{意見|いけん}もありますが、それが{子供|こども}の{幸|しあわ}せとはかぎりません。", "Đúng là cũng có ý kiến như vậy, nhưng chưa chắc đó đã là hạnh phúc của con ạ."],
          ["B", "そうかもしれませんが、{仕事|しごと}と{家|いえ}のこと、{両方|りょうほう}は{大変|たいへん}です。", "Có lẽ là vậy ạ, nhưng vừa đi làm vừa lo việc nhà thì vất vả."],
          ["A", "それはそうですが、{家|いえ}のことは{男性|だんせい}もできます。", "Đúng là vậy ạ, nhưng việc nhà thì đàn ông cũng làm được."]] },
        { step: "{意見|いけん}をまとめる", vi: "Thống nhất ý kiến", lines: [
          ["B", "そうですね。{人|ひと}によって{違|ちが}いますから、{二人|ふたり}で{相談|そうだん}して{決|き}めるのがいいですね。", "Đúng vậy. Tùy người mỗi khác nên hai vợ chồng bàn nhau quyết định là tốt nhất ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "はい、わたしもそう{思|おも}います。", "Vâng, tôi cũng nghĩ vậy ạ."]] }] } },
    { t: "{先生|せんせい}は　A：{厳|きび}しいほうがいい　B：{厳|きび}しくないほうがいい", vi: "Thầy cô: A thích nghiêm khắc, B thích không nghiêm khắc", dialogue: {
      a: "リン", b: "{森|もり}", scene: "Buổi thảo luận của lớp. Thể lịch sự.",
      flow: [
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "{先生|せんせい}は{厳|きび}しいほうがいいと{思|おも}います。なぜなら、{学生|がくせい}がよく{勉強|べんきょう}するからです。", "Tôi nghĩ thầy cô nên nghiêm khắc ạ. Bởi vì học sinh sẽ chăm học."],
          ["B", "わたしは、{厳|きび}しくないほうがいいと{思|おも}います。", "Tôi thì nghĩ không nghiêm khắc thì hơn ạ."]] },
        { step: "{反論|はんろん}し{合|あ}う", vi: "Phản biện nhau", lines: [
          ["B", "{怒|おこ}られると、やる{気|き}がなくなりますから。", "Vì bị mắng thì mất hứng học ạ."],
          ["A", "そうかもしれませんが、{優|やさ}しいだけだと、{宿題|しゅくだい}をしない{人|ひと}もいます。", "Có lẽ là vậy ạ, nhưng nếu chỉ hiền thôi thì cũng có người không làm bài tập."],
          ["B", "{確|たし}かにそうですが、{厳|きび}しい{先生|せんせい}がいい{先生|せんせい}とはかぎりません。{質問|しつもん}しにくいということもあります。", "Đúng là vậy, nhưng thầy cô nghiêm khắc chưa chắc đã là thầy cô tốt ạ. Cũng có khi khó hỏi bài."],
          ["A", "なるほど。それは{困|こま}りますね。", "Ra là vậy. Thế thì gay nhỉ."]] },
        { step: "{意見|いけん}をまとめる", vi: "Thống nhất ý kiến", lines: [
          ["A", "じゃ、{厳|きび}しくて{優|やさ}しい{先生|せんせい}が{一番|いちばん}いいですね。", "Vậy thầy cô vừa nghiêm vừa hiền là tốt nhất ạ."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "はい、わたしもそう{思|おも}います。", "Vâng, tôi cũng nghĩ vậy ạ."]] }] } },
    { t: "デート{代|だい}は　A：{男性|だんせい}が{払|はら}うほうがいい　B：{割|わ}り{勘|かん}がいい", vi: "Tiền hẹn hò: A cho là con trai nên trả, B thích chia đều", dialogue: {
      a: "ラン", b: "リン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "あのさ、デート{代|だい}は{男性|だんせい}が{払|はら}うほうがいいと{思|おも}うんだけど…。", "Này, tớ nghĩ tiền hẹn hò con trai trả thì hơn…"],
          ["B", "そう？{割|わ}り{勘|かん}のほうがいいよ。", "Thế à? Chia đều thì hơn chứ."]] },
        { step: "{反論|はんろん}し{合|あ}う", vi: "Phản biện nhau", lines: [
          ["A", "{割|わ}り{勘|かん}もいいけど、やっぱり{払|はら}ってくれるほうがうれしいよ。", "Chia đều cũng được, nhưng được trả cho vẫn vui hơn."],
          ["B", "そりゃそうだけど、{学生|がくせい}はみんなお{金|かね}がないし。", "Thì đúng là vậy, nhưng sinh viên ai cũng ít tiền."],
          ["A", "{確|たし}かにそうだけど、{男性|だんせい}が{払|はら}いたいっていうこともあるよ。", "Đúng là thế, nhưng cũng có khi con trai muốn trả mà."],
          ["B", "そうかもしれないけど、いつもだと{気|き}を{遣|つか}うよ。", "Có lẽ vậy, nhưng lúc nào cũng thế thì mình ngại lắm."]] },
        { step: "{意見|いけん}をまとめる", vi: "Thống nhất ý kiến", lines: [
          ["A", "そうだね。じゃ、{交代|こうたい}で{払|はら}うのが{一番|いちばん}いいね。", "Ừ nhỉ. Vậy thay phiên nhau trả là hay nhất."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "うん、そうだね。", "Ừ, đúng vậy."]] }] } },
    { t: "{学校|がっこう}の{制服|せいふく}は　A：あったほうがいい　B：ないほうがいい", vi: "Đồng phục trường: A cho là nên có, B cho là không nên có", dialogue: {
      a: "ミン", b: "{田中|たなか}", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{意見|いけん}を{言|い}う", vi: "Nêu ý kiến", lines: [
          ["A", "あのさ、{学校|がっこう}の{制服|せいふく}はあったほうがいいと{思|おも}うんだけど…。", "Này, tớ nghĩ trường nên có đồng phục…"],
          ["B", "そう？ないほうがいいよ。{自由|じゆう}に{服|ふく}を{選|えら}びたいし。", "Thế à? Không có thì hơn chứ. Tớ muốn tự do chọn quần áo."]] },
        { step: "{反論|はんろん}し{合|あ}う", vi: "Phản biện nhau", lines: [
          ["A", "それはそうだけど、{毎朝|まいあさ}、{服|ふく}を{選|えら}ぶのは{大変|たいへん}だよ。", "Thì đúng là vậy, nhưng sáng nào cũng chọn quần áo thì mệt lắm."],
          ["B", "なるほどね。でも、{自分|じぶん}で{選|えら}ぶとセンスがよくなるっていうこともあるよ。", "Ra là vậy. Nhưng tự chọn cũng có khi giúp gu tốt lên đấy."],
          ["A", "そうかもしれないけど、{服|ふく}はお{金|かね}がかかるよ。", "Có lẽ vậy, nhưng quần áo tốn tiền lắm."],
          ["B", "{確|たし}かにそうだけど、{制服|せいふく}も{安|やす}いとはかぎらないよ。", "Đúng là thế, nhưng đồng phục cũng chưa chắc đã rẻ."]] },
        { step: "{意見|いけん}をまとめる", vi: "Thống nhất ý kiến", lines: [
          ["A", "そうか。じゃ、{着|き}たい{人|ひと}だけ{着|き}るのがいいね。", "Vậy à. Thế thì ai muốn mặc thì mặc là hay nhất."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "うん、それがいいね。", "Ừ, thế là hay đấy."]] }] } }
  ]
};
