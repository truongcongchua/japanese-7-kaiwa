// Mục lục hai cuốn sách. Nội dung từng bài nằm ở data/kaiwa-XX.js và data/topic-XX.js.
// Furigana viết theo dạng {漢字|かんじ}.
window.N7 = { lessons: {} };
N7.books = {
  kaiwa: {
    title: "会話に挑戦！", vi: "Luyện hội thoại theo tình huống",
    parts: [
      { title: "みんなと{親|した}しくなろう", vi: "Làm thân với mọi người", lessons: [
        [1, "クラスで{自己紹介|じこしょうかい}をする", "Tự giới thiệu trong lớp"],
        [2, "{自分|じぶん}の{国|くに}の{料理|りょうり}の{作|つく}り{方|かた}を{教|おし}える", "Chỉ cách nấu món ăn nước mình"],
        [3, "{先生|せんせい}を{飲|の}み{会|かい}に{誘|さそ}う", "Mời thầy cô đi nhậu"],
        [4, "{先生|せんせい}の{誘|さそ}いを{断|ことわ}る", "Từ chối lời mời của thầy cô"],
        [5, "{友達|ともだち}を{慰|なぐさ}める・{励|はげ}ます", "An ủi, động viên bạn"],
        [6, "パーティーで{初対面|しょたいめん}の{人|ひと}と{話|はな}す", "Nói chuyện với người mới gặp ở bữa tiệc"]] },
      { title: "{快適|かいてき}に{暮|く}らそう", vi: "Sống thoải mái ở Nhật", lessons: [
        [7, "{電話|でんわ}をかけて{伝言|でんごん}を{頼|たの}む", "Gọi điện nhờ nhắn lại"],
        [8, "{医者|いしゃ}に{症状|しょうじょう}を{説明|せつめい}する", "Tả triệu chứng cho bác sĩ"],
        [9, "{財布|さいふ}をなくして{説明|せつめい}する", "Trình báo mất ví"],
        [10, "{希望|きぼう}の{部屋|へや}を{探|さが}す", "Tìm phòng theo ý muốn"],
        [11, "{電話|でんわ}でアルバイトに{応募|おうぼ}する", "Gọi điện xin việc làm thêm"],
        [12, "{日|ひ}にち{変更|へんこう}の{許可|きょか}を{求|もと}める", "Xin phép đổi ngày"],
        [13, "{日常生活|にちじょうせいかつ}でいろいろなことを{頼|たの}む", "Nhờ vả trong đời sống hằng ngày"],
        [14, "{先生|せんせい}に{訂正|ていせい}を{求|もと}める", "Nhờ thầy cô sửa lại"],
        [15, "{手伝|てつだ}いを{申|もう}し{出|で}る", "Đề nghị giúp đỡ"],
        [16, "{注文|ちゅうもん}の{間違|まちが}いを{言|い}う", "Báo nhầm món đã gọi"],
        [17, "ごみの{出|だ}し{方|かた}を{注意|ちゅうい}されて{謝|あやま}る", "Xin lỗi khi bị nhắc về cách đổ rác"],
        [18, "{交通事故|こうつうじこ}の{状況|じょうきょう}を{説明|せつめい}する", "Tường trình tai nạn giao thông"]] },
      { title: "{大学生活|だいがくせいかつ}に{備|そな}えよう", vi: "Chuẩn bị vào đại học", lessons: [
        [19, "{合宿場所|がっしゅくばしょ}の{相談|そうだん}をする", "Bàn chọn nơi đi tập trung"],
        [20, "{面接|めんせつ}の{練習|れんしゅう}をする", "Luyện phỏng vấn"],
        [21, "{進学|しんがく}について{教|おし}えてもらう", "Hỏi về việc học lên"],
        [22, "{友達|ともだち}と{意見|いけん}を{出|だ}し{合|あ}う", "Trao đổi ý kiến với bạn"]] }
    ]
  },
  topic: {
    title: "トピックによる日本語総合演習", vi: "Từ vựng, ngữ pháp, đọc hiểu theo chủ đề",
    parts: [{ lessons: [
      [2, "いつ、どこで{買|か}う？", "Mua sắm, cửa hàng tiện lợi"],
      [3, "{祭|まつ}り", "Lễ hội"],
      [4, "{贈|おく}り{物|もの}", "Quà tặng"],
      [5, "マスメディア", "Truyền thông đại chúng"]] }]
  }
};
