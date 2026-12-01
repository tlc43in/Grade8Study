/* Kiểm thử giao diện bằng jsdom (trình duyệt giả lập) qua máy chủ tĩnh cục bộ.
   Cài: npm install  ·  Chạy: npm test  (hoặc node tools/test-app.js [đường-dẫn-jsdom])
   Bao gồm: mở 11 môn (tải theo nhu cầu) và mọi mục điều hướng, nhập/xuất JSON, chống XSS,
   cấu hình nội dung sai cấu trúc, bộ nhớ đầy, đề HSG tự chấm, Tin học địa chỉ ô, trợ lý. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require(process.argv[2] || "jsdom");

const ROOT = path.join(__dirname, "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  const f = path.join(ROOT, u.endsWith("/") ? u + "index.html" : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
  res.end(fs.readFileSync(f));
});

const results = [], errors = [];
function ok(name, cond, extra) { results.push((cond ? "PASS " : "FAIL ") + name + (extra ? " – " + extra : "")); if (!cond) errors.push("FAIL " + name + (extra ? " – " + extra : "")); }
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, ms = 6000) { const t = Date.now(); while (Date.now() - t < ms) { try { if (fn()) return true; } catch (e) { /* chờ tiếp */ } await wait(25); } return false; }

async function open(base, storage) {
  const vc = new VirtualConsole();
  vc.on("error", (e) => errors.push("console.error: " + String(e && e.stack || e).split("\n").slice(0, 3).join(" | ")));
  vc.on("jsdomError", (e) => { if (!/Not implemented|Could not parse CSS/.test(e.message)) errors.push("jsdomError: " + e.message); });
  let fake = 0;
  const dom = await JSDOM.fromURL(base + "index.html", {
    runScripts: "dangerously", resources: "usable", virtualConsole: vc, pretendToBeVisual: true,
    beforeParse(w) {
      const noop = () => {};
      Object.entries(storage || {}).forEach(([k, v]) => w.localStorage.setItem(k, v));
      w.matchMedia = () => ({ matches: false, addEventListener: noop, addListener: noop, removeEventListener: noop });
      w.scrollTo = noop; w.Element.prototype.scrollIntoView = noop;
      w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (t, k) => k === "measureText" ? () => ({ width: 10 }) : /create(Linear|Radial)Gradient/.test(k) ? () => ({ addColorStop: noop }) : k === "getImageData" ? () => ({ data: new Uint8ClampedArray(4) }) : noop });
      w.requestAnimationFrame = (cb) => setTimeout(() => cb(fake += 50), 1); w.cancelAnimationFrame = (id) => clearTimeout(id);
      w.confirm = () => true; w.alert = noop; w.prompt = () => null;
      w.URL.createObjectURL = () => "blob:x"; w.URL.revokeObjectURL = noop;
      w.speechSynthesis = { speak: noop, cancel: noop, getVoices: () => [], pause: noop, resume: noop, speaking: false };
      w.SpeechSynthesisUtterance = function (t) { this.text = t; };
      w.document.execCommand = () => true;
      w.addEventListener("error", (e) => errors.push("window.error: " + e.message));
    }
  });
  const w = dom.window;
  await new Promise((r) => (w.document.readyState === "complete" ? r() : w.addEventListener("load", r)));
  await wait(150);
  return w;
}
const dumpStorage = (w) => { const o = {}; for (let i = 0; i < w.localStorage.length; i++) { const k = w.localStorage.key(i); o[k] = w.localStorage.getItem(k); } return o; };

