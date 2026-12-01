/* Kiểm tra tự động dữ liệu nội dung (không cần thư viện ngoài). Chạy: node tools/test-data.js
   - cú pháp & id trùng, đáp án nằm trong phạm vi, xáo phương án giữ đúng đáp án
   - chuỗi bị lỗi thoát kí tự (\t, \f, \b do viết "\text", "\frac", "\beta" trong chuỗi nháy kép)
   - công thức KaTeX hợp lệ, địa chỉ ô bảng tính có "$" phải nằm trong <code> */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const results = [];
let failed = 0;
function check(name, ok, detail) {
  results.push((ok ? "PASS " : "FAIL ") + name + (detail ? " – " + detail : ""));
  if (!ok) failed++;
}

const ctx = { window: {}, Math, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
const dataFiles = fs.readdirSync(path.join(root, "data")).filter((f) => f.endsWith(".js")).sort();
dataFiles.forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx, { filename: f }));
const W = ctx.window;
const GLOBALS = Object.keys(W).filter((k) => /_DATA$/.test(k));
check("Nạp " + dataFiles.length + " file dữ liệu, " + GLOBALS.length + " môn", GLOBALS.length === 11, GLOBALS.join(","));

function walk(o, fn, p, seen) {
  seen = seen || new Set();
  if (!o || typeof o !== "object" || seen.has(o)) return;
  seen.add(o);
  fn(o, p);
  Object.keys(o).forEach((k) => walk(o[k], fn, p + "." + k, seen));
}
function strings(o, fn, p) {
  if (typeof o === "string") return fn(o, p);
  if (o && typeof o === "object") Object.keys(o).forEach((k) => strings(o[k], fn, p + "." + k));
}

/* 1. id trùng trong mỗi môn (bài học / bài tập) */
const dup = [];
GLOBALS.forEach((g) => {
  const ids = {};
  walk(W[g], (o, p) => {
    if (typeof o.id === "string" && (o.question || o.title || o.lessons)) {
      if (ids[o.id] && ids[o.id] !== p) dup.push(g + ":" + o.id);
      ids[o.id] = p;
    }
  }, g);
});
check("Không trùng id", !dup.length, dup.slice(0, 8).join(", "));

/* 2. Trắc nghiệm: đáp án trong phạm vi, phương án không trùng */
const bad = [], mcqs = [];
GLOBALS.forEach((g) => walk(W[g], (o, p) => {
  const key = typeof o.answer === "number" ? "answer" : typeof o.answerIndex === "number" ? "answerIndex" : null;
  if (!key || !Array.isArray(o.options)) return;
  mcqs.push({ q: o, key, p });
  if (o[key] < 0 || o[key] >= o.options.length) bad.push(p + " (đáp án ngoài phạm vi)");
  if (new Set(o.options.map(String)).size !== o.options.length) bad.push(p + " (phương án trùng)");
}, g));
check("Trắc nghiệm hợp lệ (" + mcqs.length + " câu)", !bad.length, bad.slice(0, 8).join("; "));

/* 3. Xáo phương án (js/safety.js) giữ đúng đáp án và phá thế "luôn là A" */
vm.runInContext(fs.readFileSync(path.join(root, "js", "safety.js"), "utf8"), ctx, { filename: "safety.js" });
const before = mcqs.map(({ q, key }) => String(q.options[q[key]]));
W.StudySafety.shuffleLoadedData();
const lost = mcqs.filter(({ q, key }, i) => String(q.options[q[key]]) !== before[i]).map((x) => x.p);
check("Xáo phương án giữ nguyên đáp án đúng", !lost.length, lost.slice(0, 5).join("; "));
const four = mcqs.filter(({ q }) => q.options.length >= 4);
const atA = four.filter(({ q, key }) => q[key] === 0).length / four.length;
check("Sau khi xáo, tỉ lệ đáp án ở vị trí A ≈ 25% (" + Math.round(atA * 100) + "%)", atA < 0.4);

/* 4. Chuỗi chứa kí tự điều khiển do lỗi thoát "\t" "\f" "\b" "\v" */
const ctrl = [];
GLOBALS.forEach((g) => strings(W[g], (s, p) => { if (/[\t\f\b\v]/.test(s)) ctrl.push(p); }, g));
check("Không có \\t \\f \\b \\v lạc trong chuỗi (lỗi viết \\text, \\frac…)", !ctrl.length, ctrl.slice(0, 6).join("; "));

/* 5. KaTeX */
const katex = require(path.join(root, "vendor", "katex", "katex.min.js"));
const texErr = [];
const warn = console.warn; console.warn = () => {}; // KaTeX cảnh báo thiếu số đo font cho chữ Việt trong \text – không phải lỗi
GLOBALS.forEach((g) => strings(W[g], (s, p) => {
  const plain = s.replace(/<code>[\s\S]*?<\/code>/g, "");
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m;
  while ((m = re.exec(plain))) {
    try { katex.renderToString(m[1] || m[2], { throwOnError: true, strict: "ignore", displayMode: !!m[1] }); }
    catch (e) { texErr.push(p + ": " + String(e.message).slice(0, 80)); }
  }
}, g));
console.warn = warn;
check("Công thức KaTeX hợp lệ", !texErr.length, texErr.slice(0, 6).join(" | "));

/* 6. Tin học: địa chỉ ô có "$" phải nằm trong <code> (tránh bị hiểu là công thức) */
const cell = [];
strings(W.TIN8_DATA, (s, p) => {
  if (/\.(accepts|answerText)/.test(p)) return;
  const plain = s.replace(/<code>[\s\S]*?<\/code>/g, "");
  if (/\$?[A-Z]{1,2}\$\d+|\$[A-Z]{1,2}\d+/.test(plain)) cell.push(p);
}, "TIN8_DATA");
check("Địa chỉ ô tuyệt đối/hỗn hợp trong Tin học được bọc <code>", !cell.length, cell.slice(0, 6).join("; "));

/* 7. Mỗi bài tập có lời giải */
const noSol = [];
GLOBALS.forEach((g) => (W[g].exercises || []).forEach((e) => { if (!e.solution || !String(e.solution).trim()) noSol.push(g + ":" + e.id); }));
check("Mọi bài tập có lời giải", !noSol.length, noSol.slice(0, 8).join(", "));

/* 8. Làm sạch nội dung không tin cậy */
const S = W.StudySafety;
const dirty = S.sanitizeDeep({ title: 'X <img src=x onerror=alert(1)> <strong onclick="a()">đậm</strong>', id: 'a" onmouseover="b', svg: '<svg viewBox="0 0 9 9" onload="x"><rect width="2" fill="url(javascript:1)"/></svg>' });
check("sanitizeDeep loại thẻ/thuộc tính nguy hiểm", !/<img|<[^>]*\son\w+\s*=|javascript:|"/i.test(dirty.title + dirty.id) && !/onload|javascript:/i.test(dirty.svg) && /<strong>đậm<\/strong>/.test(dirty.title) && /<rect width="2"\/>/.test(dirty.svg), JSON.stringify(dirty));

console.log(results.join("\n"));
console.log(failed ? `\n${failed} mục KHÔNG ĐẠT` : "\nTất cả kiểm tra dữ liệu đạt.");
process.exit(failed ? 1 : 0);
