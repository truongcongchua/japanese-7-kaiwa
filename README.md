# Tiếng Nhật 7: web ôn tập

Trang web nhỏ để ôn môn Tiếng Nhật 7, soạn theo hai cuốn sách:

- **会話に挑戦！** (gọi tắt là Kaiwa): luyện hội thoại và đóng vai.
- **トピックによる日本語総合演習** (gọi tắt là Topic): đọc hiểu, ngữ pháp và nói theo chủ đề.

Nội dung ở mức N3 trở xuống, câu ngắn để dễ thuộc. Chữ Hán có furigana, câu tiếng Nhật có bản dịch tiếng Việt.

![Trang chủ](docs/trang-chu.png)

## Mở web

**Vào thẳng: https://tiengnhat7-kaiwa.web.app** (đăng nhập Google thì đổi máy vẫn còn tiến trình)

> [!TIP]
> ### Muốn giữ một bản trên máy
>
> 1. **[Tải file ZIP](https://github.com/truongcongchua/japanese-7-kaiwa/archive/refs/heads/main.zip)** rồi giải nén.
> 2. Bấm đúp vào **`index.html`** để mở bằng trình duyệt.

Nếu muốn chạy qua server trên máy:

```bash
git clone https://github.com/truongcongchua/japanese-7-kaiwa.git
cd japanese-7-kaiwa
python -m http.server 5177
```

Sau đó vào http://localhost:5177.

Font chữ lấy từ Google Fonts. Khi không có mạng, web vẫn dùng được với font có sẵn trên máy.

## Học được gì

### Kaiwa

Mỗi bài có bốn phần:

1. **Từ vựng, mẫu câu.** Mẫu nào sách chia lịch sự và thân mật thì ghi rõ từng loại.
2. **Kaiwa mẫu.** Hội thoại đi theo các bước 会話の流れ (nagare) của sách. Có thể nghe cả bài, tự điền chỗ trống, hoặc chọn một vai để tự nói.
3. **Tình huống.** Hội thoại cho các đề đóng vai ở cuối bài.
4. **Quiz.**

Ngoài ra có **Bốc tình huống** để tập như khi thi nói: chọn bài, bốc ngẫu nhiên một tình huống, mỗi người lật một thẻ A hoặc B. Thẻ gồm 役割, 状況, すること như role card trong sách. Mỗi bài có một cặp thẻ của sách, các cặp cho tình huống cuối bài là tự soạn.

![Kaiwa mẫu theo nagare](docs/kaiwa.png)

### Topic

Mỗi bài cũng có bốn phần: **Từ vựng**, **Ngữ pháp**, **Bài tập** và **Quiz**. Phần bài tập gồm bài đọc có bản dịch, câu ○×, câu hỏi đọc hiểu, hoàn thành câu, bài nói và viết.

### Quiz

Hơn 3.000 câu, chia theo dạng:

- cách đọc chữ Hán, nghĩa của từ
- chia động từ, tính từ
- chọn mẫu ngữ pháp
- sắp xếp câu, có cả câu ★ như đề JLPT
- điền vào đoạn văn hoặc hội thoại
- riêng Kaiwa: chọn câu tiếng Nhật ứng với câu tiếng Việt, chọn câu đáp hợp tình huống
- riêng Topic: cách viết chữ Hán, từ hợp ngữ cảnh, từ gần nghĩa, cách dùng từ, đọc hiểu

Có thể luyện từng dạng, mỗi vòng tối đa 15 câu và ưu tiên câu chưa đúng, hoặc làm đề tổng hợp 20 câu.

![Các dạng quiz](docs/quiz.png)

### Mẹo khi học

- Tắt **Furigana** hoặc **Nghĩa Việt** ở góc trên để tự kiểm tra.
- Ở câu chọn đáp án, bấm phím `1` đến `4` thay cho chuột.
- Tiến trình lưu ngay trong trình duyệt. Trên bản web có nút **Đăng nhập**, đăng nhập bằng Google thì đổi máy vẫn còn. Bản tải ZIP chỉ lưu trên máy.
- Phần nghe dùng giọng đọc của trình duyệt, nên máy cần có giọng tiếng Nhật.

## Các bài đã có

**Kaiwa: 13 bài**

| Bài | Nội dung | Số từ | Số câu quiz |
|---|---|---|---|
| 2 | Chỉ cách nấu món ăn nước mình | 82 | 213 |
| 3 | Mời thầy cô đi nhậu | 45 | 162 |
| 4 | Từ chối lời mời của thầy cô | 39 | 141 |
| 5 | An ủi, động viên bạn | 46 | 149 |
| 8 | Tả triệu chứng cho bác sĩ | 63 | 200 |
| 9 | Trình báo mất ví | 54 | 173 |
| 12 | Xin phép đổi ngày | 46 | 161 |
| 13 | Nhờ vả trong đời sống hằng ngày | 48 | 174 |
| 14 | Nhờ thầy cô sửa lại | 37 | 128 |
| 15 | Đề nghị giúp đỡ | 39 | 149 |
| 16 | Báo nhầm món đã gọi | 60 | 185 |
| 19 | Bàn chọn nơi đi tập trung | 59 | 198 |
| 22 | Trao đổi ý kiến với bạn | 63 | 190 |

Các bài còn lại của sách không nằm trong phần cần ôn nên để trống.

**Topic: 4 bài**

| Bài | Nội dung | Số từ | Số câu quiz |
|---|---|---|---|
| 2 | Mua sắm, cửa hàng tiện lợi | 69 | 249 |
| 3 | Lễ hội | 83 | 276 |
| 4 | Quà tặng (tự soạn) | 49 | 206 |
| 5 | Truyền thông đại chúng | 66 | 240 |

Bài 4 của Topic được tự soạn theo chủ đề, vì bản sách dùng để soạn chỉ có trang bìa của bài này.

## Cấu trúc thư mục

```
index.html          trang duy nhất của web
css/style.css       giao diện
js/app.js           hiển thị bài học và chạy quiz
js/progress.js      lưu tiến trình trên máy
js/account.js       đăng nhập Google, đồng bộ tiến trình (chỉ chạy trên Firebase Hosting)
firebase.json       cấu hình deploy, danh sách file không đưa lên
firestore.rules     quyền: mỗi người chỉ đọc và ghi tiến trình của mình
data/index.js       mục lục hai cuốn sách
data/kaiwa-XX.js    nội dung bài Kaiwa, kèm kaiwa-XX-quiz.js
data/role-cards.js  role card A/B cho phần bốc tình huống
data/topic-XX.js    nội dung bài Topic, kèm topic-XX-quiz.js
data/quiz-kanji.js  chữ và cách đọc dễ nhầm, dùng làm đáp án nhiễu
tools/check-quiz.js lệnh kiểm tra dữ liệu
docs/               ảnh trong README
AGENT.md            quy trình soạn bài
```

Web viết bằng HTML, CSS và JavaScript thuần, không có bước build.

## Thêm hoặc sửa bài

Quy trình đầy đủ nằm trong [AGENT.md](AGENT.md). Tóm tắt:

1. Tạo hoặc sửa file bài và file quiz trong `data/`. Chữ Hán viết kèm cách đọc: `{漢字|かんじ}`.
2. Bài mới thì thêm hai thẻ `<script>` vào `index.html`, trước `js/app.js`.
3. Kiểm tra bằng Node.js:

```bash
node tools/check-quiz.js            # mọi bài
node tools/check-quiz.js kaiwa-19   # một bài
```

Lệnh báo chữ Hán thiếu furigana và câu quiz thiếu đáp án. Mỗi bài phải in ra `loi: []`. Lệnh không biết một câu có hai đáp án đúng hay không, nên vẫn cần đọc lại bằng mắt.

Thấy câu nào sai hoặc khó hiểu, bạn cứ mở [issue](https://github.com/truongcongchua/japanese-7-kaiwa/issues), nhớ ghi số bài và câu đó.

## Đưa bản mới lên web

Push lên `main` là đủ: GitHub Actions chạy `tools/check-quiz.js`, không có lỗi thì tự deploy (`.github/workflows/deploy.yml`). Riêng khi sửa `firestore.rules` thì deploy bằng tay:

```bash
npx firebase-tools deploy --only firestore --project tiengnhat7-kaiwa
```

Thử đăng nhập và đồng bộ trên máy (cần Java 21 trở lên), không đụng tới dữ liệu thật:

```bash
npx firebase-tools emulators:start --project demo-n7
```

Mã của mỗi câu quiz lấy từ nội dung câu, nên sửa câu nào thì tiến trình của riêng câu đó tính lại từ đầu.

## Nguồn và bản quyền

Đây là tài liệu tự học, không phải sản phẩm của tác giả hay nhà xuất bản hai cuốn sách. Bản quyền nội dung lấy từ sách, gồm đề bài và bài đọc, thuộc về tác giả và nhà xuất bản. Repo không kèm file sách.

Sách không có đáp án. Đáp án, lời giải và bản dịch ở đây đều tự soạn, nên có thể còn sai sót.
