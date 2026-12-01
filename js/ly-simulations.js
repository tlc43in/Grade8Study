(function () {
  const LY_SIM_LIST = [
    {
      id: "lsim-motion",
      title: "1. Mô phỏng Chuyển động & Vận tốc (s = v · t)",
      icon: "🚗",
      summary: "Thay đổi vận tốc v (m/s) và thời gian chạy t (s) để quan sát xe di chuyển và tính quãng đường s.",
      steps: [
        "Bước 1: Kéo thanh trượt chọn Vận tốc v (từ 2 đến 20 m/s) và Thời gian t (từ 1 đến 10 s).",
        "Bước 2: Nhấn 'Chạy mô phỏng' để quan sát xe di chuyển trên trục quãng đường.",
        "Bước 3: Đối chiếu quãng đường thực tế s = v · t."
      ],
      safetyTip: "Vận tốc càng lớn thì quãng đường di chuyển trong 1 giây càng dài — trong giao thông thực tế cần giữ tốc độ an toàn.",
      question: {
        prompt: "Nếu giữ nguyên thời gian t = 5s và tăng vận tốc v từ 4 m/s lên 12 m/s (gấp 3 lần), quãng đường s sẽ:",
        options: ["Tăng gấp 3 lần (từ 20 m lên 60 m)", "Giảm 3 lần", "Không đổi", "Tăng gấp 9 lần"],
        answer: 0,
        explain: "s = v · t nên khi t không đổi, s tỉ lệ thuận với v."
      }
    },
    {
      id: "lsim-force",
      title: "2. Biểu diễn Lực bằng Vectơ",
      icon: "➡️",
      summary: "Thay đổi độ lớn F (N) và góc tác dụng để vẽ vectơ lực theo đúng tỉ xích 1 cm = 10 N.",
      steps: [
        "Bước 1: Chỉnh độ lớn lực F (10 N đến 80 N) và góc hướng lực (0° đến 360°).",
        "Bước 2: Quan sát mũi tên vectơ lực dài/ngắn và xoay theo phương chiều đã chọn.",
        "Bước 3: Kiểm tra 4 yếu tố của lực: điểm đặt, phương, chiều, độ lớn."
      ],
      safetyTip: "Cảnh báo an toàn: Lực kéo quá lớn vượt giới hạn bền của dây cáp hoặc vật liệu có thể làm đứt dây gây nguy hiểm.",
      question: {
        prompt: "Theo tỉ xích 1 cm ứng với 10 N, để biểu diễn lực kéo F = 50 N theo phương ngang từ trái sang phải, ta vẽ mũi tên dài:",
        options: ["5 cm, hướng sang phải", "50 cm, hướng sang trái", "10 cm, hướng lên trên", "2 cm, hướng sang phải"],
        answer: 0,
        explain: "50 N / 10 N = 5 cm, chiều từ trái sang phải."
      }
    },
    {
      id: "lsim-pressure",
      title: "3. Mô phỏng Áp suất Chất lỏng (p = d · h)",
      icon: "💧",
      summary: "Thay đổi độ sâu h (m) và loại chất lỏng (Nước, Dầu, Thủy ngân) để thấy áp suất và độ mạnh của tia nước.",
      steps: [
        "Bước 1: Chọn loại chất lỏng và kéo thanh trượt độ sâu h (từ 0.5 m đến 5 m).",
        "Bước 2: Quan sát tia nước phun ra từ lỗ ở độ sâu h.",
        "Bước 3: Nhận xét mối liên hệ giữa độ sâu h và áp suất p."
      ],
      safetyTip: "Áp suất nước ở độ sâu lớn rất mạnh, người thợ lặn phải mặc trang phục chuyên dụng chịu áp suất cao.",
      question: {
        prompt: "Khi tăng độ sâu h lên gấp đôi trong cùng một chất lỏng đứng yên, áp suất chất lỏng sẽ:",
        options: ["Tăng gấp đôi", "Giảm một nửa", "Không đổi", "Tăng gấp 4"],
        answer: 0,
        explain: "p = d · h nên áp suất tỉ lệ thuận với độ sâu h."
      }
    },
    {
      id: "lsim-archimedes",
      title: "4. Lực đẩy Ác-si-mét & Sự nổi",
      icon: "⛵",
      summary: "Thả vật làm từ Gỗ, Nhôm hoặc Sắt vào nước/dầu, so sánh trọng lượng P và lực đẩy F_A để thấy vật nổi hay chìm.",
      steps: [
        "Bước 1: Chọn vật liệu (Gỗ: d=7000, Nước đá: d=9200, Nhôm: d=27000, Sắt: d=78000 N/m³).",
        "Bước 2: Chọn chất lỏng (Nước d=10000 hoặc Dầu d=8000 N/m³).",
        "Bước 3: Quan sát vị trí vật (Nổi / Chìm) và vectơ P, F_A."
      ],
      safetyTip: "Khi thực hành với chất lỏng nặng hoặc bể thí nghiệm, tránh làm đổ tràn ra sàn gây trơn trượt.",
      question: {
        prompt: "Thả một khối gỗ (d = 7000 N/m³) vào dầu (d = 8000 N/m³), khối gỗ sẽ:",
        options: ["Nổi lên vì d_gỗ < d_dầu", "Chìm xuống đáy", "Lơ lửng", "Tan trong dầu"],
        answer: 0,
        explain: "Vì trọng lượng riêng của gỗ (7000) nhỏ hơn của dầu (8000) nên gỗ nổi."
      }
    },
    {
      id: "lsim-machine",
      title: "5. Ròng rọc & Mặt phẳng nghiêng (Định luật về Công)",
      icon: "⚙️",
      summary: "Thay đổi chiều dài mặt phẳng nghiêng l (m) để nâng vật nặng P lên cao h = 2 m, đo lực kéo F và kiểm chứng công A.",
      steps: [
        "Bước 1: Kéo thanh trượt chiều dài dốc l (từ 2 m đến 8 m).",
        "Bước 2: Quan sát lực kéo F giảm đi khi dốc càng thoai thoải (l càng dài).",
        "Bước 3: Kiểm tra tích A = F · l luôn bằng P · h (Định luật về công)."
      ],
      safetyTip: "Cảnh báo an toàn: Không đứng phía dưới chân dốc mặt phẳng nghiêng khi đang kéo vật nặng phòng trường hợp trượt dây.",
      question: {
        prompt: "Khi tăng chiều dài mặt phẳng nghiêng l lên gấp 2 lần (giữ nguyên độ cao h và bỏ qua ma sát), lực kéo F giảm đi bao nhiêu lần?",
        options: ["Giảm 2 lần, còn công A không đổi", "Giảm 4 lần", "Tăng 2 lần", "Không đổi"],
        answer: 0,
        explain: "Theo định luật về công F·l = P·h, tăng l lên 2 lần thì F giảm 2 lần và công không đổi."
      }
    },
    {
      id: "lsim-molecules",
      title: "6. Chuyển động Phân tử & Nhiệt độ",
      icon: "🔬",
      summary: "Tăng giảm nhiệt độ từ 5°C đến 100°C để quan sát tốc độ chuyển động hỗn độn của các phân tử trên Canvas.",
      steps: [
        "Bước 1: Kéo thanh trượt Nhiệt độ T (°C).",
        "Bước 2: Quan sát các hạt phân tử va chạm và di chuyển trong bình.",
        "Bước 3: Rút ra kết luận về mối liên hệ giữa nhiệt độ và động năng phân tử."
      ],
      safetyTip: "CẢNH BÁO NHIỆT ĐỘ CAO: Khi đun bình kín ở nhiệt độ cao trong thực tế, áp suất khí tăng mạnh có thể gây nổ bình!",
      question: {
        prompt: "Khi tăng nhiệt độ của một khối chất lỏng từ 20°C lên 80°C, các phân tử sẽ:",
        options: ["Chuyển động hỗn độn nhanh hơn", "Đứng yên lại", "Chuyển động chậm hơn", "Biến mất"],
        answer: 0,
        explain: "Nhiệt độ càng cao, các nguyên tử/phân tử chuyển động hỗn độn càng nhanh."
      }
    },
    {
      id: "lsim-heat",
      title: "7. Dẫn nhiệt, Đối lưu & Bức xạ nhiệt",
      icon: "🔥",
      summary: "Chọn một trong 3 hình thức truyền nhiệt để xem mô phỏng trực quan cơ chế truyền năng lượng nhiệt.",
      steps: [
        "Bước 1: Chọn hình thức: Dẫn nhiệt (thanh kim loại), Đối lưu (nước trong nồi) hoặc Bức xạ nhiệt (tia nắng).",
        "Bước 2: Quan sát hướng truyền năng lượng trên hình vẽ động.",
        "Bước 3: Nêu 1 ứng dụng thực tế cho mỗi hình thức."
      ],
      safetyTip: "CẢNH BÁO BỎNG NHIỆT: Kim loại dẫn nhiệt rất nhanh! Không cầm trực tiếp vào thanh kim loại đang hơ trên ngọn lửa.",
      question: {
        prompt: "Trong ấm nước đang đun trên bếp, nước nóng ở đáy đi lên và nước lạnh ở trên đi xuống tạo thành dòng gì?",
        options: ["Dòng đối lưu", "Dẫn nhiệt", "Bức xạ nhiệt", "Quán tính"],
        answer: 0,
        explain: "Sự di chuyển thành dòng của chất lỏng/khí do chênh lệch khối lượng riêng khi nóng lên gọi là đối lưu."
      }
    },
    {
      id: "lsim-lab",
      title: "8. Phòng Thí nghiệm Ảo (Đo Lực, Vận tốc, Nhiệt độ & Sai số)",
      icon: "📏",
      summary: "Thực hành đo 3 lần trên lực kế/nhiệt kế ảo, ghi bảng số liệu và tự động tính giá trị trung bình để giảm sai số.",
      steps: [
        "Bước 1: Chọn đại lượng cần đo (Lực bằng Lực kế, Nhiệt độ bằng Nhiệt kế, Vận tốc).",
        "Bước 2: Nhấn 'Thực hiện lần đo' 3 lần để ghi kết quả vào bảng.",
        "Bước 3: Xem giá trị trung bình và sai số ước lượng."
      ],
      safetyTip: "Không dùng nhiệt kế y tế (giới hạn 42°C) để đo nước sôi; luôn đặt mắt nhìn vuông góc với vạch chia.",
      question: {
        prompt: "Vì sao trong thực hành Vật lý ta thường phải đo một đại lượng từ 3 đến 5 lần rồi lấy giá trị trung bình?",
        options: [
          "Để hạn chế sai số ngẫu nhiên và thu được kết quả gần giá trị thực nhất",
          "Để làm tăng sai số",
          "Vì dụng cụ đo bị hỏng",
          "Để tốn nhiều thời gian hơn"
        ],
        answer: 0,
        explain: "Lấy trung bình cộng nhiều lần đo giúp giảm thiểu sai số ngẫu nhiên."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = LY_SIM_LIST.find((s) => s.id === simId) || LY_SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="lsim-mode-guided" class="btn btn-sm ${isGuided ? "btn-ly" : ""}">🧭 Có hướng dẫn</button>
            <button id="lsim-mode-free" class="btn btn-sm ${!isGuided ? "btn-ly" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="lsim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-1">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.2rem">${sim.steps.map((st) => `<li>${st}</li>`).join("")}</ul>
          </div>
        ` : `<div class="callout callout-success mb-1"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể tự do thay đổi các thông số vật lý để kiểm chứng quy luật!</div>`}

        <div class="callout callout-danger mb-2" style="font-size:0.88rem">
          🛡️ <strong>Cảnh báo an toàn:</strong> ${sim.safetyTip}
        </div>

        <div id="lsim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.45rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="lsim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="lsim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#lsim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#lsim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#lsim-q-options .option-btn");
    const fb = container.querySelector("#lsim-q-feedback");
    optBtns.forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        optBtns.forEach((b) => b.classList.remove("correct", "wrong"));
        if (idx === sim.question.answer) {
          btn.classList.add("correct");
          fb.innerHTML = `<div class="callout callout-success">✅ Chính xác! ${sim.question.explain}</div>`;
        } else {
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="callout callout-danger">❌ Chưa đúng. Gợi ý: ${sim.question.explain}</div>`;
        }
      };
    });

    const stage = container.querySelector("#lsim-stage");
    const resetBtn = container.querySelector("#lsim-reset-btn");

    if (sim.id === "lsim-motion") mountMotion(stage, resetBtn);
    else if (sim.id === "lsim-force") mountForce(stage, resetBtn);
    else if (sim.id === "lsim-pressure") mountPressure(stage, resetBtn);
    else if (sim.id === "lsim-archimedes") mountArchimedes(stage, resetBtn);
    else if (sim.id === "lsim-machine") mountMachine(stage, resetBtn);
    else if (sim.id === "lsim-molecules") mountMolecules(stage, resetBtn);
    else if (sim.id === "lsim-heat") mountHeat(stage, resetBtn);
    else if (sim.id === "lsim-lab") mountLab(stage, resetBtn);
  }

  // 1. Motion Simulator
  function mountMotion(stage, resetBtn) {
    let v = 10, t = 5, animId = null, curX = 30;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>Vận tốc v = <strong id="mo-v-val">${v}</strong> m/s<input id="mo-v" type="range" min="2" max="20" step="1" value="${v}" /></label>
        <label>Thời gian t = <strong id="mo-t-val">${t}</strong> s<input id="mo-t" type="range" min="1" max="10" step="1" value="${t}" /></label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="mo-canvas" class="sim-canvas" width="520" height="150"></canvas>
        <div class="form-row mt-1">
          <button id="mo-run" class="btn btn-sm btn-ly">▶️ Chạy mô phỏng</button>
          <span id="mo-out" style="font-weight:700"></span>
        </div>
      </div>
    `;
    const canvas = stage.querySelector("#mo-canvas");
    const ctx = canvas.getContext("2d");
    const rv = stage.querySelector("#mo-v");
    const rt = stage.querySelector("#mo-t");

    function draw() {
      v = Number(rv.value); t = Number(rt.value);
      stage.querySelector("#mo-v-val").textContent = v;
      stage.querySelector("#mo-t-val").textContent = t;
      stage.querySelector("#mo-out").textContent = `Quãng đường s = v · t = ${v} · ${t} = ${v * t} m`;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(20, 110); ctx.lineTo(500, 110); ctx.stroke();

      // Car
      ctx.fillStyle = "#4f46e5";
      ctx.fillRect(curX, 72, 54, 26);
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(curX + 12, 102, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(curX + 42, 102, 7, 0, Math.PI * 2); ctx.fill();
    }

    stage.querySelector("#mo-run").onclick = () => {
      cancelAnimationFrame(animId);
      curX = 30;
      const targetX = Math.min(430, 30 + (v * t) * 2);
      function step() {
        curX += Math.max(1.5, v * 0.35);
        if (curX >= targetX) { curX = targetX; draw(); return; }
        draw();
        animId = requestAnimationFrame(step);
      }
      animId = requestAnimationFrame(step);
    };

    rv.oninput = draw; rt.oninput = draw;
    resetBtn.onclick = () => { cancelAnimationFrame(animId); rv.value = 10; rt.value = 5; curX = 30; draw(); };
    draw();
  }

  // 2. Force Vector Simulator
  function mountForce(stage, resetBtn) {
    let f = 40, deg = 0;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>Độ lớn lực F = <strong id="fo-f-val">${f}</strong> N<input id="fo-f" type="range" min="10" max="80" step="10" value="${f}" /></label>
        <label>Góc hướng = <strong id="fo-d-val">${deg}</strong>°<input id="fo-d" type="range" min="0" max="330" step="30" value="${deg}" /></label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="fo-canvas" class="sim-canvas" width="440" height="240"></canvas>
        <div id="fo-out" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#fo-canvas");
    const ctx = canvas.getContext("2d");
    const rf = stage.querySelector("#fo-f");
    const rd = stage.querySelector("#fo-d");

    function draw() {
      f = Number(rf.value); deg = Number(rd.value);
      stage.querySelector("#fo-f-val").textContent = f;
      stage.querySelector("#fo-d-val").textContent = deg;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = 220, cy = 120;
      ctx.fillStyle = "#dbeafe"; ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2;
      ctx.fillRect(cx - 25, cy - 20, 50, 40);
      ctx.strokeRect(cx - 25, cy - 20, 50, 40);

      const len = (f / 10) * 18;
      const rad = (-deg * Math.PI) / 180;
      const ex = cx + len * Math.cos(rad), ey = cy + len * Math.sin(rad);

      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.arc(ex, ey, 6, 0, Math.PI * 2); ctx.fill();

      stage.querySelector("#fo-out").textContent = `Tỉ xích 1 cm = 10 N → Độ dài vectơ = ${f / 10} cm | F = ${f} N | Góc ${deg}°`;
    }
    rf.oninput = draw; rd.oninput = draw;
    resetBtn.onclick = () => { rf.value = 40; rd.value = 0; draw(); };
    draw();
  }

  // 3. Liquid Pressure Simulator
  function mountPressure(stage, resetBtn) {
    let h = 2.0, d = 10000;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>Độ sâu h = <strong id="pr-h-val">${h}</strong> m<input id="pr-h" type="range" min="0.5" max="5.0" step="0.5" value="${h}" /></label>
        <div>
          <label>Chất lỏng:</label>
          <select id="pr-d">
            <option value="10000" selected>Nước (d = 10.000 N/m³)</option>
            <option value="8000">Dầu (d = 8.000 N/m³)</option>
            <option value="136000">Thủy ngân (d = 136.000 N/m³)</option>
          </select>
        </div>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="pr-canvas" class="sim-canvas" width="460" height="220"></canvas>
        <div id="pr-out" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#pr-canvas");
    const ctx = canvas.getContext("2d");
    const rh = stage.querySelector("#pr-h");
    const rd = stage.querySelector("#pr-d");

    function draw() {
      h = Number(rh.value); d = Number(rd.value);
      stage.querySelector("#pr-h-val").textContent = h;
      const p = Math.round(d * h);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Tank
      ctx.fillStyle = d === 8000 ? "#fef08a" : (d === 136000 ? "#cbd5e1" : "#bae6fd");
      ctx.fillRect(50, 30, 120, 160);
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 3;
      ctx.strokeRect(50, 30, 120, 160);

      // Hole & Jet
      const holeY = 30 + (h / 5) * 145;
      const reach = Math.min(260, 40 + h * 42);
      ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(170, holeY); ctx.quadraticCurveTo(170 + reach / 2, holeY + 10, 170 + reach, 190); ctx.stroke();

      stage.querySelector("#pr-out").textContent = `Áp suất p = d · h = ${d.toLocaleString("vi-VN")} · ${h} = ${p.toLocaleString("vi-VN")} Pa`;
    }
    rh.oninput = draw; rd.onchange = draw;
    resetBtn.onclick = () => { rh.value = 2.0; rd.value = "10000"; draw(); };
    draw();
  }

  // 4. Archimedes & Buoyancy
  function mountArchimedes(stage, resetBtn) {
    let dObj = 7000, dLiq = 10000;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <div>
          <label>Vật liệu:</label>
          <select id="ar-obj">
            <option value="7000" selected>Gỗ (d = 7.000 N/m³)</option>
            <option value="9200">Nước đá (d = 9.200 N/m³)</option>
            <option value="10000">Nhựa đặc (d = 10.000 N/m³)</option>
            <option value="27000">Nhôm (d = 27.000 N/m³)</option>
            <option value="78000">Sắt (d = 78.000 N/m³)</option>
          </select>
        </div>
        <div>
          <label>Chất lỏng:</label>
          <select id="ar-liq">
            <option value="10000" selected>Nước (d = 10.000 N/m³)</option>
            <option value="8000">Dầu (d = 8.000 N/m³)</option>
            <option value="10300">Nước biển (d = 10.300 N/m³)</option>
          </select>
        </div>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="ar-canvas" class="sim-canvas" width="420" height="220"></canvas>
        <div id="ar-out" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#ar-canvas");
    const ctx = canvas.getContext("2d");
    const rObj = stage.querySelector("#ar-obj");
    const rLiq = stage.querySelector("#ar-liq");

    function draw() {
      dObj = Number(rObj.value); dLiq = Number(rLiq.value);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = dLiq === 8000 ? "#fef08a" : "#bae6fd";
      ctx.fillRect(100, 60, 220, 140);
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 3;
      ctx.strokeRect(100, 60, 220, 140);

      let y = 100, stateText = "";
      if (dObj < dLiq) {
        y = 42;
        stateText = `NỔI lên mặt thoáng (d_vật = ${dObj} < d_lỏng = ${dLiq}, F_A > P khi chìm hoàn toàn)`;
      } else if (dObj === dLiq) {
        y = 110;
        stateText = `LƠ LỬNG trong lòng chất lỏng (d_vật = d_lỏng = ${dObj}, F_A = P)`;
      } else {
        y = 156;
        stateText = `CHÌM xuống đáy (d_vật = ${dObj} > d_lỏng = ${dLiq}, P > F_A)`;
      }

      ctx.fillStyle = dObj >= 27000 ? "#64748b" : "#d97706";
      ctx.fillRect(185, y, 50, 40);
      ctx.strokeRect(185, y, 50, 40);

      stage.querySelector("#ar-out").textContent = stateText;
    }
    rObj.onchange = draw; rLiq.onchange = draw;
    resetBtn.onclick = () => { rObj.value = "7000"; rLiq.value = "10000"; draw(); };
    draw();
  }

  // 5. Simple Machine (Inclined Plane)
  function mountMachine(stage, resetBtn) {
    const P = 400, h = 2;
    let l = 4;
    stage.innerHTML = `
      <label>Chiều dài mặt phẳng nghiêng l = <strong id="mc-l-val">${l}</strong> m (Chiều cao h = 2 m, Trọng lượng vật P = 400 N)
        <input id="mc-l" type="range" min="2" max="8" step="0.5" value="${l}" />
      </label>
      <div class="card mt-1" style="background:var(--surface-2)">
        <div id="mc-out" style="font-weight:700"></div>
      </div>
    `;
    const rl = stage.querySelector("#mc-l");
    function update() {
      l = Number(rl.value);
      stage.querySelector("#mc-l-val").textContent = l;
      const F = Math.round((P * h) / l);
      const A = P * h;
      stage.querySelector("#mc-out").innerHTML = `
        • Lực kéo vật lên dốc: <strong>F = (P · h) / l = ${F} N</strong> (Lợi ${Math.round((P / F) * 10) / 10} lần về lực)<br/>
        • Công kéo trực tiếp: <strong>A₁ = P · h = ${A} J</strong><br/>
        • Công kéo theo mặt phẳng nghiêng: <strong>A₂ = F · l = ${F} · ${l} ≈ ${Math.round(F * l)} J</strong> (Không lợi về công!)
      `;
    }
    rl.oninput = update;
    resetBtn.onclick = () => { rl.value = 4; update(); };
    update();
  }

  // 6. Molecular Motion vs Temperature
  function mountMolecules(stage, resetBtn) {
    let temp = 25, animId = null;
    const pts = Array.from({ length: 24 }, () => ({
      x: 40 + Math.random() * 360,
      y: 30 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2
    }));

    stage.innerHTML = `
      <label>Nhiệt độ T = <strong id="mol-t-val">${temp}</strong> °C
        <input id="mol-t" type="range" min="5" max="100" step="5" value="${temp}" />
      </label>
      <div class="sim-canvas-wrap mt-1">
        <canvas id="mol-canvas" class="sim-canvas" width="440" height="200"></canvas>
      </div>
    `;
    const canvas = stage.querySelector("#mol-canvas");
    const ctx = canvas.getContext("2d");
    const rt = stage.querySelector("#mol-t");

    function step() {
      temp = Number(rt.value);
      stage.querySelector("#mol-t-val").textContent = temp;
      const speedFactor = 0.5 + (temp / 25);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = temp >= 70 ? "#dc2626" : (temp >= 40 ? "#d97706" : "#2563eb");

      pts.forEach((p) => {
        p.x += p.vx * speedFactor;
        p.y += p.vy * speedFactor;
        if (p.x < 12 || p.x > canvas.width - 12) p.vx *= -1;
        if (p.y < 12 || p.y > canvas.height - 12) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.fill();
      });

      animId = requestAnimationFrame(step);
    }

    resetBtn.onclick = () => { rt.value = 25; };
    animId = requestAnimationFrame(step);
  }

  // 7. Heat Transfer (Conduction, Convection, Radiation)
  function mountHeat(stage, resetBtn) {
    const modes = [
      { id: "cond", name: "Dẫn nhiệt (Thanh kim loại)", desc: "Nhiệt năng truyền từ đầu nóng sang đầu lạnh qua sự va chạm các hạt trong chất rắn, kim loại dẫn nhiệt tốt nhất." },
      { id: "conv", name: "Đối lưu (Chất lỏng / Khí)", desc: "Phần nước/khí nóng nở ra, nhẹ đi nên bay lên; phần lạnh nặng hơn chìm xuống tạo thành dòng tuần hoàn." },
      { id: "rad", name: "Bức xạ nhiệt (Tia nhiệt)", desc: "Nhiệt truyền thẳng bằng các tia nhiệt đi qua cả khoảng chân không (như ánh nắng Mặt Trời chiếu xuống Trái Đất)." }
    ];
    let cur = "cond";
    function render() {
      const m = modes.find((x) => x.id === cur);
      stage.innerHTML = `
        <div class="form-row mb-1">${modes.map((x) => `<button class="btn btn-sm ${x.id === cur ? "btn-ly" : ""}" data-ht="${x.id}">${x.name}</button>`).join("")}</div>
        <div class="callout callout-success"><strong>🔥 ${m.name}:</strong><br/>${m.desc}</div>
      `;
      stage.querySelectorAll("[data-ht]").forEach((b) => { b.onclick = () => { cur = b.dataset.ht; render(); }; });
    }
    resetBtn.onclick = () => { cur = "cond"; render(); };
    render();
  }

  // 8. Virtual Physics Lab (Measurements & Error Reduction)
  function mountLab(stage, resetBtn) {
    let type = "force";
    let readings = [];

    function render() {
      const unit = type === "force" ? "N" : (type === "temp" ? "°C" : "m/s");
      const base = type === "force" ? 12.0 : (type === "temp" ? 37.5 : 4.2);
      const avg = readings.length ? (readings.reduce((a, b) => a + b, 0) / readings.length).toFixed(2) : "—";

      stage.innerHTML = `
        <div class="form-row mb-1">
          <button class="btn btn-sm ${type === "force" ? "btn-ly" : ""}" data-lt="force">📏 Đo Lực (N)</button>
          <button class="btn btn-sm ${type === "temp" ? "btn-ly" : ""}" data-lt="temp">🌡️ Đo Nhiệt độ (°C)</button>
          <button class="btn btn-sm ${type === "vel" ? "btn-ly" : ""}" data-lt="vel">⏱️ Đo Vận tốc (m/s)</button>
        </div>
        <div class="card" style="background:var(--surface-2)">
          <button id="lb-measure" class="btn btn-ly btn-sm">📝 Thực hiện lần đo (${readings.length}/5)</button>
          <div class="mt-1">
            <strong>Bảng số liệu:</strong> ${readings.length ? readings.map((r, i) => `Lần ${i + 1}: <b>${r} ${unit}</b>`).join(" | ") : "Chưa có số liệu đo."}
          </div>
          <div class="callout callout-success mt-1">
            Giá trị trung bình: <strong>${avg} ${readings.length ? unit : ""}</strong>
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-lt]").forEach((b) => {
        b.onclick = () => { type = b.dataset.lt; readings = []; render(); };
      });
      stage.querySelector("#lb-measure").onclick = () => {
        if (readings.length >= 5) return;
        const val = Math.round((base + (Math.random() - 0.5) * 0.4) * 100) / 100;
        readings.push(val);
        render();
      };
    }
    resetBtn.onclick = () => { readings = []; render(); };
    render();
  }

  window.Ly8Sims = {
    list: LY_SIM_LIST,
    renderSimulation
  };
})();