server.listen(0, async () => {
  const base = "http://127.0.0.1:" + server.address().port + "/";
  try {
    let w = await open(base);
    let d = w.document;
    const $ = (s) => d.querySelector(s), $$ = (s) => [...d.querySelectorAll(s)];
    const click = (el) => el && el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true }));
    const toasts = [];
    new w.MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => toasts.push(n.textContent)))).observe($("#toast-container"), { childList: true });

    /* 1. Khởi động: chỉ nạp Toán */
    const scripts0 = $$("script[src]").map((s) => s.getAttribute("src"));
    ok("Khởi động chỉ nạp mã lõi + Toán (" + scripts0.length + " script)", scripts0.length < 25 && !scripts0.some((s) => /van-|sinh-|eng-/.test(s)) && $("#main-content").children.length > 0);

    /* 2. 11 môn × mọi mục điều hướng */
    const subjects = $$(".subject-btn").map((b) => b.dataset.subject);
    let pages = 0;
    for (const sub of subjects) {
      click($(`.subject-btn[data-subject="${sub}"]`));
      await until(() => $("#main-nav .nav-item") && !/Đang tải nội dung môn học/.test($("#main-content").textContent) && $("#main-content").children.length > 0);
      const n = $$("#main-nav .nav-item").length;
      for (let i = 0; i < n; i++) { click($$("#main-nav .nav-item")[i]); await wait(40); pages++; }
    }
    ok("Mở 11 môn & " + pages + " trang (tải theo nhu cầu)", subjects.length === 11 && pages > 80 && w.StudyLoader.SUBJECTS && Object.keys(w.StudyLoader.SUBJECTS).every((k) => w.StudyLoader.isLoaded(k)));

    /* 3. Xáo phương án: không còn "luôn là A" (gộp cả 11 môn để thống kê ổn định) */
    const all4 = [];
    ["getContent", "getVanContent", "getTinContent", "getGdcdContent", "getHoaContent", "getLyContent", "getSinhContent", "getDiaContent", "getSuContent", "getEngContent", "getCnContent"].forEach((g) => {
      (w.Math8State[g]().exercises || []).forEach((e) => { if (Array.isArray(e.options) && e.options.length === 4 && typeof e.answer === "number") all4.push(e); });
    });
    const rateA = all4.filter((e) => e.answer === 0).length / all4.length;
    ok("Đáp án đúng không còn dồn ở A (" + all4.length + " câu, " + Math.round(rateA * 100) + "% ở A)", all4.length > 400 && rateA < 0.35);

    /* 4. Tin học: địa chỉ ô $A$1 hiển thị nguyên văn */
    click($('.subject-btn[data-subject="tinhoc"]')); await wait(50);
    const tinBtn = $$("#main-nav .nav-item").find((b) => /Bài tập/.test(b.textContent)); click(tinBtn); await wait(80);
    const tex = w.Math8State.getTinContent().exercises.find((e) => e.id === "tex-29");
    ok("Tin học tex-29: phương án giữ dấu $ (bọc <code>)", tex && tex.options.every((o) => /^<code>/.test(o)) && tex.options.some((o) => o.includes("$A$1")));

    /* 5. Trợ lý: chống XSS & hỏi môn chưa mở (trên một phiên mới, chỉ có Toán) */
    const w2 = await open(base);
    const d2 = w2.document;
    d2.querySelector("#assistant-toggle-btn").dispatchEvent(new w2.MouseEvent("click", { bubbles: true }));
    const ask = async (q) => {
      const n0 = d2.querySelectorAll("#assistant-messages .msg-bot").length;
      d2.querySelector("#assistant-input").value = q;
      d2.querySelector("#assistant-form").dispatchEvent(new w2.Event("submit", { bubbles: true, cancelable: true }));
      await until(() => d2.querySelectorAll("#assistant-messages .msg-bot").length > n0, 3000);
      const bots = d2.querySelectorAll("#assistant-messages .msg-bot");
      return bots[bots.length - 1].textContent;
    };
    const r1 = await ask("Tạo câu hỏi luyện tập tiếng anh");
    await ask('<img src=x id=pwn9 onerror=alert(1)>');
    ok("Trợ lý: hỏi môn chưa mở → nhắc chọn môn; không chèn được HTML", /Tiếng Anh 8/.test(r1) && !d2.querySelector("#pwn9"), r1.slice(0, 90));

    /* 6. Nhập JSON có mã độc → không tạo phần tử thật */
    const payload = JSON.parse(w.Math8State.exportJSON());
    payload.customContent = { curriculum: [{ id: "c1", title: 'Chương 1 <img src=x id=pwn1 onerror=alert(1)>', week: "Tuần 1", description: "</textarea><img src=x id=pwn2 onerror=alert(1)>", lessons: [{ id: "l1", title: "Bài <svg onload=alert(1) id=pwn3>", objectives: [] }] }] };
    payload.vanSavedExams = [{ title: '<img src=x id=pwn4 onerror=1>', questions: [] }];
    w.Math8State.importJSON(JSON.stringify(payload));
    click($('.subject-btn[data-subject="toan"]')); await wait(60);
    for (const r of ["home", "theory", "settings"]) { w.StudyApp.navigate(r); await wait(60); }
    ok("Nhập JSON chứa mã độc: không chèn được phần tử (img/svg onerror/onload)", !d.querySelector("#pwn1, #pwn2, #pwn3, #pwn4, [onerror], [onload]") && /Chương 1/.test(d.body.textContent));

    /* 7. Nhập JSON sai cấu trúc */
    let threw = false; try { w.Math8State.importJSON("[1,2,3]"); } catch (e) { threw = true; }
    ok("Nhập mảng [1,2,3] bị từ chối", threw);
    w.Math8State.importJSON('{"streak":null,"exerciseHistory":null,"vanExamHistory":5,"settings":{"theme":"<b>"}}');
    const w3 = await open(base, dumpStorage(w));
    ok("Sau khi nhập dữ liệu sai kiểu, tải lại vẫn chạy bình thường", w3.document.querySelectorAll("#main-nav .nav-item").length > 0 && w3.document.querySelector("#main-content").children.length > 0 && w3.Math8State.get().streak.count >= 1);

    /* 8. Cấu hình nội dung */
    let cfgErr = null; try { w.Math8State.setSinhCustomContent({ curriculum: { a: 1 } }); } catch (e) { cfgErr = e.message; }
    ok("Cấu hình Sinh sai cấu trúc bị từ chối, môn không hỏng", !!cfgErr && w.Math8State.get().sinhCustomContent === null, cfgErr);
    const sc = w.Math8State.getSinhContent();
    w.Math8State.setSinhCustomContent({ curriculum: sc.curriculum, exercises: sc.exercises, exams: sc.exams });
    ok("Lưu cấu hình không đổi gì → không chép cả kho nội dung vào bộ nhớ", w.Math8State.get().sinhCustomContent === null);
    const cur = JSON.parse(JSON.stringify(sc.curriculum)); cur[0].title = "Chương 1 (sửa)";
    w.Math8State.setSinhCustomContent({ curriculum: cur, exercises: sc.exercises });
    const saved = w.Math8State.get().sinhCustomContent;
    ok("Lưu cấu hình chỉ giữ phần thay đổi, ở khóa riêng", saved && Object.keys(saved).join() === "curriculum" && !!w.localStorage.getItem("math8_app_state_v1::sinhCustomContent") && !/sinhCustomContent/.test(w.localStorage.getItem("math8_app_state_v1")));
    w.Math8State.setSinhCustomContent(null);

    /* 9. Bộ nhớ đầy → báo người dùng */
    const orig = w.Storage.prototype.setItem;
    w.Storage.prototype.setItem = function () { const e = new Error("QuotaExceededError"); e.name = "QuotaExceededError"; throw e; };
    toasts.length = 0; w.Math8State.setActiveSubject("toan"); await wait(20);
    w.Storage.prototype.setItem = orig;
    ok("Bộ nhớ đầy: hiện thông báo cho học sinh", toasts.some((t) => /Không lưu được tiến độ/.test(t)));

    /* 10. Đề HSG: không tự cho điểm tối đa */
    w.StudyApp.navigate("hsg"); await wait(60);
    const startBtn = d.querySelector(".start-hsg-btn");
    if (startBtn) {
      click(startBtn); await wait(60);
      d.querySelectorAll(".hsg-ans").forEach((t) => { t.value = "Lời giải rất dài nhưng chưa chắc đúng, cần đối chiếu đáp án."; t.dispatchEvent(new w.Event("input", { bubbles: true })); });
      click(d.querySelector("#hsg-submit-btn")); await wait(60);
      const scores = [...d.querySelectorAll(".hsg-self-score")].map((i) => Number(i.value));
      ok("Đề HSG: điểm tự chấm mặc định 0 (" + scores.length + " bài)", scores.length > 0 && scores.every((v) => v === 0));
    } else ok("Đề HSG: tìm thấy nút bắt đầu", false);

    ok("Không có lỗi JavaScript", !errors.filter((e) => !/^FAIL/.test(e)).length, errors.slice(0, 5).join(" | "));
  } catch (e) {
    errors.push("TEST CRASH: " + e.stack);
  }
  console.log(results.join("\n"));
  const fails = errors.length;
  console.log(fails ? "\n" + fails + " LỖI:\n" + [...new Set(errors)].slice(0, 20).join("\n") : "\nTất cả kiểm tra giao diện đạt.");
  server.close();
  process.exit(fails ? 1 : 0);
});
