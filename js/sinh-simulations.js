(function () {
  function attachSimShell(root, cfg) {
    let guided = true;
    root.innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.6rem;">
          <div>
            <h3 style="margin:0;">${cfg.title}</h3>
            <p class="text-muted" style="margin:0.25rem 0 0;"><strong>Mục tiêu:</strong> ${cfg.goal}</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-sinh" id="sim-mode-btn">🧭 Chế độ: Có hướng dẫn</button>
            <button type="button" class="btn btn-sm btn-outline" id="sim-reset-btn">↺ Đặt lại</button>
          </div>
        </div>
        <div id="sim-guide-box" class="callout info" style="margin-top:0.75rem;">
          <strong>Hướng dẫn từng bước:</strong>
          <ol style="margin:0.35rem 0 0.35rem 1.2rem;">${cfg.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
          <div><strong>Kết quả cần đạt:</strong> ${cfg.expected}</div>
        </div>
        <div class="callout warn" style="margin-top:0.6rem;">
          <strong>⚠️ Lưu ý an toàn:</strong> ${cfg.safety}
        </div>
        <div id="sim-stage" style="margin-top:0.85rem;"></div>
        <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
          <strong>🔎 Câu hỏi quan sát &amp; suy luận:</strong>
          <p style="margin:0.35rem 0 0.5rem;">${cfg.question.text}</p>
          <div class="grid grid-2" id="sim-q-opts">
            ${cfg.question.options.map((o, i) => `<button type="button" class="btn btn-outline btn-sm sim-q-opt" data-idx="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
          </div>
          <div id="sim-q-fb" style="margin-top:0.5rem;"></div>
        </div>
      </div>
    `;

    const guideBox = root.querySelector("#sim-guide-box");
    const modeBtn = root.querySelector("#sim-mode-btn");
    modeBtn.addEventListener("click", () => {
      guided = !guided;
      guideBox.style.display = guided ? "block" : "none";
      modeBtn.textContent = guided ? "🧭 Chế độ: Có hướng dẫn" : "🧪 Chế độ: Thử nghiệm tự do";
    });

    const stage = root.querySelector("#sim-stage");
    let resetFn = cfg.mount(stage);

    root.querySelector("#sim-reset-btn").addEventListener("click", () => {
      if (typeof resetFn === "function") resetFn();
      else resetFn = cfg.mount(stage);
      window.Math8Utils.showToast("Đã đặt lại mô phỏng.");
    });

    root.querySelectorAll(".sim-q-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fb = root.querySelector("#sim-q-fb");
        if (idx === cfg.question.answer) {
          fb.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${cfg.question.explain}</div>`;
        } else {
          fb.innerHTML = `<div class="callout warn"><strong>Chưa đúng.</strong> Gợi ý: ${cfg.question.explain}</div>`;
        }
        window.Math8Utils.renderMath(fb);
      });
    });

    window.Math8Utils.renderMath(root);
  }

  function renderBodyModel(container) {
    const organs = {
      brain: { name: "🧠 Não bộ", sys: "Hệ thần kinh", struct: "Đại não (vỏ chất xám có nhiều khe rãnh), tiểu não, trụ não.", func: "Trung khu điều khiển tư duy, trí nhớ, ngôn ngữ, cảm giác và phối hợp vận động.", link: "Chỉ huy hoạt động của mọi hệ cơ quan qua xung thần kinh." },
      lungs: { name: "🫁 Hai lá phổi", sys: "Hệ hô hấp", struct: "Gồm hàng trăm triệu phế nang mỏng bao quanh bởi mạng mao mạch dày đặc.", func: "Thực hiện trao đổi khí: đưa O₂ vào máu và thải CO₂ ra ngoài.", link: "Phối hợp trực tiếp với tim và máu để cung cấp O₂ cho tế bào." },
      heart: { name: "🫀 Trái tim", sys: "Hệ tuần hoàn", struct: "Cơ tim 4 ngăn (2 tâm nhĩ, 2 tâm thất) và hệ thống van tim 1 chiều.", func: "Co bóp nhịp nhàng (~75 nhịp/phút) bơm máu đi qua vòng tuần hoàn nhỏ và lớn.", link: "Vận chuyển O₂ từ phổi, chất dinh dưỡng từ ruột non và hoocmôn tới toàn cơ thể." },
      liver: { name: "🟤 Gan", sys: "Hệ tiêu hóa & chuyển hóa", struct: "Tuyến tiêu hóa lớn nhất cơ thể nằm dưới cơ hoành bên phải.", func: "Tiết dịch mật nhũ tương hóa lipit, dự trữ glicôgen và khử độc cho máu.", link: "Nhận glucôzơ từ ruột non và chịu điều hòa của Insulin/Glucagon." },
      stomach: { name: "🥣 Dạ dày", sys: "Hệ tiêu hóa", struct: "Túi cơ khỏe gồm 3 lớp cơ (vòng, dọc, chéo), niêm mạc tiết dịch vị (HCl + pepsin).", func: "Co bóp nhào trộn thức ăn (lí học) và phân giải bước đầu prôtêin (hóa học).", link: "Đẩy thức ăn xuống ruột non để tiếp tục tiêu hóa và hấp thụ." },
      kidney: { name: "🫘 Hai quả thận", sys: "Hệ bài tiết", struct: "Mỗi thận có khoảng 1 triệu đơn vị chức năng (cầu thận, nang cầu thận, ống thận).", func: "Lọc máu, hấp thụ lại chất cần thiết và tạo nước tiểu thải chất cặn bã (urê).", link: "Giữ ổn định thành phần hóa học và áp suất thẩm thấu của máu." },
      intestine: { name: "🌀 Ruột non", sys: "Hệ tiêu hóa", struct: "Ống dài 2,8–3m ở người lớn, mặt trong có nếp gấp và hàng triệu lông ruột.", func: "Tiêu hóa hoàn toàn thức ăn nhờ dịch tụy, dịch ruột, dịch mật và hấp thụ dinh dưỡng.", link: "Đưa đường đơn, axit amin vào máu và lipit vào mạch bạch huyết." },
      bone: { name: "🦴 Xương đùi & Cơ", sys: "Hệ vận động", struct: "Xương hình ống, đầu xương có sụn và nan xương xốp; cơ vân bám qua gân.", func: "Nâng đỡ cơ thể, bảo vệ nội quan và tạo cử động đi lại quanh khớp.", link: "Cần O₂ và glucôzơ từ tuần hoàn – hô hấp để sinh công co cơ." }
    };

    attachSimShell(container, {
      title: "1. Mô hình Cơ thể người tương tác",
      goal: "Nhận biết vị trí tương đối, cấu tạo, chức năng và sự phối hợp giữa các cơ quan trong cơ thể người.",
      steps: [
        "Bấm trực tiếp vào từng cơ quan trên sơ đồ cơ thể người bên trái.",
        "Đọc thông tin cấu tạo – chức năng và mối liên hệ với các hệ cơ quan khác ở bảng bên phải.",
        "Thử bấm ít nhất 4 cơ quan thuộc các hệ khác nhau để so sánh."
      ],
      expected: "Xác định đúng vị trí từng cơ quan (não ở đầu, tim – phổi ở lồng ngực, dạ dày – gan – thận – ruột ở khoang bụng) và chức năng tương ứng.",
      safety: "Mô hình minh họa vị trí tương đối phục vụ học tập Sinh học 8, không thay thế hình ảnh chẩn đoán y khoa.",
      question: {
        text: "Cơ quan nào nằm trong khoang bụng, có hàng triệu lông ruột để hấp thụ chất dinh dưỡng chủ yếu vào máu?",
        options: ["Ruột non", "Hai lá phổi", "Dạ dày", "Hai quả thận"],
        answer: 0,
        explain: "Ruột non nằm trong khoang bụng, có nếp gấp và lông ruột giúp hấp thụ phần lớn chất dinh dưỡng."
      },
      mount(stage) {
        let current = "heart";
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <svg id="bio-body-svg" viewBox="0 0 240 340" width="230" height="325" style="max-width:100%;cursor:pointer;">
                <circle cx="120" cy="40" r="28" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
                <rect x="76" y="72" width="88" height="145" rx="22" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
                <rect x="46" y="78" width="24" height="105" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
                <rect x="170" y="78" width="24" height="105" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
                <rect x="82" y="218" width="30" height="105" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
                <rect x="128" y="218" width="30" height="105" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>

                <g class="organ-node" data-organ="brain"><ellipse cx="120" cy="34" rx="18" ry="13" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/><text x="120" y="38" text-anchor="middle" font-size="9" font-weight="bold" fill="#831843">Não</text></g>
                <g class="organ-node" data-organ="lungs"><ellipse cx="98" cy="102" rx="15" ry="20" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8"/><ellipse cx="142" cy="102" rx="15" ry="20" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8"/><text x="98" y="105" text-anchor="middle" font-size="8" font-weight="bold" fill="#9f1239">Phổi</text></g>
                <g class="organ-node" data-organ="heart"><circle cx="124" cy="112" r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><text x="124" y="115" text-anchor="middle" font-size="8" font-weight="bold" fill="#fff">Tim</text></g>
                <g class="organ-node" data-organ="liver"><polygon points="84,136 122,136 105,154 84,152" fill="#b45309" stroke="#78350f" stroke-width="1.5"/><text x="100" y="147" text-anchor="middle" font-size="8" font-weight="bold" fill="#fff">Gan</text></g>
                <g class="organ-node" data-organ="stomach"><ellipse cx="136" cy="148" rx="16" ry="11" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/><text x="136" y="151" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#78350f">Dạ dày</text></g>
                <g class="organ-node" data-organ="kidney"><ellipse cx="92" cy="172" rx="7" ry="11" fill="#991b1b" stroke="#450a0a" stroke-width="1.5"/><ellipse cx="148" cy="172" rx="7" ry="11" fill="#991b1b" stroke="#450a0a" stroke-width="1.5"/><text x="148" y="190" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#7f1d1d">Thận</text></g>
                <g class="organ-node" data-organ="intestine"><rect x="100" y="168" width="40" height="32" rx="8" fill="#86efac" stroke="#15803d" stroke-width="1.8"/><text x="120" y="187" text-anchor="middle" font-size="8" font-weight="bold" fill="#14532d">Ruột</text></g>
                <g class="organ-node" data-organ="bone"><rect x="92" y="232" width="10" height="65" rx="4" fill="#fff" stroke="#475569" stroke-width="1.5"/><text x="97" y="312" text-anchor="middle" font-size="8" font-weight="bold" fill="#334155">Xương</text></g>
              </svg>
            </div>
            <div class="card" id="organ-detail-box"></div>
          </div>
        `;
        const detail = stage.querySelector("#organ-detail-box");
        const update = (key) => {
          current = key;
          const o = organs[key];
          detail.innerHTML = `
            <span class="badge badge-sinh">${o.sys}</span>
            <h4 style="margin:0.5rem 0 0.35rem;">${o.name}</h4>
            <p><strong>Cấu tạo:</strong> ${o.struct}</p>
            <p><strong>Chức năng:</strong> ${o.func}</p>
            <p style="margin-bottom:0;"><strong>Liên hệ hệ cơ quan:</strong> ${o.link}</p>
          `;
          stage.querySelectorAll(".organ-node").forEach((g) => {
            g.style.opacity = g.dataset.organ === key ? "1" : "0.75";
          });
        };
        stage.querySelectorAll(".organ-node").forEach((g) => {
          g.addEventListener("click", () => update(g.dataset.organ));
        });
        update(current);
        return () => update("heart");
      }
    });
  }

  function renderSkeletonSim(container) {
    attachSimShell(container, {
      title: "2. Mô phỏng Hệ Xương – Cơ & Khớp vận động",
      goal: "Quan sát sự phối hợp co – dãn đối kháng của cơ gấp (nhị đầu) và cơ duỗi (tam đầu) quanh khớp động.",
      steps: [
        "Chọn loại khớp (Khớp khuỷu tay, Khớp đốt sống, Khớp hộp sọ) để xem biên độ cử động.",
        "Kéo thanh trượt góc gập cẳng tay từ 15° đến 120°.",
        "Quan sát cơ nhị đầu phồng lên (co) và cơ tam đầu duỗi ra tương ứng."
      ],
      expected: "Hiểu cơ chỉ sinh công khi co và luôn hoạt động theo cặp đối kháng quanh khớp động.",
      safety: "Khi tập luyện hoặc nâng vật nặng cần khởi động khớp và giữ thẳng lưng để tránh trật khớp, bong gân.",
      question: {
        text: "Khi bạn gập cẳng tay về phía vai, cặp cơ nhị đầu (mặt trước) và cơ tam đầu (mặt sau) hoạt động thế nào?",
        options: [
          "Cơ nhị đầu co, đồng thời cơ tam đầu dãn",
          "Cả hai cơ cùng co thật chặt",
          "Cơ nhị đầu dãn, cơ tam đầu co",
          "Cả hai cơ đều đứng yên"
        ],
        answer: 0,
        explain: "Hai cơ đối kháng phối hợp nhịp nhàng: cơ gấp (nhị đầu) co thì cơ duỗi (tam đầu) dãn."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:center;">
            <div>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
                <button type="button" class="btn btn-sm btn-sinh sk-joint" data-j="dong">Khớp khuỷu tay (Động)</button>
                <button type="button" class="btn btn-sm btn-outline sk-joint" data-j="bandong">Khớp đốt sống (Bán động)</button>
                <button type="button" class="btn btn-sm btn-outline sk-joint" data-j="batdong">Khớp hộp sọ (Bất động)</button>
              </div>
              <label>Góc co gập khớp: <strong id="sk-angle-val">45°</strong></label>
              <input type="range" id="sk-slider" min="10" max="125" value="45" style="width:100%;margin:0.4rem 0 0.75rem;" />
              <div id="sk-info" class="callout info"></div>
            </div>
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <svg id="sk-svg" viewBox="0 0 280 180" width="260" height="170" style="max-width:100%;"></svg>
            </div>
          </div>
        `;
        let joint = "dong";
        const slider = stage.querySelector("#sk-slider");
        const valEl = stage.querySelector("#sk-angle-val");
        const infoEl = stage.querySelector("#sk-info");
        const svg = stage.querySelector("#sk-svg");

        const draw = () => {
          let maxA = joint === "dong" ? 125 : joint === "bandong" ? 30 : 0;
          if (Number(slider.value) > maxA) slider.value = maxA;
          slider.max = Math.max(maxA, 1);
          slider.disabled = joint === "batdong";
          const a = joint === "batdong" ? 0 : Number(slider.value);
          valEl.textContent = a + "°";

          const rad = (a * Math.PI) / 180;
          const x2 = 130 + 95 * Math.cos(rad);
          const y2 = 115 - 95 * Math.sin(rad);
          const bicepThickness = 8 + (a / 125) * 10;

          if (joint === "dong") {
            svg.innerHTML = `
              <rect x="40" y="105" width="90" height="18" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
              <line x1="130" y1="114" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#b45309" stroke-width="14" stroke-linecap="round"/>
              <circle cx="130" cy="114" r="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
              <path d="M55 103 Q95 ${92 - a * 0.16} ${(130 + x2) / 2} ${(114 + y2) / 2 - 4}" fill="none" stroke="#dc2626" stroke-width="${bicepThickness.toFixed(1)}" stroke-linecap="round"/>
              <path d="M55 125 Q95 136 135 124" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
              <text x="85" y="76" font-size="10" font-weight="bold" fill="#dc2626">Cơ nhị đầu (${a > 50 ? "Co mạnh" : "Dãn dần"})</text>
              <text x="85" y="155" font-size="10" font-weight="bold" fill="#2563eb">Cơ tam đầu (${a > 50 ? "Dãn" : "Co"})</text>
            `;
            infoEl.innerHTML = `<strong>Khớp động:</strong> Có bao hoạt dịch và sụn trơn láng, cử động linh hoạt (0°–125°).`;
          } else if (joint === "bandong") {
            svg.innerHTML = `
              <rect x="115" y="25" width="50" height="32" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2" transform="rotate(${-a * 0.4} 140 85)"/>
              <ellipse cx="140" cy="86" rx="26" ry="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
              <rect x="115" y="95" width="50" height="34" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
              <text x="140" y="154" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">Đĩa sụn cho phép cúi/ngửa hạn chế (~30°)</text>
            `;
            infoEl.innerHTML = `<strong>Khớp bán động:</strong> Giữa các đốt sống có đĩa sụn, cử động hạn chế nhưng giúp cột sống đàn hồi.`;
          } else {
            svg.innerHTML = `
              <path d="M65 115 A75 75 0 0 1 215 115 Z" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
              <path d="M140 40 L135 58 L145 75 L136 95 L142 115" fill="none" stroke="#92400e" stroke-width="2"/>
              <text x="140" y="145" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Đường khớp răng cưa cố định (0°)</text>
            `;
            infoEl.innerHTML = `<strong>Khớp bất động:</strong> Các xương hộp sọ gắn chặt bằng khớp răng cưa, bảo vệ an toàn cho não.`;
          }
        };

        stage.querySelectorAll(".sk-joint").forEach((btn) => {
          btn.addEventListener("click", () => {
            joint = btn.dataset.j;
            stage.querySelectorAll(".sk-joint").forEach((b) => {
              b.className = b === btn ? "btn btn-sm btn-sinh sk-joint" : "btn btn-sm btn-outline sk-joint";
            });
            draw();
          });
        });
        slider.addEventListener("input", draw);
        draw();
        return () => {
          joint = "dong";
          slider.value = 45;
          draw();
        };
      }
    });
  }

  function renderCirculationSim(container) {
    attachSimShell(container, {
      title: "3. Mô phỏng Tuần hoàn – Tim & Hai vòng tuần hoàn",
      goal: "Theo dõi dòng máu qua 4 ngăn tim, vòng tuần hoàn nhỏ (phổi) và vòng tuần hoàn lớn (tế bào) khi nghỉ ngơi và khi vận động.",
      steps: [
        "Chọn trạng thái cơ thể: Nghỉ ngơi (75 nhịp/phút) hoặc Chạy bộ (135 nhịp/phút).",
        "Quan sát màu máu đỏ tươi (giàu O₂) và đỏ thẫm (giàu CO₂) di chuyển giữa tim, phổi và tế bào.",
        "Theo dõi chỉ số lưu lượng máu (ml/phút) thay đổi theo nhịp tim."
      ],
      expected: "Phân biệt đúng vòng tuần hoàn nhỏ (nhận O₂ ở phổi) và vòng tuần hoàn lớn (nuôi tế bào).",
      safety: "Khi vận động nặng mà thấy chóng mặt, tức ngực cần dừng tập ngay và nghỉ nơi thoáng mát.",
      question: {
        text: "Máu từ tâm thất phải được bơm theo động mạch phổi lên phổi là máu gì?",
        options: [
          "Máu đỏ thẫm (nghèo O₂, giàu CO₂)",
          "Máu đỏ tươi (giàu O₂)",
          "Chỉ có huyết tương không có hồng cầu",
          "Máu đã lọc hết chất dinh dưỡng"
        ],
        answer: 0,
        explain: "Máu từ cơ thể về tim phải là máu đỏ thẫm giàu $\\text{CO}_2$, được bơm lên phổi để nhận $\\text{O}_2$."
      },
      mount(stage) {
        let activeMode = "rest";
        let tick = 0;
        let timer = null;
        stage.innerHTML = `
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button type="button" class="btn btn-sm btn-sinh circ-btn" data-m="rest">😌 Nghỉ ngơi (75 nhịp/phút)</button>
            <button type="button" class="btn btn-sm btn-outline circ-btn" data-m="run">🏃 Vận động mạnh (135 nhịp/phút)</button>
          </div>
          <div class="grid grid-2" style="align-items:center;">
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <svg id="circ-svg" viewBox="0 0 340 175" width="320" height="165" style="max-width:100%;">
                <rect x="15" y="55" width="75" height="60" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
                <text x="52" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">Phổi</text>
                <rect x="130" y="42" width="80" height="86" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
                <line x1="170" y1="42" x2="170" y2="128" stroke="#dc2626" stroke-width="2"/>
                <line x1="130" y1="82" x2="210" y2="82" stroke="#dc2626" stroke-width="2"/>
                <text x="150" y="65" text-anchor="middle" font-size="9" font-weight="bold" fill="#1d4ed8">NP</text>
                <text x="190" y="65" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">NT</text>
                <text x="150" y="108" text-anchor="middle" font-size="9" font-weight="bold" fill="#1d4ed8">TP</text>
                <text x="190" y="108" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">TT</text>
                <rect x="250" y="55" width="75" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                <text x="287" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Tế bào</text>
                <path d="M130 105 L92 105" stroke="#1d4ed8" stroke-width="3"/>
                <path d="M92 65 L130 65" stroke="#dc2626" stroke-width="3"/>
                <path d="M210 105 L248 105" stroke="#dc2626" stroke-width="3"/>
                <path d="M248 65 L210 65" stroke="#1d4ed8" stroke-width="3"/>
                <circle id="dot-p1" cx="110" cy="105" r="5" fill="#1d4ed8"/>
                <circle id="dot-p2" cx="110" cy="65" r="5" fill="#dc2626"/>
                <circle id="dot-b1" cx="230" cy="105" r="5" fill="#dc2626"/>
                <circle id="dot-b2" cx="230" cy="65" r="5" fill="#1d4ed8"/>
              </svg>
            </div>
            <div class="card" id="circ-stats"></div>
          </div>
        `;
        const statsEl = stage.querySelector("#circ-stats");
        const updateStats = () => {
          const bpm = activeMode === "rest" ? 75 : 135;
          const stroke = activeMode === "rest" ? 70 : 95;
          const output = bpm * stroke;
          statsEl.innerHTML = `
            <h4 style="margin-top:0;">Thông số tuần hoàn (${activeMode === "rest" ? "Nghỉ ngơi" : "Vận động"})</h4>
            <p>💓 Nhịp tim: <strong>${bpm} nhịp/phút</strong></p>
            <p>🩸 Thể tích tâm thu: <strong>${stroke} ml/nhịp</strong></p>
            <p>⚡ Cung lượng tim: <strong>${output} ml/phút</strong> (${(output / 1000).toFixed(2)} lít/phút)</p>
            <p class="text-muted" style="margin-bottom:0;">Chu kì tim khi nghỉ ngơi kéo dài ~0,8s (nhĩ co 0,1s – thất co 0,3s – dãn chung 0,4s).</p>
          `;
        };
        const stepAnim = () => {
          tick = (tick + (activeMode === "rest" ? 1 : 2)) % 36;
          const t = tick / 36;
          const p1 = stage.querySelector("#dot-p1");
          const p2 = stage.querySelector("#dot-p2");
          const b1 = stage.querySelector("#dot-b1");
          const b2 = stage.querySelector("#dot-b2");
          if (!p1) { clearInterval(timer); return; }
          p1.setAttribute("cx", String(128 - t * 34));
          p2.setAttribute("cx", String(94 + t * 34));
          b1.setAttribute("cx", String(212 + t * 34));
          b2.setAttribute("cx", String(246 - t * 34));
        };
        timer = setInterval(stepAnim, 70);
        stage.querySelectorAll(".circ-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeMode = btn.dataset.m;
            stage.querySelectorAll(".circ-btn").forEach((b) => {
              b.className = b === btn ? "btn btn-sm btn-sinh circ-btn" : "btn btn-sm btn-outline circ-btn";
            });
            updateStats();
          });
        });
        updateStats();
        return () => {
          activeMode = "rest";
          updateStats();
        };
      }
    });
  }

  function renderRespirationSim(container) {
    attachSimShell(container, {
      title: "4. Mô phỏng Hô hấp – Cơ hoành & Trao đổi khí",
      goal: "Quan sát cử động hít vào – thở ra của cơ hoành và quá trình khuếch tán O₂, CO₂ tại phế nang.",
      steps: [
        "Kéo thanh trượt trạng thái hô hấp giữa Hít vào (100%) và Thở ra (0%).",
        "Quan sát vị trí cơ hoành (hạ xuống khi hít vào, nâng lên khi thở ra) và thể tích phổi.",
        "Đọc lượng khí lưu thông và thông khí phút tương ứng."
      ],
      expected: "Hiểu thể tích lồng ngực tăng khi cơ hoành hạ xuống làm áp suất giảm và không khí tràn vào phổi.",
      safety: "Tránh nín thở quá lâu gây thiếu ôxi não; luyện thở sâu bằng bụng giúp tăng dung tích sống.",
      question: {
        text: "Khi hít vào hết sức, cơ hoành di chuyển theo hướng nào để lồng ngực nở rộng?",
        options: ["Cơ hoành co và hạ thấp xuống khoang bụng", "Cơ hoành dãn và đẩy lên cao", "Cơ hoành đứng yên hoàn toàn", "Phổi tự co nhỏ lại"],
        answer: 0,
        explain: "Cơ hoành co làm vòm hoành hạ xuống, tăng chiều dọc lồng ngực giúp hút khí vào phổi."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:center;">
            <div>
              <label>Mức độ hít vào: <strong id="resp-pct">70%</strong></label>
              <input type="range" id="resp-slider" min="0" max="100" value="70" style="width:100%;margin:0.4rem 0 0.75rem;" />
              <div style="display:flex;gap:0.4rem;margin-bottom:0.75rem;">
                <button type="button" class="btn btn-sm btn-sinh" id="resp-in">Hít vào sâu</button>
                <button type="button" class="btn btn-sm btn-outline" id="resp-out">Thở ra hết</button>
              </div>
              <div id="resp-info" class="callout info"></div>
            </div>
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <svg id="resp-svg" viewBox="0 0 280 185" width="260" height="175" style="max-width:100%;"></svg>
            </div>
          </div>
        `;
        const slider = stage.querySelector("#resp-slider");
        const pctEl = stage.querySelector("#resp-pct");
        const infoEl = stage.querySelector("#resp-info");
        const svg = stage.querySelector("#resp-svg");

        const draw = () => {
          const p = Number(slider.value);
          pctEl.textContent = p + "%";
          const scale = 0.78 + (p / 100) * 0.34;
          const diaphY = 124 + (p / 100) * 26;
          const airVol = (0.35 + (p / 100) * 0.45).toFixed(2);
          svg.innerHTML = `
            <rect x="128" y="10" width="24" height="35" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
            <g transform="translate(140 82) scale(${scale.toFixed(2)}) translate(-140 -82)">
              <ellipse cx="105" cy="82" rx="28" ry="38" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
              <ellipse cx="175" cy="82" rx="28" ry="38" fill="#fecdd3" stroke="#e11d48" stroke-width="2"/>
              <text x="105" y="84" text-anchor="middle" font-size="10" font-weight="bold" fill="#9f1239">O₂ vào</text>
              <text x="175" y="84" text-anchor="middle" font-size="10" font-weight="bold" fill="#9f1239">CO₂ ra</text>
            </g>
            <path d="M55 148 Q140 ${diaphY} 225 148" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
            <text x="140" y="172" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Cơ hoành (${p >= 50 ? "Co – Hạ xuống" : "Dãn – Nâng lên"})</text>
          `;
          infoEl.innerHTML = `
            <div><strong>Thể tích khí lưu thông:</strong> ${airVol} lít/lần</div>
            <div><strong>Thông khí phút (18 nhịp/phút):</strong> ${(Number(airVol) * 18).toFixed(1)} lít/phút</div>
            <div class="text-muted">Phế nang trao đổi O₂ vào máu và CO₂ ra ngoài theo cơ chế khuếch tán.</div>
          `;
        };

        slider.addEventListener("input", draw);
        stage.querySelector("#resp-in").addEventListener("click", () => { slider.value = 100; draw(); });
        stage.querySelector("#resp-out").addEventListener("click", () => { slider.value = 0; draw(); });
        draw();
        return () => { slider.value = 70; draw(); };
      }
    });
  }

  function renderDigestionSim(container) {
    attachSimShell(container, {
      title: "5. Mô phỏng Tiêu hóa – Hành trình biến đổi thức ăn",
      goal: "Theo dõi sự biến đổi lí học và hóa học của tinh bột, prôtêin và lipit qua từng chặng của ống tiêu hóa.",
      steps: [
        "Chọn một loại thức ăn mẫu (Cơm – Tinh bột, Thịt – Prôtêin, hoặc Dầu ăn – Lipit).",
        "Bấm lần lượt các chặng: Khoang miệng → Dạ dày → Ruột non → Ruột già (hoặc kéo-thả viên thức ăn vào từng ô).",
        "Quan sát enzim tác động và sản phẩm cuối cùng được hấp thụ."
      ],
      expected: "Phân biệt được nơi bắt đầu tiêu hóa hóa học của từng chất và vai trò hấp thụ chính của ruột non.",
      safety: "Ăn chín uống sôi, nhai kỹ để giảm gánh nặng cho dạ dày và phòng ngộ độc thực phẩm.",
      question: {
        text: "Loại thức ăn nào bắt đầu được tiêu hóa hóa học ngay tại khoang miệng nhờ enzim amilaza?",
        options: ["Tinh bột chín (Cơm, bánh mì)", "Thịt nạc (Prôtêin)", "Dầu ăn (Lipit)", "Muối khoáng"],
        answer: 0,
        explain: "Nước bọt chứa enzim amilaza biến đổi một phần tinh bột chín thành đường mantôzơ."
      },
      mount(stage) {
        const foods = {
          starch: {
            label: "🍚 Cơm (Tinh bột)",
            stages: [
              "Khoang miệng: Răng nghiền nhỏ (lí học) + Amilaza nước bọt biến tinh bột → đường mantôzơ.",
              "Dạ dày: Co bóp nhào trộn tiếp; amilaza bị bất hoạt bởi axit HCl.",
              "Ruột non: Amilaza tụy + mantaza ruột biến thành Đường đơn (Glucôzơ) → Hấp thụ qua lông ruột vào máu!",
              "Ruột già: Hấp thụ nước và thải phần chất xơ không tiêu hóa."
            ]
          },
          protein: {
            label: "🥩 Thịt (Prôtêin)",
            stages: [
              "Khoang miệng: Chỉ biến đổi lí học (nhai, nghiền nhỏ), chưa tiêu hóa hóa học.",
              "Dạ dày: Axit HCl + Enzim Pepsin cắt Prôtêin chuỗi dài → chuỗi ngắn (pôlipeptit).",
              "Ruột non: Tripsin (dịch tụy) + Erepsin (dịch ruột) biến thành Axit amin → Hấp thụ vào máu!",
              "Ruột già: Hấp thụ lại nước và tạo phân."
            ]
          },
          lipid: {
            label: "🥑 Dầu mỡ (Lipit)",
            stages: [
              "Khoang miệng: Chỉ nhào trộn cùng thức ăn, chưa có enzim tiêu hóa lipit.",
              "Dạ dày: Co bóp đảo trộn tạo nhũ tương thô.",
              "Ruột non: Dịch mật (gan) nhũ tương hóa giọt mỡ + Lipaza biến thành Axit béo & Glixêrin → Hấp thụ vào bạch huyết!",
              "Ruột già: Hấp thụ nước và đào thải bã."
            ]
          }
        };
        const names = ["1. Khoang miệng", "2. Dạ dày", "3. Ruột non", "4. Ruột già"];
        let food = "starch";
        let stepIdx = 0;

        stage.innerHTML = `
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button type="button" class="btn btn-sm btn-sinh dig-food" data-f="starch">🍚 Cơm (Tinh bột)</button>
            <button type="button" class="btn btn-sm btn-outline dig-food" data-f="protein">🥩 Thịt (Prôtêin)</button>
            <button type="button" class="btn btn-sm btn-outline dig-food" data-f="lipid">🥑 Dầu mỡ (Lipit)</button>
          </div>
          <div style="margin-bottom:0.65rem;">
            <span id="dig-drag-token" draggable="true" class="badge badge-sinh" style="cursor:grab;padding:0.45rem 0.75rem;font-size:0.95rem;">✋ Kéo thức ăn này thả vào cơ quan bên dưới (hoặc bấm trực tiếp)</span>
          </div>
          <div class="grid grid-4" id="dig-organs">
            ${names.map((n, i) => `<div class="card dig-drop" data-i="${i}" style="text-align:center;cursor:pointer;padding:0.75rem;"><strong>${n}</strong></div>`).join("")}
          </div>
          <div id="dig-log" class="callout ok" style="margin-top:0.75rem;"></div>
        `;
        const log = stage.querySelector("#dig-log");
        const token = stage.querySelector("#dig-drag-token");

        const render = () => {
          token.textContent = "✋ Kéo: " + foods[food].label;
          stage.querySelectorAll(".dig-drop").forEach((el, i) => {
            el.style.borderColor = i === stepIdx ? "#16a34a" : "var(--border)";
            el.style.background = i === stepIdx ? "rgba(22,163,74,0.12)" : "";
          });
          log.innerHTML = `<strong>${foods[food].label} tại ${names[stepIdx]}:</strong><br>${foods[food].stages[stepIdx]}`;
        };

        token.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", "food"));
        stage.querySelectorAll(".dig-drop").forEach((el) => {
          el.addEventListener("dragover", (e) => e.preventDefault());
          el.addEventListener("drop", (e) => {
            e.preventDefault();
            stepIdx = Number(el.dataset.i);
            render();
          });
          el.addEventListener("click", () => {
            stepIdx = Number(el.dataset.i);
            render();
          });
        });
        stage.querySelectorAll(".dig-food").forEach((btn) => {
          btn.addEventListener("click", () => {
            food = btn.dataset.f;
            stage.querySelectorAll(".dig-food").forEach((b) => {
              b.className = b === btn ? "btn btn-sm btn-sinh dig-food" : "btn btn-sm btn-outline dig-food";
            });
            render();
          });
        });
        render();
        return () => { food = "starch"; stepIdx = 0; render(); };
      }
    });
  }

  function renderNutritionSim(container) {
    attachSimShell(container, {
      title: "6. Tháp dinh dưỡng & Tính nhu cầu năng lượng (kcal)",
      goal: "Tính nhu cầu năng lượng khuyến nghị theo độ tuổi, cân nặng, mức vận động và hiểu cấu trúc tháp dinh dưỡng.",
      steps: [
        "Nhập tuổi (12–16), cân nặng (kg), giới tính và mức độ vận động.",
        "Bấm 'Tính nhu cầu kcal' để xem mức năng lượng gợi ý mỗi ngày.",
        "Đối chiếu tỉ lệ các tầng của Tháp dinh dưỡng bên phải."
      ],
      expected: "Biết cách cân đối 4 nhóm chất (Đường bột, Đạm, Béo, Vitamin/Khoáng) với đơn vị kcal.",
      safety: "Chỉ số tính toán mang tính tham khảo chung cho học sinh, không thay thế tư vấn dinh dưỡng cá nhân hóa từ bác sĩ.",
      question: {
        text: "Nếu $1\\text{ g}$ chất béo (Lipit) cung cấp $9{,}3\\text{ kcal}$, còn $1\\text{ g}$ tinh bột cung cấp $4{,}3\\text{ kcal}$, thì $10\\text{ g}$ chất béo sinh bao nhiêu kcal?",
        options: ["93 kcal", "43 kcal", "13,6 kcal", "19,3 kcal"],
        answer: 0,
        explain: "$10 \\times 9{,}3 = 93\\text{ kcal}$."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="card">
              <div style="display:grid;gap:0.5rem;">
                <label>Giới tính:
                  <select id="nut-sex"><option value="nam">Nam</option><option value="nu">Nữ</option></select>
                </label>
                <label>Tuổi: <input id="nut-age" type="number" min="11" max="17" value="14" /></label>
                <label>Cân nặng (kg): <input id="nut-wt" type="number" min="25" max="90" value="46" /></label>
                <label>Mức vận động:
                  <select id="nut-act">
                    <option value="1.45">Nhẹ (chủ yếu ngồi học)</option>
                    <option value="1.65" selected>Trung bình (đi bộ, thể dục trường)</option>
                    <option value="1.85">Năng động (chơi thể thao thường xuyên)</option>
                  </select>
                </label>
                <button type="button" class="btn btn-sinh btn-sm" id="nut-calc">Tính nhu cầu kcal/ngày</button>
              </div>
              <div id="nut-res" class="callout ok" style="margin-top:0.65rem;"></div>
            </div>
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <h4 style="margin-top:0;">Tháp dinh dưỡng cân đối</h4>
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:0.85rem;font-weight:600;">
                <div style="width:32%;padding:4px;background:#fecaca;border-radius:6px;">🧂 Đường, Muối (Hạn chế)</div>
                <div style="width:46%;padding:5px;background:#fde68a;border-radius:6px;">🥑 Dầu mỡ (Vừa phải)</div>
                <div style="width:62%;padding:6px;background:#fed7aa;border-radius:6px;">🥩🐟🥚 Thịt, Cá, Trứng, Sữa</div>
                <div style="width:78%;padding:7px;background:#bbf7d0;border-radius:6px;">🥦🍎 Rau củ &amp; Trái cây tươi</div>
                <div style="width:94%;padding:8px;background:#86efac;border-radius:6px;">🍚🍠 Lương thực (Cơm, Khoai, Ngũ cốc)</div>
              </div>
            </div>
          </div>
        `;
        const calc = () => {
          const sex = stage.querySelector("#nut-sex").value;
          const age = Math.max(11, Math.min(17, Number(stage.querySelector("#nut-age").value) || 14));
          const wt = Math.max(25, Math.min(90, Number(stage.querySelector("#nut-wt").value) || 46));
          const act = Number(stage.querySelector("#nut-act").value) || 1.65;
          const bmr = sex === "nam" ? (17.5 * wt + 651) : (12.2 * wt + 746);
          const total = Math.round((bmr * act) / 10) * 10;
          const carb = Math.round((total * 0.6) / 4.3);
          const prot = Math.round((total * 0.15) / 4.1);
          const fat = Math.round((total * 0.25) / 9.3);
          stage.querySelector("#nut-res").innerHTML = `
            <strong>Nhu cầu ước tính (${age} tuổi, ${wt} kg): ${total} kcal/ngày</strong>
            <div class="text-muted" style="margin-top:0.25rem;">Gợi ý phân bổ: ~${carb}g Gluxit (60%) • ~${prot}g Prôtêin (15%) • ~${fat}g Lipit (25%) + đủ 1,5–2 lít nước.</div>
          `;
        };
        stage.querySelector("#nut-calc").addEventListener("click", calc);
        calc();
        return () => calc();
      }
    });
  }

  function renderReflexSim(container) {
    attachSimShell(container, {
      title: "7. Mô phỏng Phản xạ – Cung phản xạ 5 khâu",
      goal: "Phân tích đường đi của xung thần kinh qua 5 thành phần của cung phản xạ và phân biệt phản xạ có/không điều kiện.",
      steps: [
        "Chọn loại kích thích: Chạm cốc nước nóng (KĐK) hoặc Nghe tiếng trống vào lớp (CĐK).",
        "Bấm nút 'Phát kích thích' để xem xung thần kinh truyền lần lượt qua 5 khâu.",
        "Quan sát trung ương xử lí (Tủy sống hay Vỏ đại não)."
      ],
      expected: "Ghi nhớ đúng thứ tự: Cơ quan thụ cảm → Nơron hướng tâm → Trung ương → Nơron li tâm → Cơ quan phản ứng.",
      safety: "Khi gặp vật nóng/sắc nhọn, phản xạ tự nhiên giúp bảo vệ cơ thể; nếu bị bỏng nhẹ cần xả nước mát sạch ngay.",
      question: {
        text: "Nếu nơron li tâm bị tổn thương trong một cung phản xạ, điều gì xảy ra khi kích thích cơ quan thụ cảm?",
        options: [
          "Cơ quan phản ứng không co/không trả lời được dù vẫn có thể có cảm giác",
          "Cơ tay vẫn rụt lại bình thường",
          "Xung thần kinh chạy ngược từ cơ về da",
          "Không có ảnh hưởng gì"
        ],
        answer: 0,
        explain: "Nơron li tâm truyền lệnh từ trung ương tới cơ quan phản ứng; bị đứt thì lệnh không tới được cơ."
      },
      mount(stage) {
        let mode = "uncond";
        let timer = null;
        const nodes = [
          "1. Cơ quan thụ cảm",
          "2. Nơron hướng tâm",
          "3. Trung ương thần kinh",
          "4. Nơron li tâm",
          "5. Cơ quan phản ứng"
        ];
        stage.innerHTML = `
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button type="button" class="btn btn-sm btn-sinh ref-type" data-r="uncond">🔥 Chạm cốc nóng (Không ĐK)</button>
            <button type="button" class="btn btn-sm btn-outline ref-type" data-r="cond">🔔 Nghe trống trường (Có ĐK)</button>
            <button type="button" class="btn btn-sm btn-primary" id="ref-fire">⚡ Phát kích thích</button>
          </div>
          <div class="grid-5" id="ref-chain" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:0.5rem;">
            ${nodes.map((n, i) => `<div class="card ref-step" data-i="${i}" style="text-align:center;padding:0.65rem;"><strong>${n}</strong><div class="muted ref-sub" style="font-size:0.8rem;margin-top:0.25rem;"></div></div>`).join("")}
          </div>
          <div id="ref-status" class="callout info" style="margin-top:0.75rem;"></div>
        `;
        const status = stage.querySelector("#ref-status");
        const labels = {
          uncond: ["Da tay cảm nhận nóng", "Truyền xung vào tủy", "Tủy sống (Không ĐK)", "Truyền lệnh ra cơ tay", "Cơ tay co rụt lại ngay!"],
          cond: ["Tai tiếp nhận âm thanh", "Dây thần kinh thính giác", "Vỏ đại não (Có ĐK)", "Truyền lệnh vận động", "Học sinh bước vào lớp!"]
        };
        const paint = (activeIdx) => {
          const list = labels[mode];
          stage.querySelectorAll(".ref-step").forEach((el, i) => {
            el.querySelector(".ref-sub").textContent = list[i];
            el.style.borderColor = i === activeIdx ? "#16a34a" : "var(--border)";
            el.style.background = i === activeIdx ? "rgba(22,163,74,0.14)" : "";
          });
        };
        const fire = () => {
          clearInterval(timer);
          let idx = 0;
          paint(idx);
          status.innerHTML = `Đang truyền xung thần kinh qua khâu <strong>${nodes[idx]}</strong>...`;
          timer = setInterval(() => {
            idx++;
            if (idx >= 5) {
              clearInterval(timer);
              status.innerHTML = `<strong>Hoàn tất phản xạ!</strong> (${mode === "uncond" ? "Phản xạ bẩm sinh do tủy sống điều khiển" : "Phản xạ học được nhờ vỏ đại não"}).`;
              return;
            }
            paint(idx);
            status.innerHTML = `Đang truyền xung thần kinh qua khâu <strong>${nodes[idx]}</strong>...`;
          }, 550);
        };
        stage.querySelectorAll(".ref-type").forEach((btn) => {
          btn.addEventListener("click", () => {
            mode = btn.dataset.r;
            stage.querySelectorAll(".ref-type").forEach((b) => {
              b.className = b === btn ? "btn btn-sm btn-sinh ref-type" : "btn btn-sm btn-outline ref-type";
            });
            paint(-1);
          });
        });
        stage.querySelector("#ref-fire").addEventListener("click", fire);
        paint(-1);
        status.textContent = "Nhấn 'Phát kích thích' để theo dõi đường đi xung thần kinh.";
        return () => { clearInterval(timer); mode = "uncond"; paint(-1); };
      }
    });
  }

  function renderVirtualLab(container) {
    attachSimShell(container, {
      title: "8. Phòng thí nghiệm ảo – Tiêu bản, Nhịp tim & Thị lực",
      goal: "Thực hành quan sát tiêu bản hiển vi, tự đếm nhịp tim/nhịp thở và kiểm tra thị lực cơ bản.",
      steps: [
        "Phần A: Chọn tiêu bản (Hồng cầu, Nơron, Cơ vân, Biểu bì) để quan sát cấu tạo đặc trưng.",
        "Phần B: Nhấn nút 'Đếm 1 nhịp' theo mạch đập giả lập để đo nhịp tim (nhịp/phút).",
        "Phần C: Chọn hướng mở của chữ E trên bảng đo thị lực để tự kiểm tra mắt."
      ],
      expected: "Nhận diện được 4 loại tế bào/mô, nắm được nhịp tim chuẩn (~60–100 nhịp/phút) và ý thức bảo vệ mắt.",
      safety: "Kết quả đo nhịp tim và thị lực trên mô phỏng chỉ mang tính làm quen phương pháp, không thay thế khám bệnh tại cơ sở y tế.",
      question: {
        text: "Nhịp tim bình thường của người trưởng thành lúc nghỉ ngơi nằm trong khoảng nào?",
        options: ["60 – 100 nhịp/phút (trung bình ~75 nhịp/phút)", "10 – 20 nhịp/phút", "160 – 200 nhịp/phút", "0 – 5 nhịp/phút"],
        answer: 0,
        explain: "Ở trạng thái nghỉ, tim đập khoảng 60–100 nhịp/phút; học sinh thường quanh 75–85 nhịp/phút."
      },
      mount(stage) {
        const slides = {
          rbc: { title: "Hồng cầu (Mô máu)", desc: "Hình đĩa lõm hai mặt, màu đỏ hồng, không nhân → tối ưu vận chuyển O₂." },
          neuron: { title: "Nơron (Mô thần kinh)", desc: "Thân hình sao nhiều nhánh ngắn và một sợi trục dài có bao miêlin dẫn truyền xung." },
          muscle: { title: "Tế bào cơ vân (Mô cơ)", desc: "Sợi cơ dài, nhiều nhân nằm sát màng, có vân sáng tối xen kẽ giúp co rút nhanh." },
          epi: { title: "Tế bào biểu bì (Mô biểu bì)", desc: "Các tế bào xếp sít nhau như gạch lát nền, bảo vệ bề mặt cơ thể." }
        };
        let taps = [];
        let eDir = 0; // 0: right, 1: down, 2: left, 3: up
        const dirs = ["Phải", "Xuống", "Trái", "Lên"];
        let eyeScore = 0;

        stage.innerHTML = `
          <div class="grid grid-3">
            <div class="card">
              <h4 style="margin-top:0;">🔬 A. Kính hiển vi tiêu bản</h4>
              <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.5rem;">
                <button type="button" class="btn btn-xs btn-sinh lab-slide" data-s="rbc">Hồng cầu</button>
                <button type="button" class="btn btn-xs btn-outline lab-slide" data-s="neuron">Nơron</button>
                <button type="button" class="btn btn-xs btn-outline lab-slide" data-s="muscle">Cơ vân</button>
                <button type="button" class="btn btn-xs btn-outline lab-slide" data-s="epi">Biểu bì</button>
              </div>
              <div id="lab-slide-view" class="callout info"></div>
            </div>

            <div class="card">
              <h4 style="margin-top:0;">💓 B. Đếm nhịp tim / nhịp thở</h4>
              <p class="text-muted" style="font-size:0.85rem;">Nhấn liên tiếp theo nhịp mạch đập để tính tốc độ nhịp/phút:</p>
              <button type="button" class="btn btn-sinh btn-sm" id="lab-tap-btn" style="width:100%;">👆 Chạm theo nhịp</button>
              <div id="lab-bpm-out" class="callout ok" style="margin-top:0.5rem;">Chưa có dữ liệu (nhấn ít nhất 3 lần).</div>
            </div>

            <div class="card" style="text-align:center;">
              <h4 style="margin-top:0;">👁️ C. Kiểm tra hướng chữ E</h4>
              <div id="lab-eye-e" style="font-size:2.8rem;font-weight:800;line-height:1.1;margin:0.35rem 0;">E</div>
              <div style="display:flex;gap:0.3rem;justify-content:center;flex-wrap:wrap;">
                ${dirs.map((d, i) => `<button type="button" class="btn btn-xs btn-outline lab-eye-btn" data-d="${i}">${d}</button>`).join("")}
              </div>
              <div id="lab-eye-out" class="text-muted" style="margin-top:0.45rem;font-size:0.85rem;">Điểm quan sát: 0</div>
            </div>
          </div>
        `;

        const showSlide = (k) => {
          const s = slides[k];
          stage.querySelector("#lab-slide-view").innerHTML = `<strong>${s.title}</strong><br>${s.desc}`;
        };
        stage.querySelectorAll(".lab-slide").forEach((b) => {
          b.addEventListener("click", () => {
            stage.querySelectorAll(".lab-slide").forEach((x) => x.className = x === b ? "btn btn-xs btn-sinh lab-slide" : "btn btn-xs btn-outline lab-slide");
            showSlide(b.dataset.s);
          });
        });
        showSlide("rbc");

        stage.querySelector("#lab-tap-btn").addEventListener("click", () => {
          const now = Date.now();
          taps.push(now);
          if (taps.length > 8) taps.shift();
          const out = stage.querySelector("#lab-bpm-out");
          if (taps.length >= 3) {
            const avgMs = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
            const bpm = Math.round(60000 / Math.max(250, avgMs));
            out.innerHTML = `Nhịp đo được: <strong>${bpm} nhịp/phút</strong>`;
          } else {
            out.textContent = `Đã ghi ${taps.length}/3 nhịp...`;
          }
        });

        const nextE = () => {
          eDir = Math.floor(Math.random() * 4);
          const el = stage.querySelector("#lab-eye-e");
          el.style.transform = `rotate(${eDir * 90}deg)`;
        };
        stage.querySelectorAll(".lab-eye-btn").forEach((b) => {
          b.addEventListener("click", () => {
            const pick = Number(b.dataset.d);
            if (pick === eDir) eyeScore++;
            stage.querySelector("#lab-eye-out").textContent = `Điểm quan sát: ${eyeScore} (${pick === eDir ? "Đúng!" : "Chưa đúng"})`;
            nextE();
          });
        });
        nextE();

        return () => {
          taps = [];
          eyeScore = 0;
          showSlide("rbc");
          stage.querySelector("#lab-bpm-out").textContent = "Chưa có dữ liệu (nhấn ít nhất 3 lần).";
          stage.querySelector("#lab-eye-out").textContent = "Điểm quan sát: 0";
          nextE();
        };
      }
    });
  }

  window.Sinh8Sims = {
    render(simKey, container) {
      const map = {
        body: renderBodyModel,
        skeleton: renderSkeletonSim,
        circulation: renderCirculationSim,
        respiration: renderRespirationSim,
        digestion: renderDigestionSim,
        nutrition: renderNutritionSim,
        reflex: renderReflexSim,
        lab: renderVirtualLab
      };
      (map[simKey] || renderBodyModel)(container);
    }
  };
})();
