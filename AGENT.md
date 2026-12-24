# Tiếng Nhật 7: quy trình soạn bài và đưa lên web

Web tĩnh (HTML, CSS, JS thuần) để ôn hai cuốn sách trong `books/`. File này quy định cách đọc một bài trong sách, soạn nội dung và đưa lên web. Các phần từ đây đến “Kiểm tra trước khi báo xong” dành cho sách「会話に挑戦！」; sách「トピックによる日本語総合演習」theo phần [Quyển Topic](#quyển-topic-quy-trình-cho-một-bài) ở cuối file. Người dùng học để **nói và thuộc**, nên câu ngắn, dễ nhớ quan trọng hơn câu hay.

Thiết kế đã được duyệt: chỉ thêm nội dung vào `data/`, không sửa `css/` và `js/app.js` nếu người dùng không yêu cầu.

## Quyển Kaiwa: quy trình cho một bài

Làm lần lượt từng bài, đủ 6 bước rồi mới sang bài khác.

Chỉ soạn những bài cần ôn: **2, 3, 4, 5, 8, 9, 12, 13, 14, 15, 16, 19, 22**. Các bài còn lại (kể cả bài 1) cố ý để trống, không tạo file dữ liệu trừ khi người dùng yêu cầu.

### Bước 0. Đọc sách và bản soạn của người dùng

PDF là ảnh quét, không có lớp chữ. Xuất trang ra ảnh vào thư mục tạm rồi đọc bằng mắt:

```bash
pdftoppm -f 31 -l 36 -r 100 -png books/Kaiwa*.pdf <thư-mục-tạm>/bai04
```

Số trang PDF = số trang in **trừ 1** ở bài 1 đến 18, **trừ 2** ở bài 19 đến 22. Trang in bắt đầu của từng bài:

| Bài | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Trang in | 14 | 19 | 26 | 32 | 38 | 43 | 50 | 56 | 62 | 67 | 73 |

| Bài | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Trang in | 79 | 85 | 91 | 96 | 102 | 108 | 114 | 122 | 128 | 134 | 139 |

Đọc hết các trang của bài. Mỗi phần trong sách dùng vào việc sau:

| Phần trong sách | Dùng để |
|---|---|
| 目的 | Viết `goal` |
| ウォームアップ, 共通資料, ロールカード A/B | Hiểu vai, bối cảnh; lấy từ vựng |
| 会話を考えよう | Kaiwa mẫu; **会話の流れ** ở cột bên phải chính là nagare |
| 表現・語彙 (hyougen) | Mẫu câu, ngữ pháp, từ vựng |
| もう一度、発表しよう | Các tình huống luyện tập cuối bài |
| コラム | Từ vựng và lưu ý văn hóa |

Chữ nào mờ thì xuất lại trang đó với `-r 200`. Vẫn không đọc được thì báo người dùng, không đoán.

Riêng nhãn 会話の流れ ở cột bên phải mà không đọc được: dựa vào chính đoạn hội thoại mẫu bị đục lỗ ở 会話を考えよう. Xem các lượt lời nằm ngang nhãn đó đang làm việc gì (mời, hỏi lịch, chốt ngày giờ…) rồi đặt tên bước theo việc đó, giữ những chữ còn đọc được. Vẫn tách thành một bước riêng, không gộp vào bước bên cạnh, và dùng tên bước đó cho cả các tình huống. Khi báo lại thì ghi rõ nhãn nào là suy ra.

Nếu bài có trong bảng dưới, đọc phần bài đó trong Google Docs của người dùng trước khi viết. Đây là kaiwa người dùng đã soạn để ôn minitest:

| Tài liệu | Bài |
|---|---|
| [Ôn minitest 1](https://docs.google.com/document/d/1IbSB7GSyUEO1XVENgeIB7NYjw5l0SNMSrXTGFlulFus/edit) | 2, 3, 4 |
| [Minitest 2](https://docs.google.com/document/d/12LEs_9whSmJHeT3Cdg2Y2wV6bhrLBrfNOI72XUNQDbo/edit) | 5, 8, 9, 12 |
| [Minitest kaiwa lần 3](https://docs.google.com/document/d/1xanKTeP-XAvEbdmm37hfEGqXFxXmzxaj3GZ-lKEu-cY/edit) | 13, 14, 15 |

- Bài có trong bảng: bám theo câu người dùng đã soạn, vì có thể họ đã thuộc. Chỉ sửa khi câu sai, thiếu tự nhiên, vượt N3 hoặc lệch nagare, rồi báo lại đã sửa gì.
- Bài không có trong bảng: dùng các tài liệu này làm chuẩn về độ dài, độ khó và giọng văn.
- Đề bài luôn lấy từ sách. Tài liệu và sách khác nhau thì theo sách.
- Chỉ đọc, không sửa Google Docs.

### Bước 1. Tổng hợp phần hyougen

- Lấy **đủ** từ vựng, ngữ pháp, mẫu câu trong phần 表現・語彙, kể cả mẫu nằm trong khung ví dụ và trong bài tập nhỏ.
- Mỗi mẫu có: ý nghĩa, một câu ví dụ, bản dịch. Có điều kiện dùng thì ghi vào `note`.
- Sách chia lịch sự/thân mật thì **phải ghi rõ từng mẫu thuộc loại nào**, đặt hai dạng cạnh nhau để so sánh. Trong sách, loại thường được đánh dấu bằng hình khuôn mặt ở đầu dòng hoặc bằng vai người nói (先生 hay 友達).
- Sách không chia thì không tự gán nhãn. Mẫu dùng được cho cả hai thì ghi “dùng được cho cả hai” trong `note`.
- Bài tập biến đổi trong phần này (ví dụ đổi câu lịch sự sang thân mật): giải ra và đưa cả hai dạng vào mẫu câu.

### Bước 2. Tổng hợp từ vựng theo đề tài

Ngoài từ có sẵn trong hyougen, thêm những từ thường dùng khi nói về đề tài của bài. Ưu tiên theo thứ tự:

1. Từ trong kaiwa mẫu.
2. Từ trong đề các tình huống cuối bài, và từ cần để nói được các tình huống đó.
3. Từ thông dụng khác của đề tài.

Mức N3 trở xuống. Từ khó hơn chỉ giữ khi sách dùng hoặc tình huống không thể thiếu. Từ quá dễ (N5 như 学校, 食べる) thì bỏ.

### Bước 3. Viết kaiwa mẫu, rồi các kaiwa luyện tập

**Kaiwa mẫu:** theo đoạn hội thoại và nagare ở 会話を考えよう, điền hết chỗ trống. Phần tự điền để trong `[[ ]]`.

**Kaiwa luyện tập:** viết cho **mọi** tình huống ở もう一度、発表しよう, đúng thứ tự và số lượng trong sách. Ô để trống hoặc「自分で考えよう」thì tự chọn nội dung hợp lý và ghi “tự chọn” trong `vi`.

Mỗi bài phải:

- Đi đủ các bước nagare của bài, đúng thứ tự, tên bước lấy nguyên từ sách. Chỉ bớt bước khi tình huống thật sự không cần.
- Dùng ít nhất 2 mẫu trong hyougen; tính chung cả bài học thì các mẫu chính đều được dùng.
- Đúng quan hệ hai vai: thầy cô, tiền bối, người lạ, nhân viên dùng thể lịch sự; bạn bè dùng thể thân mật. Không lẫn hai thể trong lời của cùng một người.
- Từ vựng và ngữ pháp N3 trở xuống. Có hai cách nói thì chọn cách dễ hơn.
- Dễ thuộc: khoảng 8 đến 14 lượt lời, mỗi lượt 1 đến 2 câu ngắn. Các tình huống trong một bài nên dùng chung câu mở đầu và kết thúc.
- Tự nhiên như người Nhật nói: có あいづち (そうですか, へえ, なるほど), ngập ngừng khi nhờ hoặc từ chối (あのう, 〜んですが…).
- Bám đúng chi tiết trong đề (ai, việc gì, lý do gì).

Bản dịch tiếng Việt tự nhiên, xưng hô hợp với vai: với thầy cô thì “em – thầy/cô”, với bạn thì “mình/tớ – cậu”.

### Bước 4. Duyệt lại kaiwa để bổ sung từ vựng

Đọc lại **toàn bộ** kaiwa vừa viết. Từ nào thuộc đề tài mà chưa có trong `vocab` thì thêm vào. Lệnh sau liệt kê các chữ Hán có trong hội thoại mà chưa có trong từ vựng (đổi `04` và `kaiwa-4` theo bài):

```bash
node -e 'globalThis.window=globalThis;window.N7={lessons:{}};require("./data/kaiwa-04.js");const L=N7.lessons["kaiwa-4"],r=/\{[^|{}"]+\|[^{}]+\}/g,t=JSON.stringify([L.model,L.situations]),v=JSON.stringify(L.vocab);console.log([...new Set(t.match(r))].filter(w=>!v.includes(w)).join("  "))'
```

Kết quả chỉ là danh sách gợi ý: tự chọn từ thuộc đề tài, bỏ từ quá dễ. Lệnh không thấy từ viết bằng kana (コツ, チケット), nên vẫn phải đọc lại bằng mắt.

Trong lúc duyệt, câu nào vượt N3 hoặc quá dài để thuộc thì viết lại.

### Bước 5. Đưa lên web

1. Tạo `data/kaiwa-XX.js` (hai chữ số) và `data/kaiwa-XX-quiz.js` theo cấu trúc bên dưới.
2. Thêm `<script>` của hai file vào `index.html`, trước `js/app.js`; file quiz đặt sau file bài và sau `data/quiz-kanji.js`.
3. Thêm role card của bài vào `data/role-cards.js` cho phần bốc tình huống (`#/kaiwa/boc`): cặp đầu chép nguyên ロールカード A/B của sách (kèm tài liệu của thẻ), sau đó mỗi tình huống cuối bài một cặp tự soạn, đúng thứ tự và vai A/B của `situations`. Mỗi thẻ chỉ ghi điều vai đó biết, không viết sẵn câu trả lời. Phần thứ tư là bản dịch của 役割, 状況, すること, dịch **sát từng câu**, không tóm tắt; tài liệu kèm thẻ cũng có bản dịch từng dòng.
4. Chạy `node tools/check-quiz.js kaiwa-<số bài>`, danh sách `loi` phải rỗng.
5. Mở server `web` trong `.claude/launch.json` (cổng 5177), vào `#/kaiwa/<số bài>`, xem đủ 4 tab, bấm qua từng tình huống, kiểm tra console không có lỗi và furigana hiện đúng.

## Cấu trúc file dữ liệu

`data/kaiwa-15.js` và `data/kaiwa-15-quiz.js` là ví dụ đầy đủ về cấu trúc và nội dung.

```js
N7.lessons["kaiwa-4"] = {
  goal: "Mục tiêu bài, một câu.",
  vocab: [
    // Lời mời
    ["{誘|さそ}う", "mời, rủ"], ["{断|ことわ}る", "từ chối"]
  ],
  patterns: [
    { group: "Nêu lý do (lịch sự)", p: "～ことになっていまして…", vi: "Đã có lịch ~", ex: "{友達|ともだち}が{来|く}ることになっていまして…。", exvi: "Em có hẹn bạn đến chơi rồi ạ…", note: "Nói lửng cuối câu để lời từ chối nhẹ đi." },
    { group: "Nêu lý do (thân mật)", p: "～ことになっていて…", vi: "Đã có lịch ~", ex: "{友達|ともだち}が{来|く}ることになっていて…。", exvi: "Tớ có hẹn bạn đến chơi rồi…" }
  ],
  model: {
    a: "{先生|せんせい}", b: "イー", scene: "Bối cảnh bằng tiếng Việt.",
    flow: [
      { step: "{誘|さそ}いを{断|ことわ}る", vi: "Từ chối lời mời", lines: [
        ["A", "イーさん、{今|いま}、ちょっといい。", "Yi ơi, giờ em rảnh chút không?"],
        ["B", "はい。", "Vâng ạ."]] }
    ]
  },
  situations: [
    { t: "Đề bài tiếng Nhật rút gọn", vi: "Đề bài tiếng Việt", dialogue: { /* giống model */ } }
  ],
};
```

- **Furigana:** mọi chữ Hán viết `{漢字|かんじ}`, kana để ngoài ngoặc: `{食|た}べる`. Thiếu furigana ở một chữ cũng là lỗi.
- **`vocab`:** web hiện một danh sách liền, không có tiêu đề nhóm. Xếp từ cùng nhóm nghĩa cạnh nhau, ghi tên nhóm bằng comment. Không dùng phần tử thứ ba (`true`): nó dành cho từ có dấu * của sách Topic.
- **`patterns`:** web chưa có ô riêng cho lịch sự/thân mật, nên ghi ngay trong `group`: `"Mời (lịch sự)"` rồi đến `"Mời (thân mật)"`. Các mẫu cùng `group` phải đứng liền nhau. Ngữ pháp có cách chia thì thêm `form`, ví dụ `form: "V-る ＋ ことになっている"`.
- **`flow`:** mỗi bước nagare là một phần tử. Người nói chỉ là `"A"` hoặc `"B"`, giữ đúng vai A/B của sách.
- **`[[ ]]`:** chỉ dùng trong `model`, để bật chế độ “Tự điền chỗ trống”.
- **`scene`:** ghi vai, bối cảnh và thể văn, ví dụ “Học sinh nói với thầy. Thể lịch sự.”
- **`faces`:** tùy chọn, ví dụ `"BA"` để đổi hình hai nhân vật.
- **Bản dịch:** câu tiếng Nhật nào cũng phải có bản dịch sát, web gắn class `vi` để nút Nghĩa Việt ẩn hiện được. Tên nút, hướng dẫn, `scene`, `note` và giải thích ngữ pháp thì luôn hiện.
- **`quizVi`:** đặt cuối file quiz, cùng khóa và cùng thứ tự với `quiz` (trừ `sap-xep`, đã có câu tiếng Việt). Mỗi câu một bản dịch của câu đã điền đáp án; `cach-dung` dịch câu đúng, `dap-lai` dịch câu đáp án; `doan-van` dịch cả đoạn; `doc-hieu` là `[dịch cả đoạn, ["câu hỏi → đáp án", …]]`. Chỉ hiện sau khi trả lời.
- **`quiz`:** nằm ở file riêng `data/kaiwa-XX-quiz.js` (bắt buộc có), thêm `<script>` sau các file bài và `data/quiz-kanji.js`. Cấu trúc và nguyên tắc giống bảng ở Bước 4 của phần Quyển Topic. Quyển Kaiwa học để nói nên các dạng khác một chút:

| Khóa | Dạng | Số câu |
|---|---|---|
| (tự sinh) | Cách đọc chữ Hán, nghĩa của từ | mọi từ trong `vocab` |
| (tự sinh) | Nói câu này thế nào: cho câu tiếng Việt, chọn câu tiếng Nhật | câu ví dụ và mọi hội thoại |
| `chia` | Chia động từ, tính từ theo mẫu của bài | 7 |
| `ngu-phap` | Chọn mẫu câu, có 1 câu `fill` | 9 |
| `sap-xep` | 2 câu ★ và 2 câu xếp cả câu | 4 |
| `doan-van` | Điền vào hội thoại mới, đi đúng nagare của bài | 1 đoạn, 4 đến 5 chỗ |
| `dap-lai` | Cho tình huống bằng tiếng Việt, chọn câu nói hợp | 5 đến 6 |

  - `ngu-phap` và `dap-lai` phải kiểm tra được lịch sự hay thân mật: ghi rõ người nghe trong đề, ví dụ `（{先生|せんせい}に）`; lựa chọn sai gồm câu đúng ngữ pháp nhưng sai thể văn.
  - Sửa hội thoại hoặc `vocab` thì câu tự sinh tự đổi theo. Chạy `node tools/check-quiz.js kaiwa-4`, danh sách `loi` phải rỗng.

## Kiểm tra trước khi báo xong

- [ ] Đủ mọi mẫu trong 表現・語彙; mẫu nào sách chia thì đã ghi lịch sự/thân mật.
- [ ] Kaiwa mẫu điền hết chỗ trống; mọi tình huống cuối bài đều có hội thoại.
- [ ] Nhãn nagare không đọc được đã suy từ hội thoại mẫu, tách thành bước riêng và có báo lại.
- [ ] Từng hội thoại đúng nagare, có dùng mẫu của bài, đúng thể văn với vai.
- [ ] Không có ngữ pháp trên N3; từ trên N3 chỉ là từ sách dùng hoặc không thể thiếu.
- [ ] Từ theo đề tài trong kaiwa đều có trong `vocab`.
- [ ] Furigana đủ và đúng cách đọc trong ngữ cảnh.
- [ ] Quiz đủ các dạng, lệnh kiểm tra không báo lỗi, mỗi câu chỉ có một đáp án đúng.
- [ ] Đã mở trên trình duyệt, 4 tab chạy, console không lỗi.

Khi báo lại, nêu: bài đã xong, số từ, số mẫu, số tình huống, chỗ tự chọn nội dung, chỗ đã sửa so với bản của người dùng, và chỗ trong sách không đọc được.

## Quyển Topic: quy trình cho một bài

Mỗi bài có bốn tab: **Từ vựng, Ngữ pháp, Bài tập, Quiz**. Người dùng học để hiểu bài đọc, dùng được ngữ pháp và nói được về đề tài. Làm đủ 6 bước cho một bài rồi mới sang bài khác.

### Bước 0. Đọc sách

PDF cũng là ảnh quét, mỗi trang PDF là hai trang in. Nhiều trang bị quét lặp hai lần, chỉ cần đọc một bản. `pdftoppm` không mở được tên file tiếng Nhật, nên chép PDF ra thư mục tạm với tên không dấu rồi mới xuất ảnh:

```bash
cp books/ト*.pdf <thư-mục-tạm>/topic.pdf
pdftoppm -f 18 -l 31 -r 160 -png <thư-mục-tạm>/topic.pdf <thư-mục-tạm>/topic3
```

| Bài | Trang PDF | Trang in | Ghi chú |
|---|---|---|---|
| 1 | – | – | Không có trong file |
| 2 | 2–16 | 19–34 | Đủ |
| 3 | 16–31 | 35–50 | Đủ |
| 4 | 31 | 51 | **Chỉ có trang bìa** |
| 5 | 32–46 | 69–84 | Đủ |
| Phụ lục | 46–51 | 85–99 | Thiếu trang in 90–95 |

| Phần trong sách | Dùng để |
|---|---|
| Ⅰ はじめに | Câu hỏi thảo luận, từ gợi ý |
| グラフ, 資料 | Bài tập mô tả số liệu; từ vựng |
| 読み物 | Căn cứ để chấm ○× và trả lời câu hỏi; câu ví dụ |
| 「…」を読んで | Bài tập ○× và câu hỏi đọc hiểu |
| 表現 | Ngữ pháp và bài tập hoàn thành câu |
| ことば | Từ vựng; dấu * là từ cần thuộc |
| 調査発表, 発表, 文集作り | Bài tập nói và viết cuối bài |
| Phụ lục trang in 87–88, 97–98 | Mẫu câu mô tả biểu đồ, nêu ý kiến, so sánh |

Sách không có đáp án. Đáp án tự suy từ bài đọc, và phải chỉ ra được chỗ căn cứ. Câu nào có thể hiểu hai cách thì ghi rõ trong lời giải và báo lại.

**Bài sách không có nội dung (bài 4):** tự soạn theo đúng đề tài và các mục ghi trên trang bìa. Ghi “tự soạn” trong `goal`, không gắn dấu * cho từ nào, không bịa số liệu, bài đọc hay nguồn như thể lấy từ sách. Khi người dùng bổ sung trang sách thì soạn lại theo sách.

### Bước 1. Tổng hợp từ vựng

- Lấy **đủ** bảng ことば, giữ thứ tự của sách. Từ có dấu * thì thêm phần tử thứ ba `true`; từ không có dấu * thì không thêm.
- Sau đó thêm từ trong khung gợi ý ở はじめに, trong biểu đồ và 資料, rồi từ cần để làm bài nói và viết cuối bài. Các từ thêm không có `true`.
- Dịch theo nghĩa **trong bài đọc**. Từ hay đi thành cụm thì ghi cụm vào phần nghĩa.
- Từ đã có ở bài trước vẫn giữ, nếu sách liệt kê lại.

### Bước 2. Tổng hợp ngữ pháp

- Lấy **đủ** các mục trong 表現, đúng thứ tự, `group: "Ngữ pháp trong bài"`.
- Mỗi mục có `form` (cách chia theo 解説, kể cả lưu ý N だ → N の), `vi`, một câu ví dụ của sách, bản dịch, và `note`.
- `note` nói điều dễ nhầm nhất: phân biệt với mẫu trông giống (のに mục đích và のに “mặc dù”, ために nguyên nhân và ために mục đích, ように và ために), hoặc động từ hay đi kèm.
- Bài có biểu đồ hoặc phần phát biểu thì thêm mẫu trong phụ lục, để ở `group` riêng, ví dụ `"Mô tả biểu đồ"`.

### Bước 3. Làm bài tập

Xếp theo thứ tự này, mỗi mục là một phần tử của `exercises`:

0. **Bài đọc** (`type: "read"`): chép nguyên 読み物 của sách, mỗi đoạn một phần tử, đủ furigana, kèm bản dịch tiếng Việt của đoạn. Ngữ pháp sách gạch chân thì để trong `[[ ]]`. Không sửa câu chữ của sách. Bài sách không có 読み物 thì bỏ mục này.
1. **○×** (`type: "tf"`): đủ mọi câu trong sách, giữ nguyên câu. Lời giải nêu căn cứ trong bài đọc, câu sai thì nói sai ở đâu.
2. **Câu hỏi đọc hiểu** (`type: "open"`): đủ mọi câu, trả lời ngắn bằng tiếng Nhật.
3. **Hoàn thành câu** (`type: "open"`): đủ mọi chỗ trống trong 表現, kể cả câu tự đặt. Câu tự đặt thì ghi tên mẫu ngữ pháp vào đề.
4. **Biểu đồ, tài liệu** (`type: "open"`): mỗi biểu đồ ít nhất một câu, số liệu đúng với sách.
5. **Nói và viết** (`type: "open"`): câu hỏi ở はじめに và bài phát biểu cuối bài. Bài mẫu 3 đến 6 câu ngắn, có dùng ngữ pháp của bài.

Đáp án mẫu ở mức N3 trở xuống, ngắn và dễ thuộc.

### Bước 4. Soạn quiz ôn tập

Quiz của quyển Topic chia theo dạng bài trong phần kiến thức ngôn ngữ và đọc hiểu của đề JLPT N3. Người học chọn một dạng, hoặc làm đề tổng hợp 20 câu. Ba dạng đầu web **tự sinh cho mọi từ trong `vocab`**, các dạng còn lại viết tay trong `data/topic-XX-quiz.js`:

| Khóa | Dạng | Số câu | Cách viết |
|---|---|---|---|
| (tự sinh) | Cách đọc, cách viết chữ Hán; nghĩa của từ | mọi từ | Không viết tay |
| `van-canh` | Chọn từ hợp ngữ cảnh | 12 | `[câu có （　　）, đúng, sai, sai, sai, giải thích]` |
| `gan-nghia` | Từ gần nghĩa | 6 | Như trên, phần hỏi để trong `[[ ]]` |
| `cach-dung` | Câu nào dùng đúng từ | 5 | `[từ, câu đúng, câu sai ×3, giải thích]` |
| `chia` | Chia động từ, tính từ | 11 | `[câu, dạng gốc viết kana, [các đáp án], giải thích]` |
| `ngu-phap` | Chọn mẫu ngữ pháp | 13 trở lên | Như `van-canh`; xen vài câu `{ type: "fill", … }` |
| `sap-xep` | Câu ★ và xếp cả câu | 5 + 3 | ★: `[đầu câu, [4 mảnh đúng thứ tự], cuối câu, vị trí ★ từ 0, dịch]`; cả câu: `[tiếng Việt, [các mảnh], giải thích]` |
| `doan-van` | Điền ngữ pháp vào đoạn văn | 1 đoạn, 5 chỗ | `{ text, q: [câu hỏi như van-canh] }` |
| `doc-hieu` | Đọc hiểu | 2 đoạn | Như trên: một đoạn văn, một thông báo hoặc thư |

- **Mọi** mẫu trong `patterns` có mặt ở `ngu-phap`, và mẫu có cách chia thì có ở `chia`.
- Chỉ tham khảo **dạng bài** của đề JLPT, không chép câu trong đề. Đoạn văn tự soạn thì ghi comment “tự soạn”.
- Không chép nguyên câu của phần Bài tập.
- Lựa chọn sai phải sai rõ ràng: thử thay từng lựa chọn vào câu, chỉ một cái đúng.
- Câu xếp chỉ có một cách đúng: thử đổi chỗ trạng ngữ và chủ ngữ. Nếu đổi được thì gộp hai mảnh lại.
- `why` giải thích vì sao, không chỉ nhắc lại đáp án.
- `data/quiz-kanji.js` chứa chữ dễ nhầm (`look`), cách đọc nhiễu (`kun`, `yomi`), cách viết nhiễu (`kaki`) và nhóm từ gần nghĩa (`alike`). Thêm từ mới vào `vocab` mà lệnh kiểm tra báo thiếu lựa chọn thì bổ sung ở đây. Không dùng chữ là cách viết khác vẫn đúng (起原, 紀念, 拡がる).

### Bước 5. Đưa lên web

1. Tạo `data/topic-XX.js` và `data/topic-XX-quiz.js`, thêm `<script>` vào `index.html` trước `js/app.js`; file quiz đặt sau file bài.
2. Chạy lệnh kiểm tra. Lệnh in số lượng từng phần, chỗ có chữ Hán thiếu furigana và câu quiz thiếu lựa chọn; danh sách `loi` phải rỗng. Thêm `-v` để in từng câu:

```bash
node tools/check-quiz.js topic-3
```

3. Mở `#/topic/<số bài>` trên server `web`, xem đủ 4 tab, bấm thử ○×, mở đáp án, làm thử từng dạng quiz, kiểm tra console.

### Cấu trúc file Topic

`data/topic-03.js` là ví dụ đầy đủ. `goal`, `vocab`, `patterns` giống bài Kaiwa; `quiz` nằm ở file riêng (Bước 4); thay `model` và `situations` bằng `exercises`:

```js
exercises: [
  { title: "「{祇園祭|ぎおんまつり}」", vi: "Hướng dẫn", type: "read", items: [
    ["Một đoạn văn, có [[ngữ pháp gạch chân]]", "Bản dịch của đoạn"]] },
  { title: "「{祇園祭|ぎおんまつり}」を{読|よ}んで (1)", vi: "Đúng ghi ○, sai ghi ×", type: "tf", items: [
    ["Câu tiếng Nhật", false, "Lời giải, được dùng furigana.", "Bản dịch của câu"]] },
  { title: "{文|ぶん}を{完成|かんせい}させる", vi: "Hướng dẫn", type: "open", items: [
    ["Đề có chỗ trống ＿＿＿＿", "Đáp án tiếng Nhật", "Bản dịch sát của đáp án", "Bản dịch của đề, chỗ trống ghi …"]] }
]
```

Quiz của Topic cũng có `quizVi` như quyển Kaiwa. Câu ví dụ web tự lấy từ đoạn văn mà không ghép được bản dịch thì lệnh kiểm tra báo, bổ sung vào `N7.dich` trong `data/quiz-kanji.js`.

Các chỗ web **không** đổi `{漢字|かんじ}` thành furigana, nên chỉ viết tiếng Việt hoặc kana: `goal`, `vi` của bài tập, phần thứ ba của câu `open`, `hint` của câu `fill`, nghĩa của từ trong `vocab`.

### Kiểm tra trước khi báo xong

- [ ] Đủ bảng ことば, dấu * khớp với sách; đủ mọi mục 表現.
- [ ] Bài đọc đủ mọi đoạn, đúng nguyên văn, có bản dịch và gạch chân ngữ pháp.
- [ ] Đủ mọi câu ○×, câu hỏi và chỗ trống; đáp án có căn cứ.
- [ ] Số liệu biểu đồ khớp với sách.
- [ ] Quiz đủ mọi dạng ở Bước 4, phủ mọi từ và mọi mẫu ngữ pháp, mỗi câu chỉ có một đáp án đúng.
- [ ] Lệnh kiểm tra không báo thiếu furigana; cách đọc đúng trong ngữ cảnh.
- [ ] Nội dung tự soạn đã ghi rõ.
- [ ] Đã mở trên trình duyệt, 4 tab chạy, console không lỗi.

Khi báo lại, nêu: số từ (số từ có dấu *), số mẫu, số câu bài tập, số câu quiz, phần tự soạn, câu có đáp án chưa chắc, và lỗi in hoặc chỗ không đọc được trong sách.
