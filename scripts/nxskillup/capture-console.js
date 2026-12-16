/*
 * Lấy câu hỏi các đề thi thử trên NxSkillUp (https://nxskillup.ntq.solutions/vi/exam).
 *
 * Cách dùng (Brave, đã đăng nhập NxSkillUp):
 * 1. Mở trang Thi thử, chọn chứng chỉ (ví dụ CCAO-F), chọn nguồn "Đề luyện thi biên soạn".
 * 2. Mở DevTools (Ctrl+Shift+I) → Console, dán toàn bộ file này, Enter.
 * 3. Chọn một đề trong ô "Chọn đề thi", bấm "Bắt đầu thi". Script tự bắt phản hồi
 *    GET /api/v1/sessions/<id>/questions và lưu vào localStorage (khoá "nxCapture").
 *    Console in ra: "nxCapture: <mã đề> <số câu> câu".
 * 4. Bấm "Thoát", quay lại Thi thử bằng thanh bên (đừng tải lại trang, script sẽ mất;
 *    nếu đã tải lại thì dán lại script, dữ liệu đã bắt vẫn còn trong localStorage).
 *    Lặp lại bước 3 cho mọi đề.
 * 5. Gõ nxCapture.download() để tải file nxskillup-exams.json, chép vào data/source/.
 *    nxCapture.list() xem các đề đã bắt, nxCapture.clear() xoá để làm lại.
 *
 * Mỗi lần "Bắt đầu thi" tạo một lượt thi dở trong Lịch sử của NxSkillUp.
 * Đề thi giữ thứ tự câu gốc (shuffleQuestions: false), nên thứ tự trong file là thứ tự đề.
 * Script chỉ đọc phản hồi mà trang tự gọi bằng phiên đăng nhập của bạn; không đọc hay gửi token.
 *
 * Định dạng file: [{ code, title, examId, questions: [ "đề bài tiếng Anh", ... ],
 *                   options: [ ["đáp án A", ...], ... ] }]
 */
(() => {
  const KEY = "nxCapture";
  const load = () => JSON.parse(localStorage.getItem(KEY) || "{}");
  const save = (v) => localStorage.setItem(KEY, JSON.stringify(v));
  let pending = null; // { code, title } của đề vừa bấm "Bắt đầu thi"

  // Đọc đề đang chọn trong ô "Chọn đề thi": "<tên đề> (<mã đề>) · <nguồn>".
  function selectedExam() {
    for (const el of document.querySelectorAll('[role="combobox"], button')) {
      const m = (el.textContent || "").trim().match(/^(.+?) \(([a-z0-9-]+)\)(?: · .*)?$/i);
      if (m) return { title: m[1].trim(), code: m[2] };
    }
    return null;
  }

  function onResponse(url, method, text) {
    const path = String(url).split("?")[0];
    if (method === "POST" && /\/api\/v1\/sessions$/.test(path)) pending = selectedExam();
    const m = path.match(/\/api\/v1\/sessions\/([0-9a-f-]{36})\/questions$/);
    if (!m) return;
    let data;
    try { data = JSON.parse(text).data; } catch { return; }
    if (!Array.isArray(data)) return;
    const rows = [...data].sort((a, b) => a.index - b.index);
    const exam = pending || selectedExam() || { code: "session-" + m[1], title: "" };
    const all = load();
    all[exam.code] = {
      code: exam.code,
      title: exam.title,
      sessionId: m[1],
      capturedAt: new Date().toISOString(),
      questions: rows.map((q) => q.questionText),
      options: rows.map((q) => [...(q.options || [])].sort((a, b) => a.index - b.index).map((o) => o.text)),
    };
    save(all);
    pending = null;
    console.log(`nxCapture: ${exam.code} ${rows.length} câu`);
  }

  if (!window.__nxCaptureHooked) {
    window.__nxCaptureHooked = true;
    const origFetch = window.fetch;
    window.fetch = async (...args) => {
      const res = await origFetch(...args);
      try {
        const url = typeof args[0] === "string" ? args[0] : args[0].url;
        const method = (args[1] && args[1].method) || (args[0] && args[0].method) || "GET";
        if (String(url).includes("/api/")) res.clone().text().then((t) => onResponse(url, method.toUpperCase(), t));
      } catch { /* bỏ qua */ }
      return res;
    };
    const open = XMLHttpRequest.prototype.open;
    const send = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      this.__nx = { method: String(method).toUpperCase(), url };
      return open.call(this, method, url, ...rest);
    };
    XMLHttpRequest.prototype.send = function (...args) {
      this.addEventListener("load", () => {
        if (this.__nx && String(this.__nx.url).includes("/api/")) onResponse(this.__nx.url, this.__nx.method, this.responseText);
      });
      return send.apply(this, args);
    };
  }

  window.nxCapture = {
    list: () => Object.values(load()).map((e) => `${e.code}: ${e.questions.length} câu`),
    data: () => Object.values(load()),
    clear: () => localStorage.removeItem(KEY),
    download(name = "nxskillup-exams.json") {
      const out = Object.values(load()).map(({ code, title, sessionId, capturedAt, questions, options }) => ({ code, title, sessionId, capturedAt, questions, options }));
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2) + "\n"], { type: "application/json" }));
      a.download = name;
      a.click();
      return `${out.length} đề`;
    },
  };
  console.log("nxCapture sẵn sàng. Chọn đề, bấm Bắt đầu thi. Xong thì nxCapture.download().");
})();
