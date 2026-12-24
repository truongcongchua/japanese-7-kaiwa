(() => {
  const app = document.getElementById("app");
  const root = document.documentElement;
  const $ = (s, el = app) => el.querySelector(s);
  const $$ = (s, el = app) => [...el.querySelectorAll(s)];

  /* ---------- Lưu trên máy ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("n7-" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("n7-" + k, JSON.stringify(v)); } catch { /* chế độ riêng tư */ } }
  };

  /* ---------- Chữ: {漢字|かんじ} và [[chỗ trống]] ---------- */
  const ruby = s => s.replace(/\{([^|}]+)\|([^}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>");
  const plain = s => s.replace(/\{([^|}]+)\|[^}]+\}/g, "$1").replace(/\[\[|\]\]/g, "");
  const ja = (s, tag = "span", cls = "") => `<${tag} lang="ja"${cls ? ` class="${cls}"` : ""}>${ruby(s)}</${tag}>`;
  const vi = (s, tag = "p") => `<${tag} class="vi">${ruby(s)}</${tag}>`;
  const mark = s => s.replace(/\[\[/g, "<u>").replace(/\]\]/g, "</u>");
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Giọng đọc của trình duyệt ---------- */
  let playing = 0;
  const stop = () => { playing++; window.speechSynthesis?.cancel(); };
  const speak = (text, pitch = 1) => new Promise(done => {
    if (!window.speechSynthesis) return done();
    const u = new SpeechSynthesisUtterance(plain(text));
    u.lang = "ja-JP"; u.rate = .9; u.pitch = pitch;
    const v = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-").startsWith("ja"));
    if (v) u.voice = v;
    u.onend = u.onerror = () => done();
    speechSynthesis.speak(u);
  });
  const playBtn = text => `<button type="button" class="play" data-say="${plain(text)}" aria-label="Nghe: ${plain(text)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5v5h3.5L11 16.5v-13L6.5 7.5zM14 7a4 4 0 0 1 0 6M16 4.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></button>`;

  /* ---------- Nhân vật A và B ---------- */
  const face = (who, open) => {
    const hair = who === "A"
      ? `<path d="M22 58C16 22 42 10 64 12c26-4 44 14 38 46-6-14-16-20-26-24-14 10-38 8-54 24z"/>`
      : `<path d="M20 96C8 40 26 10 60 10s52 30 40 86c-10 4-14 0-14 0V52C70 50 56 42 50 32 46 44 40 50 34 54v42s-6 4-14 0z"/>`;
    const shirt = who === "A" ? "#ffd84a" : "#fff";
    return `<svg class="face" viewBox="0 0 120 130" aria-hidden="true" stroke="#1d1b4c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path d="M14 128c2-22 20-30 46-30s44 8 46 30z" fill="${shirt}"/><circle cx="60" cy="62" r="38" fill="#ffe9dc"/>
      <g fill="#1d1b4c">${hair}</g><path d="M46 64v6M74 64v6" stroke-width="5"/>
      ${open ? `<path d="M50 80h20c0 14-20 14-20 0z" fill="#ff8370"/>` : `<path d="M52 82c4 5 12 5 16 0" fill="none"/>`}</svg>`;
  };

  /* ---------- Mục lục ---------- */
  const all = b => N7.books[b].parts.flatMap(p => p.lessons);
  const doneCount = b => all(b).filter(l => N7P.started(`${b}-${l[0]}`)).length;
  const bankIds = {};
  const score = key => {
    if (!N7.lessons[key] || !N7P.started(key)) return null;
    const ids = bankIds[key] ||= [...new Set(Object.values(parseBank(N7.lessons[key])).flat().map(x => x.id))];
    return [ids.filter(id => N7P.isOk(key, id)).length, ids.length];
  };
  const state = (b, n) => {
    const s = score(`${b}-${n}`);
    if (s) return `<span class="state done">Quiz ${s[0]}/${s[1]}</span>`;
    return N7.lessons[`${b}-${n}`] ? `<span class="state ready">Học được</span>` : `<span class="state">Để trống</span>`;
  };
  const BOOK = { kaiwa: ruby("{会話|かいわ}に{挑戦|ちょうせん}！"), topic: ruby("トピックによる{日本語|にほんご}{総合|そうごう}{演習|えんしゅう}") };
  const tocKaiwa = h => `<section class="toc" data-book-page="kaiwa"><div class="wrap"><${h} style="font-size:34px" lang="ja">${BOOK.kaiwa}</${h}><p>22 bài, chia theo ba chặng của sách.</p><a class="btn main tdraw" href="#/kaiwa/boc">Bốc tình huống</a>
    ${N7.books.kaiwa.parts.map(p => `<div class="part"><div class="part-h">${ja(p.title, "h3")}${vi(p.vi)}</div><ul class="rows">
      ${p.lessons.map(([n, t, v]) => `<li><a href="#/kaiwa/${n}"><span class="num">${n}</span><span>${ja(t, "strong")}${vi(v, "span")}</span>${state("kaiwa", n)}</a></li>`).join("")}</ul></div>`).join("")}</div></section>`;
  const tocTopic = h => `<section class="toc" data-book-page="topic"><div class="wrap"><${h} style="font-size:34px" lang="ja">${BOOK.topic}</${h}><p>Các chủ đề có trong file sách của bạn.</p>
    <ul class="units">${all("topic").map(([n, t, v]) => `<li><a href="#/topic/${n}"><span class="num">${n}</span>${ja(t, "strong")}${vi(v)}${state("topic", n)}</a></li>`).join("")}</ul></div></section>`;

  // Nút mở lại phần đang học dở
  const resume = () => {
    const [book, n, tab] = N7P.last()?.[0].split("/") || [], t = TABS[book]?.find(x => x[0] === tab);
    return t && N7.lessons[`${book}-${n}`] ? `<a class="btn main resume" href="#/${book}/${n}/${tab}">Học tiếp: ${book === "kaiwa" ? "Kaiwa" : "Topic"} bài ${n}, ${t[1]}</a>` : "";
  };
  const home = () => {
    app.innerHTML = `<section class="hero"><div class="wrap talk">
      <div class="say">${face("A", true)}<div class="bubble l"><h1 lang="ja">${ruby("{今日|きょう}は、{何|なに}を{練習|れんしゅう}しますか。")}</h1>${vi("Hôm nay mình luyện gì nhỉ?")}${resume()}</div></div>
      <div class="say me"><div class="replies">
        <a class="bubble r reply" style="--bg:var(--kaiwa)" href="#/kaiwa"><h2 lang="ja">${BOOK.kaiwa}</h2><p>Mẫu câu, hội thoại mẫu và tình huống đóng vai.</p><small>Đã làm quiz ${doneCount("kaiwa")}/${all("kaiwa").filter(l => N7.lessons[`kaiwa-${l[0]}`]).length} bài</small></a>
        <a class="bubble r reply" style="--bg:var(--topic)" href="#/topic"><h2 lang="ja">トピック</h2><p>Từ vựng, ngữ pháp và bài tập theo chủ đề.</p><small>Đã làm quiz ${doneCount("topic")}/${all("topic").length} bài</small></a>
      </div>${face("B")}</div></div></section>${tocKaiwa("h2")}${tocTopic("h2")}`;
  };

  /* ---------- Từ vựng và mẫu câu ---------- */
  function vocab(el, list, title) {
    let mode = "list", i = 0, flipped = false, deck = list;
    const draw = () => {
      el.innerHTML = `<div class="bar"><h2>${title}</h2><div class="seg" role="group" aria-label="Cách xem từ vựng">
        <button type="button" data-m="list" aria-pressed="${mode === "list"}">Danh sách</button><button type="button" data-m="card" aria-pressed="${mode === "card"}">Lật thẻ</button></div></div>` +
        (mode === "list"
          ? `<div class="words">${list.map(([w, m, k]) => `<div class="word">${playBtn(w)}${ja(w, "b", k ? "key" : "")}${vi(m, "span")}</div>`).join("")}</div>
             ${list.some(w => w[2]) ? `<p class="legend"><i>Từ tô vàng</i> là từ sách đánh dấu *, hay dùng và nên thuộc.</p>` : ""}`
          : `<div class="flash"><button type="button" class="fcard" aria-live="polite">${flipped ? `${ja(deck[i][0], "b")}${vi(deck[i][1], "span")}` : `<b lang="ja">${plain(deck[i][0])}</b><em>Bấm để xem cách đọc và nghĩa</em>`}</button>
             <div class="fctl"><button type="button" class="btn" data-go="-1" ${i ? "" : "disabled"}>Từ trước</button><span>${i + 1}/${deck.length}</span><button type="button" class="btn main" data-go="1">${i < deck.length - 1 ? "Từ tiếp" : "Trộn lại"}</button></div></div>`);
      $$("[data-m]", el).forEach(b => b.onclick = () => { mode = b.dataset.m; flipped = false; draw(); $(`[data-m=${mode}]`, el).focus(); });
      const c = $(".fcard", el);
      if (c) c.onclick = () => { flipped = !flipped; draw(); $(".fcard", el).focus(); };
      $$("[data-go]", el).forEach(b => b.onclick = () => {
        const d = +b.dataset.go; i += d; flipped = false;
        if (i >= deck.length) { deck = shuffle(list); i = 0; }
        draw(); ($(`[data-go="${d}"]:not(:disabled)`, el) || $(".fcard", el)).focus();
      });
    };
    draw();
  }
  const patterns = list => {
    let g;
    return `<div class="pats">${list.map(p => {
      const head = p.group && p.group !== g ? `<h3 class="pgroup">${g = p.group}</h3>` : "";
      return `${head}<article class="pat"><div>${ja(p.p, "h3")}${p.form ? ja(p.form, "p", "form") : ""}${vi(p.vi)}</div>
        <div><div class="exl">${ja(p.ex, "p")}${playBtn(p.ex)}</div>${vi(p.exvi)}${p.note ? `<p class="note">${ruby(p.note)}</p>` : ""}</div></article>`;
    }).join("")}</div>`;
  };

  /* ---------- Hội thoại theo 会話の流れ ---------- */
  function dialogue(el, d, title, sub = "") {
    let mode = "read";
    const hasBlank = d.flow.some(s => s.lines.some(l => l[1].includes("[[")));
    const modes = [["read", "Đọc cả bài"], ...(hasBlank ? [["blank", "Tự điền chỗ trống"]] : []), ["A", `Đóng vai ${ja(d.a)}`], ["B", `Đóng vai ${ja(d.b)}`]];
    const text = s => ruby(s.replace(/\[\[(.+?)\]\]/g, (_, a) => mode === "blank" ? `<button type="button" class="blank" data-a="${a}">bấm để mở</button>` : `<span class="blank">${a}</span>`));
    const inner = ([, t, v]) => ja(t.includes("[[") ? "" : t, "p").replace(/><\/p>$/, `>${text(t)}</p>`) + vi(v);
    const draw = () => {
      stop();
      el.innerHTML = `<div class="bar"><h2>${title}</h2><button type="button" class="btn main" data-play>Nghe cả bài</button></div>
        ${sub}<p class="scene">${d.scene}</p>
        <div class="bar"><div class="seg" role="group" aria-label="Cách luyện">${modes.map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${k === mode}">${n}</button>`).join("")}</div></div>
        <div>${d.flow.map((s, i) => `<section class="step"><div class="rail"><div><i>${i + 1}</i><div>${ja(s.step, "strong")}${vi(s.vi, "span")}</div></div></div><div class="lines">
          ${s.lines.map((l, j) => {
            const b = l[0] === "B", av = `<div class="who">${face(d.faces ? d.faces[b ? 1 : 0] : l[0])}${ja(b ? d.b : d.a)}</div>`;
            const bub = `<div class="bubble ${b ? "r" : "l"}" data-l="${i}-${j}">${l[0] === mode ? `<button type="button" class="hide" data-l="${i}-${j}">Tự nói, rồi bấm để xem</button>` : inner(l)}</div>`;
            return `<div class="line ${b ? "b" : "a"}" id="l${i}-${j}">${b ? bub + av : av + bub}</div>`;
          }).join("")}</div></section>`).join("")}</div>`;
      $$("[data-m]", el).forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); $(`[data-m=${mode}]`, el).focus(); });
      $$(".hide", el).forEach(b => b.onclick = () => { const [i, j] = b.dataset.l.split("-"); b.parentNode.innerHTML = inner(d.flow[i].lines[j]); });
      $$("button.blank", el).forEach(b => b.onclick = () => { const s = document.createElement("span"); s.className = "blank"; s.innerHTML = ruby(b.dataset.a); b.replaceWith(s); });
      const pb = $("[data-play]", el);
      pb.onclick = async () => {
        const was = pb.dataset.on; stop();
        if (was) return;
        const me = playing; pb.dataset.on = 1; pb.textContent = "Dừng";
        for (let i = 0; i < d.flow.length && me === playing; i++) for (let j = 0; j < d.flow[i].lines.length && me === playing; j++) {
          const l = $(`#l${i}-${j}`, el), st = l.closest(".step");
          l.classList.add("now"); st.classList.add("on"); l.scrollIntoView({ block: "center" });
          await speak(d.flow[i].lines[j][1], d.flow[i].lines[j][0] === "A" ? .85 : 1.2);
          l.classList.remove("now"); st.classList.remove("on");
        }
        delete pb.dataset.on; pb.textContent = "Nghe cả bài";
      };
    };
    draw();
  }

  function situations(el, list, n) {
    let cur = 0;
    const draw = () => {
      el.innerHTML = `<div class="bar"><h2>Chọn tình huống để luyện</h2>${n ? `<a class="btn" href="#/kaiwa/boc/${n}">Bốc ngẫu nhiên</a>` : ""}</div><div class="themes">${list.map((s, i) => `<button type="button" class="theme" data-i="${i}" aria-pressed="${i === cur}"><span class="n">${i + 1}</span>${ja(s.t, "b")}${vi(s.vi, "span")}</button>`).join("")}</div><div class="slotd"></div>`;
      const s = list[cur], box = $(".slotd", el);
      if (s.dialogue) dialogue(box, s.dialogue, `Tình huống ${cur + 1}`, vi(s.vi));
      else box.innerHTML = `<div class="empty"><h2>Chưa có bài hội thoại cho tình huống ${cur + 1}</h2><p>Thử tự nói theo ba bước: chào hỏi, gây ấn tượng, kết thúc.</p></div>`;
      $$(".theme", el).forEach(b => b.onclick = () => { stop(); cur = +b.dataset.i; draw(); $(`[data-i="${cur}"]`, el).focus({ preventScroll: true }); });
    };
    draw();
  }

  /* ---------- Bốc tình huống: hai role card A, B như khi thi nói ---------- */
  function draw(only) {
    const nums = all("kaiwa").map(l => l[0]).filter(n => N7.cards[`kaiwa-${n}`]);
    const saved = store.get("draw", {});
    let on = nums.includes(only) ? [only] : (saved.on || nums).filter(n => nums.includes(n)), used = saved.used || [], cur = null, next = null, timers = [];
    if (!on.length) on = nums;
    const save = () => store.set("draw", { on, used });
    const pool = () => on.flatMap(n => N7.cards[`kaiwa-${n}`].map((_, i) => `${n}-${i}`));
    const left = () => pool().filter(x => !used.includes(x));
    app.innerHTML = `<section class="draw" data-book-page="kaiwa"><div class="wrap"><h1>Bốc tình huống</h1><p>Bốc một tình huống như khi thi nói. Mỗi người lật một thẻ, đọc vai của mình rồi nói.</p>
      <fieldset class="picks"><legend>Bốc trong các bài</legend><button type="button" class="pick" data-n="all">Tất cả</button>${nums.map(n => `<button type="button" class="pick" data-n="${n}">${n}</button>`).join("")}</fieldset>
      <div class="table"><div class="slots" aria-hidden="true">${["Bài", "Tình huống"].map(t => `<div class="reel"><small>${t}</small><div class="win"><div class="strip"><b>?</b></div></div></div>`).join("")}</div><div><button type="button" class="btn main" data-draw>Bốc</button><p data-left role="status"></p></div></div>
      <div data-deal></div><div data-sample></div></div></section>`;
    const deal = $("[data-deal]"), sample = $("[data-sample]"), go = $("[data-draw]");
    const info = () => {
      $$(".pick").forEach(b => b.setAttribute("aria-pressed", b.dataset.n === "all" ? on.length === nums.length : on.length < nums.length && on.includes(+b.dataset.n)));
      const n = left().length;
      $("[data-left]").textContent = n ? `Còn ${n}/${pool().length} tình huống chưa bốc` : "Đã bốc hết, lần sau sẽ trộn lại từ đầu";
    };
    $$(".pick").forEach(b => b.onclick = () => {
      const n = +b.dataset.n;
      if (b.dataset.n === "all") on = nums;
      else if (on.length === nums.length) on = [n];
      else on = on.includes(n) ? on.filter(x => x !== n) : nums.filter(x => x === n || on.includes(x));
      if (!on.length) on = nums;
      save(); info();
    });
    const row = (k, t, v) => `<div><dt lang="ja">${ruby(k)}</dt><dd>${ja(t, "p")}${vi(v)}</dd></div>`;
    const card = (who, [r, s, t, v, x], f) => `<div class="rcard" data-who="${who}">
      <button type="button" class="rback">${face(f)}<b>${who}</b><span>Bấm để lật</span></button>
      <article class="rfront" tabindex="-1" aria-label="Role card ${who}" inert><h2 lang="ja">ロールカード ${who}</h2>
        <dl>${row("{役割|やくわり}", r, v[0])}${row("{状況|じょうきょう}", s, v[1])}${row("すること", t, v[2])}</dl>
        ${x ? `<div class="rextra">${ja(x[0], "h3")}${vi(x[2])}<ul>${x[1].map((l, k) => `<li>${ja(l)}${vi(x[3][k])}</li>`).join("")}</ul></div>` : ""}<button type="button" class="btn" data-hide>Úp lại</button></article></div>`;
    const flip = (el, open) => {
      el.classList.toggle("open", open); el.classList.add("dealt");
      $(".rback", el).inert = open; $(".rfront", el).inert = !open;
      $(open ? ".rfront" : ".rback", el).focus({ preventScroll: true });
    };
    function show() {
      const [n, i] = cur.split("-").map(Number), L = N7.lessons[`kaiwa-${n}`], d = i ? L.situations[i - 1].dialogue : L.model, two = N7.cards[`kaiwa-${n}`][i];
      deal.innerHTML = `<div class="bar"><div><h2>Bài ${n}, ${i ? `tình huống ${i} cuối bài` : "role card trong sách"}</h2><p lang="ja">＊${d.flow[0].lines[0][0]}さんから{0}</p>${vi(`${d.flow[0].lines[0][0]} nói trước.`)}</div><button type="button" class="btn" data-sam>Xem hội thoại mẫu</button></div>
        <div class="rcards">${card("A", two[0], d.faces ? d.faces[0] : "A")}${card("B", two[1], d.faces ? d.faces[1] : "B")}</div>`.replace("{0}", ruby("{話|はな}しましょう"));
      $$(".rcard", deal).forEach(c => { $(".rback", c).onclick = () => flip(c, true); $("[data-hide]", c).onclick = () => flip(c, false); });
      $("[data-sam]", deal).onclick = e => { e.target.remove(); dialogue(sample, d, "Hội thoại mẫu"); sample.scrollIntoView({ block: "start" }); };
    }
    // Máy quay số: ô "Bài" dừng trước, ô "Tình huống" chậm dần rồi mới dừng
    const reels = $$(".reel"), label = i => +i ? i : "Mẫu", some = (a, k) => Array.from({ length: k }, () => a[Math.random() * a.length | 0]);
    const spin = (r, list, ms) => {
      const s = $(".strip", r), cells = [s.lastElementChild.textContent, ...list];
      r.classList.remove("hit");
      s.style.transition = "none"; s.style.transform = "none";
      s.innerHTML = cells.map(x => `<b>${x}</b>`).join("");
      s.offsetHeight; // vẽ lại từ đầu dải số trước khi quay
      s.style.transition = `transform ${ms}ms cubic-bezier(.2, .55, .12, 1)`;
      s.style.transform = `translateY(${-100 * (cells.length - 1) / cells.length}%)`;
    };
    const land = (r, x) => { const s = $(".strip", r); s.style.transition = "none"; s.style.transform = "none"; s.innerHTML = `<b>${x}</b>`; r.classList.add("hit"); };
    const reveal = () => {
      timers.forEach(clearTimeout);
      if (!go.isConnected || !next) return;
      const [n, i] = next.split("-");
      land(reels[0], n); land(reels[1], label(i));
      cur = next; next = null; used.push(cur); save(); info(); show();
      go.textContent = "Bốc tiếp";
      $(".rback", deal).focus({ preventScroll: true });
      timers = [setTimeout(() => deal.isConnected && deal.scrollIntoView({ block: "start" }), 500)];
    };
    go.onclick = () => {
      if (next) return reveal(); // bấm lần nữa thì dừng ngay
      stop(); timers.forEach(clearTimeout);
      let l = left();
      if (!l.length) { const p = pool(); used = used.filter(x => !p.includes(x)); l = p.length > 1 ? p.filter(x => x !== cur) : p; }
      next = l[Math.random() * l.length | 0];
      deal.innerHTML = sample.innerHTML = "";
      const [n, i] = next.split("-"), one = on.length === 1, t = one ? 300 : 2200;
      const say = x => { $("[data-left]").textContent = x; };
      go.textContent = "Dừng luôn";
      say(one ? "Tình huống nào đây…" : "Bài mấy đây…");
      spin(reels[0], one ? [n] : [...some(on, 24), n], t);
      spin(reels[1], [...some(N7.cards[`kaiwa-${n}`].map((_, k) => label(k)), 40), label(i)], t + 2000);
      timers = [setTimeout(() => { land(reels[0], n); say(`Bài ${n}! Tình huống nào đây…`); }, t), setTimeout(reveal, t + 2200)];
    };
    info();
  }

  /* ---------- Bài tập trong sách ---------- */
  function exercises(el, list) {
    el.innerHTML = list.map((e, i) => `<section class="sec${e.type === "read" ? " read" : ""}"><div class="bar"><div>${ja(e.title, "h2")}<p>${e.vi}</p></div></div><ol class="ex">${e.items.map((q, j) => `<li><span class="n">${j + 1}</span>${e.type === "read" ? ja(mark(q[0]), "p", "q") : `<div>${ja(mark(q[0]), "p", "q")}${vi(q[3])}</div>`}
      ${e.type === "read" ? playBtn(q[0]) + vi(q[1]) : e.type === "tf" ? `<div class="ox"><button type="button" data-q="${i}-${j}-1" aria-label="Đúng">○</button><button type="button" data-q="${i}-${j}-0" aria-label="Sai">×</button></div>` : `<button type="button" class="hide" data-o="${i}-${j}">Xem đáp án gợi ý</button>`}</li>`).join("")}</ol></section>`).join("");
    const fb = (li, html, bad) => { $(".fb", li)?.remove(); li.insertAdjacentHTML("beforeend", `<p class="fb${bad ? " bad" : ""}" role="status">${html}</p>`); };
    $$("[data-q]", el).forEach(b => b.onclick = () => {
      const [i, j, v] = b.dataset.q.split("-").map(Number), q = list[i].items[j], ok = !!v === q[1], li = b.closest("li");
      $$(".ox button", li).forEach(x => x.className = ""); b.className = ok ? "ok" : "no";
      fb(li, `<b>${ok ? "Đúng." : "Chưa đúng."}</b> ${ruby(q[2])}`, !ok);
    });
    $$("[data-o]", el).forEach(b => b.onclick = () => { const [i, j] = b.dataset.o.split("-"), q = list[i].items[j]; fb(b.closest("li"), `${ja(q[1], "b")}${vi(q[2], "span")}`); b.remove(); });
  }

  /* ---------- Quiz ---------- */
  function quiz(el, bank, key, hub) {
    let qs, i, log;
    const start = list => { qs = list; i = 0; log = []; ask(); };
    const norm = s => s.replace(/[\s。、.]/g, "");
    const TASK = { choice: "Chọn đáp án đúng", fill: "Điền vào chỗ trống", order: "Xếp thành câu tiếng Nhật" };
    // Đáp án câu điền: ghép chữ Hán với cách đọc cũng có trong danh sách đáp án, bỏ phần kana chung ở đầu và đuôi
    const read = a => {
      const r = a.find(x => /^[ぁ-んァ-ヶー]+$/.test(x));
      if (!r || !/[一-龥々]/.test(a[0])) return a[0];
      const o = a[0][0] === "お" ? 1 : 0;
      let k = 0;
      while (/[ぁ-ん]/.test(a[0].at(-1 - k)) && a[0].at(-1 - k) === r.at(-1 - k)) k++;
      return `${a[0].slice(0, o)}{${a[0].slice(o, a[0].length - k)}|${r.slice(o, r.length - k)}}${a[0].slice(a[0].length - k)}`;
    };
    const answer = q => q.type === "choice" ? q.o[q.a] : q.type === "fill" ? read(q.a) : q.o.join("");
    function ask() {
      const q = qs[i];
      el.innerHTML = `<div class="quiz"><div class="dots" role="img" aria-label="Câu ${i + 1} trên ${qs.length}">${qs.map((_, k) => `<i class="${k < i ? (log[k] ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</div>
        <p class="task">Câu ${i + 1}: ${q.task || TASK[q.type]}</p>${q.text ? `<div class="passage" lang="ja">${ruby(q.text).replace(/\n/g, "<br>")}</div>` : ""}${ja(mark(q.q), "h2", "ask").replace("<h2", `<h2 style="font-family:inherit"`)}<div class="play-area"></div><div class="out" aria-live="polite"></div></div>`;
      const area = $(".play-area", el);
      if (q.type === "choice") {
        const o = shuffle(q.o.map((t, k) => [t, k]));
        area.innerHTML = `<div class="opts${q.o.some(t => plain(t).length > 16) ? " long" : ""}">${o.map(([t, k], n) => `<button type="button" class="btn opt" data-k="${k}"><kbd>${n + 1}</kbd>${ja(t)}</button>`).join("")}</div>`;
        $$(".opt", area).forEach(b => b.onclick = () => {
          const ok = +b.dataset.k === q.a;
          $$(".opt", area).forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("ok"); });
          if (!ok) b.classList.add("no");
          finish(ok);
        });
      } else if (q.type === "fill") {
        area.innerHTML = `<form class="fill"><input lang="ja" autocomplete="off" aria-label="Câu trả lời" placeholder="Kanji hoặc hiragana"><button class="btn main">Kiểm tra</button></form><p class="legend">Gợi ý: ${q.hint}</p>`;
        const inp = $("input", area); inp.focus({ preventScroll: true });
        $("form", area).onsubmit = e => { e.preventDefault(); if (inp.disabled || !norm(inp.value)) return; inp.disabled = true; $("button", area).disabled = true; finish(q.a.includes(norm(inp.value))); };
      } else {
        let picked = [], pool = shuffle(q.o.map((_, k) => k));
        if (pool.every((v, k) => v === k)) pool.reverse();
        const chip = (k, from) => `<button type="button" class="btn chip" data-${from}="${k}">${ja(q.o[k])}</button>`;
        const draw = () => {
          area.innerHTML = `<div class="slot" aria-label="Câu của bạn">${picked.map(k => chip(k, "out")).join("")}</div><div class="chips">${pool.filter(k => !picked.includes(k)).map(k => chip(k, "in")).join("")}</div><button type="button" class="btn main" data-check ${picked.length < q.o.length ? "disabled" : ""}>Kiểm tra</button>`;
          $$("[data-in]", area).forEach(b => b.onclick = () => { picked.push(+b.dataset.in); draw(); ($("[data-in]", area) || $("[data-check]", area)).focus(); });
          $$("[data-out]", area).forEach(b => b.onclick = () => { picked = picked.filter(k => k !== +b.dataset.out); draw(); });
          $("[data-check]", area).onclick = () => { $$("button", area).forEach(b => b.disabled = true); $("[data-check]", area).remove(); finish(picked.every((k, n) => k === n)); };
        };
        draw();
      }
      function finish(ok) {
        log[i] = ok;
        hub?.on(q, ok);
        $(".dots", el).children[i].className = ok ? "ok" : "no";
        $(".out", el).innerHTML = `<div class="result${ok ? "" : " bad"}"><strong>${ok ? "Đúng rồi." : `Chưa đúng. Đáp án: ${ja(answer(q))}`}</strong><p lang="ja">${ruby(q.why)}</p>${q.vi ? vi(q.vi) : ""}${q.textVi && qs[i + 1]?.text !== q.text ? `<div class="vi ptr"><b>Dịch cả đoạn</b><br>${q.textVi.replace(/\n/g, "<br>")}</div>` : ""}<button type="button" class="btn main" data-next>${i < qs.length - 1 ? "Câu tiếp" : "Xem kết quả"}</button></div>`;
        const n = $("[data-next]", el);
        n.onclick = () => { i++; i < qs.length ? ask() : end(); };
        n.focus();
      }
    }
    function end() {
      const ok = log.filter(Boolean).length, wrong = qs.filter((_, k) => !log[k]);
      el.innerHTML = `<div class="quiz end"><p class="score">${ok}/${qs.length}</p><p>${wrong.length ? `Còn ${wrong.length} câu cần xem lại.` : "Bạn trả lời đúng hết."}</p>
        <div class="btns">${wrong.length ? `<button type="button" class="btn main" data-w>Làm lại câu sai</button>` : ""}<button type="button" class="btn" data-r>${hub ? hub.again : "Làm lại từ đầu"}</button>${hub ? `<button type="button" class="btn" data-h>Chọn dạng khác</button>` : ""}</div>
        ${wrong.length ? `<ul class="ex">${wrong.map(q => `<li>${ja(mark(q.q), "p", "q")}<p lang="ja"><b>${ruby(answer(q))}</b></p><p lang="ja">${ruby(q.why)}</p>${q.vi ? vi(q.vi) : ""}</li>`).join("")}</ul>` : ""}</div>`;
      const w = $("[data-w]", el); if (w) w.onclick = () => start(wrong);
      $("[data-r]", el).onclick = () => hub ? hub.next() : start(shuffle(bank));
      const h = $("[data-h]", el); if (h) h.onclick = hub.menu;
    }
    start(bank);
  }

  /* ---------- Quiz theo dạng bài JLPT (cả hai quyển) ---------- */
  const PARTS = [
    ["doc-kanji", "{漢字|かんじ}の{読|よ}み{方|かた}", "Cách đọc chữ Hán", "Từ gạch chân đọc thế nào?"],
    ["viet-kanji", "{漢字|かんじ}の{書|か}き{方|かた}", "Cách viết chữ Hán", "Từ gạch chân viết bằng chữ Hán nào?"],
    ["nghia", "ことばの{意味|いみ}", "Nghĩa của từ", "Chọn từ hoặc nghĩa tương ứng"],
    ["van-canh", "ことばを{選|えら}ぶ", "Chọn từ hợp ngữ cảnh", "Chọn từ hợp với chỗ trống"],
    ["gan-nghia", "{近|ちか}い{意味|いみ}", "Từ gần nghĩa", "Chọn cách nói gần nghĩa với phần gạch chân"],
    ["cach-dung", "ことばの{使|つか}い{方|かた}", "Cách dùng từ", "Câu nào dùng đúng từ này?"],
    ["chia", "{正|ただ}しい{形|かたち}", "Chia động từ, tính từ", "Viết dạng đúng của từ gợi ý"],
    ["ngu-phap", "{文法|ぶんぽう}を{選|えら}ぶ", "Chọn mẫu ngữ pháp", "Chọn mẫu đúng cho chỗ trống"],
    ["sap-xep", "{文|ぶん}の{組|く}み{立|た}て", "Sắp xếp câu", ""],
    ["doan-van", "{文章|ぶんしょう}の{文法|ぶんぽう}", "Điền vào đoạn văn", "Đọc đoạn văn và chọn từ cho chỗ trống"],
    ["doc-hieu", "{読解|どっかい}", "Đọc hiểu", "Đọc rồi trả lời câu hỏi"]
  ];
  PARTS.push(["noi-cau", "{何|なん}と{言|い}う？", "Nói câu này thế nào", "Muốn nói câu này thì nói thế nào?"], ["dap-lai", "{答|こた}え{方|かた}を{選|えら}ぶ", "Đáp lại cho hợp", "Trong tình huống này, câu nào hợp nhất?"]);
  const GROUPS = [["Từ vựng", 0, 6], ["Ngữ pháp", 6, 10], ["Đọc hiểu", 10, 11], ["Luyện nói", 11, 13]];
  const MIXED = { "doc-kanji": 3, "viet-kanji": 2, nghia: 2, "van-canh": 3, "gan-nghia": 1, "cach-dung": 1, chia: 3, "ngu-phap": 3, "sap-xep": 1, "doc-hieu": 1, "noi-cau": 3, "dap-lai": 3 };
  const RB = /\{([^|}]+)\|([^}]+)\}/g;
  const kana = s => s.replace(RB, "$2");
  // Đổi âm dài, âm đục, âm ngắt để tạo cách đọc sai giống đề JLPT
  function misread(r) {
    const out = new Set(), D = "かがきぎくぐけげこごさざしじすずせぜそぞただちぢてでとどはばひびふぶへべほぼ";
    [...r].forEach((c, i) => {
      const a = r.slice(0, i), b = r.slice(i + 1), k = D.indexOf(c);
      if (k >= 0) out.add(a + D[k ^ 1] + b);
      if (c === "う" && i) out.add(a + b);
      if (("ょゅこそごぞどぼ".includes(c) || (c === "よ" && !i)) && !"うんっ".includes(b[0] || "x")) out.add(a + c + "う" + b);
      if (c === "ょ" || c === "ゅ") out.add(a + (c === "ょ" ? "ゅ" : "ょ") + b);
      if (c === "っ") out.add(a + "つ" + b);
    });
    // Chưa đủ thì nhầm thêm: rơi ん, rơi い sau âm e, lẫn つ với ち, く với き
    if (out.size < 4) [...r].forEach((c, i) => {
      const a = r.slice(0, i), b = r.slice(i + 1), k = "つちくき".indexOf(c);
      if (k >= 0 && !/^[ゃゅょ]/.test(b)) out.add(a + "ちつきく"[k] + b);
      if (i && (c === "ん" || (c === "い" && /[えけせてねへめれげぜでべ]$/.test(a)))) out.add(a + b);
      if (c === "ん" && i) out.add(a + "い" + b);
      if (/[けせてめれげで]/.test(c) && !/^[いんっ]/.test(b)) out.add(a + c + "い" + b);
      if (i && "かきくけこさしすせそたてとぱぴぷぺぽ".includes(c) && !/[んっいう]$/.test(a)) out.add(a + "っ" + c + b);
    });
    out.delete(r);
    return shuffle([...out].filter(x => !/^[ぢづ]/.test(x)));
  }
  // Chữ đọc âm Kun: lấy cách đọc của những từ khác có cùng đuôi (読む: のむ, やすむ)
  let kunPool;
  function kunMiss(k, r, tail) {
    kunPool ||= Object.values(N7.lessons).flatMap(l => l.vocab).flatMap(v => [...v[0].matchAll(RB)].filter(m => m[1].length === 1).map(m => [m[1], m[2], v[0].slice(m.index + m[0].length)[0] || ""]));
    const t = tail[0] || "", ok = x => x[0] !== k && x[1] !== r && !(N7.also?.[k] || []).includes(x[1]);
    const same = kunPool.filter(x => ok(x) && x[2] === t).map(x => x[1]), rest = kunPool.filter(x => ok(x) && x[1].length === r.length && /[ぁ-ん]/.test(x[2]) === /[ぁ-ん]/.test(t)).map(x => x[1]);
    return [...new Set([...shuffle([...new Set(same)]), ...shuffle([...new Set(rest)])])].slice(0, 3);
  }
  const base = w => w.replace(/（.*）$|(?<=\})な$|する$|がある／ない$|^～|～.*$/g, "");
  const talk = L => L.model ? [L.model, ...L.situations.map(x => x.dialogue).filter(Boolean)].flatMap(d => d.flow.flatMap(f => f.lines)) : [];
  const pairs = new Map();
  // Độ giống nhau của hai câu (0 đến 1), để không đặt hai câu gần như nhau vào cùng một câu hỏi
  function alike(a, b) {
    const g = t => { if (!pairs.has(t)) pairs.set(t, new Set([...t].slice(1).map((c, i) => t[i] + c))); return pairs.get(t); }, x = g(a), y = g(b);
    let n = 0;
    for (const k of x) if (y.has(k)) n++;
    return n / Math.min(x.size, y.size);
  }
  function sayBank(L) {
    const list = [];
    for (const [ja0, m] of [...L.patterns.map(p => [p.ex, p.exvi]), ...talk(L).map(l => [l[1], l[2]])]) {
      const t = ja0.replace(/\[\[|\]\]/g, ""), n = plain(t).length;
      if (n >= 9 && n <= 45 && !list.some(x => alike(plain(x[0]), plain(t)) > .6 || alike(x[1], m) > .7)) list.push([t, m]);
    }
    return list.map(([t, m]) => ({ id: `s:${plain(t)}`, make: () => ({ type: "choice", q: `“${m}”`, o: [t, ...shuffle(list.filter(x => x[0] !== t && alike(x[1], m) < .45 && alike(plain(x[0]), plain(t)) < .4)).slice(0, 3).map(x => x[0])], a: 0, why: t, vi: m }) }));
  }
  // Tách đoạn thành câu kèm bản dịch; số câu hai bên lệch nhau thì bỏ bản dịch, không ghép bừa
  function split(t, v) {
    const ts = t.split(/(?<=。)/), vs = v.split(/(?<=[.!?…])\s+(?=[\p{Lu}“(①②③])/u), size = s => (s.match(/[。？！]/g) || []).length || 1;
    const same = ts.reduce((n, s) => n + size(s), 0) === vs.length;
    let at = 0;
    return ts.map(s => [s, ts.length === 1 ? v : same ? vs.slice(at, at += size(s)).join(" ") : ""]);
  }
  function sentence(L, w) {
    const all = [...L.patterns.map(p => [p.ex, p.exvi]), ...talk(L).map(l => [l[1], l[2]]), ...(L.exercises || []).flatMap(e => e.items.flatMap(i => e.type === "open" ? [[i[0], i[3]], [i[1], i[2]]] : e.type === "read" ? [i] : i[1] ? [[i[0], i[3]]] : []))];
    return all.flatMap(([t, v]) => split(t.replace(/\[\[|\]\]/g, ""), v)).map(([t, v]) => [(t.match(/「/g) || []).length === (t.match(/」/g) || []).length ? t : t.replace(/[「」]/g, ""), v]).map(([t, v]) => [t, v || N7.dich[plain(t)]])
      .filter(([t]) => t.includes(w) && t.endsWith("。") && !/[＿：①②③→]/.test(t) && plain(t).length <= 48 && plain(t).length > plain(w).length + 4).sort((a, b) => !a[1] - !b[1] || plain(a[0]).length - plain(b[0]).length)[0] || [];
  }
  const swap = (w, fn) => [...w.matchAll(RB)].flatMap(m => fn(m[1], m[2], w.slice(m.index + m[0].length)).map(x => w.slice(0, m.index) + x + w.slice(m.index + m[0].length)));
  function autoBank(L) {
    const V = L.vocab, name = w => plain(w), out = { "doc-kanji": [], "viet-kanji": [], nghia: [] };
    const gloss = m => m.toLowerCase().replace(/\(.*?\)/g, "").split(/[,;/]/).map(x => x.trim()).filter(Boolean);
    const near = (a, b) => name(a[0]) === name(b[0]) || N7.alike.some(g => g.includes(name(a[0])) && g.includes(name(b[0]))) || gloss(a[1]).some(x => gloss(b[1]).some(y => x.includes(y) || y.includes(x)));
    const choice = (q, right, wrong, why, vi) => ({ type: "choice", q, o: [right, ...wrong], a: 0, why, vi });
    V.forEach((v, n) => {
      const [w, m] = v, t = base(w);
      if (t.includes("{")) {
        const [s, tr] = sentence(L, t), full = [s ? `${w}<br>${s}` : w, tr ? `${m}<br>${tr}` : m], show = x => s ? s.split(t).join(`[[${x}]]`) : `[[${x}]]`;
        const rd = [...new Set(shuffle(swap(t, (k, r, tail) => N7.kun[k + r] || N7.yomi[k] || (k.length === 1 ? kunMiss(k, r, tail) : misread(r)))).map(kana))].filter(x => x !== kana(t));
        const wr = N7.kaki[plain(t)] || [...new Set(shuffle(swap(t, k => [...k].flatMap((c, i) => (N7.look[c] || []).map(x => k.slice(0, i) + x + k.slice(i + 1))))).map(plain))].filter(x => x !== plain(t));
        const alt = [...new Set(shuffle(swap(t, k => k.length < 2 ? [] : (N7.look[k[0]] || []).flatMap(a => (N7.look[k.at(-1)] || []).map(b => a + k.slice(1, -1) + b)))).map(plain))].filter(x => !wr.includes(x) && x !== plain(t));
        out["doc-kanji"].push({ id: `d:${plain(w)}`, make: () => choice(show(plain(t)), kana(t), rd.slice(0, 3), ...full) });
        if (!L.model) out["viet-kanji"].push({ id: `v:${plain(w)}`, make: () => choice(`${show(kana(t))} <small class="vi">(${m})</small>`, plain(t), [...wr, ...alt].slice(0, 3), ...full) });
      }
      const far = shuffle(V.filter((x, k) => k !== n && !near(v, x))), pick = [];
      for (const x of far) if (pick.length < 3 && !pick.some(y => near(x, y))) pick.push(x);
      out.nghia.push({ id: `n:${plain(w)}`, make: () => Math.random() < .5 ? choice(w, m, pick.map(x => x[1]), w, m) : choice(`“${m}” là từ nào?`, w, pick.map(x => x[0]), w, m) });
    });
    return out;
  }
  function parseBank(L) {
    const out = autoBank(L);
    if (L.model) out["noi-cau"] = sayBank(L);
    const STAR = "Bốn mảnh ghép vào bốn chỗ trống. Mảnh nào ở vị trí ★?";
    for (const [k, list] of Object.entries(L.quiz)) {
      const tr = L.quizVi[k];
      const add = (x, i, p, j) => {
        let q;
        if (!Array.isArray(x)) q = { ...x };
        else if (k === "chia") q = { type: "fill", q: x[0], hint: x[1], a: x[2], why: x[3] };
        else if (k === "sap-xep" && x.length === 3) q = { type: "order", q: x[0], o: x[1], why: x[2] };
        else if (k === "sap-xep") q = { type: "choice", task: STAR, q: `${x[0]}${x[1].map((_, i) => i === x[3] ? " ＿★＿ " : " ＿＿＿ ").join("")}${x[2]}`, o: x[1], a: x[3], why: `${x[0]}${x[1].join("")}${x[2]}`, vi: x[4] };
        else q = { type: "choice", q: x[0], o: x.slice(1, 5), a: 0, why: x[5] };
        if (p) Object.assign(q, { text: p.text, textVi: k === "doc-hieu" ? tr[i][0] : tr[i], vi: k === "doc-hieu" ? tr[i][1][j] : "" });
        else if (tr) q.vi = tr[i];
        out[k].push({ id: `${k}:${plain(q.q)}`, make: () => q });
      };
      out[k] = [];
      list.forEach((x, i) => x.text ? x.q.forEach((y, j) => add(y, i, x, j)) : add(x, i));
    }
    for (const [k, , , task] of PARTS) out[k] = (out[k] || []).map(x => ({ id: x.id, make: () => ({ id: x.id, ...x.make() }), part: k, task }));
    return out;
  }
  function quizHub(el, L, key) {
    const bank = parseBank(L), every = Object.values(bank).flat(), ids = new Set(every.map(x => x.id));
    const done = { has: id => N7P.isOk(key, id) };
    const make = x => { const q = x.make(); return { ...q, task: q.task || (q.type === "choice" || x.part === "chia" ? x.task : "") }; };
    const count = l => l.filter(x => done.has(x.id)).length;
    const wrong = l => { const n = l.filter(x => N7P.isWrong(key, x.id)).length; return n ? `, sai ${n}` : ""; };
    const round = l => {
      if (l[0].part === "doan-van" && l.length < 16 || l[0].part === "doc-hieu") return l;
      const s = shuffle(l), left = s.filter(x => !done.has(x.id));
      return left.length ? left.slice(0, 15) : s.slice(0, 15);
    };
    const mixed = () => PARTS.flatMap(([k]) => shuffle(bank[k]).sort((a, b) => done.has(a.id) - done.has(b.id)).slice(0, L.model && (k === "chia" || k === "ngu-phap") ? 4 : MIXED[k] || 0));
    const play = pick => {
      const l = pick();
      el.innerHTML = `<p class="backq"><button type="button" class="btn" data-back>Các dạng bài</button></p><div data-run></div>`;
      quiz($("[data-run]", el), l.map(make), key, { on: (q, ok) => N7P.mark(key, q.id, ok), again: "Làm vòng tiếp", next: () => play(pick), menu });
      $("[data-back]", el).onclick = menu;
    };
    function menu() {
      el.innerHTML = `<div class="bar"><div><h2>${L.model ? "Quiz theo dạng bài" : "Quiz theo dạng đề JLPT"}</h2><p>Đã đúng ${[...ids].filter(done.has).length}/${ids.size} câu. Mỗi vòng tối đa 15 câu, ưu tiên câu chưa đúng.</p></div><button type="button" class="btn main" data-p="mix">Đề tổng hợp 20 câu</button></div>
        ${GROUPS.filter(([, a, b]) => PARTS.slice(a, b).some(p => bank[p[0]].length)).map(([g, a, b]) => `<h3 class="pgroup">${g}</h3><div class="parts">${PARTS.slice(a, b).filter(p => bank[p[0]].length).map(([k, t, v]) => `<button type="button" class="qpart" data-p="${k}">${ja(t, "b")}${vi(v, "span")}<span class="meter"><i style="width:${count(bank[k]) / bank[k].length * 100}%"></i></span><small>Đúng ${count(bank[k])}/${bank[k].length}${wrong(bank[k])}</small></button>`).join("")}</div>`).join("")}`;
      $$("[data-p]", el).forEach(b => b.onclick = () => play(b.dataset.p === "mix" ? mixed : () => round(bank[b.dataset.p])));
    }
    menu();
  }
  addEventListener("keydown", e => {
    if (e.target.matches("input") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-4]$/.test(e.key)) $$(".opt:not(:disabled)")[e.key - 1]?.click();
  });

  /* ---------- Trang bài học ---------- */
  const TABS = {
    kaiwa: [["hyougen", "Từ vựng, mẫu câu"], ["kaiwa", "Kaiwa mẫu"], ["tinh-huong", "Tình huống"], ["quiz", "Quiz"]],
    topic: [["tu-vung", "Từ vựng"], ["ngu-phap", "Ngữ pháp"], ["bai-tap", "Bài tập"], ["quiz", "Quiz"]]
  };
  function lesson(book, n, tab) {
    const list = all(book), at = list.findIndex(l => l[0] === n), [, t, v] = list[at], L = N7.lessons[`${book}-${n}`];
    const nav = (k, label, txt) => list[at + k] ? `<a class="btn" href="#/${book}/${list[at + k][0]}" aria-label="${label}">${txt}</a>` : "";
    tab = TABS[book].some(x => x[0] === tab) ? tab : TABS[book][0][0];
    app.innerHTML = `<div data-book-page="${book}"><header class="lead"><div class="wrap"><span class="big">${n}</span><div>${ja(t, "h1")}${vi(v)}${L ? `<p class="goal">Mục tiêu: ${L.goal}</p>` : ""}</div><div class="steps">${nav(-1, "Bài trước", "Bài trước")}${nav(1, "Bài sau", "Bài sau")}</div></div></header>
      ${L ? `<nav class="tabs" aria-label="Phần trong bài"><div class="wrap">${TABS[book].map(([k, x]) => `<a href="#/${book}/${n}/${k}" ${k === tab ? 'aria-current="page"' : ""}>${x}</a>`).join("")}</div></nav>` : ""}<div class="wrap body"></div></div>`;
    const b = $(".body");
    if (L) N7P.setLast(`${book}/${n}/${tab}`);
    if (!L) {
      const s = 2;
      b.innerHTML = `<div class="empty"><h2>Bài ${n} để trống</h2><p>Bài này không nằm trong phần cần ôn.</p><a class="btn main" href="#/${book}/${s}">Mở bài ${s}</a></div>`;
    } else if (tab === "hyougen") {
      b.innerHTML = `<section class="sec v"></section><section class="sec"><div class="bar"><h2>Mẫu câu</h2></div>${patterns(L.patterns)}</section>`;
      vocab($(".v"), L.vocab, "Từ vựng");
    } else if (tab === "tu-vung") vocab(b, L.vocab, "Từ vựng");
    else if (tab === "ngu-phap") b.innerHTML = `<div class="bar"><h2>Ngữ pháp</h2></div>${patterns(L.patterns)}`;
    else if (tab === "kaiwa") dialogue(b, L.model, "Kaiwa mẫu theo nagare");
    else if (tab === "tinh-huong") situations(b, L.situations, N7.cards[`kaiwa-${n}`] && n);
    else if (tab === "bai-tap") exercises(b, L.exercises);
    else if (Array.isArray(L.quiz)) quiz(b, L.quiz, `${book}-${n}`);
    else quizHub(b, L, `${book}-${n}`);
  }

  /* ---------- Điều hướng ---------- */
  let last = "";
  function route() {
    stop();
    const [book, n, tab] = location.hash.replace(/^#\/?/, "").split("/");
    const same = last === `${book}/${n}`, y = scrollY;
    if (book === "kaiwa" && n === "boc") draw(+tab);
    else if (N7.books[book] && all(book).some(l => l[0] === +n)) lesson(book, +n, tab);
    else if (book === "kaiwa") app.innerHTML = tocKaiwa("h1");
    else if (book === "topic") app.innerHTML = tocTopic("h1");
    else home();
    document.querySelectorAll(".top nav a").forEach(a => a.dataset.book === book ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    const lead = $(".lead");
    scrollTo({ top: same && lead ? Math.min(y, lead.offsetHeight) : 0, behavior: "instant" });
    $(".tabs [aria-current]")?.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
    last = `${book}/${n}`;
  }
  for (const [id, cls] of [["t-furi", "no-furi"], ["t-vi", "no-vi"]]) {
    const b = document.getElementById(id);
    const set = on => { b.setAttribute("aria-pressed", on); root.classList.toggle(cls, !on); store.set(id, on); };
    set(store.get(id, true));
    b.onclick = () => set(b.getAttribute("aria-pressed") !== "true");
  }
  app.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { stop(); speak(b.dataset.say); } });
  document.querySelector(".skip").onclick = e => { e.preventDefault(); app.focus(); };
  addEventListener("hashchange", route);
  // Tiến trình đổi vì đăng nhập hoặc đồng bộ: vẽ lại, trừ khi đang làm dở một vòng quiz
  addEventListener("n7-progress", () => { if ($(".body") && (!location.hash.endsWith("/quiz") || $("[data-run]"))) return; const y = scrollY; route(); scrollTo({ top: y, behavior: "instant" }); });
  route();
})();
