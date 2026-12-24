// Kiểm tra dữ liệu và quiz: node tools/check-quiz.js [topic-3 kaiwa-4 ...]. Bỏ trống thì kiểm tra mọi bài. Danh sách "loi" phải rỗng.
globalThis.window = globalThis;
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const m of html.matchAll(/src="(data\/[^"]+)"/g)) require(path.join(root, m[1])); // đúng thứ tự nạp của trang
const app = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
const cut = (a, b) => app.slice(app.indexOf(a), app.indexOf(b));
const plain = s => s.replace(/\{([^|{}]+)\|[^{}]+\}/g, "$1");
const { parseBank } = new Function("N7", "plain", app.match(/  const shuffle = a =>[\s\S]*?;\n/)[0] + cut("  const PARTS = [", "  function quizHub(") + "return { parseBank };")(N7, plain);
// Role card (data/role-cards.js): đủ cặp cho role card của sách và mọi tình huống, đủ furigana
const cardErrors = (id, L) => {
  if (!L.model) return [];
  const list = N7.cards[id] || [], loi = [];
  if (list.length !== L.situations.length + 1) loi.push(`role card: có ${list.length} cặp, cần ${L.situations.length + 1}`);
  for (const pair of list) for (const c of pair) {
    if (pair.length !== 2 || c.length < 4 || c.slice(0, 3).some(t => !t)) loi.push("role card thiếu phần: " + c[0]);
    if (c[3].filter(Boolean).length !== 3 || (c[4] && !(c[4][2] && c[4][3].length === c[4][1].length))) loi.push("role card thiếu bản dịch: " + c[1]);
    for (const t of c.flat(2)) if (/[\u4e00-\u9fff]/.test(t.replace(/\{[^|{}]+\|[^{}]+\}/g, ""))) loi.push("thiếu furigana: " + t);
  }
  return loi;
};
const args = process.argv.slice(2), full = args.includes("-v");
const pick = args.filter(a => a !== "-v");
for (const id of pick.length ? pick : Object.keys(N7.lessons)) {
  const L = N7.lessons[id], loi = cardErrors(id, L);
  const go = x => {
    if (typeof x === "string") { if (!/chữ [金木]/.test(x) && /[\u4e00-\u9fff]/.test(x.replace(/\{[^|{}]+\|[^{}]+\}/g, ""))) loi.push("thiếu furigana: " + x); }
    else if (x && typeof x === "object") for (const i in x) if (!(x.type === "fill" && i === "a")) go(x[i]);
  };
  for (const k in L) if (k !== "quiz") go(L[k]);
  for (const e of L.exercises || []) if (e.type !== "read") for (const i of e.items) if (!i[2] || !i[3]) loi.push("bài tập thiếu bản dịch: " + i[0]);
  for (const k in L.quizVi) if (L.quizVi[k].length !== L.quiz[k].length) loi.push(`quizVi ${k}: có ${L.quizVi[k].length}, cần ${L.quiz[k].length}`);
  if (Array.isArray(L.quiz)) { console.log(id, "quiz kiểu cũ:", L.quiz.length, loi); continue; }
  for (const k in L.quiz) for (const x of L.quiz[k]) go(k === "chia" ? [x[0], x[1], x[3]] : x);
  const bank = parseBank(L), so = {};
  for (const k in bank) {
    if (bank[k].length) so[k] = bank[k].length;
    for (const x of bank[k]) for (let r = 0; r < 20; r++) {
      const q = x.make();
      if (!q.q || !q.why || (q.type === "choice" && (q.o.length !== 4 || q.o.includes(undefined) || new Set(q.o.map(plain)).size !== 4))) { loi.push(`${k}: ${plain(q.q || x.id)} → ${(q.o || []).join(" / ")}`); break; }
      if (!r && q.type !== "order" && !(k === "doan-van" ? q.textVi : k === "doc-hieu" ? q.vi && q.textVi : q.vi)) loi.push(`thiếu bản dịch: ${x.id}`);
      if (!r && /^[dv]:/.test(x.id) && q.why.includes("<br>") !== q.vi.includes("<br>")) loi.push(`thiếu bản dịch câu ví dụ (N7.dich): ${plain(q.why)}`);
      if (full && !r) console.log(k, "|", plain(q.q), "|", (q.o || q.a).map(plain).join(" / "));
    }
  }
  const ids = Object.values(bank).flat().map(x => x.id);
  if (new Set(ids).size !== ids.length) loi.push("có câu trùng nhau");
  console.log(JSON.stringify({ bai: id, tu: L.vocab.length, sao: L.vocab.filter(w => w[2]).length, mau: L.patterns.length, baitap: (L.exercises || L.situations).map(e => e.items ? e.items.length : e.dialogue ? 1 : 0), quiz: ids.length, theoDang: so }), "loi:", loi);
}
