(function () {
  const HOA_SIM_LIST = [
    {
      id: "hsim-atom",
      title: "1. Cấu tạo Nguyên tử (p, n, e & Lớp electron)",
      icon: "⚛️",
      summary: "Chọn nguyên tố hoặc chỉnh số proton (Z = 1..18) để quan sát hạt nhân và các lớp electron trên Canvas.",
      steps: [
        "Bước 1: Kéo thanh trượt Số hiệu nguyên tử Z (hoặc bấm nút nguyên tố mẫu H, C, O, Na, Cl).",
        "Bước 2: Đếm số electron trên từng lớp (Lớp 1 tối đa 2e, Lớp 2 tối đa 8e, Lớp 3 tối đa 8e...).",
        "Bước 3: Quan sát số electron lớp ngoài cùng – yếu tố quyết định tính kim loại/phi kim."
      ],
      safetyTip: "Các mô hình nguyên tử giúp hình dung thế giới vi mô an toàn trên màn hình.",
      question: {
        prompt: "Nguyên tử Oxi (Z = 8) có 2 lớp electron. Số electron ở lớp ngoài cùng của Oxi là:",
        options: ["6", "2", "8", "4"],
        answer: 0,
        explain: "Tổng 8e phân bố: lớp 1 có 2e, lớp 2 (ngoài cùng) có 8 - 2 = 6e."
      }
    },
    {
      id: "hsim-periodic",
      title: "2. Bảng Tuần hoàn Tương tác",
      icon: "📅",
      summary: "Bấm vào các nguyên tố phổ biến lớp 8 để xem Ký hiệu, Số hiệu Z, Nguyên tử khối, Nhóm, Chu kỳ, Hóa trị và Tính chất.",
      steps: [
        "Bước 1: Bấm vào một ô nguyên tố bất kỳ trong bảng.",
        "Bước 2: Đọc thông tin chi tiết ở thẻ bên dưới (Kim loại / Phi kim / Khí hiếm).",
        "Bước 3: So sánh các nguyên tố cùng một cột (nhóm) để thấy sự tương đồng hóa trị."
      ],
      safetyTip: "Kim loại kiềm (Na, K) và phi kim hoạt động mạnh (Cl₂) cần được bảo quản đặc biệt trong phòng thí nghiệm.",
      question: {
        prompt: "Nguyên tố nào sau đây là Khí hiếm (lớp ngoài cùng đã bão hòa, rất trơ về mặt hóa học)?",
        options: ["Heli (He) và Neon (Ne)", "Natri (Na)", "Oxi (O)", "Sắt (Fe)"],
        answer: 0,
        explain: "He, Ne, Ar nằm ở nhóm VIIIA là các khí hiếm."
      }
    },
    {
      id: "hsim-molecule",
      title: "3. Tạo Phân tử & Liên kết Ion / Cộng hóa trị",
      icon: "🔗",
      summary: "Chọn phân tử (H₂O, CO₂, CH₄, NaCl, HCl) để xem mô hình liên kết cộng hóa trị (góp chung e) hoặc liên kết ion (cho–nhận e).",
      steps: [
        "Bước 1: Chọn công thức phân tử ở thanh trên.",
        "Bước 2: Quan sát sơ đồ nguyên tử và cách electron liên kết với nhau.",
        "Bước 3: Phân biệt liên kết cộng hóa trị (phi kim + phi kim) và liên kết ion (kim loại + phi kim)."
      ],
      safetyTip: "Khí HCl và Cl₂ có tính ăn mòn/độc, luôn làm thí nghiệm trong tủ hút khí độc.",
      question: {
        prompt: "Phân tử muối ăn NaCl được hình thành nhờ loại liên kết nào giữa kim loại Na và phi kim Cl?",
        options: ["Liên kết ion (Na nhường 1e thành Na⁺, Cl nhận 1e thành Cl⁻)", "Liên kết cộng hóa trị không cực", "Liên kết kim loại", "Không có liên kết"],
        answer: 0,
        explain: "Na (kim loại) nhường 1e cho Cl (phi kim) tạo ion trái dấu hút nhau → liên kết ion."
      }
    },
    {
      id: "hsim-balance",
      title: "4. Cân bằng Phương trình Hóa học Tương tác",
      icon: "⚖️",
      summary: "Điều chỉnh hệ số trước các chất bằng nút +/- và kiểm tra bảng đếm số nguyên tử 2 vế theo thời gian thực.",
      steps: [
        "Bước 1: Chọn một phương trình hóa học muốn cân bằng.",
        "Bước 2: Bấm nút + / - để chỉnh hệ số từng chất.",
        "Bước 3: Khi số nguyên tử mọi nguyên tố ở vế trái bằng vế phải, hệ thống sẽ báo CÂN BẰNG THÀNH CÔNG!"
      ],
      safetyTip: "Luôn giữ nguyên chỉ số chân của công thức hóa học, chỉ thay đổi hệ số đứng trước công thức.",
      question: {
        prompt: "Khi cân bằng phương trình Fe + O₂ → Fe₃O₄, hệ số nhỏ nhất của O₂ là:",
        options: ["2", "3", "4", "1"],
        answer: 0,
        explain: "3Fe + 2O₂ → Fe₃O₄ (4 nguyên tử O ở cả hai vế)."
      }
    },
    {
      id: "hsim-reaction",
      title: "5. Phản ứng Hóa học Trực quan (Màu sắc, Bọt khí, Kết tủa)",
      icon: "🫧",
      summary: "Quan sát hiệu ứng Canvas sống động: sủi bọt khí H₂, kết tủa xanh Cu(OH)₂ và đổi màu dung dịch khi phản ứng xảy ra.",
      steps: [
        "Bước 1: Chọn phản ứng hóa học (Zn + HCl, CuSO₄ + NaOH, Fe + CuSO₄).",
        "Bước 2: Nhấn 'Tiến hành phản ứng' để xem hoạt ảnh trong ống nghiệm.",
        "Bước 3: Ghi nhận hiện tượng và phương trình hóa học tương ứng."
      ],
      safetyTip: "Khí H₂ sinh ra dễ cháy nổ khi trộn với O₂ không khí; không đưa ngọn lửa lại gần ống nghiệm đang sủi bọt H₂.",
      question: {
        prompt: "Hiện tượng đặc trưng khi cho dung dịch NaOH tác dụng với dung dịch CuSO₄ là:",
        options: ["Xuất hiện kết tủa màu xanh lam Cu(OH)₂", "Sủi bọt khí màu nâu", "Kết tủa màu trắng", "Dung dịch mất màu hoàn toàn"],
        answer: 0,
        explain: "CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄."
      }
    },
    {
      id: "hsim-lab",
      title: "6. Phòng Thí nghiệm Ảo An toàn",
      icon: "🧪",
      summary: "Chọn hóa chất & dụng cụ, thực hiện thí nghiệm ảo có kiểm tra cảnh báo an toàn (kính bảo hộ, găng tay, quy tắc pha axit).",
      steps: [
        "Bước 1: Bật trang bị bảo hộ (Kính bảo hộ & Găng tay) trước khi thao tác.",
        "Bước 2: Chọn cặp hóa chất và nhấn 'Trộn trong ống nghiệm'.",
        "Bước 3: Quan sát hiện tượng và đọc cảnh báo an toàn hóa chất."
      ],
      safetyTip: "CẢNH BÁO AN TOÀN: Axit HCl, H₂SO₄ và kiềm NaOH gây bỏng hóa chất. Khi pha loãng H₂SO₄ đặc luôn rót từ từ axit vào nước!",
      question: {
        prompt: "Trước khi cầm hóa chất axit hay bazơ trong phòng thí nghiệm, việc đầu tiên học sinh cần làm là:",
        options: [
          "Đeo kính bảo hộ, găng tay và đọc kỹ nhãn hóa chất",
          "Ngửi trực tiếp miệng lọ hóa chất",
          "Đổ chung tất cả lọ lại với nhau",
          "Nếm thử để nhận biết vị chua"
        ],
        answer: 0,
        explain: "Trang bị bảo hộ và đọc kỹ nhãn là quy tắc bắt buộc trong phòng thí nghiệm."
      }
    },
    {
      id: "hsim-solution",
      title: "7. Mô phỏng Dung dịch & Nồng độ (C%, CM)",
      icon: "🥤",
      summary: "Thay đổi khối lượng chất tan (g) và dung môi nước (g) để thấy màu dung dịch đậm/nhạt và giá trị C%, CM cập nhật ngay.",
      steps: [
        "Bước 1: Kéo thanh trượt khối lượng chất tan CuSO₄ (g) và khối lượng nước (g).",
        "Bước 2: Quan sát màu xanh của dung dịch đậm dần khi tăng chất tan.",
        "Bước 3: Kiểm tra công thức C% = (m_ct / m_dd) × 100%."
      ],
      safetyTip: "CuSO₄ là muối đồng có độc tính nhẹ nếu nuốt phải; luôn rửa tay sạch sau khi làm thí nghiệm.",
      question: {
        prompt: "Nếu giữ nguyên khối lượng chất tan và đổ thêm nước vào dung dịch, nồng độ phần trăm (C%) sẽ:",
        options: ["Giảm xuống (dung dịch loãng hơn)", "Tăng lên", "Không đổi", "Bằng 100%"],
        answer: 0,
        explain: "m_dd tăng lên trong khi m_ct không đổi nên C% giảm xuống."
      }
    },
    {
      id: "hsim-ph",
      title: "8. Mô phỏng Thang pH & Chất chỉ thị",
      icon: "🎨",
      summary: "Chọn các dung dịch quen thuộc (Axit HCl, Chanh/Giấm, Nước cất, Nước vôi trong, NaOH), nhúng Quỳ tím hoặc Phenolphtalein để xem đổi màu.",
      steps: [
        "Bước 1: Chọn dung dịch thử ở danh sách trên.",
        "Bước 2: Chọn chất chỉ thị (Giấy quỳ tím hoặc Phenolphtalein).",
        "Bước 3: Quan sát màu sắc chỉ thị và vị trí trên thang pH (0–14)."
      ],
      safetyTip: "Các dung dịch có pH quá thấp (< 2) hoặc quá cao (> 12) đều có tính ăn mòn da rất mạnh.",
      question: {
        prompt: "Dung dịch nào sau đây vừa có pH > 7, vừa làm Phenolphtalein hóa màu hồng?",
        options: ["Dung dịch NaOH (pH = 13)", "Nước cốt chanh (pH = 2.5)", "Nước cất (pH = 7)", "Giấm ăn (pH = 3)"],
        answer: 0,
        explain: "Môi trường kiềm (pH > 7) như NaOH làm phenolphtalein chuyển màu hồng."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = HOA_SIM_LIST.find((s) => s.id === simId) || HOA_SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="hsim-mode-guided" class="btn btn-sm ${isGuided ? "btn-hoa" : ""}">🧭 Có hướng dẫn</button>
            <button id="hsim-mode-free" class="btn btn-sm ${!isGuided ? "btn-hoa" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="hsim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-1">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.2rem">${sim.steps.map((st) => `<li>${st}</li>`).join("")}</ul>
          </div>
        ` : `<div class="callout callout-success mb-1"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể tự do thay đổi thông số, hóa chất và quan sát kết quả!</div>`}

        <div class="callout callout-danger mb-2" style="font-size:0.88rem">
          🛡️ <strong>Cảnh báo an toàn thí nghiệm:</strong> ${sim.safetyTip}
        </div>

        <div id="hsim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.45rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="hsim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="hsim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#hsim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#hsim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#hsim-q-options .option-btn");
    const fb = container.querySelector("#hsim-q-feedback");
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

    const stage = container.querySelector("#hsim-stage");
    const resetBtn = container.querySelector("#hsim-reset-btn");

    if (sim.id === "hsim-atom") mountAtom(stage, resetBtn);
    else if (sim.id === "hsim-periodic") mountPeriodic(stage, resetBtn);
    else if (sim.id === "hsim-molecule") mountMolecule(stage, resetBtn);
    else if (sim.id === "hsim-balance") mountBalance(stage, resetBtn);
    else if (sim.id === "hsim-reaction") mountReaction(stage, resetBtn);
    else if (sim.id === "hsim-lab") mountVirtualLab(stage, resetBtn);
    else if (sim.id === "hsim-solution") mountSolution(stage, resetBtn);
    else if (sim.id === "hsim-ph") mountPH(stage, resetBtn);
  }

  // 1. Atom Structure
  function mountAtom(stage, resetBtn) {
    const names = ["", "H (Hiđro)", "He (Heli)", "Li (Liti)", "Be (Beri)", "B (Bo)", "C (Cacbon)", "N (Nitơ)", "O (Oxi)", "F (Flo)", "Ne (Neon)", "Na (Natri)", "Mg (Magie)", "Al (Nhôm)", "Si (Silic)", "P (Photpho)", "S (Lưu huỳnh)", "Cl (Clo)", "Ar (Argon)"];
    let z = 8;

    stage.innerHTML = `
      <div class="form-row mb-1">
        <button class="btn btn-sm at-pre" data-z="1">H (1)</button>
        <button class="btn btn-sm at-pre" data-z="6">C (6)</button>
        <button class="btn btn-sm at-pre" data-z="8">O (8)</button>
        <button class="btn btn-sm at-pre" data-z="11">Na (11)</button>
        <button class="btn btn-sm at-pre" data-z="17">Cl (17)</button>
      </div>
      <label>Số hiệu nguyên tử Z = <strong id="at-z-val">${z}</strong> (${names[z]})
        <input id="at-z" type="range" min="1" max="18" step="1" value="${z}" />
      </label>
      <div class="sim-canvas-wrap mt-1">
        <canvas id="at-canvas" class="sim-canvas" width="440" height="280"></canvas>
        <div id="at-info" class="mt-1" style="font-weight:700"></div>
      </div>
    `;
    const canvas = stage.querySelector("#at-canvas");
    const ctx = canvas.getContext("2d");
    const rz = stage.querySelector("#at-z");

    function shellsOf(n) {
      const s = [];
      const caps = [2, 8, 8];
      let rem = n;
      for (const c of caps) {
        if (rem <= 0) break;
        const put = Math.min(c, rem);
        s.push(put);
        rem -= put;
      }
      return s;
    }

    function draw() {
      z = Number(rz.value);
      stage.querySelector("#at-z-val").textContent = `${z} – ${names[z]}`;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = 220, cy = 140;
      const shells = shellsOf(z);

      shells.forEach((count, sIdx) => {
        const r = 42 + sIdx * 36;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

        for (let k = 0; k < count; k++) {
          const ang = (Math.PI * 2 * k) / count - Math.PI / 2;
          const ex = cx + r * Math.cos(ang), ey = cy + r * Math.sin(ang);
          ctx.fillStyle = "#2563eb";
          ctx.beginPath(); ctx.arc(ex, ey, 6, 0, Math.PI * 2); ctx.fill();
        }
      });

      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`+${z}`, cx, cy + 4);

      stage.querySelector("#at-info").textContent =
        `Số p = ${z} | Số e = ${z} | Phân bố lớp electron: (${shells.join(" - ")}) | Lớp ngoài cùng: ${shells[shells.length - 1]}e`;
    }

    rz.oninput = draw;
    stage.querySelectorAll(".at-pre").forEach((b) => { b.onclick = () => { rz.value = b.dataset.z; draw(); }; });
    resetBtn.onclick = () => { rz.value = 8; draw(); };
    draw();
  }

  // 2. Interactive Periodic Table
  function mountPeriodic(stage, resetBtn) {
    const els = [
      { z: 1, sym: "H", name: "Hiđro", mass: 1, grp: "IA", per: 1, val: "I", type: "Phi kim", note: "Khí nhẹ nhất, dễ cháy tạo nước." },
      { z: 2, sym: "He", name: "Heli", mass: 4, grp: "VIIIA", per: 1, val: "0", type: "Khí hiếm", note: "Khí trơ, nhẹ, dùng bơm bóng bay." },
      { z: 6, sym: "C", name: "Cacbon", mass: 12, grp: "IVA", per: 2, val: "II, IV", type: "Phi kim", note: "Tạo nên than chì, kim cương và hợp chất hữu cơ." },
      { z: 7, sym: "N", name: "Nitơ", mass: 14, grp: "VA", per: 2, val: "III, V", type: "Phi kim", note: "Chiếm ~78% thể tích không khí." },
      { z: 8, sym: "O", name: "Oxi", mass: 16, grp: "VIA", per: 2, val: "II", type: "Phi kim", note: "Duy trì sự sống và sự cháy (~21% không khí)." },
      { z: 11, sym: "Na", name: "Natri", mass: 23, grp: "IA", per: 3, val: "I", type: "Kim loại kiềm", note: "Kim loại mềm, phản ứng mạnh với nước." },
      { z: 12, sym: "Mg", name: "Magie", mass: 24, grp: "IIA", per: 3, val: "II", type: "Kim loại", note: "Cháy sáng chói, nhẹ." },
      { z: 13, sym: "Al", name: "Nhôm", mass: 27, grp: "IIIA", per: 3, val: "III", type: "Kim loại", note: "Nhẹ, dẫn điện tốt, dùng làm vỏ máy bay, dây điện." },
      { z: 16, sym: "S", name: "Lưu huỳnh", mass: 32, grp: "VIA", per: 3, val: "II, IV, VI", type: "Phi kim", note: "Chất rắn màu vàng, không tan trong nước." },
      { z: 17, sym: "Cl", name: "Clo", mass: 35.5, grp: "VIIA", per: 3, val: "I", type: "Phi kim", note: "Khí màu vàng lục, có tính sát trùng (tạo NaCl)." },
      { z: 20, sym: "Ca", name: "Canxi", mass: 40, grp: "IIA", per: 4, val: "II", type: "Kim loại", note: "Thành phần chính của xương, răng và đá vôi." },
      { z: 26, sym: "Fe", name: "Sắt", mass: 56, grp: "VIIIB", per: 4, val: "II, III", type: "Kim loại", note: "Kim loại phổ biến nhất trong công nghiệp, có từ tính." },
      { z: 29, sym: "Cu", name: "Đồng", mass: 64, grp: "IB", per: 4, val: "I, II", type: "Kim loại", note: "Màu đỏ, dẫn điện và dẫn nhiệt rất tốt." },
      { z: 30, sym: "Zn", name: "Kẽm", mass: 65, grp: "IIB", per: 4, val: "II", type: "Kim loại", note: "Dùng mạ chống gỉ và điều chế H₂ trong phòng thí nghiệm." }
    ];
    let selZ = 8;
    function render() {
      const e = els.find((x) => x.z === selZ);
      stage.innerHTML = `
        <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:0.45rem;margin-bottom:0.85rem">
          ${els.map((el) => `
            <button class="pt-cell ${el.z === selZ ? "active" : ""}" data-pz="${el.z}">
              <div style="font-size:0.7rem;color:var(--text-muted)">${el.z}</div>
              <div style="font-size:1.15rem;font-weight:800">${el.sym}</div>
              <div style="font-size:0.72rem">${el.name}</div>
            </button>
          `).join("")}
        </div>
        <div class="callout callout-success">
          <strong>${e.sym} – ${e.name} (Z = ${e.z})</strong><br/>
          • Nguyên tử khối: <strong>${e.mass} amu</strong> | Chu kỳ: <strong>${e.per}</strong> | Nhóm: <strong>${e.grp}</strong><br/>
          • Loại nguyên tố: <strong>${e.type}</strong> | Hóa trị phổ biến: <strong>${e.val}</strong><br/>
          • Tính chất &amp; ứng dụng: ${e.note}
        </div>
      `;
      stage.querySelectorAll(".pt-cell").forEach((b) => { b.onclick = () => { selZ = Number(b.dataset.pz); render(); }; });
    }
    resetBtn.onclick = () => { selZ = 8; render(); };
    render();
  }

  // 3. Molecule & Bond Visualizer
  function mountMolecule(stage, resetBtn) {
    const mols = [
      { id: "h2o", formula: "H₂O (Nước)", bond: "Liên kết Cộng hóa trị", desc: "Nguyên tử O góp chung cặp electron với 2 nguyên tử H (góc liên kết ~104.5°).", svg: `<svg viewBox="0 0 260 110" width="250" height="105"><circle cx="130" cy="45" r="24" fill="#ef4444"/><text x="130" y="50" text-anchor="middle" fill="#fff" font-weight="bold">O</text><line x1="110" y1="60" x2="75" y2="85" stroke="#334155" stroke-width="3"/><line x1="150" y1="60" x2="185" y2="85" stroke="#334455" stroke-width="3"/><circle cx="70" cy="88" r="15" fill="#3b82f6"/><text x="70" y="93" text-anchor="middle" fill="#fff" font-weight="bold">H</text><circle cx="190" cy="88" r="15" fill="#3b82f6"/><text x="190" y="93" text-anchor="middle" fill="#fff" font-weight="bold">H</text></svg>` },
      { id: "co2", formula: "CO₂ (Cacbon đioxit)", bond: "Liên kết Cộng hóa trị (nối đôi)", desc: "Nguyên tử C ở giữa tạo 2 liên kết đôi với 2 nguyên tử O thẳng hàng (O=C=O).", svg: `<svg viewBox="0 0 280 90" width="270" height="85"><circle cx="60" cy="45" r="20" fill="#ef4444"/><text x="60" y="50" text-anchor="middle" fill="#fff" font-weight="bold">O</text><line x1="80" y1="40" x2="120" y2="40" stroke="#334155" stroke-width="2.5"/><line x1="80" y1="50" x2="120" y2="50" stroke="#334155" stroke-width="2.5"/><circle cx="140" cy="45" r="22" fill="#334155"/><text x="140" y="50" text-anchor="middle" fill="#fff" font-weight="bold">C</text><line x1="162" y1="40" x2="200" y2="40" stroke="#334155" stroke-width="2.5"/><line x1="162" y1="50" x2="200" y2="50" stroke="#334155" stroke-width="2.5"/><circle cx="220" cy="45" r="20" fill="#ef4444"/><text x="220" y="50" text-anchor="middle" fill="#fff" font-weight="bold">O</text></svg>` },
      { id: "nacl", formula: "NaCl (Muối ăn)", bond: "Liên kết Ion", desc: "Na nhường 1 electron cho Cl, tạo ion Na⁺ và Cl⁻ hút tĩnh điện bền vững.", svg: `<svg viewBox="0 0 280 90" width="270" height="85"><circle cx="85" cy="45" r="24" fill="#f59e0b"/><text x="85" y="50" text-anchor="middle" fill="#fff" font-weight="bold">Na⁺</text><path d="M115 45 L165 45" stroke="#059669" stroke-width="2.5" stroke-dasharray="4"/><text x="140" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#059669">hút tĩnh điện</text><circle cx="195" cy="45" r="26" fill="#10b981"/><text x="195" y="50" text-anchor="middle" fill="#fff" font-weight="bold">Cl⁻</text></svg>` }
    ];
    let cur = "h2o";
    function render() {
      const m = mols.find((x) => x.id === cur);
      stage.innerHTML = `
        <div class="form-row mb-1">${mols.map((x) => `<button class="btn btn-sm ${x.id === cur ? "btn-hoa" : ""}" data-ml="${x.id}">${x.formula}</button>`).join("")}</div>
        <div class="svg-diagram-box">${m.svg}</div>
        <div class="callout callout-success mt-1"><strong>${m.formula} – ${m.bond}:</strong><br/>${m.desc}</div>
      `;
      stage.querySelectorAll("[data-ml]").forEach((b) => { b.onclick = () => { cur = b.dataset.ml; render(); }; });
    }
    resetBtn.onclick = () => { cur = "h2o"; render(); };
    render();
  }

  // 4. Interactive Equation Balancer
  function mountBalance(stage, resetBtn) {
    const eqs = [
      {
        title: "H₂ + O₂ → H₂O",
        reactants: [{ name: "H₂", atoms: { H: 2 } }, { name: "O₂", atoms: { O: 2 } }],
        products: [{ name: "H₂O", atoms: { H: 2, O: 1 } }]
      },
      {
        title: "Fe + O₂ → Fe₃O₄",
        reactants: [{ name: "Fe", atoms: { Fe: 1 } }, { name: "O₂", atoms: { O: 2 } }],
        products: [{ name: "Fe₃O₄", atoms: { Fe: 3, O: 4 } }]
      },
      {
        title: "Al + HCl → AlCl₃ + H₂",
        reactants: [{ name: "Al", atoms: { Al: 1 } }, { name: "HCl", atoms: { H: 1, Cl: 1 } }],
        products: [{ name: "AlCl₃", atoms: { Al: 1, Cl: 3 } }, { name: "H₂", atoms: { H: 2 } }]
      }
    ];
    let eqIdx = 0;
    let coeffs = [1, 1, 1, 1];

    function render() {
      const eq = eqs[eqIdx];
      const leftAtoms = {}, rightAtoms = {};
      eq.reactants.forEach((sp, i) => {
        Object.entries(sp.atoms).forEach(([el, cnt]) => { leftAtoms[el] = (leftAtoms[el] || 0) + cnt * coeffs[i]; });
      });
      eq.products.forEach((sp, i) => {
        const idx = eq.reactants.length + i;
        Object.entries(sp.atoms).forEach(([el, cnt]) => { rightAtoms[el] = (rightAtoms[el] || 0) + cnt * coeffs[idx]; });
      });
      const allEls = Object.keys(leftAtoms);
      const balanced = allEls.every((el) => leftAtoms[el] === rightAtoms[el]);

      stage.innerHTML = `
        <div class="form-row mb-1">${eqs.map((x, i) => `<button class="btn btn-sm ${i === eqIdx ? "btn-hoa" : ""}" data-eq="${i}">${x.title}</button>`).join("")}</div>
        <div class="card" style="background:var(--surface-2);text-align:center">
          <div class="form-row" style="justify-content:center;font-size:1.15rem;font-weight:800;margin:0.5rem 0">
            ${eq.reactants.map((sp, i) => `
              <span>
                <button class="chip-btn bal-dec" data-i="${i}">-</button>
                <span style="color:#059669;margin:0 4px">${coeffs[i]}</span>
                <button class="chip-btn bal-inc" data-i="${i}">+</button>
                ${sp.name}
              </span>
              ${i < eq.reactants.length - 1 ? "<span>+</span>" : ""}
            `).join("")}
            <span>→</span>
            ${eq.products.map((sp, i) => {
              const idx = eq.reactants.length + i;
              return `
                <span>
                  <button class="chip-btn bal-dec" data-i="${idx}">-</button>
                  <span style="color:#2563eb;margin:0 4px">${coeffs[idx]}</span>
                  <button class="chip-btn bal-inc" data-i="${idx}">+</button>
                  ${sp.name}
                </span>
                ${i < eq.products.length - 1 ? "<span>+</span>" : ""}
              `;
            }).join("")}
          </div>

          <div class="form-row" style="justify-content:center;margin-top:0.6rem">
            ${allEls.map((el) => `
              <span class="badge ${leftAtoms[el] === rightAtoms[el] ? "badge-success" : "badge-danger"}">
                ${el}: Trái ${leftAtoms[el]} ${leftAtoms[el] === rightAtoms[el] ? "=" : "≠"} Phải ${rightAtoms[el]}
              </span>
            `).join("")}
          </div>
          <div class="mt-1">${balanced ? `<div class="callout callout-success">🎉 CÂN BẰNG THÀNH CÔNG!</div>` : `<div class="callout callout-warning">Hãy tiếp tục chỉnh hệ số để hai vế bằng nhau!</div>`}</div>
        </div>
      `;

      stage.querySelectorAll("[data-eq]").forEach((b) => { b.onclick = () => { eqIdx = Number(b.dataset.eq); coeffs = [1, 1, 1, 1]; render(); }; });
      stage.querySelectorAll(".bal-inc").forEach((b) => { b.onclick = () => { const i = Number(b.dataset.i); coeffs[i] = Math.min(9, coeffs[i] + 1); render(); }; });
      stage.querySelectorAll(".bal-dec").forEach((b) => { b.onclick = () => { const i = Number(b.dataset.i); coeffs[i] = Math.max(1, coeffs[i] - 1); render(); }; });
    }
    resetBtn.onclick = () => { coeffs = [1, 1, 1, 1]; render(); };
    render();
  }

  // 5. Visual Chemical Reaction (Bubbles / Precipitate / Color)
  function mountReaction(stage, resetBtn) {
    const rxns = [
      { id: "zn-hcl", name: "Zn + 2HCl → ZnCl₂ + H₂↑", type: "gas", desc: "Kẽm tan dần, sủi bọt khí Hiđro (H₂) không màu bay lên.", col1: "#e0f2fe", col2: "#e0f2fe" },
      { id: "cu-naoh", name: "CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄", type: "precip", desc: "Xuất hiện kết tủa keo màu xanh lam đậm lắng xuống đáy ống nghiệm.", col1: "#60a5fa", col2: "#93c5fd" },
      { id: "fe-cuso4", name: "Fe + CuSO₄ → FeSO₄ + Cu↓", type: "color", desc: "Màu xanh lam nhạt dần, có lớp Đồng màu đỏ bám ngoài đinh sắt.", col1: "#3b82f6", col2: "#bbf7d0" }
    ];
    let sel = "zn-hcl", running = false, animId = null, tick = 0;

    function renderUI() {
      const r = rxns.find((x) => x.id === sel);
      stage.innerHTML = `
        <div class="form-row mb-1">${rxns.map((x) => `<button class="btn btn-sm ${x.id === sel ? "btn-hoa" : ""}" data-rx="${x.id}">${x.name}</button>`).join("")}</div>
        <div class="sim-canvas-wrap">
          <canvas id="rx-canvas" class="sim-canvas" width="380" height="230"></canvas>
          <div class="form-row mt-1">
            <button id="rx-run" class="btn btn-sm btn-hoa">▶️ Tiến hành phản ứng</button>
          </div>
          <p class="mt-1" style="font-weight:600;margin-bottom:0">${running ? r.desc : "Nhấn 'Tiến hành phản ứng' để quan sát hiện tượng trong ống nghiệm."}</p>
        </div>
      `;
      stage.querySelectorAll("[data-rx]").forEach((b) => {
        b.onclick = () => { cancelAnimationFrame(animId); sel = b.dataset.rx; running = false; tick = 0; renderUI(); drawTube(); };
      });
      stage.querySelector("#rx-run").onclick = () => {
        running = true; tick = 0; renderUI();
        function loop() {
          tick++;
          drawTube();
          if (running && tick < 220) animId = requestAnimationFrame(loop);
        }
        animId = requestAnimationFrame(loop);
      };
      drawTube();
    }

    function drawTube() {
      const canvas = stage.querySelector("#rx-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const r = rxns.find((x) => x.id === sel);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Liquid
      ctx.fillStyle = running && tick > 40 ? r.col2 : r.col1;
      ctx.fillRect(145, 95, 90, 105);

      // Test tube outline
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(145, 35); ctx.lineTo(145, 200); ctx.arc(190, 200, 45, 0, Math.PI, false);
      ctx.lineTo(235, 35); ctx.stroke();

      if (r.type === "gas") {
        ctx.fillStyle = "#64748b"; ctx.fillRect(175, 180, 30, 14); // Zn piece
        if (running) {
          ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0284c7";
          for (let k = 0; k < 8; k++) {
            const by = 180 - ((tick * 2 + k * 25) % 90);
            const bx = 175 + ((k * 17) % 30);
            ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        }
      } else if (r.type === "precip" && running) {
        ctx.fillStyle = "#1d4ed8";
        const h = Math.min(28, tick * 0.25);
        ctx.fillRect(147, 200 - h, 86, h);
      } else if (r.type === "color") {
        ctx.fillStyle = running && tick > 30 ? "#b45309" : "#64748b";
        ctx.fillRect(184, 115, 12, 75);
      }
    }

    resetBtn.onclick = () => { cancelAnimationFrame(animId); running = false; tick = 0; renderUI(); };
    renderUI();
  }

  // 6. Virtual Chemistry Lab
  function mountVirtualLab(stage, resetBtn) {
    let ppe = false, chemA = "Zn", chemB = "HCl", result = "Hãy đeo kính bảo hộ & găng tay trước khi trộn hóa chất.";
    const rules = {
      "Zn+HCl": "✅ Hiện tượng: Kẽm tan dần, sủi bọt khí không màu H₂. PTHH: Zn + 2HCl → ZnCl₂ + H₂↑.",
      "CaO+H2O": "✅ Hiện tượng: Vôi sống tỏa nhiệt rất mạnh tạo nước vôi Ca(OH)₂. PTHH: CaO + H₂O → Ca(OH)₂.",
      "CuSO4+NaOH": "✅ Hiện tượng: Xuất hiện kết tủa xanh lam Cu(OH)₂. PTHH: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.",
      "Na+H2O": "⚠️ CẢNH BÁO PHẢN ỨNG MẠNH: Natri chạy trên mặt nước, nóng chảy và tỏa nhiệt mạnh sinh khí H₂ dễ cháy! Chỉ làm với mẫu cực nhỏ có giáo viên giám sát."
    };

    function render() {
      stage.innerHTML = `
        <div class="card" style="background:var(--surface-2)">
          <div class="form-row mb-1">
            <label style="display:flex;align-items:center;gap:0.4rem;font-weight:700">
              <input id="vl-ppe" type="checkbox" ${ppe ? "checked" : ""} style="width:auto"/> 🥽 Đeo kính bảo hộ &amp; găng tay
            </label>
          </div>
          <div class="grid grid-2 mb-1">
            <div>
              <label>Chất 1</label>
              <select id="vl-a"><option value="Zn" ${chemA==="Zn"?"selected":""}>Kẽm (Zn)</option><option value="CaO" ${chemA==="CaO"?"selected":""}>Vôi sống (CaO)</option><option value="CuSO4" ${chemA==="CuSO4"?"selected":""}>Dung dịch CuSO₄</option><option value="Na" ${chemA==="Na"?"selected":""}>Kim loại Natri (Na)</option></select>
            </div>
            <div>
              <label>Chất 2</label>
              <select id="vl-b"><option value="HCl" ${chemB==="HCl"?"selected":""}>Axit HCl loãng</option><option value="H2O" ${chemB==="H2O"?"selected":""}>Nước cất (H₂O)</option><option value="NaOH" ${chemB==="NaOH"?"selected":""}>Dung dịch NaOH</option></select>
            </div>
          </div>
          <button id="vl-mix" class="btn btn-hoa btn-sm">🧪 Trộn trong ống nghiệm</button>
          <div class="callout mt-1">${result}</div>
        </div>
      `;
      stage.querySelector("#vl-ppe").onchange = (e) => { ppe = e.target.checked; };
      stage.querySelector("#vl-a").onchange = (e) => { chemA = e.target.value; };
      stage.querySelector("#vl-b").onchange = (e) => { chemB = e.target.value; };
      stage.querySelector("#vl-mix").onclick = () => {
        if (!ppe) {
          result = "🛑 CẢNH BÁO AN TOÀN: Bạn chưa đeo kính bảo hộ & găng tay! Hãy bật bảo hộ trước khi thao tác với hóa chất.";
          render();
          return;
        }
        const key = `${chemA}+${chemB}`;
        result = rules[key] || "ℹ️ Hai chất này không có phản ứng rõ rệt ở điều kiện thường (hoặc chưa nằm trong danh mục thí nghiệm lớp 8). Hãy thử cặp Zn + HCl, CaO + H₂O, CuSO₄ + NaOH!";
        render();
      };
    }
    resetBtn.onclick = () => { ppe = false; chemA = "Zn"; chemB = "HCl"; result = "Hãy đeo kính bảo hộ & găng tay trước khi trộn hóa chất."; render(); };
    render();
  }

  // 7. Solution Concentration Simulator
  function mountSolution(stage, resetBtn) {
    let mSolute = 20, mWater = 80;
    stage.innerHTML = `
      <div class="grid grid-2 mb-1">
        <label>Chất tan CuSO₄ (g): <strong id="sol-ct-v">${mSolute}</strong> g<input id="sol-ct" type="range" min="5" max="60" step="5" value="${mSolute}" /></label>
        <label>Dung môi Nước (g): <strong id="sol-dm-v">${mWater}</strong> g<input id="sol-dm" type="range" min="40" max="200" step="10" value="${mWater}" /></label>
      </div>
      <div class="card" style="background:var(--surface-2);text-align:center">
        <div id="sol-beaker" style="width:140px;height:120px;margin:0 auto 0.6rem;border:3px solid #334155;border-top:none;border-radius:0 0 14px 14px;display:flex;align-items:flex-end;overflow:hidden">
          <div id="sol-liq" style="width:100%;transition:all 0.2s"></div>
        </div>
        <div id="sol-out" style="font-weight:700"></div>
      </div>
    `;
    const rCt = stage.querySelector("#sol-ct");
    const rDm = stage.querySelector("#sol-dm");

    function update() {
      mSolute = Number(rCt.value);
      mWater = Number(rDm.value);
      stage.querySelector("#sol-ct-v").textContent = mSolute;
      stage.querySelector("#sol-dm-v").textContent = mWater;

      const mDd = mSolute + mWater;
      const cPct = Math.round((mSolute / mDd) * 1000) / 10;
      const alpha = Math.min(0.95, 0.15 + cPct / 50);
      const liq = stage.querySelector("#sol-liq");
      liq.style.height = `${Math.min(100, 35 + mDd / 3)}%`;
      liq.style.background = `rgba(37, 99, 235, ${alpha})`;

      stage.querySelector("#sol-out").textContent =
        `m_dd = ${mSolute} + ${mWater} = ${mDd} g  |  Nồng độ phần trăm C% = (${mSolute}/${mDd}) × 100% = ${cPct}%`;
    }
    rCt.oninput = update;
    rDm.oninput = update;
    resetBtn.onclick = () => { rCt.value = 20; rDm.value = 80; update(); };
    update();
  }

  // 8. pH & Indicator Simulator
  function mountPH(stage, resetBtn) {
    const sols = [
      { id: "hcl", name: "Axit HCl 0.1M", ph: 1, type: "Axit mạnh", litmus: "#ef4444 (Đỏ)", pheno: "Không màu" },
      { id: "vinegar", name: "Giấm ăn / Chanh", ph: 3, type: "Axit yếu", litmus: "#f87171 (Đỏ nhạt)", pheno: "Không màu" },
      { id: "water", name: "Nước cất", ph: 7, type: "Trung tính", litmus: "#8b5cf6 (Tím nguyên)", pheno: "Không màu" },
      { id: "lime", name: "Nước vôi trong Ca(OH)₂", ph: 11, type: "Bazơ (Kiềm)", litmus: "#3b82f6 (Xanh)", pheno: "#ec4899 (Hồng)" },
      { id: "naoh", name: "Xút NaOH 0.1M", ph: 13, type: "Bazơ mạnh", litmus: "#1d4ed8 (Xanh đậm)", pheno: "#db2777 (Hồng đậm)" }
    ];
    let cur = "hcl", ind = "litmus";

    function render() {
      const s = sols.find((x) => x.id === cur);
      const resStr = ind === "litmus" ? s.litmus : s.pheno;
      const badgeCol = resStr.split(" ")[0].startsWith("#") ? resStr.split(" ")[0] : "#94a3b8";

      stage.innerHTML = `
        <div class="form-row mb-1">${sols.map((x) => `<button class="btn btn-sm ${x.id === cur ? "btn-hoa" : ""}" data-ph="${x.id}">${x.name}</button>`).join("")}</div>
        <div class="form-row mb-1">
          <button class="btn btn-sm ${ind === "litmus" ? "btn-primary" : ""}" id="ph-lit">Giấy quỳ tím</button>
          <button class="btn btn-sm ${ind === "pheno" ? "btn-primary" : ""}" id="ph-phe">Phenolphtalein</button>
        </div>
        <div class="card" style="background:var(--surface-2);display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
          <div style="width:72px;height:72px;border-radius:12px;background:${badgeCol};border:2px solid var(--border)"></div>
          <div>
            <strong>${s.name}</strong> (pH = ${s.ph} • ${s.type})<br/>
            Màu chỉ thị quan sát được: <strong>${resStr}</strong>
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-ph]").forEach((b) => { b.onclick = () => { cur = b.dataset.ph; render(); }; });
      stage.querySelector("#ph-lit").onclick = () => { ind = "litmus"; render(); };
      stage.querySelector("#ph-phe").onclick = () => { ind = "pheno"; render(); };
    }
    resetBtn.onclick = () => { cur = "hcl"; ind = "litmus"; render(); };
    render();
  }

  window.Hoa8Sims = {
    list: HOA_SIM_LIST,
    renderSimulation
  };
})();
