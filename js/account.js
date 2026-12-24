/* Đăng nhập Google và đồng bộ tiến trình với Firestore: users/{uid}/progress/{bài}.
   Firebase Hosting tự cấp cấu hình ở /__/firebase/init.json. Mở web ở nơi khác (file ZIP, server trên máy)
   thì không có cấu hình, nút đăng nhập ẩn đi và tiến trình chỉ lưu trên máy. */
(async () => {
  if (!location.protocol.startsWith("http")) return;
  const config = await fetch("/__/firebase/init.json").then(r => r.ok ? r.json() : null).catch(() => null);
  if (!config?.apiKey) return;

  const P = N7P, SDK = "https://www.gstatic.com/firebasejs/13.5.1/", WAIT = 60000;
  const btn = document.getElementById("t-account"), box = document.getElementById("account");
  const $ = s => box.querySelector(s);
  const refresh = () => dispatchEvent(new Event("n7-progress"));
  // Google không cho đăng nhập trong trình duyệt nằm trong app nhắn tin
  const inApp = /FBAN|FBAV|FB_IAB|Messenger|Instagram|Zalo|Line\//i.test(navigator.userAgent);
  let A, F, auth, db, user = null, busy = null, timer = 0, status = "", problem = "";

  const show = () => {
    btn.hidden = false;
    btn.querySelector("span").textContent = user ? (user.displayName || user.email || "?").trim()[0].toUpperCase() : "Đăng nhập";
    btn.classList.toggle("on", !!user);
    btn.setAttribute("aria-label", user ? "Tài khoản" : "Đăng nhập");
    $("[data-in]").hidden = !user; $("[data-out]").hidden = !!user;
    $("[data-app]").hidden = !inApp; $("[data-google]").hidden = inApp;
    $("[data-google]").disabled = !auth;
    $("[data-name]").textContent = user?.displayName || ""; $("[data-email]").textContent = user?.email || "";
    $("[data-status]").textContent = status; $("[data-problem]").textContent = problem;
  };
  const say = (s, p = "") => { status = s; problem = p; show(); };
  const ref = (uid, k) => F.doc(db, "users", uid, "progress", k);

  async function push(uid) {
    for (const [k, ver] of Object.entries(P.dirty(uid))) {
      const sent = await F.runTransaction(db, async t => {
        const out = P.outgoing(uid, k, (await t.get(ref(uid, k))).data());
        t.set(ref(uid, k), out);
        return out;
      });
      P.sent(uid, k, ver, sent);
    }
  }
  // Mỗi lúc chỉ chạy một lượt đồng bộ; lượt gọi sau xếp hàng
  function sync(pull) {
    const uid = user?.uid;
    if (!uid) return Promise.resolve();
    clearTimeout(timer); timer = 0;
    const run = async () => {
      if (user?.uid !== uid) return;
      say("Đang lưu…");
      try {
        if (pull) {
          const snap = await F.getDocs(F.collection(db, "users", uid, "progress"));
          P.receive(uid, Object.fromEntries(snap.docs.map(d => [d.id, d.data()])));
        }
        await push(uid);
        if (user?.uid === uid) say("Đã lưu vào tài khoản.");
        if (pull) refresh();
      } catch (e) {
        console.warn("Đồng bộ:", e);
        if (user?.uid === uid) say("", "Chưa lưu được lên tài khoản. Tiến trình vẫn còn trên máy này và sẽ được gửi lại sau.");
      }
    };
    return busy = (busy || Promise.resolve()).then(run);
  }
  P.onchange = () => { if (user && !timer) timer = setTimeout(() => sync(false), WAIT); };
  const unsent = () => user && Object.keys(P.dirty(user.uid)).length;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" ? unsent() : user) sync(document.visibilityState === "visible");
  });
  addEventListener("online", () => { if (unsent()) sync(false); });

  // Hỏi bằng hộp thoại của trang, trả về true hoặc false
  const ask = (text, yes, no) => new Promise(done => {
    $("[data-main]").hidden = true; $("[data-ask]").hidden = false;
    $("[data-text]").textContent = text; $("[data-yes]").textContent = yes; $("[data-no]").textContent = no;
    if (!box.open) box.showModal();
    const end = v => { box.removeEventListener("close", cancel); $("[data-main]").hidden = false; $("[data-ask]").hidden = true; done(v); };
    const cancel = () => end(false);
    $("[data-yes]").onclick = () => end(true); $("[data-no]").onclick = () => end(false);
    box.addEventListener("close", cancel);
  });

  btn.onclick = () => { show(); box.showModal(); };
  $("[data-close]").onclick = () => box.close();
  $("[data-copy]").onclick = async e => {
    try { await navigator.clipboard.writeText(location.href); e.target.textContent = "Đã chép link"; } catch { e.target.textContent = location.origin; }
  };
  $("[data-google]").onclick = async () => {
    say("");
    try {
      await A.signInWithPopup(auth, new A.GoogleAuthProvider());
    } catch (e) {
      const quiet = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(e.code);
      if (!quiet) console.warn("Đăng nhập:", e);
      say("", quiet ? "" : e.code === "auth/popup-blocked" ? "Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi thử lại." : "Chưa đăng nhập được. Hãy thử lại sau ít phút.");
    }
  };
  $("[data-signout]").onclick = async () => {
    await sync(false); // chưa gửi được thì chờ trên máy đến lần đăng nhập sau
    await A.signOut(auth);
    box.close();
  };
  $("[data-reset]").onclick = async () => {
    const uid = user.uid;
    if (!await ask("Xóa toàn bộ tiến trình của tài khoản này, trên mọi máy? Không lấy lại được.", "Xóa hết", "Không xóa")) return;
    await busy;
    say("Đang xóa…");
    try {
      const snap = await F.getDocs(F.collection(db, "users", uid, "progress")), b = F.writeBatch(db);
      snap.docs.forEach(d => b.delete(d.ref));
      await b.commit();
      P.clear(uid); refresh(); say("Đã xóa tiến trình.");
    } catch (e) { console.warn("Xóa:", e); say("", "Chưa xóa được. Hãy kiểm tra mạng rồi thử lại."); }
  };

  show();
  try {
    const [app, a, f] = await Promise.all(["firebase-app.js", "firebase-auth.js", "firebase-firestore-lite.js"].map(x => import(SDK + x)));
    A = a; F = f;
    const fb = app.initializeApp(config);
    db = F.getFirestore(fb); auth = A.getAuth(fb);
    auth.languageCode = "vi";
    // Chạy trên máy bằng máy ảo Firebase: npx firebase-tools emulators:start --project demo-n7
    if (["localhost", "127.0.0.1"].includes(location.hostname)) {
      A.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
      F.connectFirestoreEmulator(db, "127.0.0.1", 8080);
    }
  } catch (e) { console.warn("Firebase:", e); return say("", "Chưa tải được phần đăng nhập. Hãy kiểm tra mạng rồi mở lại trang."); }

  A.onAuthStateChanged(auth, async u => {
    user = u; problem = ""; status = "";
    // Học trước rồi mới đăng nhập: tự đưa tiến trình trên máy vào tài khoản
    if (u && P.hasData(P.GUEST)) P.adopt(u.uid);
    P.use(u ? u.uid : P.GUEST);
    refresh(); show();
    if (!u) return;
    if (box.open) box.close();
    sync(true);
  });
})();
