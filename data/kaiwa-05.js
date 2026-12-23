N7.lessons["kaiwa-5"] = {
  goal: "Biết nghe bạn kể chuyện buồn, hiểu cảm xúc của bạn, rồi an ủi và động viên.",
  vocab: [
    // An ủi, cảm xúc
    ["{慰|なぐさ}める", "an ủi"], ["{励|はげ}ます", "động viên"], ["{気持|きも}ち", "cảm xúc"], ["{元気|げんき}がない", "ủ rũ, không vui"], ["{落|お}ち{込|こ}む", "suy sụp, buồn"], ["がっかりする", "thất vọng"], ["くよくよする", "buồn phiền mãi"], ["{緊張|きんちょう}する", "căng thẳng, hồi hộp"], ["{嫌|いや}になる", "chán nản"], ["{気|き}にする", "bận tâm"], ["{気持|きも}ちが{楽|らく}になる", "nhẹ lòng"], ["つらい", "đau lòng, khổ sở"], ["ショック", "cú sốc"], ["{自信|じしん}をなくす", "mất tự tin"], ["{気晴|きば}らし", "việc giải khuây"], ["{元気|げんき}を{出|だ}す", "vui lên"], ["{頑張|がんば}る", "cố gắng"], ["うまくいく", "suôn sẻ"], ["{応援|おうえん}する", "ủng hộ, cổ vũ"], ["{一生懸命|いっしょうけんめい}", "hết sức"], ["{安心|あんしん}する", "yên tâm"],
    // Chuyện không may
    ["{失敗|しっぱい}する", "thất bại, làm hỏng"], ["{失恋|しつれん}する", "thất tình"], ["{振|ふ}られる", "bị từ chối, bị chia tay"], ["{彼|かれ}", "bạn trai, anh ấy"], ["{彼女|かのじょ}", "bạn gái, cô ấy"], ["{試験|しけん}", "kỳ thi"], ["{検定試験|けんていしけん}", "kỳ thi chứng chỉ"], ["{点数|てんすう}を{取|と}る", "được điểm"], ["スピーチ{大会|たいかい}", "cuộc thi hùng biện"], ["{練習|れんしゅう}", "luyện tập"], ["{途中|とちゅう}", "giữa chừng"], ["{集中|しゅうちゅう}する", "tập trung"], ["{面接|めんせつ}に{落|お}ちる", "trượt phỏng vấn"],
    ["どろぼうに{入|はい}られる", "bị trộm vào nhà"], ["{盗|ぬす}まれる", "bị lấy trộm"], ["{現金|げんきん}", "tiền mặt"], ["{警察|けいさつ}", "cảnh sát"], ["けが", "vết thương"], ["{傷|きず}を{付|つ}ける", "làm xước"], ["うっかり", "lỡ, vô ý"], ["わざと", "cố tình"], ["{謝|あやま}る", "xin lỗi"], ["けんかする", "cãi nhau"], ["ルームメート", "bạn cùng phòng"], ["{掃除|そうじ}", "dọn dẹp"]
  ],
  patterns: [
    // Cả bài là nói với bạn bè, sách không chia lịch sự/thân mật
    { group: "Đón nhận cảm xúc của bạn", p: "そうなんだ。／ほんと。", vi: "Vậy à. / Thật à.", ex: "そうなんだ。それは{残念|ざんねん}だったね。", exvi: "Vậy à. Tiếc nhỉ.", note: "Mọi mẫu trong bài đều dùng với bạn bè. Nói giọng thấp, chậm để tỏ ý đồng cảm." },
    { group: "Đón nhận cảm xúc của bạn", p: "{大変|たいへん}だったね。", vi: "Khổ thân cậu.", ex: "どろぼうに{入|はい}られたの？{大変|たいへん}だったね。", exvi: "Bị trộm vào nhà à? Khổ thân cậu." },
    { group: "Đón nhận cảm xúc của bạn", p: "わかるよ、～（さん）の{気持|きも}ち。", vi: "Tớ hiểu cảm giác của ~ mà.", ex: "わかるよ、パクさんの{気持|きも}ち。", exvi: "Tớ hiểu cảm giác của Park mà." },
    { group: "An ủi, động viên", p: "{気|き}にすることないよ。", form: "V-る ＋ ことない", vi: "Không cần bận tâm đâu.", ex: "そんなこと{気|き}にすることないよ。", exvi: "Chuyện đó không cần bận tâm đâu." },
    { group: "An ủi, động viên", p: "だれ（に）だってあるよ。", vi: "Ai cũng có lúc như vậy mà.", ex: "{失敗|しっぱい}は、だれにだってあるよ。", exvi: "Ai cũng có lúc thất bại mà." },
    { group: "An ủi, động viên", p: "わざと～たんじゃないんだから。", form: "V-た ＋ んじゃないんだから", vi: "Có phải cậu cố tình ~ đâu.", ex: "わざとしたんじゃないんだから、ちゃんと{謝|あやま}れば{分|わ}かってくれるよ。", exvi: "Có phải cậu cố tình đâu, xin lỗi đàng hoàng thì bạn ấy sẽ hiểu." },
    { group: "An ủi, động viên", p: "わたし（{僕|ぼく}）なんて、{何回|なんかい}～か{分|わ}からないよ。", form: "V-た ＋ か{分|わ}からない", vi: "Tớ thì ~ không biết bao nhiêu lần rồi.", ex: "わたしなんて、{何回|なんかい}{落|お}ちたか{分|わ}からないよ。", exvi: "Tớ thì trượt không biết bao nhiêu lần rồi.", note: "Kể thất bại của mình để bạn đỡ buồn." },
    { group: "An ủi, động viên", p: "～ば{分|わ}かってくれるよ。", form: "V-ば", vi: "Nếu ~ thì người ta sẽ hiểu mà.", ex: "ちゃんと{謝|あやま}れば{分|わ}かってくれるよ。", exvi: "Xin lỗi đàng hoàng thì bạn ấy sẽ hiểu mà." },
    { group: "An ủi, động viên", p: "{大|たい}したことないよ。", vi: "Không có gì nghiêm trọng đâu.", ex: "{試験|しけん}なんて{大|たい}したことないよ。{今度|こんど}、{頑張|がんば}ればいいよ。", exvi: "Thi cử có gì to tát đâu. Lần sau cố gắng là được." },
    { group: "An ủi, động viên", p: "{元気|げんき}{出|だ}して。", vi: "Vui lên nào.", ex: "そうなんだ。でも、{彼女|かのじょ}だけじゃないよ。{元気|げんき}{出|だ}して。", exvi: "Vậy à. Nhưng đâu phải chỉ có mình cô ấy. Vui lên nào." },
    { group: "An ủi, động viên", p: "いつまでも～たってしょうがないよ。", form: "V-た ＋ って", vi: "Cứ ~ mãi cũng chẳng được gì.", ex: "いつまでもくよくよしてたってしょうがないよ。", exvi: "Cứ buồn mãi cũng chẳng được gì.", note: "Chỉ nói với bạn thân, và nói sau khi đã đồng cảm." },
    { group: "An ủi, động viên", p: "{気晴|きば}らしに～ない？", vi: "~ cho khuây khỏa không?", ex: "{気晴|きば}らしに{飲|の}みに{行|い}かない？", exvi: "Đi uống gì đó cho khuây khỏa không?" }
  ],
  model: {
    a: "A", b: "パク", scene: "Park luyện thi hùng biện không tốt nên buồn. A hỏi thăm và động viên. Hai người là bạn, thể thân mật.",
    flow: [
      { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
        ["A", "ねえ、パクさん、[[どうしたの]]？{元気|げんき}ないね。", "Này Park, sao thế? Trông cậu không vui."]] },
      { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
        ["B", "うん、{実|じつ}は{今日|きょう}、クラスでスピーチ{大会|たいかい}の{練習|れんしゅう}をしたんだ。でも{話|はな}し{始|はじ}めたらすごく{緊張|きんちょう}してきちゃって、もう{何|なに}が{何|なん}だかわからなくなっちゃって…。それで、{途中|とちゅう}から{何|なに}も{話|はな}せなくなっちゃったんだ。あーあ。", "Ừ, hôm nay ở lớp tớ luyện thi hùng biện. Nhưng vừa bắt đầu nói thì tớ run quá, chẳng biết gì nữa… Thế là giữa chừng tớ không nói được gì. Haizz."]] },
      { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
        ["A", "ふうん、[[そうなんだ。{大変|たいへん}だったね]]。", "Ừm, vậy à. Khổ thân cậu."],
        ["B", "うん、もう{嫌|いや}になっちゃうなあ。", "Ừ, chán quá đi."]] },
      { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
        ["A", "でもさあ、{一生懸命|いっしょうけんめい}やったんだし、いつまでも[[くよくよしてたって]]しょうがないよ。だれだってあるよ。あたしなんか、{今|いま}まで{何回|なんかい}[[{失敗|しっぱい}したか{分|わ}からないよ]]。", "Nhưng mà cậu đã cố hết sức rồi, buồn mãi cũng chẳng được gì. Ai cũng có lúc vậy mà. Tớ thì đến giờ thất bại không biết bao nhiêu lần rồi."],
        ["B", "そうなんだ。", "Vậy à."],
        ["A", "そうだよ。そんなこと{気|き}にすることないよ。この{次|つぎ}は[[きっとうまくいくよ]]！", "Đúng thế. Chuyện đó không cần bận tâm đâu. Lần tới nhất định sẽ suôn sẻ!"],
        ["B", "うん、そうだね。{何|なん}かちょっと{気持|きも}ちが{楽|らく}になった{感|かん}じ。ありがとう。", "Ừ, đúng nhỉ. Tớ thấy nhẹ lòng hơn chút rồi. Cảm ơn cậu."]] },
      { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
        ["A", "えっ、ほんと。よかったあ。じゃ、またあしたね。", "Ồ, thật à. May quá. Vậy mai gặp nhé."],
        ["B", "うん、またあした。", "Ừ, mai gặp."]] }
    ]
  },
  situations: [
    { t: "{友達|ともだち}が、{試験|しけん}で{悪|わる}い{点数|てんすう}を{取|と}って、がっかりしている", vi: "Bạn bị điểm kém, thất vọng", dialogue: {
      a: "ラン", b: "ミン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "どうしたの？{元気|げんき}ないね。", "Sao thế? Trông cậu không vui."]] },
        { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
          ["B", "{今日|きょう}の{試験|しけん}で{悪|わる}い{点数|てんすう}を{取|と}っちゃったんだ。{頑張|がんば}ったのに…。", "Bài thi hôm nay tớ bị điểm kém. Tớ đã cố gắng mà…"]] },
        { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
          ["A", "そうなんだ。それは{残念|ざんねん}だったね。", "Vậy à. Tiếc nhỉ."],
          ["B", "うん。{次|つぎ}の{試験|しけん}も{心配|しんぱい}だよ。", "Ừ. Tớ lo cả bài thi sau nữa."]] },
        { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
          ["A", "{大丈夫|だいじょうぶ}だよ。だれにだってあるよ。{次|つぎ}は{一緒|いっしょ}に{勉強|べんきょう}しよう。", "Không sao đâu. Ai cũng có lúc vậy mà. Lần sau cùng học nhé."],
          ["B", "うん、ありがとう。{少|すこ}し{元気|げんき}が{出|で}たよ。", "Ừ, cảm ơn cậu. Tớ thấy vui hơn chút rồi."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "よかった。じゃ、またあしたね。", "May quá. Vậy mai gặp nhé."],
          ["B", "うん、またあした。", "Ừ, mai gặp."]] }] } },
    { t: "{友達|ともだち}が、{彼|かれ}（{彼女|かのじょ}）に{振|ふ}られてしまって、{落|お}ち{込|こ}んでいる", vi: "Bạn bị người yêu chia tay, buồn", dialogue: {
      a: "ハー", b: "{田中|たなか}", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "どうしたの？{元気|げんき}ないね。", "Sao thế? Trông cậu không vui."]] },
        { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
          ["B", "{昨日|きのう}、{彼女|かのじょ}に{振|ふ}られちゃったんだ。", "Hôm qua tớ bị bạn gái chia tay."]] },
        { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
          ["A", "そうなんだ。つらかったね。", "Vậy à. Chắc cậu buồn lắm."],
          ["B", "うん。まだ{好|す}きだから、{悲|かな}しいよ。", "Ừ. Tớ vẫn còn thích cô ấy nên buồn lắm."],
          ["A", "わかるよ、{田中|たなか}さんの{気持|きも}ち。", "Tớ hiểu cảm giác của Tanaka mà."]] },
        { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
          ["A", "{話|はな}したかったら、いつでも{聞|き}くよ。{気晴|きば}らしに、ご{飯|はん}を{食|た}べに{行|い}かない？", "Nếu muốn nói chuyện thì lúc nào tớ cũng nghe. Đi ăn cho khuây khỏa không?"],
          ["B", "うん、{行|い}こう。{少|すこ}し{気持|きも}ちが{楽|らく}になったよ。ありがとう。", "Ừ, đi thôi. Tớ thấy nhẹ lòng hơn chút rồi. Cảm ơn cậu."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "よかった。じゃ、6{時|じ}に{駅|えき}でね。", "May quá. Vậy 6 giờ ở ga nhé."],
          ["B", "うん、{後|あと}でね。", "Ừ, lát gặp."]] }] } },
    { t: "{友達|ともだち}が、どろぼうに{入|はい}られた。{現金|げんきん}5{万円|まんえん}とPCを{盗|ぬす}まれて、{元気|げんき}がない", vi: "Bạn bị trộm lấy 50.000 yên và máy tính", dialogue: {
      a: "ミン", b: "リン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "どうしたの？{元気|げんき}ないね。", "Sao thế? Trông cậu không vui."]] },
        { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
          ["B", "{昨日|きのう}、どろぼうに{入|はい}られて、{現金|げんきん}5{万円|まんえん}とパソコンを{盗|ぬす}まれちゃったんだ。", "Hôm qua nhà tớ bị trộm vào, lấy mất 50.000 yên tiền mặt và máy tính."]] },
        { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
          ["A", "えっ、{大変|たいへん}だったね。けがはなかった？", "Hả, khổ thân cậu. Cậu có bị thương không?"],
          ["B", "うん、けがはなかったけど、すごくショックだよ。", "Ừ, không bị thương nhưng tớ sốc lắm."]] },
        { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
          ["A", "わかるよ、リンさんの{気持|きも}ち。でも、けががなくてよかったよ。{警察|けいさつ}には{連絡|れんらく}した？", "Tớ hiểu cảm giác của Rin mà. Nhưng không bị thương là may rồi. Cậu báo cảnh sát chưa?"],
          ["B", "うん、もう{連絡|れんらく}したよ。", "Ừ, tớ báo rồi."],
          ["A", "{困|こま}ったことがあったら、{何|なん}でも{言|い}ってね。{元気|げんき}{出|だ}して。", "Có gì khó khăn thì cứ nói với tớ nhé. Vui lên nào."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["B", "ありがとう。{少|すこ}し{安心|あんしん}したよ。", "Cảm ơn cậu. Tớ yên tâm hơn chút rồi."],
          ["A", "よかった。じゃ、またあしたね。", "May quá. Vậy mai gặp nhé."]] }] } },
    { t: "{友達|ともだち}が、ほかの{人|ひと}から{借|か}りたCDにうっかり{傷|きず}を{付|つ}けてしまって、{落|お}ち{込|こ}んでいる", vi: "Bạn lỡ làm xước CD mượn của người khác", dialogue: {
      a: "ラン", b: "ハー", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "どうしたの？{元気|げんき}ないね。", "Sao thế? Trông cậu không vui."]] },
        { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
          ["B", "{友達|ともだち}に{借|か}りたCDに、うっかり{傷|きず}を{付|つ}けちゃったんだ。", "Tớ lỡ làm xước CD mượn của bạn."]] },
        { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
          ["A", "そうなんだ。それは{心配|しんぱい}だね。", "Vậy à. Chắc cậu lo lắm."],
          ["B", "うん。{怒|おこ}られるかな。", "Ừ. Không biết có bị giận không."]] },
        { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
          ["A", "{大丈夫|だいじょうぶ}だよ。わざとしたんじゃないんだから、ちゃんと{謝|あやま}れば{分|わ}かってくれるよ。", "Không sao đâu. Có phải cậu cố tình đâu, xin lỗi đàng hoàng thì bạn ấy sẽ hiểu."],
          ["B", "そうだね。あした、{謝|あやま}ってみる。ありがとう。", "Ừ nhỉ. Mai tớ sẽ xin lỗi. Cảm ơn cậu."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、{頑張|がんば}って。じゃ、またあしたね。", "Ừ, cố lên. Vậy mai gặp nhé."],
          ["B", "うん、またあした。", "Ừ, mai gặp."]] }] } },
    { t: "{友達|ともだち}が、ルームメートとけんかしてしまって、{元気|げんき}がない", vi: "Bạn cãi nhau với bạn cùng phòng", dialogue: {
      a: "{田中|たなか}", b: "ミン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "どうしたの？{元気|げんき}ないね。", "Sao thế? Trông cậu không vui."]] },
        { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
          ["B", "ルームメートとけんかしちゃったんだ。", "Tớ cãi nhau với bạn cùng phòng."],
          ["A", "えっ、{何|なに}があったの？", "Hả, có chuyện gì vậy?"],
          ["B", "{部屋|へや}の{掃除|そうじ}のことで、ちょっと…。{今|いま}は{話|はなし}もしていないんだ。", "Chuyện dọn phòng ấy mà… Giờ bọn tớ không nói chuyện với nhau."]] },
        { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
          ["A", "そうなんだ。それはつらいね。", "Vậy à. Khó chịu nhỉ."]] },
        { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
          ["A", "でも、けんかはだれにだってあるよ。ちゃんと{話|はな}せば{分|わ}かってくれるよ。", "Nhưng ai cũng có lúc cãi nhau mà. Nói chuyện đàng hoàng thì bạn ấy sẽ hiểu."],
          ["B", "そうだね。もう{一度|いちど}{話|はな}してみる。ありがとう。", "Ừ nhỉ. Tớ sẽ thử nói chuyện lại. Cảm ơn cậu."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、{頑張|がんば}って。じゃ、またあしたね。", "Ừ, cố lên. Vậy mai gặp nhé."],
          ["B", "うん、またあした。", "Ừ, mai gặp."]] }] } },
    { t: "{自由|じゆう}に{考|かんが}えよう：{友達|ともだち}が、アルバイトの{面接|めんせつ}に{落|お}ちた", vi: "Tự chọn: bạn trượt phỏng vấn làm thêm", dialogue: {
      a: "リン", b: "ラン", scene: "Hai người bạn. Thể thân mật.",
      flow: [
        { step: "{話|はな}しかける", vi: "Bắt chuyện", lines: [
          ["A", "どうしたの？{元気|げんき}ないね。", "Sao thế? Trông cậu không vui."]] },
        { step: "{慰|なぐさ}める・{励|はげ}ます", vi: "Nghe bạn kể", lines: [
          ["B", "アルバイトの{面接|めんせつ}に{落|お}ちちゃったんだ。", "Tớ trượt phỏng vấn làm thêm rồi."]] },
        { step: "{相手|あいて}の{気持|きも}ちを{受|う}け{止|と}める", vi: "Đón nhận cảm xúc của bạn", lines: [
          ["A", "そうなんだ。それは{残念|ざんねん}だったね。", "Vậy à. Tiếc nhỉ."],
          ["B", "うん。{自信|じしん}をなくしちゃったよ。", "Ừ. Tớ mất tự tin rồi."]] },
        { step: "{慰|なぐさ}めたり{励|はげ}ましたりする", vi: "An ủi, động viên", lines: [
          ["A", "{気|き}にすることないよ。わたしなんて、{何回|なんかい}{落|お}ちたか{分|わ}からないよ。", "Không cần bận tâm đâu. Tớ thì trượt không biết bao nhiêu lần rồi."],
          ["B", "えっ、そうなんだ。", "Ồ, vậy à."],
          ["A", "うん。{次|つぎ}は{一緒|いっしょ}に{練習|れんしゅう}しよう。", "Ừ. Lần sau cùng luyện tập nhé."],
          ["B", "ありがとう。もう{一度|いちど}{頑張|がんば}ってみるよ。", "Cảm ơn cậu. Tớ sẽ cố thêm lần nữa."]] },
        { step: "{会話|かいわ}を{終|お}える", vi: "Kết thúc", lines: [
          ["A", "うん、{応援|おうえん}してるよ。じゃ、またあしたね。", "Ừ, tớ ủng hộ cậu. Vậy mai gặp nhé."],
          ["B", "うん、またあした。", "Ừ, mai gặp."]] }] } }
  ]
};
