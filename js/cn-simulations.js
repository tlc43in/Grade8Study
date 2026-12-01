(function () {
  function renderProjection(root) {
    root.innerHTML = `
      <div class="card">
        <div class="flex-between">
          <h3 style="margin:0;">1. Mô phỏng Hình chiếu vuông góc &amp; Khổ giấy A0–A4</h3>
          <button class="btn btn-xs btn-outline" id="cn-p-rst">↺ Đặt lại</button>
        </div>
        <p class="text-muted">Chọn hướng chiếu để xem vị trí đặt hình chiếu tương ứng theo phương pháp chiếu góc thứ nhất.</p>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
          <button class="btn btn-sm btn-cn cn-pv" data-v="dung">👁️ Từ trước (HC Đứng)</button>
          <button class="btn btn-sm btn-outline cn-pv" data-v="bang">⬇️ Từ trên (HC Bằng)</button>
          <button class="btn btn-sm btn-outline cn-pv" data-v="canh">➡️ Từ trái (HC Cạnh)</button>
        </div>
        <div id="cn-pv-out" class="callout info"></div>
      </div>
    `;
    const map = {
      dung: "<strong>Hình chiếu đứng:</strong> Chiếu từ trước tới, đặt ở góc trên bên trái bản vẽ. Thể hiện chiều dài và chiều cao vật thể.",
      bang: "<strong>Hình chiếu bằng:</strong> Chiếu từ trên xuống, đặt NGAY DƯỚI hình chiếu đứng. Thể hiện chiều dài và chiều rộng vật thể.",
      canh: "<strong>Hình chiếu cạnh:</strong> Chiếu từ trái sang, đặt BÊN PHẢI hình chiếu đứng. Thể hiện chiều rộng và chiều cao vật thể."
    };
    const show = (v) => { root.querySelector("#cn-pv-out").innerHTML = map[v]; };
    root.querySelectorAll(".cn-pv").forEach((b) => b.addEventListener("click", () => {
      root.querySelectorAll(".cn-pv").forEach((x) => x.className = x === b ? "btn btn-sm btn-cn cn-pv" : "btn btn-sm btn-outline cn-pv");
      show(b.dataset.v);
    }));
    root.querySelector("#cn-p-rst").addEventListener("click", () => show("dung"));
    show("dung");
  }

  function renderGear(root) {
    root.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">2. Mô phỏng Bộ truyền động Bánh răng / Đai</h3>
        <p class="text-muted">Điều chỉnh số răng bánh dẫn $Z_1$, bánh bị dẫn $Z_2$ và tốc độ $n_1$ để tính tỉ số truyền $i$.</p>
        <div class="grid grid-2">
          <div>
            <label>Số răng bánh dẫn $Z_1$: <strong id="cg-z1v">48</strong>
              <input type="range" id="cg-z1" min="12" max="72" value="48" style="width:100%;" />
            </label>
            <label style="display:block;margin-top:0.5rem;">Số răng bánh bị dẫn $Z_2$: <strong id="cg-z2v">16</strong>
              <input type="range" id="cg-z2" min="12" max="72" value="16" style="width:100%;" />
            </label>
            <label style="display:block;margin-top:0.5rem;">Tốc độ bánh dẫn $n_1$ (vòng/phút): <strong id="cg-n1v">60</strong>
              <input type="range" id="cg-n1" min="20" max="200" step="10" value="60" style="width:100%;" />
            </label>
          </div>
          <div class="card" id="cg-res" style="background:var(--surface-2);"></div>
        </div>
      </div>
    `;
    const calc = () => {
      const z1 = Number(root.querySelector("#cg-z1").value);
      const z2 = Number(root.querySelector("#cg-z2").value);
      const n1 = Number(root.querySelector("#cg-n1").value);
      root.querySelector("#cg-z1v").textContent = z1;
      root.querySelector("#cg-z2v").textContent = z2;
      root.querySelector("#cg-n1v").textContent = n1;
      const i = (z1 / z2).toFixed(2);
      const n2 = ((z1 / z2) * n1).toFixed(1);
      root.querySelector("#cg-res").innerHTML = `
        <div>Tỉ số truyền: <strong>$i = Z_1 / Z_2 = ${i}$</strong></div>
        <div style="margin-top:0.35rem;">Tốc độ bánh bị dẫn: <strong>$n_2 = ${n2}$ vòng/phút</strong></div>
        <div class="text-muted" style="margin-top:0.35rem;">${Number(i) > 1 ? "🚀 Tăng tốc (bánh bị dẫn quay nhanh hơn)" : Number(i) < 1 ? "💪 Giảm tốc (tăng lực kéo)" : "⚖️ Truyền thẳng 1:1"}</div>
      `;
      window.Math8Utils.renderMath(root.querySelector("#cg-res"));
    };
    root.querySelectorAll("input").forEach((x) => x.addEventListener("input", calc));
    calc();
  }

  function renderCircuit(root) {
    root.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">3. Mô phỏng Mạch điện điều khiển dùng Cảm biến</h3>
        <p class="text-muted">Chọn loại cảm biến và điều chỉnh tín hiệu môi trường để quan sát trạng thái phụ tải.</p>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
          <button class="btn btn-sm btn-cn cn-cb" data-c="light">💡 Cảm biến ánh sáng (Đèn đường)</button>
          <button class="btn btn-sm btn-outline cn-cb" data-c="temp">🌡️ Cảm biến nhiệt độ (Quạt làm mát)</button>
          <button class="btn btn-sm btn-outline cn-cb" data-c="moist">💧 Cảm biến độ ẩm (Bơm tưới cây)</button>
        </div>
        <label>Mức tín hiệu đầu vào: <strong id="cb-val">30%</strong>
          <input type="range" id="cb-rng" min="0" max="100" value="30" style="width:100%;margin-bottom:0.65rem;" />
        </label>
        <div id="cb-out" class="callout ok"></div>
      </div>
    `;
    let kind = "light";
    const paint = () => {
      const v = Number(root.querySelector("#cb-rng").value);
      root.querySelector("#cb-val").textContent = v + "%";
      let msg = "";
      if (kind === "light") msg = v < 40 ? `Trời tối (độ sáng ${v}%) → Rơ-le ĐÓNG → 🟡 ĐÈN SÁNG!` : `Trời sáng (${v}%) → Rơ-le NGẮT → ⚫ Đèn tắt tiết kiệm điện.`;
      else if (kind === "temp") msg = v > 60 ? `Phòng nóng (${Math.round(20 + v * 0.25)}°C) → Rơ-le ĐÓNG → 🌀 QUẠT CHẠY!` : `Nhiệt độ mát → ⚫ Quạt nghỉ.`;
      else msg = v < 35 ? `Đất khô (độ ẩm ${v}%) → Rơ-le ĐÓNG → 💦 MÁY BƠM TƯỚI!` : `Đất đủ ẩm (${v}%) → ⚫ Máy bơm ngừng.`;
      root.querySelector("#cb-out").innerHTML = msg;
    };
    root.querySelectorAll(".cn-cb").forEach((b) => b.addEventListener("click", () => {
      kind = b.dataset.c;
      root.querySelectorAll(".cn-cb").forEach((x) => x.className = x === b ? "btn btn-sm btn-cn cn-cb" : "btn btn-sm btn-outline cn-cb");
      paint();
    }));
    root.querySelector("#cb-rng").addEventListener("input", paint);
    paint();
  }

  function renderDesignOrder(root) {
    const steps = [
      "1. Xác định vấn đề, nhu cầu",
      "2. Tìm hiểu tổng quan & đề xuất giải pháp",
      "3. Lựa chọn giải pháp & lập bản vẽ",
      "4. Chế tạo nguyên mẫu",
      "5. Thử nghiệm, đánh giá & hoàn thiện"
    ];
    let pool = steps.map((t, i) => ({ t, i })).sort(() => Math.random() - 0.5);
    let picked = [];
    const draw = () => {
      root.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">4. Sắp xếp 5 bước Quy trình Thiết kế kĩ thuật</h3>
          <div style="min-height:48px;border:1px dashed var(--border);border-radius:8px;padding:0.5rem;margin-bottom:0.65rem;display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${picked.map((x, idx) => `<button class="btn btn-xs btn-cn cd-rem" data-idx="${idx}">${x.t}</button>`).join("") || '<span class="text-muted">Bấm chọn các bước theo đúng thứ tự...</span>'}
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.65rem;">
            ${pool.map((x, idx) => `<button class="btn btn-xs btn-outline cd-add" data-idx="${idx}">${x.t}</button>`).join("")}
          </div>
          <button class="btn btn-sm btn-cn" id="cd-chk">Kiểm tra</button>
          <button class="btn btn-sm btn-outline" id="cd-rst">↺ Đặt lại</button>
          <div id="cd-fb" style="margin-top:0.5rem;"></div>
        </div>
      `;
      root.querySelectorAll(".cd-add").forEach((b) => b.addEventListener("click", () => { picked.push(pool.splice(Number(b.dataset.idx), 1)[0]); draw(); }));
      root.querySelectorAll(".cd-rem").forEach((b) => b.addEventListener("click", () => { pool.push(picked.splice(Number(b.dataset.idx), 1)[0]); draw(); }));
      root.querySelector("#cd-rst").addEventListener("click", () => { picked = []; pool = steps.map((t, i) => ({ t, i })).sort(() => Math.random() - 0.5); draw(); });
      root.querySelector("#cd-chk").addEventListener("click", () => {
        const ok = picked.length === 5 && picked.every((x, idx) => x.i === idx);
        root.querySelector("#cd-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Chuẩn xác 5/5 bước!" : "Thứ tự chưa đúng, hãy thử lại."}</div>`;
      });
    };
    draw();
  }

  window.Cn8Sims = {
    render(key, container) {
      const map = { projection: renderProjection, gear: renderGear, circuit: renderCircuit, design: renderDesignOrder };
      (map[key] || renderProjection)(container);
    }
  };
})();
