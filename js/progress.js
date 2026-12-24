/* Tiến trình học, luôn ghi vào máy trước. js/account.js lo phần đồng bộ với tài khoản.
   Mỗi người dùng (guest hoặc uid) có vùng riêng trong localStorage:
     n7-p-<ai>-<bài>  { mã câu: [1 đúng / 0 sai ở lần gần nhất, giây] }
     n7-last-<ai>     [đường dẫn đang học, giây]
     n7-dirty-<ai>    { bài hoặc "last": số lần sửa }, những phần chưa gửi lên tài khoản */
window.N7P = (() => {
  const GUEST = "guest", mem = {}, cache = {};
  const raw = {
    get(k) { try { return localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } },
    set(k, v) { try { localStorage.setItem(k, v); delete mem[k]; } catch { mem[k] = v; } },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch { /* chế độ riêng tư */ } },
    keys() { try { return [...new Set([...Object.keys(localStorage), ...Object.keys(mem)])]; } catch { return Object.keys(mem); } }
  };
  // Chỉ đọc lại JSON khi nội dung đổi, kể cả khi thẻ khác của trình duyệt vừa ghi
  const read = (k, d) => {
    const s = raw.get(k);
    if (s === null) return d;
    if (cache[k]?.s !== s) { try { cache[k] = { s, v: JSON.parse(s) }; } catch { return d; } }
    return cache[k].v;
  };
  const write = (k, v) => raw.set(k, JSON.stringify(v));
  const now = () => Math.floor(Date.now() / 1000);

  // Mã ngắn của câu (cyrb53), để dữ liệu gọn
  const codes = new Map();
  const code = s => {
    if (codes.has(s)) return codes.get(s);
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    const h = (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
    codes.set(s, h);
    return h;
  };

  let who = read("n7-who", GUEST);
  const at = (key, w = who) => `n7-p-${w}-${key}`;
  const load = (key, w = who) => read(at(key, w), {});
  const lessons = (w = who) => raw.keys().filter(k => k.startsWith(at("", w))).map(k => k.slice(at("", w).length));
  const dirty = (w = who) => read(`n7-dirty-${w}`, {});
  const touch = (key, w = who) => { if (w !== GUEST) { const d = dirty(w); write(`n7-dirty-${w}`, { ...d, [key]: (d[key] || 0) + 1 }); api.onchange?.(); } };
  // Gộp từng câu, lần làm mới hơn thắng
  const merge = (a, b) => { const out = { ...a }; for (const k in b) if (!out[k] || b[k][1] > out[k][1]) out[k] = b[k]; return out; };
  const newer = (a, b) => !a || (b && b[1] > a[1]) ? b : a;

  // Dữ liệu của bản web cũ: danh sách câu đúng, không có thời điểm
  for (const k of raw.keys()) {
    const m = k.match(/^n7-ok-((?:kaiwa|topic)-\d+)$/);
    if (m) {
      const list = read(k, []);
      if (Array.isArray(list) && list.length) write(at(m[1], GUEST), merge(load(m[1], GUEST), Object.fromEntries(list.map(x => [code(x), [1, 1]]))));
      raw.del(k);
    } else if (/^n7-score-/.test(k)) raw.del(k);
  }

  const api = {
    GUEST, merge, code, lessons, dirty, onchange: null,
    get who() { return who; },
    use(w) { who = w; write("n7-who", w); },
    all: load,
    isOk: (key, id) => load(key)[code(id)]?.[0] === 1,
    isWrong: (key, id) => load(key)[code(id)]?.[0] === 0,
    started: key => Object.keys(load(key)).length > 0,
    mark(key, id, ok) { write(at(key), { ...load(key), [code(id)]: [ok ? 1 : 0, now()] }); touch(key); },
    last: (w = who) => read(`n7-last-${w}`, null),
    setLast(path) { if (api.last()?.[0] !== path) { write(`n7-last-${who}`, [path, now()]); touch("last"); } },
    hasData: w => lessons(w).length > 0,
    clear(w = who) { for (const k of lessons(w)) raw.del(at(k, w)); raw.del(`n7-last-${w}`); raw.del(`n7-dirty-${w}`); },
    // Chuyển tiến trình của khách trên máy này vào tài khoản
    adopt(w) {
      for (const k of lessons(GUEST)) { write(at(k, w), merge(load(k, w), load(k, GUEST))); touch(k, w); }
      const l = newer(api.last(w), api.last(GUEST));
      if (l) { write(`n7-last-${w}`, l); touch("last", w); }
      api.clear(GUEST);
    },
    // Nhận dữ liệu của tài khoản. Phần chưa gửi thì gộp, phần đã gửi thì theo tài khoản (kể cả khi đã bị xóa).
    receive(w, docs) {
      const d = dirty(w);
      for (const k of new Set([...lessons(w), ...Object.keys(docs)])) {
        if (k === "last") continue;
        if (d[k]) write(at(k, w), merge(load(k, w), docs[k]?.q || {}));
        else if (docs[k]) write(at(k, w), docs[k].q || {});
        else raw.del(at(k, w));
      }
      const l = d.last ? newer(api.last(w), docs.last?.last) : docs.last?.last;
      if (l) write(`n7-last-${w}`, l); else raw.del(`n7-last-${w}`);
    },
    // Phần gửi lên tài khoản, sau khi gộp với bản đang có ở đó
    outgoing: (w, k, doc) => k === "last" ? { last: newer(api.last(w), doc?.last) } : { q: merge(load(k, w), doc?.q || {}) },
    sent(w, k, ver, doc) {
      if (k === "last") write(`n7-last-${w}`, newer(api.last(w), doc.last));
      else write(at(k, w), merge(load(k, w), doc.q));
      const d = { ...dirty(w) };
      if (d[k] === ver) { delete d[k]; write(`n7-dirty-${w}`, d); }
    }
  };
  return api;
})();
