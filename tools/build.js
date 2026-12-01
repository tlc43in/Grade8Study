/* Chuẩn bị phát hành StudyAI Lớp 8 (chỉ cần Node.js ≥ 18, không cần thư viện ngoài).
   1. Kiểm tra mọi file mà index.html và js/loader.js tham chiếu đều tồn tại.
   2. Cập nhật sw.js: danh sách CORE_ASSETS (kể cả font KaTeX) và tên bộ nhớ đệm theo phiên bản + mã băm nội dung.
   3. Đóng gói extension vào dist/studyai-lop8-extension.zip (đường dẫn dùng dấu "/" đúng chuẩn ZIP).
   Chạy: node tools/build.js */
"use strict";
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const crypto = require("crypto");
const vm = require("vm");

const root = path.join(__dirname, "..");
const rel = (p) => path.relative(root, p).split(path.sep).join("/");
const read = (p) => fs.readFileSync(path.join(root, p));

function listDir(dir, filter) {
  const out = [];
  (function walk(d) {
    for (const name of fs.readdirSync(path.join(root, d)).sort()) {
      const p = d + "/" + name;
      if (fs.statSync(path.join(root, p)).isDirectory()) walk(p);
      else if (!filter || filter(p)) out.push(p);
    }
  })(dir);
  return out;
}

/* ---------- 1. Tham chiếu ---------- */
const html = read("index.html").toString("utf8");
const htmlRefs = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]).filter((p) => !/^https?:/.test(p));
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(read("js/loader.js").toString("utf8"), sandbox);
const lazyFiles = sandbox.window.StudyLoader.FILES;
const missing = htmlRefs.concat(lazyFiles).filter((p) => !fs.existsSync(path.join(root, p)));
if (missing.length) { console.error("Thiếu file:", missing); process.exit(1); }

/* ---------- 2. Service worker ---------- */
const manifest = JSON.parse(read("manifest.json"));
const assets = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  ...listDir("icons", (p) => /\.png$/.test(p)).map((p) => "./" + p),
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  "./vendor/katex/auto-render.min.js",
  ...listDir("vendor/katex/fonts", (p) => /\.woff2$/.test(p)).map((p) => "./" + p),
  ...listDir("data", (p) => /\.js$/.test(p)).map((p) => "./" + p),
  ...listDir("js", (p) => /\.js$/.test(p)).map((p) => "./" + p)
];
const hash = crypto.createHash("sha256");
assets.filter((a) => a !== "./").forEach((a) => hash.update(read(a.slice(2))));
const cacheName = `studyai-grade8-${manifest.version}-${hash.digest("hex").slice(0, 8)}`;
let sw = read("sw.js").toString("utf8");
sw = sw.replace(/const CACHE_NAME = "[^"]*";/, `const CACHE_NAME = "${cacheName}";`);
sw = sw.replace(/const CORE_ASSETS = \[[\s\S]*?\];/, "const CORE_ASSETS = [\n" + assets.map((a) => `  "${a}"`).join(",\n") + "\n];");
fs.writeFileSync(path.join(root, "sw.js"), sw);
console.log(`sw.js: ${assets.length} file lưu offline · bộ nhớ đệm ${cacheName}`);

/* ---------- 3. Extension (.zip) ---------- */
const CRC_TABLE = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
function crc32(buf) { let c = 0xffffffff; for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
/* Ngày cố định (01/01/2026) để file zip tái lập được giữa các lần đóng gói. */
const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
function makeZip(files) {
  const locals = [], centrals = [];
  let offset = 0;
  for (const name of files) {
    const data = read(name), comp = zlib.deflateRawSync(data, { level: 9 }), crc = crc32(data);
    const nameBuf = Buffer.from(name, "utf8");
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(0x0800, 6); lh.writeUInt16LE(8, 8);
    lh.writeUInt16LE(0, 10); lh.writeUInt16LE(DOS_DATE, 12); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26); lh.writeUInt16LE(0, 28);
    locals.push(lh, nameBuf, comp);
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(0x0800, 8); ch.writeUInt16LE(8, 10);
    ch.writeUInt16LE(0, 12); ch.writeUInt16LE(DOS_DATE, 14); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(comp.length, 20); ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28); ch.writeUInt32LE(offset, 42);
    centrals.push(ch, nameBuf);
    offset += lh.length + nameBuf.length + comp.length;
  }
  const cd = Buffer.concat(centrals), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}
const extFiles = [
  "manifest.json", "background.js", "index.html", "styles.css",
  ...listDir("icons", (p) => /\.png$/.test(p)),
  ...listDir("vendor", (p) => !/\/\./.test(p)),
  ...listDir("data", (p) => /\.js$/.test(p)),
  ...listDir("js", (p) => /\.js$/.test(p))
];
fs.mkdirSync(path.join(root, "dist"), { recursive: true });
const zipPath = path.join(root, "dist", "studyai-lop8-extension.zip");
fs.writeFileSync(zipPath, makeZip(extFiles));
console.log(`Extension ${manifest.version}: ${rel(zipPath)} · ${extFiles.length} file · ${(fs.statSync(zipPath).size / 1024).toFixed(0)} KB`);
