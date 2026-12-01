(function () {
  const SIM_LIST = [
    {
      id: "sim-identity",
      title: "1. Mô phỏng Hằng đẳng thức (a + b)²",
      icon: "🟦",
      summary: "Kéo điểm chia hoặc chỉnh độ dài a, b để thấy diện tích hình vuông cạnh (a+b) tách thành a² + 2ab + b².",
      steps: [
        "Bước 1: Kéo thanh trượt a và b (hoặc kéo trực tiếp điểm tròn trên cạnh hình vuông).",
        "Bước 2: Quan sát 4 mảnh ghép: hình vuông a² (xanh dương), 2 hình chữ nhật ab (vàng), hình vuông b² (xanh lá).",
        "Bước 3: So sánh tổng diện tích 4 mảnh với diện tích hình vuông lớn (a+b)²."
      ],
      question: {
        prompt: "Khi a = 6 và b = 4, tổng diện tích hai hình chữ nhật màu vàng (2ab) bằng bao nhiêu?",
        options: ["48", "24", "36", "16"],
        answer: 0,
        explain: "Mỗi hình chữ nhật vàng có diện tích a·b = 6·4 = 24. Hai hình có tổng diện tích 2ab = 48."
      }
    },
    {
      id: "sim-factor",
      title: "2. Phân tích đa thức bằng hình học",
      icon: "🧩",
      summary: "Ghép các mảnh đại số x², x và đơn vị để thấy x² + (p+q)x + pq = (x+p)(x+q).",
      steps: [
        "Bước 1: Chọn giá trị p và q (từ 1 đến 5) bằng thanh trượt.",
        "Bước 2: Quan sát hình chữ nhật kích thước (x + p) × (x + q) được ghép từ 1 ô x², (p+q) thanh x và p·q ô đơn vị.",
        "Bước 3: Thử đặt p = q để thấy trường hợp đặc biệt bình phương của một tổng!"
      ],
      question: {
        prompt: "Để ghép được hình chữ nhật biểu diễn đa thức x² + 5x + 6, cặp (p, q) tương ứng là:",
        options: ["(2, 3)", "(1, 6)", "(2, 4)", "(1, 5)"],
        answer: 0,
        explain: "p + q = 5 và p·q = 6 nên (p, q) = (2, 3), tức là x² + 5x + 6 = (x + 2)(x + 3)."
      }
    },
    {
      id: "sim-graph",
      title: "3. Đồ thị hàm số y = ax + b & PT ax + b = 0",
      icon: "📈",
      summary: "Thay đổi hệ số góc a và tung độ gốc b để thấy đường thẳng thay đổi và nghiệm phương trình ax + b = 0.",
      steps: [
        "Bước 1: Thay đổi hệ số a để quan sát độ dốc (a > 0 đi lên, a < 0 đi xuống).",
        "Bước 2: Thay đổi hệ số b để quan sát giao điểm với trục tung Oy tại (0; b).",
        "Bước 3: Quan sát giao điểm với trục hoành Ox – hoành độ giao điểm chính là nghiệm x = -b/a."
      ],
      question: {
        prompt: "Khi a = 2 và b = -4, đường thẳng y = ax + b cắt trục hoành tại điểm có hoành độ bằng:",
        options: ["2", "-2", "4", "-4"],
        answer: 0,
        explain: "Giao điểm trục hoành ứng với y = 0 ⇒ 2x - 4 = 0 ⇒ x = 2."
      }
    },
    {
      id: "sim-quad",
      title: "4. Mô phỏng Tứ giác (Kéo đỉnh tự do)",
      icon: "🔷",
      summary: "Kéo 4 đỉnh A, B, C, D trực tiếp trên hình hoặc chọn mẫu tứ giác đặc biệt để đo cạnh, góc và đường chéo.",
      steps: [
        "Bước 1: Kéo bất kỳ đỉnh A, B, C, D trên mặt phẳng lưới.",
        "Bước 2: Quan sát tổng 4 góc luôn bằng 360° (với tứ giác lồi).",
        "Bước 3: Nhấn các nút mẫu nhanh (Hình bình hành, Hình thoi, Hình chữ nhật, Hình vuông) để kiểm tra tính chất đường chéo."
      ],
      question: {
        prompt: "Trong các tứ giác đặc biệt ở mô phỏng, hình nào có hai đường chéo VỪA bằng nhau VỪA vuông góc?",
        options: ["Hình vuông", "Hình thoi", "Hình chữ nhật", "Hình bình hành"],
        answer: 0,
        explain: "Hình vuông thừa hưởng cả tính chất hai đường chéo bằng nhau (HCN) và vuông góc (Hình thoi)."
      }
    },
    {
      id: "sim-similar",
      title: "5. Mô phỏng Tam giác đồng dạng",
      icon: "🔺",
      summary: "Thay đổi tỉ số đồng dạng k và góc nhọn để quan sát tỉ số cạnh, góc tương ứng và tỉ số diện tích k².",
      steps: [
        "Bước 1: Kéo thanh trượt tỉ số đồng dạng k (từ 0.5 đến 2.2).",
        "Bước 2: Quan sát các góc của △A'B'C' luôn bằng các góc tương ứng của △ABC.",
        "Bước 3: Kiểm tra tỉ số diện tích S' / S luôn bằng k²."
      ],
      question: {
        prompt: "Nếu tăng tỉ số đồng dạng k lên 2 lần (k = 2) thì diện tích △A'B'C' gấp mấy lần diện tích △ABC?",
        options: ["4 lần", "2 lần", "8 lần", "Không đổi"],
        answer: 0,
        explain: "Tỉ số diện tích bằng k² = 2² = 4 lần."
      }
    },
    {
      id: "sim-thales",
      title: "6. Mô phỏng Định lí Ta-lét trong tam giác",
      icon: "📏",
      summary: "Di chuyển đường thẳng MN song song với cạnh đáy BC để kiểm chứng tỉ số AM/AB = AN/AC = MN/BC.",
      steps: [
        "Bước 1: Kéo thanh trượt vị trí đường thẳng MN (song song BC).",
        "Bước 2: Quan sát bảng đo tỉ số AM/AB, AN/AC và MN/BC thay đổi đồng bộ.",
        "Bước 3: Đặt MN tại vị trí 50% chiều cao để thấy tính chất đường trung bình!"
      ],
      question: {
        prompt: "Khi điểm M nằm chính giữa AB (AM/AB = 0.50) và MN // BC thì tỉ số MN/BC bằng:",
        options: ["0.50", "0.25", "1.00", "0.75"],
        answer: 0,
        explain: "Theo hệ quả định lí Ta-lét, MN/BC = AM/AB = 0.50 (MN là đường trung bình)."
      }
    },
    {
      id: "sim-solid",
      title: "7. Mô phỏng Hình không gian 3D (Xoay tương tác)",
      icon: "🧊",
      summary: "Kéo chuột/ngón tay để xoay hình lăng trụ đứng hoặc hình chóp đều 3D, tính diện tích xung quanh và thể tích.",
      steps: [
        "Bước 1: Chọn loại hình: Lăng trụ đứng tứ giác hoặc Hình chóp tứ giác đều.",
        "Bước 2: Kéo trực tiếp trên khung 3D để xoay góc nhìn.",
        "Bước 3: Thay đổi cạnh đáy a và chiều cao h để thấy Sxq và V cập nhật tức thì."
      ],
      question: {
        prompt: "Với cùng diện tích đáy và chiều cao, thể tích hình chóp đều bằng bao nhiêu phần thể tích hình lăng trụ đứng?",
        options: ["1/3", "1/2", "2/3", "1/4"],
        answer: 0,
        explain: "V_chóp = (1/3) · S_đáy · h, còn V_lăng_trụ = S_đáy · h."
      }
    },
    {
      id: "sim-speedgame",
      title: "8. Trò chơi Tính nhanh Phản xạ Công thức",
      icon: "⚡",
      summary: "Thử thách 45 giây giải nhanh hằng đẳng thức, phân tích đa thức và phương trình bậc nhất để ghi điểm combo!",
      steps: [
        "Bước 1: Nhấn 'Bắt đầu chơi' để khởi động đồng hồ 45 giây.",
        "Bước 2: Chọn đáp án đúng nhanh nhất có thể để tích lũy chuỗi Combo.",
        "Bước 3: Xem lại tổng điểm và thử phá kỷ lục của chính mình."
      ],
      question: {
        prompt: "Giá trị nhanh của 99² - 1² là bao nhiêu?",
        options: ["9800", "9801", "9900", "9799"],
        answer: 0,
        explain: "99² - 1² = (99 - 1)(99 + 1) = 98 · 100 = 9800."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = SIM_LIST.find((s) => s.id === simId) || SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="sim-mode-guided" class="btn btn-sm ${isGuided ? "btn-primary" : ""}">🧭 Có hướng dẫn</button>
            <button id="sim-mode-free" class="btn btn-sm ${!isGuided ? "btn-primary" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="sim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-2">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.4rem 0 0;padding-left:1.2rem">
              ${sim.steps.map((st) => `<li>${st}</li>`).join("")}
            </ul>
          </div>
        ` : `<div class="callout callout-success mb-2"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể kéo, chỉnh thông số tùy ý để khám phá quy luật toán học!</div>`}

        <div id="sim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.5rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="sim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="sim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#sim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#sim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#sim-q-options .option-btn");
    const fb = container.querySelector("#sim-q-feedback");
    optBtns.forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        optBtns.forEach((b) => b.classList.remove("correct", "wrong"));
        if (idx === sim.question.answer) {
          btn.classList.add("correct");
          fb.innerHTML = `<div class="callout callout-success">✅ Chính xác! ${sim.question.explain}</div>`;
        } else {
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="callout callout-danger">❌ Chưa đúng, hãy quan sát lại mô phỏng nhé! Gợi ý: ${sim.question.explain}</div>`;
        }
      };
    });

    const stage = container.querySelector("#sim-stage");
    const resetBtn = container.querySelector("#sim-reset-btn");

    if (sim.id === "sim-identity") mountIdentitySim(stage, resetBtn);
    else if (sim.id === "sim-factor") mountFactorSim(stage, resetBtn);
    else if (sim.id === "sim-graph") mountGraphSim(stage, resetBtn);
    else if (sim.id === "sim-quad") mountQuadSim(stage, resetBtn);
    else if (sim.id === "sim-similar") mountSimilarSim(stage, resetBtn);
    else if (sim.id === "sim-thales") mountThalesSim(stage, resetBtn);
    else if (sim.id === "sim-solid") mountSolidSim(stage, resetBtn);
    else if (sim.id === "sim-speedgame") mountSpeedGameSim(stage, resetBtn);

    window.Math8Utils.renderMath(container);
  }

  // 1. Identity (a+b)^2
  function mountIdentitySim(stage, resetBtn) {
    let a = 6, b = 4;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>Cạnh a = <strong id="id-a-val">${a}</strong><input id="id-a" type="range" min="2" max="9" step="1" value="${a}" /></label>
        <label>Cạnh b = <strong id="id-b-val">${b}</strong><input id="id-b" type="range" min="1" max="7" step="1" value="${b}" /></label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="id-canvas" class="sim-canvas" width="460" height="340"></canvas>
        <div id="id-formula" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#id-canvas");
    const ctx = canvas.getContext("2d");
    const ra = stage.querySelector("#id-a");
    const rb = stage.querySelector("#id-b");

    function draw() {
      a = Number(ra.value);
      b = Number(rb.value);
      stage.querySelector("#id-a-val").textContent = a;
      stage.querySelector("#id-b-val").textContent = b;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const total = a + b;
      const scale = 250 / total;
      const x0 = 55, y0 = 35;
      const wa = a * scale, wb = b * scale;

      // a^2
      ctx.fillStyle = "#93c5fd";
      ctx.fillRect(x0, y0, wa, wa);
      ctx.strokeStyle = "#1d4ed8";
      ctx.lineWidth = 2;
      ctx.strokeRect(x0, y0, wa, wa);

      // ab top-right
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(x0 + wa, y0, wb, wa);
      ctx.strokeStyle = "#b45309";
      ctx.strokeRect(x0 + wa, y0, wb, wa);

      // ab bottom-left
      ctx.fillRect(x0, y0 + wa, wa, wb);
      ctx.strokeRect(x0, y0 + wa, wa, wb);

      // b^2
      ctx.fillStyle = "#86efac";
      ctx.fillRect(x0 + wa, y0 + wa, wb, wb);
      ctx.strokeStyle = "#15803d";
      ctx.strokeRect(x0 + wa, y0 + wa, wb, wb);

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`a² = ${a * a}`, x0 + wa / 2, y0 + wa / 2 + 5);
      ctx.fillText(`ab = ${a * b}`, x0 + wa + wb / 2, y0 + wa / 2 + 5);
      ctx.fillText(`ab = ${a * b}`, x0 + wa / 2, y0 + wa + wb / 2 + 5);
      ctx.fillText(`b² = ${b * b}`, x0 + wa + wb / 2, y0 + wa + wb / 2 + 5);

      ctx.fillStyle = "#334155";
      ctx.fillText(`a = ${a}`, x0 + wa / 2, y0 - 10);
      ctx.fillText(`b = ${b}`, x0 + wa + wb / 2, y0 - 10);

      stage.querySelector("#id-formula").textContent =
        `(${a} + ${b})² = ${total * total}  |  a² + 2ab + b² = ${a * a} + ${2 * a * b} + ${b * b} = ${a * a + 2 * a * b + b * b}`;
    }

    ra.oninput = draw;
    rb.oninput = draw;
    resetBtn.onclick = () => { ra.value = 6; rb.value = 4; draw(); };
    draw();
  }

  // 2. Geometric Factoring (x+p)(x+q)
  function mountFactorSim(stage, resetBtn) {
    let p = 2, q = 3;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>p = <strong id="fac-p-val">${p}</strong><input id="fac-p" type="range" min="1" max="5" step="1" value="${p}" /></label>
        <label>q = <strong id="fac-q-val">${q}</strong><input id="fac-q" type="range" min="1" max="5" step="1" value="${q}" /></label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="fac-canvas" class="sim-canvas" width="520" height="320"></canvas>
        <div id="fac-out" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#fac-canvas");
    const ctx = canvas.getContext("2d");
    const rp = stage.querySelector("#fac-p");
    const rq = stage.querySelector("#fac-q");

    function draw() {
      p = Number(rp.value);
      q = Number(rq.value);
      stage.querySelector("#fac-p-val").textContent = p;
      stage.querySelector("#fac-q-val").textContent = q;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const x0 = 50, y0 = 35, X = 120, U = 26;
      // x^2
      ctx.fillStyle = "#93c5fd";
      ctx.fillRect(x0, y0, X, X);
      ctx.strokeStyle = "#1d4ed8";
      ctx.strokeRect(x0, y0, X, X);
      ctx.fillStyle = "#1e3a8a";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("x²", x0 + X / 2, y0 + X / 2 + 5);

      // p strips of x (right)
      for (let i = 0; i < p; i++) {
        ctx.fillStyle = "#fde68a";
        ctx.fillRect(x0 + X + i * U, y0, U, X);
        ctx.strokeStyle = "#b45309";
        ctx.strokeRect(x0 + X + i * U, y0, U, X);
        ctx.fillStyle = "#78350f";
        ctx.font = "12px sans-serif";
        ctx.fillText("x", x0 + X + i * U + U / 2, y0 + X / 2 + 4);
      }

      // q strips of x (bottom)
      for (let j = 0; j < q; j++) {
        ctx.fillStyle = "#fde68a";
        ctx.fillRect(x0, y0 + X + j * U, X, U);
        ctx.strokeStyle = "#b45309";
        ctx.strokeRect(x0, y0 + X + j * U, X, U);
        ctx.fillStyle = "#78350f";
        ctx.fillText("x", x0 + X / 2, y0 + X + j * U + U / 2 + 4);
      }

      // p*q unit tiles
      for (let i = 0; i < p; i++) {
        for (let j = 0; j < q; j++) {
          ctx.fillStyle = "#86efac";
          ctx.fillRect(x0 + X + i * U, y0 + X + j * U, U, U);
          ctx.strokeStyle = "#15803d";
          ctx.strokeRect(x0 + X + i * U, y0 + X + j * U, U, U);
          ctx.fillStyle = "#14532d";
          ctx.fillText("1", x0 + X + i * U + U / 2, y0 + X + j * U + U / 2 + 4);
        }
      }

      stage.querySelector("#fac-out").textContent =
        `x² + ${p + q}x + ${p * q} = (x + ${p})(x + ${q})`;
    }

    rp.oninput = draw;
    rq.oninput = draw;
    resetBtn.onclick = () => { rp.value = 2; rq.value = 3; draw(); };
    draw();
  }

  // 3. Linear Graph y = ax + b
  function mountGraphSim(stage, resetBtn) {
    let a = 1.5, b = -3;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>Hệ số a = <strong id="gr-a-val">${a}</strong><input id="gr-a" type="range" min="-4" max="4" step="0.5" value="${a}" /></label>
        <label>Hệ số b = <strong id="gr-b-val">${b}</strong><input id="gr-b" type="range" min="-6" max="6" step="0.5" value="${b}" /></label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="gr-canvas" class="sim-canvas" width="500" height="340"></canvas>
        <div id="gr-info" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#gr-canvas");
    const ctx = canvas.getContext("2d");
    const ra = stage.querySelector("#gr-a");
    const rb = stage.querySelector("#gr-b");

    function draw() {
      a = Number(ra.value);
      b = Number(rb.value);
      stage.querySelector("#gr-a-val").textContent = a;
      stage.querySelector("#gr-b-val").textContent = b;

      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2, step = 28;
      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      for (let x = cx % step; x < w; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = cy % step; y < h; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();

      // Line y = ax + b
      const toPx = (x, y) => [cx + x * step, cy - y * step];
      const [x1, y1] = toPx(-10, a * (-10) + b);
      const [x2, y2] = toPx(10, a * 10 + b);
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

      // Y-intercept
      const [yx, yy] = toPx(0, b);
      ctx.fillStyle = "#16a34a";
      ctx.beginPath(); ctx.arc(yx, yy, 6, 0, Math.PI * 2); ctx.fill();

      let info = `Đường thẳng y = ${a}x ${b >= 0 ? "+ " + b : "- " + Math.abs(b)} | Cắt Oy tại (0; ${b})`;
      if (a !== 0) {
        const root = Math.round((-b / a) * 100) / 100;
        const [rx, ry] = toPx(root, 0);
        ctx.fillStyle = "#dc2626";
        ctx.beginPath(); ctx.arc(rx, ry, 6, 0, Math.PI * 2); ctx.fill();
        info += ` | Nghiệm ax + b = 0 là x = ${root}`;
      } else {
        info += b === 0 ? " | Trùng trục Ox (Vô số nghiệm)" : " | Song song Ox (Vô nghiệm)";
      }
      stage.querySelector("#gr-info").textContent = info;
    }

    ra.oninput = draw;
    rb.oninput = draw;
    resetBtn.onclick = () => { ra.value = 1.5; rb.value = -3; draw(); };
    draw();
  }

  // 4. Draggable Quadrilateral
  function mountQuadSim(stage, resetBtn) {
    const presets = {
      default: [{ x: 140, y: 70 }, { x: 360, y: 80 }, { x: 410, y: 240 }, { x: 110, y: 250 }],
      trap: [{ x: 160, y: 80 }, { x: 340, y: 80 }, { x: 420, y: 240 }, { x: 90, y: 240 }],
      para: [{ x: 160, y: 80 }, { x: 380, y: 80 }, { x: 330, y: 240 }, { x: 110, y: 240 }],
      rhom: [{ x: 260, y: 50 }, { x: 390, y: 160 }, { x: 260, y: 270 }, { x: 130, y: 160 }],
      rect: [{ x: 130, y: 80 }, { x: 390, y: 80 }, { x: 390, y: 240 }, { x: 130, y: 240 }],
      sq: [{ x: 170, y: 70 }, { x: 350, y: 70 }, { x: 350, y: 250 }, { x: 170, y: 250 }]
    };
    let pts = JSON.parse(JSON.stringify(presets.para));
    let dragIdx = -1;

    stage.innerHTML = `
      <div class="form-row mb-1">
        <button class="btn btn-sm" data-preset="trap">Hình thang</button>
        <button class="btn btn-sm" data-preset="para">Hình bình hành</button>
        <button class="btn btn-sm" data-preset="rhom">Hình thoi</button>
        <button class="btn btn-sm" data-preset="rect">Hình chữ nhật</button>
        <button class="btn btn-sm" data-preset="sq">Hình vuông</button>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="qd-canvas" class="sim-canvas" width="520" height="320"></canvas>
        <div id="qd-info" class="mt-1" style="font-size:0.9rem;font-weight:600"></div>
      </div>
    `;
    const canvas = stage.querySelector("#qd-canvas");
    const ctx = canvas.getContext("2d");

    const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
    const angleAt = (pPrev, pCurr, pNext) => {
      const v1 = { x: pPrev.x - pCurr.x, y: pPrev.y - pCurr.y };
      const v2 = { x: pNext.x - pCurr.x, y: pNext.y - pCurr.y };
      const dot = v1.x * v2.x + v1.y * v2.y;
      const m = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
      if (!m) return 0;
      return Math.round((Math.acos(Math.max(-1, Math.min(1, dot / m))) * 180) / Math.PI);
    };

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Fill quad
      ctx.fillStyle = "rgba(37, 99, 235, 0.14)";
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Diagonals
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "#d97706";
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[2].x, pts[2].y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pts[1].x, pts[1].y); ctx.lineTo(pts[3].x, pts[3].y); ctx.stroke();
      ctx.setLineDash([]);

      const labels = ["A", "B", "C", "D"];
      pts.forEach((p, i) => {
        ctx.fillStyle = "#1d4ed8";
        ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText(labels[i], p.x + 11, p.y - 8);
      });

      const sides = [0, 1, 2, 3].map((i) => Math.round(dist(pts[i], pts[(i + 1) % 4]) / 20 * 10) / 10);
      const angles = [0, 1, 2, 3].map((i) => angleAt(pts[(i + 3) % 4], pts[i], pts[(i + 1) % 4]));
      const d1 = Math.round(dist(pts[0], pts[2]) / 20 * 10) / 10;
      const d2 = Math.round(dist(pts[1], pts[3]) / 20 * 10) / 10;

      stage.querySelector("#qd-info").textContent =
        `Cạnh: AB=${sides[0]}, BC=${sides[1]}, CD=${sides[2]}, DA=${sides[3]} | Đường chéo: AC=${d1}, BD=${d2} | Góc: ${angles.join("°, ")}° (Tổng=${angles.reduce((a, b) => a + b, 0)}°)`;
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * canvas.width,
        y: ((clientY - rect.top) / rect.height) * canvas.height
      };
    }

    const startDrag = (e) => {
      const pos = getPos(e);
      dragIdx = pts.findIndex((p) => dist(p, pos) < 20);
    };
    const moveDrag = (e) => {
      if (dragIdx < 0) return;
      e.preventDefault();
      const pos = getPos(e);
      pts[dragIdx].x = Math.max(20, Math.min(canvas.width - 20, pos.x));
      pts[dragIdx].y = Math.max(20, Math.min(canvas.height - 20, pos.y));
      draw();
    };
    const endDrag = () => { dragIdx = -1; };

    canvas.addEventListener("mousedown", startDrag);
    canvas.addEventListener("mousemove", moveDrag);
    window.addEventListener("mouseup", endDrag);
    canvas.addEventListener("touchstart", startDrag, { passive: false });
    canvas.addEventListener("touchmove", moveDrag, { passive: false });
    window.addEventListener("touchend", endDrag);

    stage.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        pts = JSON.parse(JSON.stringify(presets[btn.dataset.preset]));
        draw();
      };
    });
    resetBtn.onclick = () => { pts = JSON.parse(JSON.stringify(presets.para)); draw(); };
    draw();
  }

  // 5. Similar Triangles
  function mountSimilarSim(stage, resetBtn) {
    let k = 1.5;
    stage.innerHTML = `
      <label>Tỉ số đồng dạng k = <strong id="sim-k-val">${k}</strong>
        <input id="sim-k" type="range" min="0.5" max="2.2" step="0.1" value="${k}" />
      </label>
      <div class="sim-canvas-wrap mt-1">
        <canvas id="sim-tri-canvas" class="sim-canvas" width="540" height="300"></canvas>
        <div id="sim-tri-info" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#sim-tri-canvas");
    const ctx = canvas.getContext("2d");
    const rk = stage.querySelector("#sim-k");

    function drawTri(pts, fill, stroke, labels) {
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.lineTo(pts[2].x, pts[2].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 13px sans-serif";
      pts.forEach((p, i) => ctx.fillText(labels[i], p.x - 6, p.y - 8));
    }

    function draw() {
      k = Number(rk.value);
      stage.querySelector("#sim-k-val").textContent = k;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const base = [{ x: 75, y: 120 }, { x: 40, y: 230 }, { x: 165, y: 230 }];
      drawTri(base, "rgba(37,99,235,0.16)", "#2563eb", ["A", "B", "C"]);

      const ox = 270, oy = 250;
      const tri2 = [
        { x: ox + (base[0].x - 40) * k, y: oy - (230 - base[0].y) * k },
        { x: ox, y: oy },
        { x: ox + (base[2].x - 40) * k, y: oy }
      ];
      drawTri(tri2, "rgba(22,163,74,0.16)", "#16a34a", ["A'", "B'", "C'"]);

      const sRatio = Math.round(k * k * 100) / 100;
      stage.querySelector("#sim-tri-info").textContent =
        `Tỉ số cạnh = ${k} | Tỉ số chu vi = ${k} | Tỉ số diện tích S'/S = k² = ${sRatio}`;
    }

    rk.oninput = draw;
    resetBtn.onclick = () => { rk.value = 1.5; draw(); };
    draw();
  }

  // 6. Thales Theorem
  function mountThalesSim(stage, resetBtn) {
    let t = 0.5;
    stage.innerHTML = `
      <label>Vị trí đường thẳng MN // BC: <strong id="th-t-val">50%</strong>
        <input id="th-t" type="range" min="0.2" max="0.85" step="0.05" value="${t}" />
      </label>
      <div class="sim-canvas-wrap mt-1">
        <canvas id="th-canvas" class="sim-canvas" width="500" height="300"></canvas>
        <div id="th-info" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#th-canvas");
    const ctx = canvas.getContext("2d");
    const rt = stage.querySelector("#th-t");

    function draw() {
      t = Number(rt.value);
      stage.querySelector("#th-t-val").textContent = `${Math.round(t * 100)}%`;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const A = { x: 230, y: 35 }, B = { x: 80, y: 265 }, C = { x: 420, y: 265 };
      const M = { x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t };
      const N = { x: A.x + (C.x - A.x) * t, y: A.y + (C.y - A.y) * t };

      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(M.x, M.y); ctx.lineTo(N.x, N.y); ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText("A", A.x - 5, A.y - 8);
      ctx.fillText("B", B.x - 16, B.y + 5);
      ctx.fillText("C", C.x + 8, C.y + 5);
      ctx.fillStyle = "#dc2626";
      ctx.fillText("M", M.x - 20, M.y + 4);
      ctx.fillText("N", N.x + 8, N.y + 4);

      const ratio = t.toFixed(2);
      stage.querySelector("#th-info").textContent =
        `AM / AB = ${ratio}  |  AN / AC = ${ratio}  |  MN / BC = ${ratio}`;
    }

    rt.oninput = draw;
    resetBtn.onclick = () => { rt.value = 0.5; draw(); };
    draw();
  }

  // 7. 3D Solid Rotation (Prism & Pyramid)
  function mountSolidSim(stage, resetBtn) {
    let type = "pyramid", a = 6, h = 8, rotY = 0.55, rotX = 0.35;
    let dragging = false, lastX = 0, lastY = 0;

    stage.innerHTML = `
      <div class="form-row mb-1">
        <button id="sol-pyr" class="btn btn-sm btn-primary">Hình chóp tứ giác đều</button>
        <button id="sol-pri" class="btn btn-sm">Lăng trụ đứng tứ giác</button>
      </div>
      <div class="grid grid-2 mb-1">
        <label>Cạnh đáy a = <strong id="sol-a-val">${a}</strong> cm<input id="sol-a" type="range" min="3" max="10" step="1" value="${a}" /></label>
        <label>Chiều cao h = <strong id="sol-h-val">${h}</strong> cm<input id="sol-h" type="range" min="3" max="12" step="1" value="${h}" /></label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="sol-canvas" class="sim-canvas" width="500" height="310"></canvas>
        <div id="sol-info" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#sol-canvas");
    const ctx = canvas.getContext("2d");
    const ra = stage.querySelector("#sol-a");
    const rh = stage.querySelector("#sol-h");

    function project(v) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = v[0] * cy - v[2] * sy;
      const z1 = v[0] * sy + v[2] * cy;
      const y2 = v[1] * cx - z1 * sx;
      return [250 + x1 * 18, 185 - y2 * 18];
    }

    function draw() {
      a = Number(ra.value);
      h = Number(rh.value);
      stage.querySelector("#sol-a-val").textContent = a;
      stage.querySelector("#sol-h-val").textContent = h;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const s = a / 2;
      const base = [[-s, -h / 2, -s], [s, -h / 2, -s], [s, -h / 2, s], [-s, -h / 2, s]];
      let edges = [[0, 1], [1, 2], [2, 3], [3, 0]];
      let verts = [...base];

      if (type === "pyramid") {
        verts.push([0, h / 2, 0]);
        edges.push([0, 4], [1, 4], [2, 4], [3, 4]);
      } else {
        const top = [[-s, h / 2, -s], [s, h / 2, -s], [s, h / 2, s], [-s, h / 2, s]];
        verts = verts.concat(top);
        edges.push([4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]);
      }

      const proj = verts.map(project);
      ctx.strokeStyle = type === "pyramid" ? "#7c3aed" : "#0284c7";
      ctx.lineWidth = 2.5;
      edges.forEach(([u, v]) => {
        ctx.beginPath();
        ctx.moveTo(proj[u][0], proj[u][1]);
        ctx.lineTo(proj[v][0], proj[v][1]);
        ctx.stroke();
      });

      const sBase = a * a;
      if (type === "pyramid") {
        const d = Math.round(Math.hypot(a / 2, h) * 100) / 100;
        const sxq = Math.round(2 * a * d * 100) / 100;
        const vol = Math.round(((sBase * h) / 3) * 100) / 100;
        stage.querySelector("#sol-info").textContent =
          `Hình chóp tứ giác đều: S_đáy = ${sBase} cm² | Trung đoạn d ≈ ${d} cm | S_xq ≈ ${sxq} cm² | V ≈ ${vol} cm³`;
      } else {
        const sxq = 4 * a * h;
        const vol = sBase * h;
        stage.querySelector("#sol-info").textContent =
          `Lăng trụ đứng: S_đáy = ${sBase} cm² | S_xq = ${sxq} cm² | V = ${vol} cm³`;
      }
    }

    canvas.addEventListener("mousedown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.01;
      rotX += (e.clientY - lastY) * 0.01;
      lastX = e.clientX; lastY = e.clientY;
      draw();
    });
    window.addEventListener("mouseup", () => { dragging = false; });

    stage.querySelector("#sol-pyr").onclick = (e) => {
      type = "pyramid";
      e.target.classList.add("btn-primary");
      stage.querySelector("#sol-pri").classList.remove("btn-primary");
      draw();
    };
    stage.querySelector("#sol-pri").onclick = (e) => {
      type = "prism";
      e.target.classList.add("btn-primary");
      stage.querySelector("#sol-pyr").classList.remove("btn-primary");
      draw();
    };
    ra.oninput = draw;
    rh.oninput = draw;
    resetBtn.onclick = () => { rotY = 0.55; rotX = 0.35; ra.value = 6; rh.value = 8; draw(); };
    draw();
  }

  // 8. Speed Reflex Game
  function mountSpeedGameSim(stage, resetBtn) {
    const bank = [
      { q: "(x + 3)² = ?", opts: ["x² + 6x + 9", "x² + 3x + 9", "x² + 9"], ans: 0 },
      { q: "x² - 25 = ?", opts: ["(x-5)(x+5)", "(x-5)²", "(x-25)(x+1)"], ans: 0 },
      { q: "101² - 1² = ?", opts: ["10200", "10000", "10100"], ans: 0 },
      { q: "(x - 1)³ khai triển hệ số x² là:", opts: ["-3", "3", "-1"], ans: 0 },
      { q: "Nghiệm của 3x - 9 = 0:", opts: ["3", "-3", "6"], ans: 0 },
      { q: "Tổng 4 góc tứ giác:", opts: ["360°", "180°", "270°"], ans: 0 },
      { q: "Tỉ số diện tích khi k = 3:", opts: ["9", "3", "6"], ans: 0 },
      { q: "x² + 2x + 1 = ?", opts: ["(x+1)²", "(x-1)²", "x(x+2)"], ans: 0 }
    ];
    let score = 0, combo = 0, timeLeft = 45, timerId = null, running = false, curIdx = 0;

    function renderIdle() {
      clearInterval(timerId);
      running = false;
      stage.innerHTML = `
        <div class="card" style="text-align:center">
          <h3>⚡ Sẵn sàng thử thách phản xạ Toán 8?</h3>
          <p class="text-muted">Bạn có 45 giây để trả lời càng nhiều câu càng tốt!</p>
          <button id="sg-start" class="btn btn-primary btn-lg">🚀 Bắt đầu chơi</button>
        </div>
      `;
      stage.querySelector("#sg-start").onclick = startGame;
    }

    function startGame() {
      score = 0; combo = 0; timeLeft = 45; running = true;
      nextQ();
      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        const tEl = stage.querySelector("#sg-time");
        if (tEl) tEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerId);
          running = false;
          stage.innerHTML = `
            <div class="card" style="text-align:center">
              <h3>🏁 Hết giờ!</h3>
              <p style="font-size:1.4rem;font-weight:800;color:var(--primary)">Tổng điểm: ${score}</p>
              <button id="sg-again" class="btn btn-primary">🔄 Chơi lại</button>
            </div>
          `;
          stage.querySelector("#sg-again").onclick = startGame;
        }
      }, 1000);
    }

    function nextQ() {
      if (!running) return;
      curIdx = Math.floor(Math.random() * bank.length);
      const item = bank[curIdx];
      stage.innerHTML = `
        <div class="card">
          <div class="flex-between mb-1">
            <span class="badge badge-primary">⏱️ Còn: <strong id="sg-time">${timeLeft}</strong>s</span>
            <span class="badge badge-warning">🔥 Combo: ${combo}</span>
            <span class="badge badge-success">⭐ Điểm: ${score}</span>
          </div>
          <h3 style="margin:0.5rem 0">${item.q}</h3>
          <div class="option-list">
            ${item.opts.map((o, i) => `<button class="option-btn sg-opt" data-i="${i}">${o}</button>`).join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll(".sg-opt").forEach((btn) => {
        btn.onclick = () => {
          if (Number(btn.dataset.i) === item.ans) {
            combo++;
            score += 10 + combo * 2;
          } else {
            combo = 0;
          }
          nextQ();
        };
      });
    }

    resetBtn.onclick = renderIdle;
    renderIdle();
  }

  window.Math8Sims = {
    list: SIM_LIST,
    renderSimulation
  };
})();
