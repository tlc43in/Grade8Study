(function () {
  function attachDiaShell(root, cfg) {
    let guided = true;
    root.innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.6rem;">
          <div>
            <h3 style="margin:0;">${cfg.title}</h3>
            <p class="text-muted" style="margin:0.25rem 0 0;"><strong>Mục tiêu:</strong> ${cfg.goal}</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-dia" id="dsim-mode-btn">🧭 Chế độ: Có hướng dẫn</button>
            <button type="button" class="btn btn-sm btn-outline" id="dsim-reset-btn">↺ Đặt lại</button>
          </div>
        </div>
        <div id="dsim-guide-box" class="callout info" style="margin-top:0.75rem;">
          <strong>Hướng dẫn từng bước:</strong>
          <ol style="margin:0.35rem 0 0.35rem 1.2rem;">${cfg.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
          <div><strong>Kết quả cần đạt:</strong> ${cfg.expected}</div>
        </div>
        <div class="callout warn" style="margin-top:0.55rem;">
          <strong>📌 Nguồn số liệu &amp; tính tương đối:</strong> ${cfg.sourceNote}
        </div>
        <div id="dsim-stage" style="margin-top:0.85rem;"></div>
        <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
          <strong>🔎 Câu hỏi quan sát &amp; suy luận:</strong>
          <p style="margin:0.35rem 0 0.5rem;">${cfg.question.text}</p>
          <div class="grid grid-2">
            ${cfg.question.options.map((o, i) => `<button type="button" class="btn btn-outline btn-sm dsim-q-opt" data-idx="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
          </div>
          <div id="dsim-q-fb" style="margin-top:0.5rem;"></div>
        </div>
      </div>
    `;

    const guideBox = root.querySelector("#dsim-guide-box");
    const modeBtn = root.querySelector("#dsim-mode-btn");
    modeBtn.addEventListener("click", () => {
      guided = !guided;
      guideBox.style.display = guided ? "block" : "none";
      modeBtn.textContent = guided ? "🧭 Chế độ: Có hướng dẫn" : "🧪 Chế độ: Thử nghiệm tự do";
    });

    const stage = root.querySelector("#dsim-stage");
    let resetFn = cfg.mount(stage);

    root.querySelector("#dsim-reset-btn").addEventListener("click", () => {
      if (typeof resetFn === "function") resetFn();
      else resetFn = cfg.mount(stage);
      window.Math8Utils.showToast("Đã đặt lại mô phỏng.");
    });

    root.querySelectorAll(".dsim-q-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fb = root.querySelector("#dsim-q-fb");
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

  function renderVietnamMap(container) {
    const regions = {
      tdmn: { name: "Trung du & Miền núi Bắc Bộ", terrain: "Đồi núi cao Tây Bắc (Hoàng Liên Sơn, Phan-xi-păng 3.147,3m) và 4 cánh cung Đông Bắc.", climate: "Nhiệt đới ẩm gió mùa có mùa đông lạnh nhất cả nước; vùng núi cao mát mẻ.", river: "Sông Hồng, sông Đà, sông Lô — trữ năng thủy điện lớn nhất (Sơn La, Hòa Bình).", econ: "Thủy điện, khai khoáng, trồng chè, cây ăn quả ôn đới và du lịch Sa Pa, Hạ Long." },
      dbsh: { name: "Đồng bằng sông Hồng", terrain: "Đồng bằng châu thổ rộng ~15.000 km², có hệ thống đê ngăn lũ lâu đời.", climate: "4 mùa rõ rệt (xuân, hạ, thu, đông lạnh ẩm cuối mùa).", river: "Hạ lưu sông Hồng và sông Thái Bình giàu phù sa.", econ: "Trung tâm chính trị – kinh tế phía Bắc (Hà Nội, Hải Phòng), mật độ dân số cao nhất (>1.000 người/km²)." },
      mt: { name: "Bắc Trung Bộ & Duyên hải miền Trung", terrain: "Hẹp ngang (<50 km ở Quảng Bình), núi Trường Sơn sát biển, nhiều vũng vịnh sâu.", climate: "Mùa mưa lệch về thu – đông (tháng 9–12), đầu hạ có gió Tây khô nóng.", river: "Sông ngắn, dốc (sông Mã, sông Cả, sông Thu Bồn, sông Đà Rằng).", econ: "Cảng biển nước sâu (Đà Nẵng, Cam Ranh), du lịch biển đảo, thủy sản; gắn với Hoàng Sa & Trường Sa." },
      tn: { name: "Tây Nguyên", terrain: "Các cao nguyên xếp tầng đất đỏ bazan màu mỡ (Kon Tum, Pleiku, Đắk Lắk, Lâm Viên).", climate: "Cận xích đạo cao nguyên, chia 2 mùa mưa – khô; Đà Lạt mát quanh năm.", river: "Thượng nguồn sông Sê San, Srêpốk, Đồng Nai.", econ: "Vùng chuyên canh cà phê, hồ tiêu, cao su lớn nhất nước; thủy điện và lâm nghiệp." },
      dnb: { name: "Đông Nam Bộ", terrain: "Địa hình bán bình nguyên thoải, đất xám phù sa cổ và đất bazan.", climate: "Cận xích đạo nóng quanh năm, 2 mùa mưa – khô rõ rệt.", river: "Hệ thống sông Đồng Nai – Sài Gòn, hồ Dầu Tiếng, hồ Trị An.", econ: "Đầu tàu công nghiệp – dịch vụ – cảng biển (TP.HCM, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu)." },
      dbscl: { name: "Đồng bằng sông Cửu Long", terrain: "Đồng bằng châu thổ rộng nhất (~40.000 km²), thấp phẳng, nhiều kênh rạch.", climate: "Cận xích đạo nóng ẩm, ít bão hơn miền Trung nhưng chịu xâm nhập mặn mùa khô.", river: "Hạ lưu sông Mê Kông (Tiền Giang, Hậu Giang – 9 cửa sông).", econ: "Vựa lúa gạo (>50% sản lượng cả nước), trái cây và nuôi trồng thủy sản số 1." },
      islands: { name: "Biển Đông, Hoàng Sa & Trường Sa", terrain: "Vùng biển rộng ~1 triệu km² với 3.260 km đường bờ biển và hai quần đảo xa bờ.", climate: "Nhiệt đới ẩm gió mùa hải dương, có bão nhiệt đới từ tháng 6–11.", river: "Tiếp nhận nước và phù sa từ các hệ thống sông đổ ra biển.", econ: "Giao thông hàng hải quốc tế, ngư trường cá tôm, dầu khí thềm lục địa và du lịch biển." }
    };

    attachDiaShell(container, {
      title: "1. Bản đồ tương tác Việt Nam (6 Vùng & Biển Đảo)",
      goal: "Đọc bản đồ tương đối, xác định vị trí và đặc điểm tự nhiên – kinh tế từng vùng của Việt Nam.",
      steps: [
        "Bấm vào từng vùng hoặc quần đảo trên bản đồ chữ S bên trái.",
        "Đọc thông tin Địa hình – Khí hậu – Sông ngòi – Kinh tế ở bảng bên phải.",
        "So sánh sự khác nhau giữa miền núi (Tây Bắc, Tây Nguyên) và đồng bằng (ĐBSH, ĐBSCL)."
      ],
      expected: "Xác định đúng vị trí 6 vùng kinh tế, Hoàng Sa, Trường Sa và mối liên hệ tự nhiên – kinh tế mỗi vùng.",
      sourceNote: "Bản đồ SVG mô phỏng vị trí tương đối phục vụ học tập Địa lý 8 (số liệu tổng hợp SGK & Tổng cục Thống kê).",
      question: {
        text: "Vùng nào trên bản đồ có diện tích đất đỏ bazan rộng lớn, dẫn đầu cả nước về sản xuất cà phê và hồ tiêu?",
        options: ["Tây Nguyên", "Đồng bằng sông Hồng", "Đồng bằng sông Cửu Long", "Bắc Trung Bộ"],
        answer: 0,
        explain: "Tây Nguyên gồm các cao nguyên đất đỏ bazan màu mỡ rất thích hợp trồng cà phê, hồ tiêu."
      },
      mount(stage) {
        let current = "tdmn";
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="card" style="text-align:center;background:var(--surface-2);">
              <svg viewBox="0 0 260 360" width="245" height="340" style="max-width:100%;cursor:pointer;">
                <rect x="0" y="0" width="260" height="360" rx="12" fill="#e0f2fe"/>
                <g class="dia-reg" data-r="tdmn"><path d="M55 20 L135 25 L145 72 L75 78 L42 50 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.8"/><text x="92" y="52" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">TDMN Bắc Bộ</text></g>
                <g class="dia-reg" data-r="dbsh"><path d="M98 76 L146 72 L142 102 L102 100 Z" fill="#22c55e" stroke="#166534" stroke-width="1.8"/><text x="122" y="90" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">ĐBSH</text></g>
                <g class="dia-reg" data-r="mt"><path d="M95 102 L135 104 L168 185 L162 248 L138 242 L130 175 L98 135 Z" fill="#fb923c" stroke="#9a3412" stroke-width="1.8"/><text x="138" y="170" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">Miền Trung</text></g>
                <g class="dia-reg" data-r="tn"><path d="M115 185 L142 185 L142 246 L114 242 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/><text x="128" y="218" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">T.Nguyên</text></g>
                <g class="dia-reg" data-r="dnb"><path d="M108 246 L146 250 L136 284 L104 278 Z" fill="#6366f1" stroke="#3730a3" stroke-width="1.8"/><text x="124" y="268" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">ĐNB</text></g>
                <g class="dia-reg" data-r="dbscl"><path d="M72 280 L124 282 L108 332 L78 320 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.8"/><text x="96" y="308" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#fff">ĐBSCL</text></g>
                <g class="dia-reg" data-r="islands">
                  <circle cx="212" cy="175" r="14" fill="#0284c7" stroke="#075985" stroke-width="1.5"/>
                  <text x="212" y="178" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#fff">H.Sa</text>
                  <circle cx="215" cy="272" r="15" fill="#0284c7" stroke="#075985" stroke-width="1.5"/>
                  <text x="215" y="275" text-anchor="middle" font-size="7.5" font-weight="bold" fill="#fff">T.Sa</text>
                  <text x="208" y="130" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">BIỂN ĐÔNG</text>
                </g>
              </svg>
            </div>
            <div class="card" id="dia-reg-detail"></div>
          </div>
        `;
        const box = stage.querySelector("#dia-reg-detail");
        const pick = (k) => {
          current = k;
          const r = regions[k];
          box.innerHTML = `
            <span class="badge badge-dia">Vùng địa lí Việt Nam</span>
            <h4 style="margin:0.45rem 0 0.35rem;">${r.name}</h4>
            <p><strong>⛰️ Địa hình:</strong> ${r.terrain}</p>
            <p><strong>🌦️ Khí hậu:</strong> ${r.climate}</p>
            <p><strong>💧 Sông ngòi:</strong> ${r.river}</p>
            <p style="margin-bottom:0;"><strong>🏭 Kinh tế tiêu biểu:</strong> ${r.econ}</p>
          `;
          stage.querySelectorAll(".dia-reg").forEach((g) => {
            g.style.opacity = g.dataset.r === k ? "1" : "0.78";
          });
        };
        stage.querySelectorAll(".dia-reg").forEach((g) => g.addEventListener("click", () => pick(g.dataset.r)));
        pick(current);
        return () => pick("tdmn");
      }
    });
  }

  function renderClimateSim(container) {
    attachDiaShell(container, {
      title: "2. Mô phỏng Khí hậu – Gió mùa & Đai cao",
      goal: "Quan sát sự phân hóa nhiệt độ (°C) và lượng mưa (mm) theo miền Bắc/Trung/Nam, mùa gió và độ cao địa hình.",
      steps: [
        "Chọn khu vực (Miền Bắc, Miền Trung, Miền Nam) và mùa gió (Đông Bắc hay Tây Nam).",
        "Kéo thanh độ cao địa hình từ 0 m (đồng bằng) lên 2.000 m (núi cao như Sa Pa, Đà Lạt).",
        "Quan sát nhiệt độ thay đổi theo quy luật cứ lên 100 m giảm 0,6°C."
      ],
      expected: "Hiểu rõ 3 yếu tố chi phối khí hậu Việt Nam: vĩ độ (Bắc–Nam), gió mùa và độ cao địa hình.",
      sourceNote: "Số liệu mô phỏng dựa trên quy luật giảm nhiệt độ theo độ cao ($0{,}6^\\circ\\text{C}/100\\text{ m}$) và đặc trưng khí hậu 3 miền.",
      question: {
        text: "Vì sao thành phố Đà Lạt (độ cao ~1.500 m) ở phía Nam nhưng lại có khí hậu mát mẻ quanh năm?",
        options: [
          "Do nằm ở độ cao lớn, cứ lên cao 100 m nhiệt độ giảm khoảng 0,6°C",
          "Do nằm sát cực Bắc",
          "Do có gió mùa Đông Bắc thổi quanh năm",
          "Do nằm giữa sa mạc"
        ],
        answer: 0,
        explain: "Ở độ cao 1.500 m, nhiệt độ giảm khoảng $9^\\circ\\text{C}$ so với vùng đồng bằng chân núi, tạo khí hậu ôn đới núi cao mát mẻ."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:start;">
            <div class="card">
              <label>Khu vực:
                <select id="cl-reg"><option value="bac">Miền Bắc (Hà Nội – Tây Bắc)</option><option value="trung">Miền Trung (Huế – Đà Nẵng)</option><option value="nam">Miền Nam (TP.HCM – Tây Nguyên)</option></select>
              </label>
              <label style="display:block;margin-top:0.6rem;">Mùa gió:
                <select id="cl-wind"><option value="db">Gió mùa Đông Bắc (Tháng 11–4)</option><option value="tn">Gió mùa Tây Nam (Tháng 5–10)</option></select>
              </label>
              <label style="display:block;margin-top:0.6rem;">Độ cao địa hình: <strong id="cl-alt-val">0 m</strong></label>
              <input type="range" id="cl-alt" min="0" max="2000" step="100" value="0" style="width:100%;" />
            </div>
            <div class="card" id="cl-out" style="background:var(--surface-2);"></div>
          </div>
        `;
        const regEl = stage.querySelector("#cl-reg");
        const windEl = stage.querySelector("#cl-wind");
        const altEl = stage.querySelector("#cl-alt");
        const out = stage.querySelector("#cl-out");

        const update = () => {
          const r = regEl.value;
          const w = windEl.value;
          const alt = Number(altEl.value);
          stage.querySelector("#cl-alt-val").textContent = alt + " m";
          const baseTemp = r === "bac" ? (w === "db" ? 17 : 29) : r === "trung" ? (w === "db" ? 21 : 30) : (w === "db" ? 26 : 28);
          const temp = (baseTemp - (alt / 100) * 0.6).toFixed(1);
          const rain = w === "tn" ? (r === "nam" ? "Mưa rất nhiều (250–320 mm/tháng)" : "Mưa lớn; đầu hạ Trung Bộ có gió phơn khô nóng") : (r === "bac" ? "Lạnh khô đầu mùa, mưa phùn cuối mùa (25–50 mm/tháng)" : r === "trung" ? "Thu – đông mưa lớn do đón gió biển" : "Mùa khô ít mưa (<40 mm/tháng)");
          out.innerHTML = `
            <h4 style="margin-top:0;">🌡️ Nhiệt độ ước tính: <span style="color:#dc2626;">${temp}°C</span></h4>
            <p><strong>🌧️ Lượng mưa &amp; thời tiết:</strong> ${rain}</p>
            <p class="text-muted" style="margin-bottom:0;">Đai khí hậu hiện tại: <strong>${alt < 600 ? "Đai nhiệt đới gió mùa" : alt < 1600 ? "Đai cận nhiệt đới gió mùa trên núi" : "Đai ôn đới gió mùa trên núi cao"}</strong>.</p>
          `;
        };
        regEl.addEventListener("change", update);
        windEl.addEventListener("change", update);
        altEl.addEventListener("input", update);
        update();
        return () => { regEl.value = "bac"; windEl.value = "db"; altEl.value = 0; update(); };
      }
    });
  }

  function renderRiverSim(container) {
    attachDiaShell(container, {
      title: "3. Mô phỏng Dòng chảy Sông ngòi & Chế độ nước",
      goal: "So sánh chế độ nước mùa lũ – mùa cạn và tốc độ dòng chảy của 3 hệ thống sông lớn (Sông Hồng, Sông miền Trung, Sông Cửu Long).",
      steps: [
        "Chọn hệ thống sông cần quan sát.",
        "Chuyển đổi giữa Mùa lũ và Mùa cạn.",
        "Quan sát mực nước trên mặt cắt lòng sông và tỉ trọng lượng nước."
      ],
      expected: "Hiểu mối liên hệ giữa địa hình + chế độ mưa với tốc độ lên/rút lũ ở từng miền.",
      sourceNote: "Mô hình định tính theo đặc trưng thủy văn 3 miền Bắc – Trung – Nam trong chương trình Địa lý 8.",
      question: {
        text: "Vì sao lũ trên sông Cửu Long lên chậm và rút chậm hơn so với sông Hồng và sông miền Trung?",
        options: [
          "Do đồng bằng rộng thấp, nhiều kênh rạch và có Biển Hồ (Campuchia) điều tiết nước",
          "Do sông Cửu Long không có nước mưa",
          "Do sông Cửu Long chỉ dài 10 km",
          "Do có đê cao 20m dọc hai bên bờ"
        ],
        answer: 0,
        explain: "Biển Hồ (Tôn-lê-xáp) đóng vai trò túi chứa khổng lồ giúp điều hòa dòng chảy hạ lưu sông Cửu Long."
      },
      mount(stage) {
        let river = "hong";
        let season = "lu";
        const data = {
          hong: { name: "Sông Hồng (Bắc Bộ)", lu: "Tháng 6–10 (chiếm ~75% lượng nước). Lũ lên nhanh, rút nhanh do lưu vực hình nan quạt; cần hệ thống đê và hồ Hòa Bình cắt lũ.", can: "Tháng 11–5. Mực nước hạ thấp, lộ bãi bồi phù sa màu mỡ." },
          trung: { name: "Sông miền Trung (Thu Bồn / Đà Rằng)", lu: "Tháng 9–12 (lệch thu – đông). Sông ngắn, dốc nên lũ quét lên cực nhanh khi có bão.", can: "Tháng 1–8. Mùa khô cạn kiệt nhanh, nguy cơ thiếu nước tưới." },
          cuulong: { name: "Sông Cửu Long (Nam Bộ)", lu: "Tháng 7–11 (mùa nước nổi). Lũ lên chậm, rút chậm nhờ Biển Hồ điều tiết; mang phù sa và nguồn lợi thủy sản.", can: "Tháng 12–6. Lưu lượng giảm, nước biển dễ xâm nhập mặn vùng cửa sông." }
        };
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button class="btn btn-sm btn-dia rv-pick" data-r="hong">Sông Hồng</button>
            <button class="btn btn-sm btn-outline rv-pick" data-r="trung">Sông miền Trung</button>
            <button class="btn btn-sm btn-outline rv-pick" data-r="cuulong">Sông Cửu Long</button>
            <button class="btn btn-sm btn-primary" id="rv-season-btn">🌊 Đang xem: Mùa lũ</button>
          </div>
          <div class="card" style="background:var(--surface-2);">
            <svg id="rv-svg" viewBox="0 0 360 110" width="100%" height="105"></svg>
            <div id="rv-info" class="callout info" style="margin-top:0.5rem;"></div>
          </div>
        `;
        const paint = () => {
          const levelY = season === "lu" ? 32 : 74;
          const color = season === "lu" ? "#0284c7" : "#38bdf8";
          stage.querySelector("#rv-svg").innerHTML = `
            <polygon points="0,20 75,92 285,92 360,20 360,110 0,110" fill="#d97706" opacity="0.3"/>
            <rect x="35" y="${levelY}" width="290" height="${95 - levelY}" rx="6" fill="${color}" opacity="0.78"/>
            <text x="180" y="${levelY + 18}" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">${season === "lu" ? "MỰC NƯỚC MÙA LŨ (70–80% lượng nước năm)" : "MỰC NƯỚC MÙA CẠN (20–30% lượng nước năm)"}</text>
          `;
          stage.querySelector("#rv-info").innerHTML = `<strong>${data[river].name}:</strong> ${data[river][season]}`;
          stage.querySelector("#rv-season-btn").textContent = season === "lu" ? "🌊 Đang xem: Mùa lũ (Bấm đổi)" : "☀️ Đang xem: Mùa cạn (Bấm đổi)";
        };
        stage.querySelectorAll(".rv-pick").forEach((b) => b.addEventListener("click", () => {
          river = b.dataset.r;
          stage.querySelectorAll(".rv-pick").forEach((x) => x.className = x === b ? "btn btn-sm btn-dia rv-pick" : "btn btn-sm btn-outline rv-pick");
          paint();
        }));
        stage.querySelector("#rv-season-btn").addEventListener("click", () => { season = season === "lu" ? "can" : "lu"; paint(); });
        paint();
        return () => { river = "hong"; season = "lu"; paint(); };
      }
    });
  }

  function renderChartsSim(container) {
    attachDiaShell(container, {
      title: "4. Biểu đồ & Bảng số liệu tương tác (Dân số – Kinh tế)",
      goal: "Đọc hiểu biểu đồ cột/cơ cấu và đối chiếu chính xác với bảng số liệu thống kê.",
      steps: [
        "Chọn 1 trong 3 bộ dữ liệu: Cơ cấu GDP (%), Sản lượng lúa & thủy sản, hoặc Dân số thành thị/nông thôn.",
        "Di chuột hoặc bấm vào từng cột/thanh để xem giá trị chính xác.",
        "Đối chiếu số liệu trên biểu đồ với bảng thống kê bên cạnh."
      ],
      expected: "Đọc đúng đơn vị (%, triệu tấn, triệu người) và nhận xét được xu hướng chuyển dịch.",
      sourceNote: "Số liệu minh họa tổng hợp theo niên giám thống kê Việt Nam phục vụ rèn luyện kỹ năng đọc biểu đồ lớp 8.",
      question: {
        text: "Nhìn vào bảng cơ cấu GDP (Nông 12%, Công nghiệp 38%, Dịch vụ & Thuế 50%), khu vực nào đóng góp tỉ trọng lớn nhất?",
        options: ["Dịch vụ & Thuế sản phẩm", "Nông – Lâm – Ngư nghiệp", "Công nghiệp khai khoáng", "Không xác định được"],
        answer: 0,
        explain: "Dịch vụ & thuế sản phẩm chiếm ~50% tổng GDP, là khu vực đóng góp lớn nhất."
      },
      mount(stage) {
        const sets = {
          gdp: {
            title: "Cơ cấu GDP Việt Nam hiện đại (%)",
            unit: "%",
            rows: [
              ["Nông – Lâm – Ngư nghiệp", 12, "#22c55e"],
              ["Công nghiệp – Xây dựng", 38, "#0284c7"],
              ["Dịch vụ & Thuế sản phẩm", 50, "#f59e0b"]
            ]
          },
          agri: {
            title: "Sản lượng một số nông sản chủ lực (Triệu tấn)",
            unit: "triệu tấn",
            rows: [
              ["Lúa gạo (cả năm)", 43.5, "#16a34a"],
              ["Thủy sản (nuôi + khai thác)", 9.3, "#0284c7"],
              ["Cà phê nhân", 1.9, "#92400e"]
            ]
          },
          pop: {
            title: "Cơ cấu dân số Thành thị – Nông thôn (%)",
            unit: "%",
            rows: [
              ["Dân số Nông thôn", 62, "#16a34a"],
              ["Dân số Thành thị", 38, "#2563eb"]
            ]
          }
        };
        let key = "gdp";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button class="btn btn-sm btn-dia ch-pick" data-k="gdp">📊 Cơ cấu GDP (%)</button>
            <button class="btn btn-sm btn-outline ch-pick" data-k="agri">🌾 Sản lượng Nông – Thủy sản</button>
            <button class="btn btn-sm btn-outline ch-pick" data-k="pop">🏙️ Thành thị – Nông thôn</button>
          </div>
          <div class="grid grid-2" id="ch-body"></div>
        `;
        const renderChart = () => {
          const s = sets[key];
          const maxV = Math.max(...s.rows.map((r) => r[1]));
          stage.querySelector("#ch-body").innerHTML = `
            <div class="card" style="background:var(--surface-2);">
              <h4 style="margin-top:0;">${s.title}</h4>
              ${s.rows.map(([lbl, val, col]) => `
                <div style="margin-bottom:0.65rem;">
                  <div class="flex-between" style="font-size:0.9rem;"><span>${lbl}</span><strong>${val} ${s.unit}</strong></div>
                  <div class="progress-track" style="height:14px;margin-top:0.2rem;"><div style="height:100%;width:${Math.round((val / maxV) * 100)}%;background:${col};border-radius:999px;"></div></div>
                </div>
              `).join("")}
            </div>
            <div class="card">
              <h4 style="margin-top:0;">📋 Bảng số liệu chuẩn</h4>
              <table style="width:100%;border-collapse:collapse;">
                <thead><tr><th style="text-align:left;border-bottom:1px solid var(--border);padding:0.35rem;">Chỉ tiêu</th><th style="text-align:right;border-bottom:1px solid var(--border);padding:0.35rem;">Giá trị (${s.unit})</th></tr></thead>
                <tbody>
                  ${s.rows.map(([lbl, val]) => `<tr><td style="padding:0.35rem;border-bottom:1px solid var(--border);">${lbl}</td><td style="padding:0.35rem;text-align:right;border-bottom:1px solid var(--border);"><strong>${val}</strong></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          `;
        };
        stage.querySelectorAll(".ch-pick").forEach((b) => b.addEventListener("click", () => {
          key = b.dataset.k;
          stage.querySelectorAll(".ch-pick").forEach((x) => x.className = x === b ? "btn btn-sm btn-dia ch-pick" : "btn btn-sm btn-outline ch-pick");
          renderChart();
        }));
        renderChart();
        return () => { key = "gdp"; renderChart(); };
      }
    });
  }

  function renderPyramidSim(container) {
    attachDiaShell(container, {
      title: "5. Mô phỏng Tháp dân số (Nhóm tuổi & Giới tính)",
      goal: "Quan sát sự thay đổi hình dáng tháp tuổi khi thay đổi tỉ trọng nhóm trẻ em (0–14), lao động (15–64) và người cao tuổi (>=65).",
      steps: [
        "Kéo thanh trượt tỉ lệ trẻ em (0–14 tuổi) và người cao tuổi (>=65 tuổi).",
        "Quan sát hình dáng tháp chuyển từ Tháp đáy rộng (Dân số trẻ) sang Thân phình (Cơ cấu vàng) hay Đỉnh rộng (Già hóa).",
        "Đọc đánh giá tác động tới lực lượng lao động."
      ],
      expected: "Nhận biết được 3 kiểu tháp dân số và đặc điểm cơ cấu dân số vàng của Việt Nam.",
      sourceNote: "Mô hình trực quan hóa tỉ lệ 3 nhóm tuổi theo chuẩn nhân khẩu học phổ thông.",
      question: {
        text: "Khi nhóm tuổi lao động (15–64 tuổi) chiếm tỉ trọng cao (>65%) và đáy tháp thu hẹp dần, quốc gia đó đang ở giai đoạn nào?",
        options: ["Cơ cấu dân số vàng", "Bùng nổ dân số siêu trẻ", "Thiếu hụt hoàn toàn lao động", "Không có người trưởng thành"],
        answer: 0,
        explain: "Khi người trong độ tuổi lao động đông gấp đôi số người phụ thuộc, đó là thời kỳ cơ cấu dân số vàng."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="grid grid-2" style="align-items:center;">
            <div class="card">
              <label>Nhóm 0–14 tuổi (Trẻ em): <strong id="py-y-v">23%</strong></label>
              <input type="range" id="py-y" min="12" max="42" value="23" style="width:100%;margin-bottom:0.6rem;" />
              <label>Nhóm ≥65 tuổi (Cao tuổi): <strong id="py-o-v">9%</strong></label>
              <input type="range" id="py-o" min="4" max="28" value="9" style="width:100%;margin-bottom:0.6rem;" />
              <div id="py-desc" class="callout info"></div>
            </div>
            <div class="card" style="background:var(--surface-2);text-align:center;" id="py-bars"></div>
          </div>
        `;
        const yEl = stage.querySelector("#py-y");
        const oEl = stage.querySelector("#py-o");
        const draw = () => {
          const y = Number(yEl.value);
          const o = Number(oEl.value);
          const w = 100 - y - o;
          stage.querySelector("#py-y-v").textContent = y + "%";
          stage.querySelector("#py-o-v").textContent = o + "%";
          const type = y >= 33 ? "Dân số trẻ (đáy rộng)" : o >= 16 ? "Dân số già hóa (đỉnh mở rộng)" : "Cơ cấu dân số vàng (thân phình rộng)";
          stage.querySelector("#py-desc").innerHTML = `<strong>Trạng thái:</strong> ${type}<br>Nhóm 15–64 tuổi (lao động): <strong>${w}%</strong>.`;
          stage.querySelector("#py-bars").innerHTML = `
            <div style="font-size:0.85rem;font-weight:700;margin-bottom:0.4rem;">Nam (Trái) | Nữ (Phải)</div>
            ${[["≥65 tuổi", o, "#f59e0b"], ["15–64 tuổi", w, "#0284c7"], ["0–14 tuổi", y, "#22c55e"]].map(([lbl, val, col]) => `
              <div style="display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:0.45rem;">
                <div style="width:42%;display:flex;justify-content:flex-end;"><div style="height:22px;width:${Math.min(100, val * 1.4)}%;background:${col};border-radius:4px 0 0 4px;"></div></div>
                <span style="width:70px;font-size:0.78rem;font-weight:700;">${lbl} (${val}%)</span>
                <div style="width:42%;display:flex;justify-content:flex-start;"><div style="height:22px;width:${Math.min(100, val * 1.4)}%;background:${col};opacity:0.85;border-radius:0 4px 4px 0;"></div></div>
              </div>
            `).join("")}
          `;
        };
        yEl.addEventListener("input", draw);
        oEl.addEventListener("input", draw);
        draw();
        return () => { yEl.value = 23; oEl.value = 9; draw(); };
      }
    });
  }

  function renderFieldtripSim(container) {
    const spots = {
      sapa: { title: "🏔️ Sa Pa (Lào Cai – Tây Bắc)", landscape: "Núi cao Hoàng Liên Sơn, ruộng bậc thang trên sườn dốc.", soil: "Đất feralit vùng núi và đất mùn núi cao trên 1.600m.", bio: "Rừng cận nhiệt đới – ôn đới núi cao (sa mu, pơ mu, đỗ quyên).", econ: "Du lịch sinh thái, trồng rau quả ôn đới và lúa ruộng bậc thang." },
      halong: { title: "⛵ Vịnh Hạ Long (Quảng Ninh – Đông Bắc)", landscape: "Hàng nghìn đảo đá vôi karst nhấp nhô trên mặt vịnh xanh.", soil: "Đất feralit đồi núi thấp ven biển và bãi triều.", bio: "Rừng ngập mặn ven bờ và hệ sinh thái san hô, hải sản vịnh.", econ: "Du lịch di sản thiên nhiên thế giới, cảng biển và khai thác than." },
      taynguyen: { title: "☕ Buôn Ma Thuột (Đắk Lắk – Tây Nguyên)", landscape: "Cao nguyên badan xếp tầng rộng lớn, thác nước hùng vĩ.", soil: "Đất đỏ bazan tầng dày, giàu dinh dưỡng.", bio: "Rừng rậm nhiệt đới và rừng khộp đặc trưng.", econ: "Thủ phủ cà phê, hồ tiêu, cao su và thủy điện bậc thang." },
      camau: { title: "🌿 Đất Mũi (Cà Mau – ĐB sông Cửu Long)", landscape: "Vùng đất phù sa thấp phẳng, kênh rạch chằng chịt giáp Biển Đông và vịnh Thái Lan.", soil: "Đất phù sa và đất mặn ven biển.", bio: "Rừng ngập mặn (đước, mắm) lớn nhất nước.", econ: "Nuôi trồng thủy sản (tôm, cua), đánh bắt xa bờ và du lịch sinh thái mũi Cực Nam." }
    };
    attachDiaShell(container, {
      title: "6. Chuyến đi thực địa ảo 4 miền Việt Nam",
      goal: "Quan sát mối quan hệ giữa cảnh quan, đất, sinh vật và hoạt động kinh tế tại 4 điểm thực địa tiêu biểu.",
      steps: [
        "Chọn điểm đến thực địa (Sa Pa, Vịnh Hạ Long, Tây Nguyên, Đất Mũi Cà Mau).",
        "Quan sát hồ sơ cảnh quan – đất – sinh vật – kinh tế tại điểm đó."
      ],
      expected: "Thấy rõ sự thích nghi của hoạt động kinh tế con người với điều kiện tự nhiên từng địa phương.",
      sourceNote: "Tư liệu thực địa tổng hợp theo kiến thức Địa lý tự nhiên và kinh tế lớp 8.",
      question: {
        text: "Tại điểm thực địa Đất Mũi (Cà Mau), hệ sinh thái rừng nào đóng vai trò chủ đạo bảo vệ bờ biển?",
        options: ["Rừng ngập mặn (đước, mắm)", "Rừng lá kim ôn đới", "Rừng thông trên đá cao", "Thảo nguyên khô hạn"],
        answer: 0,
        explain: "Vùng bãi triều bùn lầy Đất Mũi Cà Mau có hệ sinh thái rừng ngập mặn phát triển mạnh nhất nước."
      },
      mount(stage) {
        let spot = "sapa";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            ${Object.entries(spots).map(([k, v]) => `<button class="btn btn-sm ${k === spot ? "btn-dia" : "btn-outline"} ft-btn" data-s="${k}">${v.title.split("(")[0]}</button>`).join("")}
          </div>
          <div class="card" id="ft-box" style="background:var(--surface-2);"></div>
        `;
        const show = (k) => {
          spot = k;
          const s = spots[k];
          stage.querySelector("#ft-box").innerHTML = `
            <h4 style="margin-top:0;">${s.title}</h4>
            <p><strong>🏞️ Cảnh quan:</strong> ${s.landscape}</p>
            <p><strong>🪨 Đất:</strong> ${s.soil}</p>
            <p><strong>🌿 Sinh vật:</strong> ${s.bio}</p>
            <p style="margin-bottom:0;"><strong>💼 Kinh tế địa phương:</strong> ${s.econ}</p>
          `;
        };
        stage.querySelectorAll(".ft-btn").forEach((b) => b.addEventListener("click", () => {
          stage.querySelectorAll(".ft-btn").forEach((x) => x.className = x === b ? "btn btn-sm btn-dia ft-btn" : "btn btn-sm btn-outline ft-btn");
          show(b.dataset.s);
        }));
        show(spot);
        return () => show("sapa");
      }
    });
  }

  function renderDisasterSim(container) {
    attachDiaShell(container, {
      title: "7. Mô phỏng Thiên tai (Bão – Lũ lụt – Hạn hán) & Ứng phó",
      goal: "Nhận diện tác động của các loại thiên tai phổ biến ở Việt Nam và cách phòng tránh an toàn.",
      steps: [
        "Chọn loại thiên tai (Bão nhiệt đới, Lũ lụt, Hạn hán & Xâm nhập mặn).",
        "Chọn cấp độ rủi ro (Nhẹ / Mạnh) để xem cảnh báo và biện pháp ứng phó."
      ],
      expected: "Nắm được vùng chịu ảnh hưởng chính và kỹ năng ứng phó an toàn cho học sinh, gia đình.",
      sourceNote: "Tổng hợp theo tài liệu phòng chống thiên tai phổ thông và SGK Địa lý 8.",
      question: {
        text: "Khi có bão mạnh đổ bộ vào đất liền, hành động nào sau đây là AN TOÀN nhất?",
        options: [
          "Ở trong nhà kiên cố, cắt điện khi ngập, theo dõi dự báo và di dời nếu ở vùng nguy hiểm",
          "Ra bãi biển xem sóng lớn",
          "Đứng trú mưa dưới gốc cây cổ thụ cao",
          "Bơi qua dòng nước lũ chảy xiết"
        ],
        answer: 0,
        explain: "Tuyệt đối tránh cây cao, dây điện đứt và dòng nước chảy xiết; tuân thủ hướng dẫn sơ tán của địa phương."
      },
      mount(stage) {
        const list = {
          bao: { name: "🌀 Bão nhiệt đới (Biển Đông)", region: "Ven biển Bắc Bộ & Miền Trung (tháng 6–11).", low: "Gió giật cấp 6–7, mưa vừa: chằng chống mái tôn, cắt tỉa cành cây, neo đậu tàu thuyền.", high: "Bão mạnh cấp 10–12+, mưa rất to: sơ tán khỏi nhà yếu/ven biển, dự trữ nước sạch – lương thực, ngắt cầu dao điện." },
          lu: { name: "🌊 Lũ lụt & Lũ quét", region: "Miền núi (lũ quét, sạt lở) và đồng bằng hạ lưu sông.", low: "Nước dâng vùng trũng: kê cao đồ đạc, theo dõi mực nước sông.", high: "Ngập sâu/nguy cơ sạt lở: lập tức rời chân dốc taluy, tuyệt đối không lội hoặc lái xe qua ngầm tràn chảy xiết." },
          han: { name: "☀️ Hạn hán & Xâm nhập mặn", region: "Nam Trung Bộ, Tây Nguyên và ĐBSCL mùa khô.", low: "Thiếu nước cục bộ: sử dụng nước tiết kiệm, tích trữ nước ngọt.", high: "Xâm nhập mặn sâu: đóng cống ngăn mặn, chuyển đổi giống cây chịu hạn/mặn, bảo vệ rừng đầu nguồn." }
        };
        let type = "bao";
        let sev = "low";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button class="btn btn-sm btn-dia dis-t" data-t="bao">🌀 Bão</button>
            <button class="btn btn-sm btn-outline dis-t" data-t="lu">🌊 Lũ lụt</button>
            <button class="btn btn-sm btn-outline dis-t" data-t="han">☀️ Hạn hán &amp; Mặn</button>
            <button class="btn btn-sm btn-outline" id="dis-sev">Mức độ: Trung bình</button>
          </div>
          <div id="dis-out" class="callout warn"></div>
        `;
        const draw = () => {
          const d = list[type];
          stage.querySelector("#dis-sev").textContent = sev === "low" ? "Mức độ: Trung bình (Bấm tăng)" : "Mức độ: Nghiêm trọng (Bấm giảm)";
          stage.querySelector("#dis-out").innerHTML = `
            <strong>${d.name}</strong> • Vùng ảnh hưởng: ${d.region}<br><br>
            <strong>🛡️ Hướng dẫn ứng phó:</strong> ${d[sev]}
          `;
        };
        stage.querySelectorAll(".dis-t").forEach((b) => b.addEventListener("click", () => {
          type = b.dataset.t;
          stage.querySelectorAll(".dis-t").forEach((x) => x.className = x === b ? "btn btn-sm btn-dia dis-t" : "btn btn-sm btn-outline dis-t");
          draw();
        }));
        stage.querySelector("#dis-sev").addEventListener("click", () => { sev = sev === "low" ? "high" : "low"; draw(); });
        draw();
        return () => { type = "bao"; sev = "low"; draw(); };
      }
    });
  }

  function renderLanduseSim(container) {
    attachDiaShell(container, {
      title: "8. Mô phỏng Quy hoạch sử dụng đất bền vững",
      goal: "Dự đoán tác động môi trường và kinh tế khi lựa chọn cách sử dụng đất phù hợp hoặc không phù hợp với từng loại đất.",
      steps: [
        "Chọn nhóm đất (Đất feralit dốc, Đất phù sa đồng bằng, Đất ngập mặn ven biển).",
        "Chọn phương án quy hoạch (Bền vững hoặc Khai thác quá mức).",
        "Đọc đánh giá tác động tới năng suất, xói mòn và hệ sinh thái."
      ],
      expected: "Hiểu nguyên tắc sử dụng đất hợp lí gắn với bảo vệ tài nguyên thiên nhiên.",
      sourceNote: "Mô hình đánh giá tác động định tính theo nguyên tắc Địa lý tài nguyên Việt Nam.",
      question: {
        text: "Cách sử dụng đất nào phù hợp và bền vững nhất đối với vùng đất feralit có độ dốc lớn ở trung du miền núi?",
        options: [
          "Trồng rừng đầu nguồn, làm ruộng bậc thang và trồng cây công nghiệp lâu năm theo đường đồng mức",
          "Đốt phá toàn bộ rừng để trồng hoa màu ngắn ngày liên tục",
          "San phẳng toàn bộ núi bằng thuốc nổ",
          "Đổ bê tông kín toàn bộ sườn núi"
        ],
        answer: 0,
        explain: "Che phủ thảm thực vật và làm ruộng bậc thang theo đường đồng mức giúp giữ đất, chống xói mòn hiệu quả."
      },
      mount(stage) {
        const scenarios = {
          feralit: {
            good: { title: "Trồng rừng + Cây công nghiệp theo đường đồng mức", effect: "Tích cực: Giữ tầng đất mặt, hạn chế rửa trôi xói mòn, tạo sinh kế bền vững (chè, cà phê, gỗ)." },
            bad: { title: "Phá rừng làm nương rẫy dốc đứng", effect: "Tiêu cực: Mưa lớn cuốn trôi lớp đất màu, đất nhanh bạc màu, tăng nguy cơ lũ quét và sạt lở." }
          },
          phusa: {
            good: { title: "Thâm canh lúa nước, luân canh kết hợp thủy lợi sạch", effect: "Tích cực: Đảm bảo an ninh lương thực, giữ độ phì đất và đa dạng nông sản." },
            bad: { title: "Lạm dụng phân bón hóa học & thuốc trừ sâu", effect: "Tiêu cực: Chai cứng đất, ô nhiễm nguồn nước mặt và ảnh hưởng sức khỏe cộng đồng." }
          },
          ngapman: {
            good: { title: "Bảo vệ rừng ngập mặn kết hợp nuôi tôm sinh thái dưới tán rừng", effect: "Tích cực: Vừa có đê xanh chắn sóng bão, vừa tạo thu nhập thủy sản bền vững." },
            bad: { title: "Chặt trắng rừng đước để đào ao nuôi công nghiệp", effect: "Tiêu cực: Mất lá chắn sóng bão, sạt lở bờ biển nhanh và suy giảm nguồn giống thủy sản." }
          }
        };
        let soil = "feralit";
        let plan = "good";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button class="btn btn-sm btn-dia lu-s" data-s="feralit">🪨 Đất Feralit dốc</button>
            <button class="btn btn-sm btn-outline lu-s" data-s="phusa">🌾 Đất Phù sa đồng bằng</button>
            <button class="btn btn-sm btn-outline lu-s" data-s="ngapman">🌿 Đất Ngập mặn ven biển</button>
          </div>
          <div style="display:flex;gap:0.4rem;margin-bottom:0.75rem;">
            <button class="btn btn-sm btn-sinh" id="lu-good">✅ Quy hoạch bền vững</button>
            <button class="btn btn-sm btn-outline" id="lu-bad">⚠️ Khai thác thiếu bền vững</button>
          </div>
          <div id="lu-out"></div>
        `;
        const paint = () => {
          const item = scenarios[soil][plan];
          stage.querySelector("#lu-out").innerHTML = `<div class="callout ${plan === "good" ? "ok" : "warn"}"><strong>Phương án: ${item.title}</strong><br>${item.effect}</div>`;
        };
        stage.querySelectorAll(".lu-s").forEach((b) => b.addEventListener("click", () => {
          soil = b.dataset.s;
          stage.querySelectorAll(".lu-s").forEach((x) => x.className = x === b ? "btn btn-sm btn-dia lu-s" : "btn btn-sm btn-outline lu-s");
          paint();
        }));
        stage.querySelector("#lu-good").addEventListener("click", () => { plan = "good"; paint(); });
        stage.querySelector("#lu-bad").addEventListener("click", () => { plan = "bad"; paint(); });
        paint();
        return () => { soil = "feralit"; plan = "good"; paint(); };
      }
    });
  }

  window.Dia8Sims = {
    render(simKey, container) {
      const map = {
        map: renderVietnamMap,
        climate: renderClimateSim,
        river: renderRiverSim,
        charts: renderChartsSim,
        pyramid: renderPyramidSim,
        fieldtrip: renderFieldtripSim,
        disaster: renderDisasterSim,
        landuse: renderLanduseSim
      };
      (map[simKey] || renderVietnamMap)(container);
    }
  };
})();
