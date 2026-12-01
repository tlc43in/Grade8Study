/* An toàn dữ liệu & chấm điểm công bằng – nạp NGAY SAU các file data/*.js và TRƯỚC js/state.js.
   - escapeHtml: thoát kí tự khi chèn chuỗi vào HTML/thuộc tính.
   - sanitizeHtml / sanitizeDeep: làm sạch nội dung KHÔNG tin cậy (file nhập, cấu hình do người dùng sửa):
     chỉ giữ các thẻ định dạng & SVG trong danh sách cho phép, bỏ mọi thuộc tính nguy hiểm (on*, href, style…).
   - shuffle: xáo Fisher–Yates (thay cho sort(() => Math.random() - 0.5) bị lệch).
   - shuffleChoices: xáo thứ tự phương án trắc nghiệm và đánh lại chỉ số đáp án (answer / answerIndex). */
(function () {
  "use strict";

  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ESC[c]);
  }

  /* ---------- Làm sạch HTML ---------- */
  const FORMAT_TAGS = ["b", "strong", "i", "em", "u", "br", "sub", "sup", "code", "small", "mark", "p", "ul", "ol", "li", "span", "div", "hr", "table", "thead", "tbody", "tr", "th", "td", "h4", "h5", "blockquote"];
  const SVG_TAGS = ["svg", "g", "rect", "text", "tspan", "path", "line", "polyline", "polygon", "circle", "ellipse", "defs", "marker"];
  const ALLOWED = new Set(FORMAT_TAGS.concat(SVG_TAGS));
  const SVG_SET = new Set(SVG_TAGS);
  const SVG_ATTRS = new Set(["viewbox", "width", "height", "xmlns", "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "d", "points", "fill", "stroke", "stroke-width", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "text-anchor", "dominant-baseline", "font-size", "font-weight", "font-family", "font-style", "transform", "opacity", "fill-opacity", "stroke-opacity", "marker-end", "marker-start", "markerwidth", "markerheight", "refx", "refy", "orient", "id"]);
  const ATTR_RE = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  const TAG_RE = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b([^<>]*)>/g;
  const SAFE_VALUE = /^[^<>"'`]*$/;

  function cleanAttrs(tag, raw) {
    if (!SVG_SET.has(tag)) return ""; // thẻ định dạng: bỏ toàn bộ thuộc tính
    let out = "";
    raw.replace(ATTR_RE, (m, name, _q, v1, v2, v3) => {
      const n = name.toLowerCase();
      const v = v1 != null ? v1 : v2 != null ? v2 : v3;
      if (!SVG_ATTRS.has(n)) return m;
      if (!SAFE_VALUE.test(v) || /javascript:|data:|expression\(/i.test(v)) return m;
      if (/url\(/i.test(v) && !/^url\(#[\w-]+\)$/.test(v.trim())) return m;
      out += " " + name + '="' + v + '"';
      return m;
    });
    return out;
  }

  /* Chuỗi đã làm sạch: thẻ trong danh sách cho phép được giữ (thuộc tính lọc), mọi thứ khác thoát kí tự. */
  function sanitizeHtml(str) {
    if (typeof str !== "string" || str === "") return str;
    let out = "", last = 0, m;
    TAG_RE.lastIndex = 0;
    while ((m = TAG_RE.exec(str))) {
      out += escapeText(str.slice(last, m.index));
      const close = m[1] === "/", tag = m[2].toLowerCase();
      if (ALLOWED.has(tag)) {
        const selfClose = /\/\s*$/.test(m[3]);
        out += close ? "</" + tag + ">" : "<" + tag + cleanAttrs(tag, m[3]) + (selfClose && SVG_SET.has(tag) ? "/" : "") + ">";
      } else {
        out += escapeHtml(m[0]);
      }
      last = TAG_RE.lastIndex;
    }
    return out + escapeText(str.slice(last));
  }
  /* Ngoài thẻ: thoát < > " ' (giữ & để không làm hỏng thực thể có sẵn như &nbsp;). */
  function escapeText(s) {
    return s.replace(/[<>"']/g, (c) => ESC[c]);
  }

  const ID_KEY = /^(id|.*Id|lesson|qid|route)$/;
  function sanitizeDeep(value, key, depth) {
    depth = depth || 0;
    if (depth > 40) return undefined;
    if (typeof value === "string") {
      if (key && ID_KEY.test(key)) return value.replace(/[<>"'`\s]/g, "-").slice(0, 200);
      return sanitizeHtml(value);
    }
    if (Array.isArray(value)) return value.map((v) => sanitizeDeep(v, null, depth + 1));
    if (value && typeof value === "object") {
      const out = {};
      Object.keys(value).forEach((k) => {
        if (k === "__proto__" || k === "constructor" || k === "prototype") return;
        out[k] = sanitizeDeep(value[k], k, depth + 1);
      });
      return out;
    }
    return value;
  }

  /* ---------- Xáo trộn ---------- */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function shuffled(arr) { return shuffle(arr.slice()); }

  /* Phương án nhắc tới phương án khác ("Cả A và B", "Tất cả các đáp án trên") phải giữ nguyên vị trí → bỏ qua câu đó. */
  const POSITIONAL = /\b[ABCD]\s*(và|,|hoặc|&)\s*[ABCD]\b|(tất cả|cả)\s+(các\s+)?(đáp án|phương án|ý|câu)\s+(trên|đều)|đáp án trên|phương án trên|các ý trên/i;
  const TF_OPTS = /^(đúng|sai|true|false)$/i;
  const LETTER_REF = /((?:đáp án|chọn|phương án)(?:[^.;:|\n]{0,25}:)?\s*(?:đúng\s+)?(?:là\s+)?)([A-D])(?![\p{L}\d])/giu;

  function shuffleOne(q) {
    const key = typeof q.answer === "number" ? "answer" : typeof q.answerIndex === "number" ? "answerIndex" : null;
    if (!key || !Array.isArray(q.options) || q.options.length < 3) return false;
    if (q.__shuffled) return false;
    const correct = q[key];
    if (correct < 0 || correct >= q.options.length) return false;
    if (q.options.some((o) => POSITIONAL.test(String(o)) || TF_OPTS.test(String(o).trim()))) return false;
    const order = shuffled(q.options.map((_, i) => i));
    q.options = order.map((i) => q.options[i]);
    q[key] = order.indexOf(correct);
    /* Lời giải/gợi ý nhắc chữ cái phương án ("Đáp án A", "Chọn B") → đổi theo vị trí mới. */
    const fix = (t) => typeof t !== "string" ? t : t.replace(LETTER_REF, (m, pre, letter) => {
      const old = "ABCD".indexOf(letter);
      if (old < 0 || old >= order.length) return m;
      return pre + "ABCD"[order.indexOf(old)];
    });
    ["solution", "explain", "explanation", "hint"].forEach((k) => { if (typeof q[k] === "string") q[k] = fix(q[k]); });
    if (Array.isArray(q.hints)) q.hints = q.hints.map(fix);
    Object.defineProperty(q, "__shuffled", { value: true, enumerable: false, configurable: true });
    return true;
  }

  /* Duyệt sâu một cây dữ liệu và xáo mọi câu trắc nghiệm tìm thấy. Trả về số câu đã xáo. */
  function shuffleChoices(root) {
    let n = 0;
    const seen = new WeakSet();
    (function walk(o, depth) {
      if (!o || typeof o !== "object" || depth > 12 || seen.has(o)) return;
      seen.add(o);
      if (Array.isArray(o.options) && shuffleOne(o)) n++;
      (Array.isArray(o) ? o : Object.values(o)).forEach((v) => walk(v, depth + 1));
    })(root, 0);
    return n;
  }

  const DATA_GLOBALS = ["MATH8_DATA", "VAN8_DATA", "TIN8_DATA", "GDCD8_DATA", "HOA8_DATA", "LY8_DATA", "SINH8_DATA", "DIA8_DATA", "SU8_DATA", "ENG8_DATA", "CN8_DATA"];
  /* Xáo dữ liệu môn đã nạp (gọi lại được nhiều lần: câu đã xáo được đánh dấu, không xáo lại). */
  function shuffleLoadedData() {
    let n = 0;
    DATA_GLOBALS.forEach((g) => { if (window[g]) n += shuffleChoices(window[g]); });
    return n;
  }

  window.StudySafety = { escapeHtml, sanitizeHtml, sanitizeDeep, shuffle, shuffled, shuffleChoices, shuffleLoadedData, DATA_GLOBALS };
  shuffleLoadedData();
})();
