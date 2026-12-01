(function () {
  function attachSuShell(root, cfg) {
    let guided = true;
    root.innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.6rem;">
          <div>
            <h3 style="margin:0;">${cfg.title}</h3>
            <p class="text-muted" style="margin:0.25rem 0 0;"><strong>Mục tiêu:</strong> ${cfg.goal}</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-su" id="usim-mode-btn">🧭 Chế độ: Có hướng dẫn</button>
            <button type="button" class="btn btn-sm btn-outline" id="usim-reset-btn">↺ Đặt lại</button>
          </div>
        </div>
        <div id="usim-guide-box" class="callout info" style="margin-top:0.75rem;">
          <strong>Hướng dẫn từng bước:</strong>
          <ol style="margin:0.35rem 0 0.35rem 1.2rem;">${cfg.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
          <div><strong>Kết quả cần đạt:</strong> ${cfg.expected}</div>
        </div>
        <div class="callout warn" style="margin-top:0.55rem;">
          <strong>📜 Độ tin cậy tư liệu &amp; lưu ý lịch sử:</strong> ${cfg.trustNote}
        </div>
        <div id="usim-stage" style="margin-top:0.85rem;"></div>
        <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
          <strong>🔎 Câu hỏi quan sát &amp; suy luận:</strong>
          <p style="margin:0.35rem 0 0.5rem;">${cfg.question.text}</p>
          <div class="grid grid-2">
            ${cfg.question.options.map((o, i) => `<button type="button" class="btn btn-outline btn-sm usim-q-opt" data-idx="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
          </div>
          <div id="usim-q-fb" style="margin-top:0.5rem;"></div>
        </div>
      </div>
    `;

    const guideBox = root.querySelector("#usim-guide-box");
    const modeBtn = root.querySelector("#usim-mode-btn");
    modeBtn.addEventListener("click", () => {
      guided = !guided;
      guideBox.style.display = guided ? "block" : "none";
      modeBtn.textContent = guided ? "🧭 Chế độ: Có hướng dẫn" : "🧪 Chế độ: Thử nghiệm tự do";
    });

    const stage = root.querySelector("#usim-stage");
    let resetFn = cfg.mount(stage);

    root.querySelector("#usim-reset-btn").addEventListener("click", () => {
      if (typeof resetFn === "function") resetFn();
      else resetFn = cfg.mount(stage);
      window.Math8Utils.showToast("Đã đặt lại mô phỏng.");
    });

    root.querySelectorAll(".usim-q-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fb = root.querySelector("#usim-q-fb");
        if (idx === cfg.question.answer) {
          fb.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${cfg.question.explain}</div>`;
        } else {
          fb.innerHTML = `<div class="callout warn"><strong>Chưa đúng.</strong> Gợi ý: ${cfg.question.explain}</div>`;
        }
        window.Math8Utils.renderMath(fb);
      });
    });
  }

  function renderTimelineSim(container) {
    const items = [
      { id: "e1", year: "1642", label: "Cách mạng tư sản Anh bùng nổ" },
      { id: "e2", year: "1776", label: "Tuyên ngôn Độc lập Bắc Mỹ" },
      { id: "e3", year: "1789", label: "Phá ngục Ba-xti & Đại thắng Ngọc Hồi – Đống Đa" },
      { id: "e4", year: "1802", label: "Thành lập Triều Nguyễn ở Phú Xuân" },
      { id: "e5", year: "1917", label: "Cách mạng tháng Mười Nga thắng lợi" }
    ];
    attachSuShell(container, {
      title: "1. Dòng thời gian lịch sử tương tác (1642 – 1917)",
      goal: "Gắn đúng các sự kiện trọng đại của Thế giới và Việt Nam vào mốc thời gian tương ứng.",
      steps: [
        "Bấm chọn một thẻ sự kiện ở hàng trên (hoặc kéo thả trực tiếp trên máy tính).",
        "Thả hoặc bấm vào ô mốc năm tương ứng ở dòng thời gian bên dưới.",
        "Bấm 'Kiểm tra dòng thời gian' để xem số mốc chính xác."
      ],
      expected: "Xếp đúng tối thiểu 5/5 mốc thời gian chuẩn xác theo trình tự lịch sử.",
      trustNote: "Mốc thời gian được đối chiếu theo sử liệu chuẩn SGK Lịch sử 8; năm 1789 trùng hợp diễn ra cả Cách mạng Pháp và Đại thắng Ngọc Hồi – Đống Đa.",
      question: {
        text: "Hai sự kiện vĩ đại nào cùng diễn ra vào năm 1789 ở Việt Nam và nước Pháp?",
        options: [
          "Đại thắng Ngọc Hồi – Đống Đa (Việt Nam) và Phá ngục Ba-xti (Pháp)",
          "Thành lập Triều Nguyễn và Công xã Pa-ri",
          "Khởi nghĩa Tây Sơn và Máy hơi nước Giêm Oát",
          "Tuyên ngôn Độc lập Mỹ và Cách mạng tháng Mười Nga"
        ],
        answer: 0,
        explain: "Đầu năm 1789 Quang Trung đại phá quân Thanh; tháng 7/1789 nhân dân Pa-ri phá ngục Ba-xti."
      },
      mount(stage) {
        let selectedId = null;
        let placed = {};
        const shuffled = items.slice().sort(() => Math.random() - 0.5);

        const draw = () => {
          stage.innerHTML = `
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.85rem;">
              ${shuffled.map((it) => {
                const used = Object.values(placed).includes(it.id);
                return `<button type="button" draggable="true" class="btn btn-sm ${selectedId === it.id ? "btn-su" : "btn-outline"} tl-card" data-id="${it.id}" ${used ? 'style="opacity:0.45;"' : ""}>🏷️ ${it.label}</button>`;
              }).join("")}
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:0.55rem;">
              ${items.map((slot) => {
                const pid = placed[slot.year];
                const pObj = items.find((x) => x.id === pid);
                return `
                  <div class="card tl-slot" data-year="${slot.year}" style="text-align:center;cursor:pointer;min-height:86px;border-style:dashed;">
                    <span class="badge badge-su">${slot.year}</span>
                    <div style="margin-top:0.4rem;font-size:0.85rem;">${pObj ? pObj.label : "<em>Bấm/thả sự kiện vào đây</em>"}</div>
                  </div>
                `;
              }).join("")}
            </div>
            <div style="margin-top:0.75rem;display:flex;gap:0.5rem;align-items:center;">
              <button type="button" class="btn btn-su btn-sm" id="tl-check">Kiểm tra dòng thời gian</button>
              <span id="tl-res" class="text-muted"></span>
            </div>
          `;

          stage.querySelectorAll(".tl-card").forEach((c) => {
            c.addEventListener("click", () => { selectedId = c.dataset.id; draw(); });
            c.addEventListener("dragstart", (e) => { selectedId = c.dataset.id; e.dataTransfer.setData("text/plain", c.dataset.id); });
          });
          stage.querySelectorAll(".tl-slot").forEach((s) => {
            s.addEventListener("dragover", (e) => e.preventDefault());
            s.addEventListener("drop", (e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain") || selectedId;
              if (id) { placed[s.dataset.year] = id; selectedId = null; draw(); }
            });
            s.addEventListener("click", () => {
              if (selectedId) { placed[s.dataset.year] = selectedId; selectedId = null; draw(); }
            });
          });
          stage.querySelector("#tl-check").addEventListener("click", () => {
            let ok = 0;
            items.forEach((it) => { if (placed[it.year] === it.id) ok++; });
            stage.querySelector("#tl-res").innerHTML = `<strong>Kết quả: ${ok}/${items.length} mốc chính xác!</strong>`;
          });
        };
        draw();
        return () => { selectedId = null; placed = {}; draw(); };
      }
    });
  }

  function renderMapSim(container) {
    const spots = {
      anh: { title: "🇬🇧 Luân Đôn (Nước Anh)", time: "1642–1688 & TK XVIII", chars: "Ô. Crôm-oen, Giêm Oát", detail: "Diễn ra Cách mạng tư sản Anh (1642–1688) lập chế độ Quân chủ lập hiến và khởi phát Cách mạng công nghiệp (máy hơi nước 1784)." },
      phap: { title: "🇫🇷 Pa-ri (Nước Pháp)", time: "1789 & 1871", chars: "Rô-be-spie, Công nhân Pa-ri", detail: "Ngày 14/7/1789 phá ngục Ba-xti mở đầu Cách mạng tư sản Pháp triệt để; năm 1871 thành lập Công xã Pa-ri (nhà nước vô sản đầu tiên)." },
      my: { title: "🇺🇸 13 Thuộc địa Bắc Mỹ", time: "1775–1783", chars: "G. Oa-sinh-tơn, T. Giép-phéc-xơn", detail: "Chiến tranh giành độc lập thoát khỏi thực dân Anh, ra đời Tuyên ngôn Độc lập (4/7/1776) và Hợp chúng quốc Hoa Kỳ." },
      hoian: { title: "🇻🇳 Hội An & Phú Xuân (Miền Trung)", time: "TK XVII–XIX", chars: "Chúa Nguyễn, Vua Gia Long, Minh Mạng", detail: "Hội An là thương cảng quốc tế phồn thịnh; Phú Xuân (Huế) là kinh đô triều Tây Sơn (Quang Trung) rồi triều Nguyễn (1802)." },
      thanglong: { title: "🇻🇳 Thăng Long – Ngọc Hồi – Đống Đa", time: "Tết Kỷ Dậu 1789", chars: "Hoàng đế Quang Trung (Nguyễn Huệ)", detail: "Cuộc hành quân thần tốc đại phá 29 vạn quân Thanh xâm lược, giải phóng kinh thành Thăng Long." },
      rachgam: { title: "🇻🇳 Rạch Gầm – Xoài Mút (Tiền Giang)", time: "Tháng 1/1785", chars: "Nguyễn Huệ & Nghĩa quân Tây Sơn", detail: "Trận thủy chiến mai phục trên sông Tiền tiêu diệt gọn 5 vạn quân Xiêm xâm lược Đàng Trong." }
    };
    attachSuShell(container, {
      title: "2. Bản đồ lịch sử tương tác (Thế giới & Việt Nam)",
      goal: "Xác định vị trí địa lí tương đối gắn với các sự kiện, nhân vật lịch sử trọng tâm lớp 8.",
      steps: [
        "Bấm vào từng điểm mốc trên bản đồ Thế giới & Việt Nam bên trái.",
        "Đọc thông tin Thời gian – Nhân vật – Diễn biến ở bảng bên phải."
      ],
      expected: "Liên kết được không gian địa lí (châu Âu, Bắc Mỹ, 3 miền Việt Nam) với sự kiện lịch sử tương ứng.",
      trustNote: "Sơ đồ bản đồ mang tính minh họa vị trí tương đối các trung tâm sự kiện, không thay thế bản đồ tỉ lệ chính xác.",
      question: {
        text: "Địa điểm nào là nơi diễn ra trận thủy chiến mai phục năm 1785 đánh tan 5 vạn quân Xiêm?",
        options: ["Rạch Gầm – Xoài Mút (sông Tiền, Nam Bộ)", "Ngục Ba-xti (Pa-ri)", "Kinh thành Huế", "Luân Đôn"],
        answer: 0,
        explain: "Tháng 1/1785, Nguyễn Huệ đánh tan quân Xiêm tại Rạch Gầm – Xoài Mút (Tiền Giang)."
      },
      mount(stage) {
        let cur = "thanglong";
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <svg viewBox="0 0 320 210" width="100%" height="200" style="cursor:pointer;">
                <rect x="0" y="0" width="320" height="210" rx="10" fill="#fef3c7"/>
                <rect x="12" y="25" width="75" height="60" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
                <text x="49" y="42" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#1e40af">Bắc Mỹ</text>
                <rect x="110" y="18" width="95" height="65" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
                <text x="157" y="34" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#991b1b">Tây Âu</text>
                <path d="M250 30 Q275 65 262 110 Q282 150 255 190 Q242 165 252 125 Q235 80 250 30 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
                <text x="292" y="110" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#166534">Việt Nam</text>

                <g class="su-pin" data-k="my"><circle cx="48" cy="62" r="9" fill="#2563eb"/><text x="48" y="65" text-anchor="middle" font-size="7.5" fill="#fff">Mỹ</text></g>
                <g class="su-pin" data-k="anh"><circle cx="132" cy="52" r="9" fill="#b45309"/><text x="132" y="55" text-anchor="middle" font-size="7.5" fill="#fff">Anh</text></g>
                <g class="su-pin" data-k="phap"><circle cx="176" cy="62" r="9" fill="#dc2626"/><text x="176" y="65" text-anchor="middle" font-size="7.5" fill="#fff">Pháp</text></g>
                <g class="su-pin" data-k="thanglong"><circle cx="255" cy="48" r="9" fill="#dc2626"/><text x="218" y="51" font-size="7.5" font-weight="bold" fill="#991b1b">Thăng Long</text></g>
                <g class="su-pin" data-k="hoian"><circle cx="264" cy="115" r="9" fill="#b45309"/><text x="218" y="118" font-size="7.5" font-weight="bold" fill="#92400e">Huế–Hội An</text></g>
                <g class="su-pin" data-k="rachgam"><circle cx="255" cy="172" r="9" fill="#15803d"/><text x="208" y="175" font-size="7.5" font-weight="bold" fill="#166534">Rạch Gầm</text></g>
              </svg>
            </div>
            <div class="card" id="su-map-box"></div>
          </div>
        `;
        const show = (k) => {
          cur = k;
          const s = spots[k];
          stage.querySelector("#su-map-box").innerHTML = `
            <span class="badge badge-su">${s.time}</span>
            <h4 style="margin:0.4rem 0;">${s.title}</h4>
            <p><strong>👤 Nhân vật tiêu biểu:</strong> ${s.chars}</p>
            <p style="margin-bottom:0;"><strong>📜 Diễn biến &amp; Ý nghĩa:</strong> ${s.detail}</p>
          `;
        };
        stage.querySelectorAll(".su-pin").forEach((p) => p.addEventListener("click", () => show(p.dataset.k)));
        show(cur);
        return () => show("thanglong");
      }
    });
  }

  function renderMindmapSim(container) {
    const topics = {
      phap: {
        title: "Cách mạng tư sản Pháp (1789)",
        branches: {
          nn: "Nguyên nhân: Mâu thuẫn gay gắt giữa Đẳng cấp thứ ba (tư sản, nông dân, bình dân) với chế độ phong kiến chuyên chế Lu-i XVI.",
          db: "Diễn biến: 14/7/1789 phá ngục Ba-xti → Tuyên ngôn Nhân quyền & Dân quyền → Đỉnh cao chuyên chính Gia-cô-banh (1793–1794).",
          kq: "Kết quả: Lật đổ chế độ quân chủ chuyên chế, chia ruộng đất cho nông dân, bảo vệ Tổ quốc trước liên minh phong kiến.",
          yn: "Ý nghĩa: Là cuộc cách mạng tư sản triệt để nhất thời cận đại, mở đường cho CNTB phát triển mạnh mẽ."
        }
      },
      tayson: {
        title: "Phong trào Tây Sơn (1771–1789)",
        branches: {
          nn: "Nguyên nhân: Chính quyền Trịnh – Nguyễn mục nát, sưu thuế nặng, đất nước bị chia cắt Đàng Ngoài – Đàng Trong hơn 200 năm.",
          db: "Diễn biến: 1771 khởi nghĩa ở Bình Định → Lật đổ họ Nguyễn, họ Trịnh → 1785 thắng Xiêm ở Rạch Gầm → 1789 đại phá quân Thanh.",
          kq: "Kết quả: Chấm dứt chia cắt, bước đầu thống nhất đất nước và giữ vững độc lập dân tộc.",
          yn: "Ý nghĩa: Khẳng định sức mạnh đoàn kết của nông dân – dân tộc và thiên tài quân sự Quang Trung."
        }
      }
    };
    attachSuShell(container, {
      title: "3. Sơ đồ tư duy tương tác (Nguyên nhân – Diễn biến – Kết quả – Ý nghĩa)",
      goal: "Hệ thống hóa sự kiện lịch sử theo 4 nhánh logic để ghi nhớ lâu và trả lời tự luận mạch lạc.",
      steps: [
        "Chọn chuyên đề (Cách mạng Pháp 1789 hoặc Phong trào Tây Sơn).",
        "Bấm lần lượt vào 4 nhánh: Nguyên nhân, Diễn biến, Kết quả, Ý nghĩa."
      ],
      expected: "Tóm tắt được trọn vẹn một sự kiện lớn chỉ qua 4 ý chính rõ ràng.",
      trustNote: "Sơ đồ tư duy tóm lược các ý cốt lõi; cần kết hợp đọc tư liệu gốc để hiểu sâu chi tiết.",
      question: {
        text: "Nguyên nhân sâu xa dẫn tới sự bùng nổ của Phong trào Tây Sơn (1771) là gì?",
        options: [
          "Sự mục nát của chính quyền phong kiến Đàng Trong – Đàng Ngoài và nỗi khổ cực của nông dân",
          "Do triều Nguyễn thực hiện bế quan tỏa cảng năm 1830",
          "Do Chiến tranh thế giới thứ nhất bùng nổ",
          "Do Giêm Oát phát minh máy hơi nước"
        ],
        answer: 0,
        explain: "Chính quyền họ Nguyễn suy đồi (Trương Phúc Loan lộng quyền), tô thuế nặng khiến nông dân nổi dậy."
      },
      mount(stage) {
        let topic = "tayson";
        let branch = "nn";
        const bLabels = [["nn", "1. Nguyên nhân"], ["db", "2. Diễn biến"], ["kq", "3. Kết quả"], ["yn", "4. Ý nghĩa"]];
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;margin-bottom:0.75rem;flex-wrap:wrap;">
            <button class="btn btn-sm btn-su mm-t" data-t="tayson">⚔️ Phong trào Tây Sơn</button>
            <button class="btn btn-sm btn-outline mm-t" data-t="phap">🇫🇷 Cách mạng Pháp 1789</button>
          </div>
          <div class="grid grid-4" style="margin-bottom:0.65rem;">
            ${bLabels.map(([k, lbl]) => `<button class="btn btn-sm ${k === branch ? "btn-su" : "btn-outline"} mm-b" data-b="${k}">${lbl}</button>`).join("")}
          </div>
          <div id="mm-out" class="callout ok"></div>
        `;
        const paint = () => {
          stage.querySelector("#mm-out").innerHTML = `<strong>${topics[topic].title}</strong><br>${topics[topic].branches[branch]}`;
        };
        stage.querySelectorAll(".mm-t").forEach((b) => b.addEventListener("click", () => {
          topic = b.dataset.t;
          stage.querySelectorAll(".mm-t").forEach((x) => x.className = x === b ? "btn btn-sm btn-su mm-t" : "btn btn-sm btn-outline mm-t");
          paint();
        }));
        stage.querySelectorAll(".mm-b").forEach((b) => b.addEventListener("click", () => {
          branch = b.dataset.b;
          stage.querySelectorAll(".mm-b").forEach((x) => x.className = x === b ? "btn btn-sm btn-su mm-b" : "btn btn-sm btn-outline mm-b");
          paint();
        }));
        paint();
        return () => { topic = "tayson"; branch = "nn"; paint(); };
      }
    });
  }

  function renderFiguresSim(container) {
    const figs = {
      quangtrung: { name: "Hoàng đế Quang Trung (Nguyễn Huệ, 1753–1792)", role: "Lãnh tụ kiệt xuất của phong trào Tây Sơn.", eval: "Thiên tài quân sự bất bại (Rạch Gầm – Xoài Mút, Ngọc Hồi – Đống Đa), có tầm nhìn văn hóa – giáo dục tiến bộ (Chiếu lập học, trọng dụng chữ Nôm).", proof: "Hành quân thần tốc 5 ngày Tết Kỷ Dậu 1789 đánh tan 29 vạn quân Thanh." },
      minhmang: { name: "Vua Minh Mạng (1791–1841)", role: "Hoàng đế thứ hai của triều Nguyễn.", eval: "Tích cực: cải cách hành chính chia 30 tỉnh và 1 phủ Thừa Thiên (1831–1832), củng cố thống nhất. Hạn chế: tiếp tục chính sách đóng cửa bảo thủ và cấm đạo.", proof: "Hệ thống đơn vị hành chính cấp tỉnh năm 1831–1832." },
      washington: { name: "Gioóc-giơ Oa-sinh-tơn (1732–1799)", role: "Tổng tư lệnh quân đội thuộc địa & Tổng thống đầu tiên của Mỹ.", eval: "Kiên trì tổ chức lực lượng từ đội quân non trẻ đánh bại đế quốc Anh, đặt nền móng nền dân chủ cộng hòa liên bang Hoa Kỳ.", proof: "Chiến thắng quyết định tại I-oóc-tao (1781) và Hiến pháp 1787." },
      lenin: { name: "V. I. Lê-nin (1870–1924)", role: "Lãnh tụ Cách mạng tháng Mười Nga 1917.", eval: "Lãnh đạo thành công cuộc cách mạng lập ra Nhà nước Xô viết đầu tiên, nêu cao quyền tự quyết của các dân tộc thuộc địa.", proof: "Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và thuộc địa (1920)." }
    };
    attachSuShell(container, {
      title: "4. Phân tích Nhân vật Lịch sử (Tiểu sử – Vai trò – Đánh giá)",
      goal: "Rèn luyện phương pháp đánh giá nhân vật khách quan, đặt trong bối cảnh thời đại kèm dẫn chứng.",
      steps: [
        "Chọn một nhân vật lịch sử trong danh sách.",
        "Đọc Vai trò, Đánh giá hai mặt (nếu có) và Dẫn chứng xác thực."
      ],
      expected: "Tránh đánh giá cảm tính một chiều; luôn gắn nhận xét với sự kiện và dẫn chứng cụ thể.",
      trustNote: "Đánh giá nhân vật lịch sử dựa trên công lao thúc đẩy tiến bộ xã hội hoặc bảo vệ độc lập dân tộc trong bối cảnh thời đó.",
      question: {
        text: "Dẫn chứng nào chứng minh tầm nhìn cải cách hành chính thống nhất của vua Minh Mạng?",
        options: [
          "Cuộc cải cách năm 1831–1832 chia cả nước thành 30 tỉnh và 1 phủ Thừa Thiên",
          "Cuộc hành quân đại phá quân Thanh năm 1789",
          "Kí Hiệp ước Pa-ri năm 1973",
          "Phát minh máy hơi nước năm 1784"
        ],
        answer: 0,
        explain: "Năm 1831–1832, vua Minh Mạng lập hệ thống 30 tỉnh trực thuộc triều đình trung ương."
      },
      mount(stage) {
        let key = "quangtrung";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            ${Object.entries(figs).map(([k, v]) => `<button class="btn btn-sm ${k === key ? "btn-su" : "btn-outline"} fig-btn" data-k="${k}">${v.name.split("(")[0]}</button>`).join("")}
          </div>
          <div class="card" id="fig-box" style="background:var(--surface-2);"></div>
        `;
        const show = (k) => {
          const f = figs[k];
          stage.querySelector("#fig-box").innerHTML = `
            <h4 style="margin-top:0;">👤 ${f.name}</h4>
            <p><strong>Vai trò:</strong> ${f.role}</p>
            <p><strong>Đánh giá khách quan:</strong> ${f.eval}</p>
            <p style="margin-bottom:0;"><strong>Dẫn chứng tiêu biểu:</strong> ${f.proof}</p>
          `;
        };
        stage.querySelectorAll(".fig-btn").forEach((b) => b.addEventListener("click", () => {
          stage.querySelectorAll(".fig-btn").forEach((x) => x.className = x === b ? "btn btn-sm btn-su fig-btn" : "btn btn-sm btn-outline fig-btn");
          show(b.dataset.k);
        }));
        show(key);
        return () => show("quangtrung");
      }
    });
  }

  function renderCompareSim(container) {
    const pairs = {
      rev: {
        title: "So sánh: Cách mạng Anh (1642) vs Cách mạng Pháp (1789)",
        h1: "CM tư sản Anh (1642–1688)",
        h2: "CM tư sản Pháp (1789–1794)",
        rows: [
          ["Nhiệm vụ", "Lật đổ phong kiến chuyên chế Sác-lơ I", "Lật đổ phong kiến chuyên chế Lu-i XVI"],
          ["Lãnh đạo", "Tư sản & Quý tộc mới (Crôm-oen)", "Tư sản (đỉnh cao Gia-cô-banh, Rô-be-spie)"],
          ["Thể chế sau CM", "Quân chủ lập hiến (1689)", "Cộng hòa tư sản (xóa bỏ chế độ vua)"],
          ["Mức độ triệt để", "Không triệt để (còn thỏa hiệp với quý tộc)", "Triệt để nhất (chia ruộng đất cho nông dân)"]
        ]
      },
      asia: {
        title: "So sánh: Triều Nguyễn (Việt Nam) vs Vương quốc Xiêm (TK XIX)",
        h1: "Triều Nguyễn (1802–1858)",
        h2: "Vương quốc Xiêm (từ 1868)",
        rows: [
          ["Chính sách đối nội", "Củng cố hành chính, trọng nông ức thương", "Cải cách toàn diện hành chính, quân đội, giáo dục"],
          ["Chính sách đối ngoại", "'Bế quan tỏa cảng', đóng cửa với phương Tây", "Mở cửa giao thương, ngoại giao mềm dẻo Anh – Pháp"],
          ["Kết quả cuối TK XIX", "Suy yếu và bị thực dân Pháp xâm lược (1858)", "Giữ được độc lập tương đối giữa vòng vây thực dân"]
        ]
      }
    };
    attachSuShell(container, {
      title: "5. Bảng so sánh hai sự kiện & hai giai đoạn lịch sử",
      goal: "Biết đối chiếu hai sự kiện theo bảng tiêu chí chuẩn để tìm điểm giống nhau và khác nhau bản chất.",
      steps: [
        "Chọn cặp so sánh (Cách mạng Anh vs Pháp, hoặc Triều Nguyễn vs Xiêm).",
        "Đọc từng hàng tiêu chí để rút ra điểm giống và điểm khác."
      ],
      expected: "Hiểu vì sao Cách mạng Pháp triệt để hơn Cách mạng Anh và vì sao Xiêm giữ được độc lập.",
      trustNote: "Bảng so sánh khái quát các tiêu chí trọng tâm phục vụ ôn tập thi hết môn lớp 8.",
      question: {
        text: "Điểm khác biệt lớn nhất về thể chế chính trị sau cách mạng giữa Anh (1689) và Pháp (thời kì Cộng hòa 1792–1794) là gì?",
        options: [
          "Anh lập chế độ Quân chủ lập hiến (giữ ngôi vua bị hạn chế quyền), Pháp lập chế độ Cộng hòa xóa bỏ ngôi vua",
          "Anh lập chế độ Cộng hòa, Pháp giữ ngôi vua chuyên chế",
          "Cả hai nước đều do công nhân cầm quyền",
          "Không có sự khác biệt nào"
        ],
        answer: 0,
        explain: "Cách mạng Anh thỏa hiệp giữ ngôi vua theo Quân chủ lập hiến; Cách mạng Pháp xóa bỏ chế độ quân chủ lập nền Cộng hòa."
      },
      mount(stage) {
        let k = "rev";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;margin-bottom:0.75rem;flex-wrap:wrap;">
            <button class="btn btn-sm btn-su cmp-btn" data-k="rev">⚖️ CM Anh vs CM Pháp</button>
            <button class="btn btn-sm btn-outline cmp-btn" data-k="asia">🌏 Triều Nguyễn vs Xiêm</button>
          </div>
          <div id="cmp-tbl"></div>
        `;
        const draw = () => {
          const p = pairs[k];
          stage.querySelector("#cmp-tbl").innerHTML = `
            <div class="card" style="overflow-x:auto;">
              <h4 style="margin-top:0;">${p.title}</h4>
              <table style="width:100%;border-collapse:collapse;">
                <thead><tr><th style="text-align:left;padding:0.45rem;border-bottom:2px solid var(--border);">Tiêu chí</th><th style="text-align:left;padding:0.45rem;border-bottom:2px solid var(--border);">${p.h1}</th><th style="text-align:left;padding:0.45rem;border-bottom:2px solid var(--border);">${p.h2}</th></tr></thead>
                <tbody>
                  ${p.rows.map((r) => `<tr><td style="padding:0.45rem;border-bottom:1px solid var(--border);"><strong>${r[0]}</strong></td><td style="padding:0.45rem;border-bottom:1px solid var(--border);">${r[1]}</td><td style="padding:0.45rem;border-bottom:1px solid var(--border);">${r[2]}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          `;
        };
        stage.querySelectorAll(".cmp-btn").forEach((b) => b.addEventListener("click", () => {
          k = b.dataset.k;
          stage.querySelectorAll(".cmp-btn").forEach((x) => x.className = x === b ? "btn btn-sm btn-su cmp-btn" : "btn btn-sm btn-outline cmp-btn");
          draw();
        }));
        draw();
        return () => { k = "rev"; draw(); };
      }
    });
  }

  function renderSourcesSim(container) {
    const cards = [
      { quote: "“Ngày 14/7/1789, quần chúng Pa-ri tấn công chiếm pháo đài Ba-xti.”", source: "Biên niên sử Cách mạng Pháp", kind: "fact", explain: "Đây là Sự thật lịch sử: có ngày tháng, địa điểm, hành động cụ thể được nhiều nguồn xác nhận." },
      { quote: "“Vua Quang Trung là vị tướng xuất sắc và quả cảm nhất mà lịch sử từng có.”", source: "Bài bình luận cá nhân", kind: "opinion", explain: "Đây là Quan điểm/Nhận xét: dùng từ đánh giá tuyệt đối ('xuất sắc nhất'), phụ thuộc góc nhìn người viết." },
      { quote: "“Năm 1831–1832, triều Nguyễn chia cả nước thành 30 tỉnh và 1 phủ Thừa Thiên.”", source: "Đại Nam thực lục (Mộc bản triều Nguyễn)", kind: "fact", explain: "Đây là Sự thật lịch sử: ghi chép trong văn kiện chính sử triều Nguyễn." },
      { quote: "“Chính sách đóng cửa của triều Nguyễn thật đáng chê trách hơn mọi triều đại khác.”", source: "Bài viết blog không rõ tác giả", kind: "opinion", explain: "Đây là Quan điểm chủ quan: thể hiện thái độ phán xét, cần đọc nguồn hàn lâm có dẫn chứng." }
    ];
    attachSuShell(container, {
      title: "6. Phòng tư liệu lịch sử – Phân biệt Sự thật & Quan điểm",
      goal: "Đọc hiểu tư liệu gốc, kiểm tra nguồn và tách bạch sự kiện khách quan khỏi nhận định chủ quan.",
      steps: [
        "Đọc từng thẻ tư liệu và nguồn trích dẫn đi kèm.",
        "Bấm chọn phân loại 'Sự thật lịch sử' hoặc 'Quan điểm / Đánh giá' để kiểm tra."
      ],
      expected: "Phân biệt chính xác 4/4 thẻ tư liệu và hiểu cách kiểm chứng nguồn.",
      trustNote: "Tư liệu sơ cấp (văn kiện, mộc bản, hiệp ước) có giá trị xác thực cao hơn bài viết truyền miệng không rõ nguồn.",
      question: {
        text: "Dấu hiệu nào giúp nhận biết một câu nói trong tài liệu là 'quan điểm cá nhân' chứ không phải 'sự thật lịch sử'?",
        options: [
          "Thường chứa các từ đánh giá cảm tính như 'tuyệt vời nhất', 'tệ nhất', 'đáng trách'",
          "Có ghi rõ ngày tháng năm và tên văn bản gốc",
          "Ghi số liệu diện tích và số tỉnh thành",
          "Được khắc trên mộc bản triều đình"
        ],
        answer: 0,
        explain: "Các tính từ đánh giá cảm tính hoặc so sánh tuyệt đối phản ánh quan điểm chủ quan của người viết."
      },
      mount(stage) {
        let idx = 0;
        stage.innerHTML = `
          <div class="card" style="background:var(--surface-2);">
            <div class="flex-between"><span class="badge badge-su" id="src-num">Tư liệu 1/4</span><span class="text-muted" id="src-meta"></span></div>
            <blockquote id="src-quote" style="font-size:1.05rem;font-weight:600;margin:0.75rem 0;"></blockquote>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline src-pick" data-k="fact">📌 Sự thật lịch sử</button>
              <button class="btn btn-sm btn-outline src-pick" data-k="opinion">💬 Quan điểm / Đánh giá</button>
              <button class="btn btn-sm btn-su" id="src-next">Tư liệu tiếp ▶</button>
            </div>
            <div id="src-fb" style="margin-top:0.65rem;"></div>
          </div>
        `;
        const show = () => {
          const c = cards[idx];
          stage.querySelector("#src-num").textContent = `Tư liệu ${idx + 1}/${cards.length}`;
          stage.querySelector("#src-meta").textContent = "Nguồn: " + c.source;
          stage.querySelector("#src-quote").textContent = c.quote;
          stage.querySelector("#src-fb").innerHTML = "";
        };
        stage.querySelectorAll(".src-pick").forEach((b) => b.addEventListener("click", () => {
          const c = cards[idx];
          const ok = b.dataset.k === c.kind;
          stage.querySelector("#src-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Chính xác!" : "Chưa đúng."}</strong> ${c.explain}</div>`;
        }));
        stage.querySelector("#src-next").addEventListener("click", () => { idx = (idx + 1) % cards.length; show(); });
        show();
        return () => { idx = 0; show(); };
      }
    });
  }

  function renderDecisionSim(container) {
    attachSuShell(container, {
      title: "7. Mô phỏng Ra quyết định Lịch sử",
      goal: "Đặt mình vào bối cảnh lịch sử để hiểu lí do và hệ quả của những quyết định chiến lược.",
      steps: [
        "Đọc tình huống lịch sử (Chiến dịch mùa Xuân 1789 hoặc Đối sách canh tân thế kỉ XIX).",
        "Chọn 1 trong 2 phương án hành động và phân tích hệ quả."
      ],
      expected: "Hiểu mối quan hệ nhân – quả trong các quyết định lịch sử trọng đại.",
      trustNote: "Tình huống giả định dựa trên sự kiện có thật để rèn tư duy phân tích, không nhằm thay đổi sự thật lịch sử.",
      question: {
        text: "Trong chiến dịch Tết Kỷ Dậu 1789, quyết định táo bạo nào của Quang Trung đã làm quân Thanh hoàn toàn bất ngờ?",
        options: [
          "Tổ chức hành quân thần tốc và tấn công ngay trong dịp Tết Nguyên đán",
          "Chờ đến mùa thu năm sau mới xuất quân",
          "Cắt đất Bắc Bộ cho quân Thanh",
          "Giải tán toàn bộ quân đội"
        ],
        answer: 0,
        explain: "Tướng Thanh Tôn Sĩ Nghị chủ quan ăn Tết, không ngờ quân Tây Sơn hành quân thần tốc đánh úp ngay mùng 5 Tết."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="grid grid-2">
            <div class="card">
              <h4 style="margin-top:0;">⚔️ Tình huống A: Cuối năm 1788 (29 vạn quân Thanh chiếm Thăng Long)</h4>
              <p class="text-muted">Quân Thanh đông gấp nhiều lần đang đóng ở Thăng Long. Bạn chọn phương án nào?</p>
              <button class="btn btn-sm btn-su dec-btn" data-res="a1">1. Hành quân thần tốc, đánh bất ngờ dịp Tết Kỷ Dậu</button>
              <button class="btn btn-sm btn-outline dec-btn" data-res="a2" style="margin-top:0.4rem;">2. Cố thủ ở Phú Xuân chờ nhiều năm sau</button>
            </div>
            <div class="card">
              <h4 style="margin-top:0;">🌏 Tình huống B: Giữa thế kỉ XIX (Phương Tây mở rộng sang châu Á)</h4>
              <p class="text-muted">Các nước phương Tây mang tàu chiến và yêu cầu thông thương. Bạn chọn đối sách nào?</p>
              <button class="btn btn-sm btn-su dec-btn" data-res="b1">1. Chủ động cải cách nội lực, học KHKT &amp; ngoại giao mở</button>
              <button class="btn btn-sm btn-outline dec-btn" data-res="b2" style="margin-top:0.4rem;">2. 'Bế quan tỏa cảng' đóng cửa tuyệt đối</button>
            </div>
          </div>
          <div id="dec-out" class="callout info" style="margin-top:0.75rem;">Hãy chọn một phương án ở trên để xem hệ quả lịch sử.</div>
        `;
        const outcomes = {
          a1: "Lựa chọn lịch sử của Quang Trung! Chỉ trong 5 ngày Tết Kỷ Dậu (1789), quân Tây Sơn đại phá 29 vạn quân Thanh, giải phóng Thăng Long.",
          a2: "Hệ quả giả định: Nếu trì hoãn quá lâu, quân Thanh sẽ củng cố xong phòng tuyến và mở rộng tiến công vào Nam.",
          b1: "Tương tự con đường của Xiêm (Ra-ma V) hoặc Nhật Bản: nâng cao nội lực, hiện đại hóa quân đội – kinh tế để bảo vệ chủ quyền.",
          b2: "Lựa chọn thực tế của triều Nguyễn: làm đất nước tụt hậu về khoa học kĩ thuật, cô lập ngoại giao và yếu thế khi Pháp nổ súng năm 1858."
        };
        stage.querySelectorAll(".dec-btn").forEach((b) => b.addEventListener("click", () => {
          stage.querySelector("#dec-out").innerHTML = `<strong>Hệ quả phân tích:</strong> ${outcomes[b.dataset.res]}`;
        }));
        return () => { stage.querySelector("#dec-out").textContent = "Hãy chọn một phương án ở trên để xem hệ quả lịch sử."; };
      }
    });
  }

  function renderMuseumSim(container) {
    const items = [
      { icon: "🚂", name: "Máy hơi nước Giêm Oát (1784)", era: "Cách mạng công nghiệp (Anh)", desc: "Biến nhiệt năng từ than đá thành cơ năng, giải phóng sức lao động tay chân và tạo ra tàu hỏa, tàu thủy." },
      { icon: "🥁", name: "Trống trận Tây Sơn (TK XVIII)", era: "Phong trào Tây Sơn (Việt Nam)", desc: "Biểu tượng hào khí 'áo vải cờ đào' và nhịp hành quân thần tốc của nghĩa quân Tây Sơn từ Bình Định ra Thăng Long." },
      { icon: "🪵", name: "Mộc bản triều Nguyễn (TK XIX)", era: "Triều Nguyễn (Di sản UNESCO)", desc: "Các tấm gỗ khắc ngược chữ Hán để in sách quốc sử (Đại Nam thực lục) và luật pháp, là tư liệu gốc vô giá." },
      { icon: "📖", name: "Từ điển Việt – Bồ – La (1651)", era: "Văn hóa Việt Nam TK XVII", desc: "Công trình in ấn chữ Quốc ngữ đầu tiên bằng mẫu tự La-tinh, đánh dấu bước ngoặt phát triển chữ viết tiếng Việt." }
    ];
    attachSuShell(container, {
      title: "8. Bảo tàng ảo Lịch sử Lớp 8",
      goal: "Tham quan các hiện vật và di sản tiêu biểu của lịch sử thế giới và Việt Nam thế kỉ XVII–XIX.",
      steps: [
        "Bấm vào từng hiện vật trong phòng trưng bày bảo tàng.",
        "Đọc niên đại, xuất xứ và giá trị lịch sử của hiện vật đó."
      ],
      expected: "Hiểu mỗi hiện vật là một 'nhân chứng vật chất' giúp khôi phục lại bức tranh quá khứ.",
      trustNote: "Hiện vật bảo tàng là tư liệu vật chất trực tiếp, cần kết hợp với văn bản lịch sử để hiểu trọn vẹn bối cảnh.",
      question: {
        text: "Di sản tư liệu nào của triều Nguyễn đã được UNESCO ghi danh, gồm các bản gỗ khắc chữ để in quốc sử?",
        options: ["Mộc bản triều Nguyễn", "Máy hơi nước Giêm Oát", "Ngục Ba-xti", "Bản giao hưởng số 9"],
        answer: 0,
        explain: "Mộc bản triều Nguyễn là di sản tư liệu thế giới đầu tiên của Việt Nam được UNESCO công nhận (2009)."
      },
      mount(stage) {
        let idx = 0;
        stage.innerHTML = `
          <div class="grid grid-4" style="margin-bottom:0.75rem;">
            ${items.map((it, i) => `
              <div class="card mus-card" data-i="${i}" style="text-align:center;cursor:pointer;">
                <div style="font-size:2.2rem;">${it.icon}</div>
                <strong style="font-size:0.9rem;">${it.name}</strong>
              </div>
            `).join("")}
          </div>
          <div id="mus-detail" class="callout info"></div>
        `;
        const show = (i) => {
          idx = i;
          const it = items[i];
          stage.querySelectorAll(".mus-card").forEach((c, ci) => {
            c.style.borderColor = ci === i ? "#b45309" : "var(--border)";
            c.style.background = ci === i ? "rgba(180,83,9,0.12)" : "";
          });
          stage.querySelector("#mus-detail").innerHTML = `<strong>${it.icon} ${it.name}</strong> (${it.era})<br>${it.desc}`;
        };
        stage.querySelectorAll(".mus-card").forEach((c) => c.addEventListener("click", () => show(Number(c.dataset.i))));
        show(idx);
        return () => show(0);
      }
    });
  }

  window.Su8Sims = {
    render(simKey, container) {
      const map = {
        timeline: renderTimelineSim,
        map: renderMapSim,
        mindmap: renderMindmapSim,
        figures: renderFiguresSim,
        compare: renderCompareSim,
        sources: renderSourcesSim,
        decision: renderDecisionSim,
        museum: renderMuseumSim
      };
      (map[simKey] || renderTimelineSim)(container);
    }
  };
})();
