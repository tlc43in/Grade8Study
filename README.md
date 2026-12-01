# StudyAI Lớp 8 – Học Tốt & Luyện Thi HSG

Ứng dụng tự học 11 môn lớp 8 (Toán, Ngữ văn, Tiếng Anh, Vật lý, Hóa học, Sinh học, Lịch sử, Địa lý, Tin học, GDCD, Công nghệ). Chạy trực tiếp trên trình duyệt, dùng được khi không có mạng (PWA) và có bản tiện ích trình duyệt (Chrome/Edge – Manifest V3).

## Chạy thử

- Mở `index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh trong thư mục này (`npx serve` hoặc `python -m http.server 8000`) rồi mở `http://localhost:8000` – cần cách này để cài PWA và dùng offline.
- Tiện ích trình duyệt: giải nén `dist/studyai-lop8-extension.zip`, vào `chrome://extensions` → bật *Chế độ nhà phát triển* → *Tải tiện ích đã giải nén*.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Khung ứng dụng; chỉ nạp mã lõi và môn Toán |
| `js/loader.js` | Tải mã & dữ liệu của 10 môn còn lại khi học sinh mở môn đó |
| `js/safety.js` | Thoát kí tự HTML, làm sạch nội dung không tin cậy, xáo phương án trắc nghiệm |
| `js/state.js` | Trạng thái học tập (localStorage), nhập/xuất JSON có kiểm tra, nội dung tùy chỉnh |
| `js/app.js`, `js/*-app.js` | Giao diện Toán và từng môn |
| `js/*-simulations.js` | Mô phỏng tương tác |
| `data/*.js` | Nội dung bài học, bài tập, đề thi |
| `sw.js`, `manifest.webmanifest` | PWA (tự sinh danh sách file offline bằng `tools/build.js`) |
| `manifest.json`, `background.js` | Tiện ích trình duyệt |
| `tools/` | Đóng gói và kiểm thử tự động |
| `vendor/katex/` | KaTeX 0.16.11 (giấy phép MIT – xem `vendor/katex/LICENSE`) |

## Phát hành

```bash
npm install        # chỉ cần cho kiểm thử giao diện (jsdom)
npm test           # kiểm tra dữ liệu + kiểm thử giao diện
npm run build      # cập nhật sw.js (danh sách file, tên bộ nhớ đệm) và dist/studyai-lop8-extension.zip
```

Trước mỗi lần phát hành: tăng `version` trong `manifest.json`, chạy `npm test` rồi `npm run build`, và commit cả `sw.js`.

## Quy ước dữ liệu

- Câu trắc nghiệm: `options` (mảng) + `answer` (chỉ số, 0 = phương án đầu). Thứ tự phương án được **xáo ngẫu nhiên khi hiển thị**, nên không cần tự rải đáp án; lời giải nhắc chữ cái (“Đáp án A”, “Chọn B”) được tự đổi theo vị trí mới. Câu có phương án kiểu “Cả A và B”, “Tất cả các đáp án trên” và câu Đúng/Sai giữ nguyên thứ tự.
- Công thức viết trong `$…$` (KaTeX). Trong chuỗi JavaScript phải viết hai dấu gạch chéo: `"\\text{kg}"`, `"\\frac{a}{b}"` (viết `"\text"` sẽ thành kí tự TAB).
- Chữ tiếng Việt trong công thức đặt trong `\\text{…}`. Địa chỉ ô bảng tính có dấu `$` (vd `$A$1`) phải bọc `<code>…</code>` để không bị hiểu là công thức.
- `npm run test:data` kiểm tra các quy ước trên.

## Dữ liệu học tập & bảo mật

- Tiến độ lưu trong `localStorage` (khóa `math8_app_state_v1`); nội dung tùy chỉnh của mỗi môn lưu ở khóa riêng `math8_app_state_v1::<môn>CustomContent`, và chỉ lưu phần khác với nội dung gốc.
- File nhập (JSON) và nội dung tùy chỉnh được kiểm tra cấu trúc, làm sạch HTML (chỉ giữ thẻ định dạng và SVG an toàn) trước khi dùng. `index.html` có Content-Security-Policy chặn script lạ.
