(function () {
  const TIN_SIM_LIST = [
    {
      id: "tsim-hardware",
      title: "1. Mô phỏng Phần cứng Máy tính",
      icon: "🖥️",
      summary: "Bấm vào từng linh kiện (CPU, RAM, SSD, Mainboard, Nguồn PSU, Thiết bị ngoại vi) để xem chức năng và luồng xử lý.",
      steps: [
        "Bước 1: Bấm chọn một linh kiện trên sơ đồ thùng máy.",
        "Bước 2: Đọc chức năng, đơn vị đo thông số (GHz, GB) và vai trò khi chạy chương trình.",
        "Bước 3: Bấm nút 'Chạy thử luồng dữ liệu' để thấy CPU – RAM – SSD phối hợp như thế nào."
      ],
      safetyTip: "Khi vệ sinh hoặc nâng cấp phần cứng thật, luôn ngắt nguồn điện hoàn toàn và không chạm tay vào mạch điện đang có điện.",
      question: {
        prompt: "Khi bạn mở một tệp bài tập đã lưu từ hôm qua, dữ liệu được đọc từ đâu đưa lên RAM để CPU xử lý?",
        options: ["Từ ổ cứng SSD/HDD", "Từ màn hình", "Từ máy in", "Từ loa"],
        answer: 0,
        explain: "Dữ liệu lưu lâu dài nằm ở ổ cứng SSD/HDD; khi mở lên sẽ được nạp vào RAM để CPU xử lý."
      }
    },
    {
      id: "tsim-network",
      title: "2. Mô phỏng Mạng máy tính & Gói tin",
      icon: "🌐",
      summary: "Quan sát gói tin (Packet) di chuyển từ Máy gửi → Switch/Router → Máy chủ/Máy nhận qua mạng.",
      steps: [
        "Bước 1: Nhấn 'Gửi gói tin' để thấy dữ liệu được chia thành các gói nhỏ đi qua Router.",
        "Bước 2: Bật/tắt chế độ 'Mất gói trên đường truyền' để thấy cơ chế gửi lại đảm bảo dữ liệu toàn vẹn.",
        "Bước 3: Quan sát địa chỉ IP máy gửi và máy nhận."
      ],
      safetyTip: "Không gửi dữ liệu cá nhân nhạy cảm qua mạng Wi-Fi công cộng không có mật khẩu hoặc trang web không có HTTPS.",
      question: {
        prompt: "Thiết bị nào đóng vai trò 'người chỉ đường' chuyển gói tin giữa mạng gia đình (LAN) ra mạng Internet?",
        options: ["Router (Bộ định tuyến)", "Ổ cứng", "Bàn phím", "Màn hình"],
        answer: 0,
        explain: "Router định tuyến gói tin giữa các mạng khác nhau."
      }
    },
    {
      id: "tsim-algorithm",
      title: "3. Mô phỏng Thuật toán (Sắp xếp & Tìm kiếm)",
      icon: "⚙️",
      summary: "Chạy từng bước thuật toán Sắp xếp nổi bọt (Bubble Sort) và Tìm kiếm nhị phân, hiển thị trạng thái biến.",
      steps: [
        "Bước 1: Chọn thuật toán (Sắp xếp nổi bọt hoặc Tìm kiếm nhị phân).",
        "Bước 2: Nhấn 'Bước tiếp theo' hoặc 'Chạy tự động' để quan sát các phần tử đang được so sánh và đổi chỗ.",
        "Bước 3: Quan sát số bước thực hiện và trạng thái cuối cùng."
      ],
      safetyTip: "Luôn kiểm tra điều kiện dừng của thuật toán với dữ liệu nhỏ trước khi chạy trên tập dữ liệu lớn.",
      question: {
        prompt: "Trong thuật toán Sắp xếp nổi bọt tăng dần, khi so sánh hai phần tử kề nhau mà phần tử đứng trước LỚN HƠN phần tử đứng sau, ta làm gì?",
        options: ["Hoán đổi vị trí hai phần tử đó", "Xóa cả hai phần tử", "Giữ nguyên không làm gì", "Dừng thuật toán ngay"],
        answer: 0,
        explain: "Bubble Sort đổi chỗ hai phần tử kề nhau nếu chúng sai thứ tự."
      }
    },
    {
      id: "tsim-blocks",
      title: "4. Trình Lập trình Khối kéo–ghép",
      icon: "🧱",
      summary: "Ghép các khối lệnh Tuần tự, Biến, Rẽ nhánh (Nếu–Thì) và Lặp để tạo chương trình đơn giản và chạy thử!",
      steps: [
        "Bước 1: Bấm vào các khối lệnh bên trái (Đặt biến, Lặp, Nếu–Thì, Xuất kết quả) để ghép vào chương trình.",
        "Bước 2: Hoặc chọn nhanh 1 mẫu chương trình (Tính tổng 1..N, Kiểm tra chẵn lẻ).",
        "Bước 3: Nhấn 'Chạy chương trình' để xem kết quả đầu ra."
      ],
      safetyTip: "Không chạy các đoạn mã lạ từ nguồn không tin cậy trên máy tính thật; trong phòng thực hành ảo này mọi lệnh đều chạy an toàn.",
      question: {
        prompt: "Để tính tổng 5 số tự nhiên đầu tiên (1+2+3+4+5), cấu trúc nào giúp viết ngắn gọn nhất thay vì viết 5 phép cộng rời rạc?",
        options: ["Cấu trúc Lặp (Loop)", "Chỉ dùng rẽ nhánh", "Chỉ dùng phép chia", "Xóa biến"],
        answer: 0,
        explain: "Vòng lặp giúp lặp lại thao tác cộng dồn một cách ngắn gọn và tổng quát."
      }
    },
    {
      id: "tsim-spreadsheet",
      title: "5. Phòng Thực hành Bảng tính",
      icon: "📊",
      summary: "Nhập số liệu vào bảng 4 dòng, chọn hoặc gõ công thức (=SUM, =AVERAGE, =MAX, =MIN, =IF) và xem biểu đồ cột cập nhật tức thì.",
      steps: [
        "Bước 1: Thử sửa các con số điểm số trong bảng (cột B).",
        "Bước 2: Nhấn vào các nút hàm nhanh hoặc gõ công thức vào ô Công thức (vd: =AVERAGE(B1:B4)).",
        "Bước 3: Quan sát giá trị tính toán và biểu đồ cột bên phải tự động thay đổi."
      ],
      safetyTip: "Khi chia sẻ bảng tính chứa dữ liệu cá nhân/điểm số, luôn kiểm tra quyền truy cập (Chỉ xem / Được sửa) để tránh lộ hoặc hỏng dữ liệu.",
      question: {
        prompt: "Nếu sửa giá trị tại ô B1 từ 7 lên 9, giá trị của hàm =SUM(B1:B4) sẽ thay đổi như thế nào?",
        options: ["Tự động tăng thêm 2 đơn vị", "Giữ nguyên không đổi", "Báo lỗi #REF!", "Bằng 0"],
        answer: 0,
        explain: "Công thức bảng tính tự động tính lại ngay khi dữ liệu ô tham chiếu thay đổi."
      }
    },
    {
      id: "tsim-editor",
      title: "6. Phòng Thực hành Soạn thảo Văn bản",
      icon: "📝",
      summary: "Thực hành định dạng văn bản (Đậm, Nghiêng, Gạch chân, Căn lề), chèn bảng biểu và chèn hình minh họa.",
      steps: [
        "Bước 1: Gõ hoặc chỉnh sửa đoạn văn trong khung soạn thảo.",
        "Bước 2: Bôi đen chữ và bấm nút Định dạng (Đậm, Nghiêng, Căn đều) để quan sát thay đổi.",
        "Bước 3: Thử bấm 'Chèn bảng mẫu' và 'Chèn hình minh họa' vào văn bản."
      ],
      safetyTip: "Khi soạn thảo trên máy tính thật, nhớ lưu bài thường xuyên (Ctrl+S) và không dán mã độc/link lạ vào tài liệu.",
      question: {
        prompt: "Kiểu căn lề nào giúp các dòng chữ trong đoạn văn thẳng hàng đều cả hai bên mép trái và mép phải?",
        options: ["Căn đều hai bên (Justify)", "Căn trái", "Căn giữa", "Căn phải"],
        answer: 0,
        explain: "Justify căn thẳng đều hai bên lề trái và phải."
      }
    },
    {
      id: "tsim-security",
      title: "7. Mô phỏng An toàn Thông tin & Chống lừa đảo",
      icon: "🔒",
      summary: "Kiểm tra độ mạnh mật khẩu (mô phỏng cục bộ, không lưu dữ liệu) và thực hành nhận diện email/link giả mạo.",
      steps: [
        "Bước 1: Nhập một mật khẩu GIẢ ĐỊNH (không nhập mật khẩu thật của bạn!) để xem tiêu chí đánh giá độ mạnh.",
        "Bước 2: Chuyển sang phần 'Kiểm tra tin nhắn/link lừa đảo' để phân biệt link thật và link giả mạo.",
        "Bước 3: Ghi nhớ dấu hiệu cảnh báo."
      ],
      safetyTip: "CẢNH BÁO AN TOÀN: Không bao giờ nhập mật khẩu thật hoặc mã OTP thật của bạn vào bất kỳ công cụ thử nghiệm nào!",
      question: {
        prompt: "Dấu hiệu nào sau đây cảnh báo một đường link có khả năng là trang web giả mạo đánh cắp tài khoản?",
        options: [
          "Tên miền viết sai chính tả cố ý (vd: g00gle-login.xyz) và thúc giục nhập mật khẩu gấp",
          "Tên miền chính xác của nhà trường (.edu.vn)",
          "Trang web không yêu cầu mật khẩu",
          "Trang web có nội dung học tập rõ ràng"
        ],
        answer: 0,
        explain: "Kẻ gian thường giả mạo tên miền gần giống và tạo áp lực khẩn cấp để lừa người dùng."
      }
    },
    {
      id: "tsim-typing",
      title: "8. Trò chơi Gõ phím & Luyện tốc độ",
      icon: "⌨️",
      summary: "Luyện gõ 10 ngón các từ khóa Tin học và câu tiếng Việt chuẩn xác, đo tốc độ (WPM) và độ chính xác.",
      steps: [
        "Bước 1: Nhấn 'Bắt đầu gõ' để đồng hồ 45 giây chạy.",
        "Bước 2: Gõ đúng dòng chữ hiển thị và nhấn Enter (hoặc tự động chuyển câu khi gõ khớp).",
        "Bước 3: Xem tốc độ WPM và tỉ lệ chính xác của bạn."
      ],
      safetyTip: "Ngồi đúng tư thế, giữ màn hình ngang tầm mắt và nghỉ ngơi mắt sau mỗi 20–30 phút luyện tập.",
      question: {
        prompt: "Tư thế đặt tay chuẩn khi gõ 10 ngón là hai ngón trỏ đặt lên hai phím có gờ nổi nào?",
        options: ["Phím F và phím J", "Phím A và phím L", "Phím Q và phím P", "Phím Space và Enter"],
        answer: 0,
        explain: "Hai phím F và J trên hàng phím cơ sở luôn có gờ nổi để định vị hai ngón trỏ."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = TIN_SIM_LIST.find((s) => s.id === simId) || TIN_SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="tsim-mode-guided" class="btn btn-sm ${isGuided ? "btn-tin" : ""}">🧭 Có hướng dẫn</button>
            <button id="tsim-mode-free" class="btn btn-sm ${!isGuided ? "btn-tin" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="tsim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-1">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.2rem">
              ${sim.steps.map((st) => `<li>${st}</li>`).join("")}
            </ul>
          </div>
        ` : `<div class="callout callout-success mb-1"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể tự do thay đổi thông số, viết lệnh hoặc thử nghiệm dữ liệu!</div>`}

        <div class="callout callout-danger mb-2" style="font-size:0.88rem">
          🛡️ <strong>Cảnh báo an toàn:</strong> ${sim.safetyTip}
        </div>

        <div id="tsim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.45rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="tsim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="tsim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#tsim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#tsim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#tsim-q-options .option-btn");
    const fb = container.querySelector("#tsim-q-feedback");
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

    const stage = container.querySelector("#tsim-stage");
    const resetBtn = container.querySelector("#tsim-reset-btn");

    if (sim.id === "tsim-hardware") mountHardware(stage, resetBtn);
    else if (sim.id === "tsim-network") mountNetwork(stage, resetBtn);
    else if (sim.id === "tsim-algorithm") mountAlgorithm(stage, resetBtn);
    else if (sim.id === "tsim-blocks") mountBlocks(stage, resetBtn);
    else if (sim.id === "tsim-spreadsheet") mountSpreadsheet(stage, resetBtn);
    else if (sim.id === "tsim-editor") mountEditor(stage, resetBtn);
    else if (sim.id === "tsim-security") mountSecurity(stage, resetBtn);
    else if (sim.id === "tsim-typing") mountTyping(stage, resetBtn);
  }

  // 1. Hardware Interactive
  function mountHardware(stage, resetBtn) {
    const parts = [
      { id: "cpu", name: "🧠 CPU (Bộ xử lý trung tâm)", role: "Thực hiện các phép toán số học, logic và điều khiển mọi hoạt động của máy tính. Tốc độ đo bằng GHz." },
      { id: "ram", name: "⚡ RAM (Bộ nhớ trong)", role: "Lưu dữ liệu và chương trình đang chạy tạm thời để CPU truy xuất siêu nhanh. Mất dữ liệu khi tắt điện." },
      { id: "ssd", name: "💾 Ổ cứng SSD/HDD", role: "Lưu trữ hệ điều hành, phần mềm và tệp tin lâu dài ngay cả khi tắt máy. Dung lượng đo bằng GB, TB." },
      { id: "mb", name: "🔌 Bo mạch chủ (Mainboard)", role: "Bảng mạch kết nối CPU, RAM, ổ cứng và các thiết bị ngoại vi lại với nhau." },
      { id: "psu", name: "🔋 Bộ nguồn (PSU)", role: "Chuyển đổi dòng điện xoay chiều (AC) thành dòng điện một chiều (DC) ổn định nuôi các linh kiện." },
      { id: "io", name: "⌨️ Thiết bị Vào / Ra", role: "Vào: Bàn phím, chuột, micro. Ra: Màn hình, loa, máy in." }
    ];
    let sel = "cpu";
    let flowStep = 0;

    function render() {
      const p = parts.find((x) => x.id === sel);
      stage.innerHTML = `
        <div class="grid grid-3 mb-1">
          ${parts.map((pt) => `
            <button class="btn ${pt.id === sel ? "btn-tin" : ""}" data-hw="${pt.id}">${pt.name}</button>
          `).join("")}
        </div>
        <div class="callout callout-success">
          <strong>${p.name}</strong><br/>${p.role}
        </div>
        <div class="card" style="background:var(--surface-2)">
          <div class="flex-between">
            <strong>🔄 Luồng xử lý khi mở 1 bài tập:</strong>
            <button id="hw-flow-btn" class="btn btn-sm btn-tin">Chạy bước tiếp theo (${flowStep}/3)</button>
          </div>
          <p style="margin:0.5rem 0 0">
            ${flowStep === 0 ? "Nhấn nút để xem luồng dữ liệu!" :
              flowStep === 1 ? "Bước 1: ⌨️ Người dùng nhấp chuột mở file → Tín hiệu gửi tới CPU." :
              flowStep === 2 ? "Bước 2: 💾 Ổ cứng SSD nạp file bài tập lên ⚡ RAM." :
              "Bước 3: 🧠 CPU xử lý và xuất hình ảnh ra 🖥️ Màn hình!"}
          </p>
        </div>
      `;
      stage.querySelectorAll("[data-hw]").forEach((b) => { b.onclick = () => { sel = b.dataset.hw; render(); }; });
      stage.querySelector("#hw-flow-btn").onclick = () => { flowStep = (flowStep % 3) + 1; render(); };
    }
    resetBtn.onclick = () => { sel = "cpu"; flowStep = 0; render(); };
    render();
  }

  // 2. Network Packet Simulation
  function mountNetwork(stage, resetBtn) {
    let progress = 0, animId = null, dropMode = false, statusText = "Sẵn sàng gửi gói tin từ Máy A (192.168.1.10) tới Máy chủ B (172.16.0.5).";
    stage.innerHTML = `
      <div class="form-row mb-1">
        <button id="net-send" class="btn btn-sm btn-tin">📤 Gửi gói tin</button>
        <label style="display:flex;align-items:center;gap:0.4rem"><input id="net-drop" type="checkbox" style="width:auto"/> Mô phỏng nghẽn / mất gói</label>
      </div>
      <div class="sim-canvas-wrap">
        <canvas id="net-canvas" class="sim-canvas" width="540" height="200"></canvas>
        <div id="net-status" class="mt-1" style="font-weight:600;font-size:0.9rem">${statusText}</div>
      </div>
    `;
    const canvas = stage.querySelector("#net-canvas");
    const ctx = canvas.getContext("2d");

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Lines
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(80, 100); ctx.lineTo(270, 100); ctx.lineTo(460, 100); ctx.stroke();

      // Nodes
      const nodes = [[80, 100, "💻 Máy A", "#0891b2"], [270, 100, "📡 Router", "#d97706"], [460, 100, "🖥️ Máy chủ B", "#16a34a"]];
      nodes.forEach(([x, y, label, col]) => {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(label, x, y + 42);
      });

      // Packet
      if (progress > 0 && progress <= 100) {
        const px = 80 + (380 * progress) / 100;
        ctx.fillStyle = "#2563eb";
        ctx.fillRect(px - 14, 72, 28, 18);
        ctx.fillStyle = "#fff"; ctx.font = "bold 10px sans-serif";
        ctx.fillText("PKT", px, 85);
      }
      stage.querySelector("#net-status").textContent = statusText;
    }

    stage.querySelector("#net-drop").onchange = (e) => { dropMode = e.target.checked; };
    stage.querySelector("#net-send").onclick = () => {
      cancelAnimationFrame(animId);
      progress = 1;
      statusText = "Đang truyền gói tin qua Router...";
      function step() {
        progress += 2;
        if (dropMode && progress >= 52 && progress <= 56) {
          statusText = "⚠️ Gói tin bị rớt tại Router! Giao thức TCP tự động gửi lại gói tin...";
          progress = 1;
          dropMode = false;
          stage.querySelector("#net-drop").checked = false;
        }
        if (progress >= 100) {
          progress = 100;
          statusText = "✅ Máy chủ B đã nhận đủ gói tin và gửi phản hồi ACK!";
          draw();
          return;
        }
        draw();
        animId = requestAnimationFrame(step);
      }
      animId = requestAnimationFrame(step);
    };

    resetBtn.onclick = () => {
      cancelAnimationFrame(animId);
      progress = 0;
      statusText = "Sẵn sàng gửi gói tin từ Máy A (192.168.1.10) tới Máy chủ B (172.16.0.5).";
      draw();
    };
    draw();
  }

  // 3. Algorithm Step-by-Step (Bubble Sort & Binary Search)
  function mountAlgorithm(stage, resetBtn) {
    let algo = "bubble";
    let arr = [8, 3, 6, 2, 9];
    let i = 0, j = 0, sorted = false, msg = "Nhấn 'Bước tiếp theo' để bắt đầu Sắp xếp nổi bọt.";
    let bsArr = [2, 5, 8, 12, 16, 23, 38], bsTarget = 23, bsL = 0, bsR = 6, bsMid = 3, bsMsg = "Tìm số 23 bằng Tìm kiếm nhị phân.";

    function render() {
      if (algo === "bubble") {
        stage.innerHTML = `
          <div class="form-row mb-1">
            <button class="btn btn-sm btn-tin" data-al="bubble">Sắp xếp nổi bọt (Bubble Sort)</button>
            <button class="btn btn-sm" data-al="binary">Tìm kiếm nhị phân (Binary Search)</button>
          </div>
          <div class="card" style="background:var(--surface-2);text-align:center">
            <div class="form-row" style="justify-content:center;margin:0.75rem 0">
              ${arr.map((v, idx) => {
                const active = !sorted && (idx === j || idx === j + 1);
                return `<div style="width:48px;height:48px;display:grid;place-items:center;border-radius:10px;font-weight:800;font-size:1.1rem;background:${active ? "#fde68a" : (sorted ? "#86efac" : "#fff")};color:#0f172a;border:2px solid ${active ? "#d97706" : "#0891b2"}">${v}</div>`;
              }).join("")}
            </div>
            <p><strong>Trạng thái:</strong> ${msg}</p>
            <button id="al-step" class="btn btn-tin btn-sm" ${sorted ? "disabled" : ""}>⏭️ Bước tiếp theo</button>
          </div>
        `;
        stage.querySelector("#al-step").onclick = () => {
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            msg = `So sánh ${arr[j + 1]} > ${arr[j]} → Đổi chỗ!`;
          } else {
            msg = `So sánh ${arr[j]} ≤ ${arr[j + 1]} → Giữ nguyên.`;
          }
          j++;
          if (j >= arr.length - 1 - i) { j = 0; i++; }
          if (i >= arr.length - 1) { sorted = true; msg = "✅ Hoàn thành! Mảng đã được sắp xếp tăng dần."; }
          render();
        };
      } else {
        stage.innerHTML = `
          <div class="form-row mb-1">
            <button class="btn btn-sm" data-al="bubble">Sắp xếp nổi bọt (Bubble Sort)</button>
            <button class="btn btn-sm btn-tin" data-al="binary">Tìm kiếm nhị phân (Binary Search)</button>
          </div>
          <div class="card" style="background:var(--surface-2);text-align:center">
            <div class="form-row" style="justify-content:center;margin:0.75rem 0">
              ${bsArr.map((v, idx) => {
                const inRange = idx >= bsL && idx <= bsR;
                const isMid = idx === bsMid;
                return `<div style="width:46px;height:46px;display:grid;place-items:center;border-radius:10px;font-weight:800;opacity:${inRange ? 1 : 0.3};background:${isMid ? "#fde68a" : "#fff"};color:#0f172a;border:2px solid ${isMid ? "#dc2626" : "#0891b2"}">${v}</div>`;
              }).join("")}
            </div>
            <p><strong>Trạng thái (L=${bsL}, R=${bsR}, Mid=${bsMid}):</strong> ${bsMsg}</p>
            <button id="bs-step" class="btn btn-tin btn-sm" ${bsL > bsR || bsArr[bsMid] === bsTarget && bsMsg.includes("Tìm thấy") ? "disabled" : ""}>⏭️ Kiểm tra phần tử giữa</button>
          </div>
        `;
        stage.querySelector("#bs-step").onclick = () => {
          bsMid = Math.floor((bsL + bsR) / 2);
          if (bsArr[bsMid] === bsTarget) {
            bsMsg = `🎉 Tìm thấy ${bsTarget} tại vị trí chỉ số ${bsMid}!`;
          } else if (bsArr[bsMid] < bsTarget) {
            bsMsg = `${bsArr[bsMid]} < ${bsTarget} → Bỏ nửa trái, dịch L = ${bsMid + 1}.`;
            bsL = bsMid + 1;
            bsMid = Math.floor((bsL + bsR) / 2);
          } else {
            bsMsg = `${bsArr[bsMid]} > ${bsTarget} → Bỏ nửa phải, dịch R = ${bsMid - 1}.`;
            bsR = bsMid - 1;
            bsMid = Math.floor((bsL + bsR) / 2);
          }
          render();
        };
      }
      stage.querySelectorAll("[data-al]").forEach((b) => { b.onclick = () => { algo = b.dataset.al; render(); }; });
    }

    resetBtn.onclick = () => {
      arr = [8, 3, 6, 2, 9]; i = 0; j = 0; sorted = false; msg = "Nhấn 'Bước tiếp theo' để bắt đầu Sắp xếp nổi bọt.";
      bsL = 0; bsR = 6; bsMid = 3; bsMsg = "Tìm số 23 bằng Tìm kiếm nhị phân.";
      render();
    };
    render();
  }

  // 4. Visual Block Coding
  function mountBlocks(stage, resetBtn) {
    let program = [
      { id: "set_sum", label: "Đặt biến tong = 0", color: "#2563eb" },
      { id: "loop_5", label: "Lặp i từ 1 đến 5: tong = tong + i", color: "#d97706" },
      { id: "print_sum", label: "Xuất kết quả: tong", color: "#16a34a" }
    ];
    let nVal = 5;
    let output = "";

    const palette = [
      { id: "set_sum", label: "Đặt biến tong = 0", color: "#2563eb" },
      { id: "loop_5", label: "Lặp i từ 1 đến N: tong = tong + i", color: "#d97706" },
      { id: "if_even", label: "Nếu N chia hết 2 thì xuất 'N chẵn' ngược lại 'N lẻ'", color: "#7c3aed" },
      { id: "print_sum", label: "Xuất kết quả: tong", color: "#16a34a" }
    ];

    function render() {
      stage.innerHTML = `
        <div class="grid grid-2">
          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.5rem">📦 Kho khối lệnh (Bấm để thêm)</h4>
            <label style="font-size:0.85rem">Giá trị đầu vào N = <input id="blk-n" type="number" min="1" max="20" value="${nVal}" style="width:70px;display:inline-block" class="input"/></label>
            <div class="option-list mt-1">
              ${palette.map((bl) => `
                <button class="btn btn-sm blk-add" data-id="${bl.id}" style="justify-content:flex-start;border-left:5px solid ${bl.color}">+ ${bl.label}</button>
              `).join("")}
            </div>
          </div>

          <div class="card" style="background:var(--surface-2)">
            <div class="flex-between mb-1">
              <h4 style="margin:0">🧩 Chương trình của bạn</h4>
              <button id="blk-clear" class="btn btn-sm">Xóa hết</button>
            </div>
            <div id="blk-list">
              ${program.length === 0 ? `<p class="text-muted">Chưa có khối lệnh nào.</p>` : program.map((bl, idx) => `
                <div class="card flex-between mb-1" style="padding:0.45rem 0.7rem;border-left:5px solid ${bl.color}">
                  <span style="font-size:0.86rem;font-weight:600">${idx + 1}. ${bl.label}</span>
                  <button class="btn btn-sm blk-del" data-i="${idx}">✕</button>
                </div>
              `).join("")}
            </div>
            <button id="blk-run" class="btn btn-tin mt-1">▶️ Chạy chương trình</button>
            ${output ? `<div class="code-block mt-1">${output}</div>` : ""}
          </div>
        </div>
      `;

      stage.querySelector("#blk-n").onchange = (e) => { nVal = Math.max(1, Math.min(20, Number(e.target.value) || 5)); };
      stage.querySelectorAll(".blk-add").forEach((b) => {
        b.onclick = () => {
          const item = palette.find((x) => x.id === b.dataset.id);
          if (item) program.push({ ...item });
          render();
        };
      });
      stage.querySelectorAll(".blk-del").forEach((b) => {
        b.onclick = () => { program.splice(Number(b.dataset.i), 1); render(); };
      });
      stage.querySelector("#blk-clear").onclick = () => { program = []; output = ""; render(); };
      stage.querySelector("#blk-run").onclick = () => {
        let tong = 0;
        const logs = [];
        program.forEach((bl) => {
          if (bl.id === "set_sum") { tong = 0; logs.push("> Đặt tong = 0"); }
          else if (bl.id === "loop_5") {
            for (let i = 1; i <= nVal; i++) tong += i;
            logs.push(`> Chạy vòng lặp i = 1..${nVal} → tong = ${tong}`);
          } else if (bl.id === "if_even") {
            logs.push(nVal % 2 === 0 ? `> Kiểm tra N=${nVal}: N là số CHẴN` : `> Kiểm tra N=${nVal}: N là số LẺ`);
          } else if (bl.id === "print_sum") {
            logs.push(`> KẾT QUẢ XUẤT RA: tong = ${tong}`);
          }
        });
        output = logs.join("\n") || "> Chương trình trống.";
        render();
      };
    }

    resetBtn.onclick = () => {
      nVal = 5; output = "";
      program = [
        { id: "set_sum", label: "Đặt biến tong = 0", color: "#2563eb" },
        { id: "loop_5", label: "Lặp i từ 1 đến 5: tong = tong + i", color: "#d97706" },
        { id: "print_sum", label: "Xuất kết quả: tong", color: "#16a34a" }
      ];
      render();
    };
    render();
  }

  // 5. Spreadsheet Lab
  function mountSpreadsheet(stage, resetBtn) {
    let rows = [
      { name: "Toán", val: 8.5 },
      { name: "Ngữ văn", val: 8.0 },
      { name: "Tin học", val: 9.5 },
      { name: "Tiếng Anh", val: 8.0 }
    ];
    let formula = "=AVERAGE(B1:B4)";

    function evalFormula(f) {
      const nums = rows.map((r) => Number(r.val) || 0);
      const sum = nums.reduce((a, b) => a + b, 0);
      const avg = Math.round((sum / nums.length) * 100) / 100;
      const mx = Math.max(...nums);
      const mn = Math.min(...nums);
      const upper = f.trim().toUpperCase();
      if (upper === "=SUM(B1:B4)") return sum;
      if (upper === "=AVERAGE(B1:B4)") return avg;
      if (upper === "=MAX(B1:B4)") return mx;
      if (upper === "=MIN(B1:B4)") return mn;
      if (upper.startsWith("=IF(")) return avg >= 8 ? "Giỏi" : "Khá/Đạt";
      return "Công thức hỗ trợ: =SUM(B1:B4), =AVERAGE(B1:B4), =MAX(B1:B4), =MIN(B1:B4), =IF(...)";
    }

    function render() {
      const res = evalFormula(formula);
      stage.innerHTML = `
        <div class="grid grid-2">
          <div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Ô</th><th>A (Môn)</th><th>B (Điểm)</th></tr></thead>
                <tbody>
                  ${rows.map((r, i) => `
                    <tr>
                      <td><strong>${i + 1}</strong></td>
                      <td>${r.name}</td>
                      <td><input type="number" step="0.5" min="0" max="10" class="input ss-val" data-i="${i}" value="${r.val}" style="width:90px;padding:0.35rem"/></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div class="mt-1">
              <label style="font-weight:700;font-size:0.86rem">Thanh công thức (fx):</label>
              <input id="ss-fx" class="input mono" value="${formula}" />
              <div class="form-row mt-1">
                <button class="btn btn-sm ss-preset" data-f="=SUM(B1:B4)">=SUM</button>
                <button class="btn btn-sm ss-preset" data-f="=AVERAGE(B1:B4)">=AVERAGE</button>
                <button class="btn btn-sm ss-preset" data-f="=MAX(B1:B4)">=MAX</button>
                <button class="btn btn-sm ss-preset" data-f="=MIN(B1:B4)">=MIN</button>
                <button class="btn btn-sm ss-preset" data-f='=IF(AVERAGE>=8,"Giỏi","Khá")'>=IF</button>
              </div>
              <div class="callout callout-success mt-1">Kết quả công thức: <strong>${res}</strong></div>
            </div>
          </div>

          <div class="sim-canvas-wrap">
            <strong style="margin-bottom:0.4rem">📊 Biểu đồ cột trực quan</strong>
            <canvas id="ss-chart" width="320" height="220" class="sim-canvas"></canvas>
          </div>
        </div>
      `;

      const canvas = stage.querySelector("#ss-chart");
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(30, 185); ctx.lineTo(300, 185); ctx.stroke();

      rows.forEach((r, i) => {
        const h = Math.min(150, Math.max(0, (Number(r.val) || 0) * 15));
        const x = 50 + i * 62;
        ctx.fillStyle = ["#0891b2", "#2563eb", "#16a34a", "#d97706"][i];
        ctx.fillRect(x, 185 - h, 36, h);
        ctx.fillStyle = "#0f172a"; ctx.font = "11px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(r.val, x + 18, 178 - h);
        ctx.fillText(r.name.slice(0, 6), x + 18, 202);
      });

      stage.querySelectorAll(".ss-val").forEach((inp) => {
        inp.oninput = () => { rows[Number(inp.dataset.i)].val = inp.value; render(); };
      });
      stage.querySelector("#ss-fx").onchange = (e) => { formula = e.target.value; render(); };
      stage.querySelectorAll(".ss-preset").forEach((b) => { b.onclick = () => { formula = b.dataset.f; render(); }; });
    }

    resetBtn.onclick = () => {
      rows = [{ name: "Toán", val: 8.5 }, { name: "Ngữ văn", val: 8.0 }, { name: "Tin học", val: 9.5 }, { name: "Tiếng Anh", val: 8.0 }];
      formula = "=AVERAGE(B1:B4)";
      render();
    };
    render();
  }

  // 6. Word Editor Lab
  function mountEditor(stage, resetBtn) {
    const defaultHtml = `<h3 style="text-align:center">BÁO CÁO THỰC HÀNH TIN HỌC 8</h3><p style="text-align:justify">Hôm nay em thực hành định dạng văn bản, chèn bảng và hình ảnh minh họa an toàn trên trình duyệt.</p>`;
    stage.innerHTML = `
      <div class="form-row mb-1">
        <button class="btn btn-sm ed-cmd" data-cmd="bold"><strong>B</strong></button>
        <button class="btn btn-sm ed-cmd" data-cmd="italic"><em>I</em></button>
        <button class="btn btn-sm ed-cmd" data-cmd="underline"><u>U</u></button>
        <button class="btn btn-sm ed-cmd" data-cmd="justifyLeft">Căn trái</button>
        <button class="btn btn-sm ed-cmd" data-cmd="justifyCenter">Căn giữa</button>
        <button class="btn btn-sm ed-cmd" data-cmd="justifyFull">Căn đều</button>
        <button class="btn btn-sm" id="ed-tbl">+ Chèn bảng 2×2</button>
        <button class="btn btn-sm" id="ed-img">+ Chèn hình minh họa</button>
      </div>
      <div id="ed-area" contenteditable="true" class="card" style="min-height:170px;background:var(--surface);outline:none">${defaultHtml}</div>
    `;
    const area = stage.querySelector("#ed-area");
    stage.querySelectorAll(".ed-cmd").forEach((b) => {
      /* execCommand đã lỗi thời nhưng vẫn là cách duy nhất đơn giản cho vùng soạn thảo contenteditable;
         kiểm tra hỗ trợ trước khi gọi để không ném lỗi trên trình duyệt đã bỏ API này. */
      b.onclick = () => {
        area.focus();
        let ok = false;
        try { if (typeof document.execCommand === "function") { document.execCommand(b.dataset.cmd, false, null); ok = true; } } catch (e) { ok = false; }
        if (!ok && window.Math8Utils) window.Math8Utils.showToast("Trình duyệt này không hỗ trợ lệnh định dạng trong mô phỏng soạn thảo.");
      };
    });
    stage.querySelector("#ed-tbl").onclick = () => {
      area.innerHTML += `<table style="margin-top:8px"><tr><th>Nội dung</th><th>Kết quả</th></tr><tr><td>Định dạng</td><td>Hoàn thành</td></tr></table>`;
    };
    stage.querySelector("#ed-img").onclick = () => {
      area.innerHTML += `<div style="text-align:center;margin-top:8px"><svg width="140" height="60" viewBox="0 0 140 60"><rect x="5" y="5" width="130" height="50" rx="8" fill="#cffafe" stroke="#0891b2"/><text x="70" y="35" text-anchor="middle" font-size="12" font-weight="bold">Hình minh họa SVG</text></svg></div>`;
    };
    resetBtn.onclick = () => { area.innerHTML = defaultHtml; };
  }

  // 7. Cybersecurity & Phishing Lab
  function mountSecurity(stage, resetBtn) {
    let pw = "HocTin8!";
    let linkIdx = 0;
    const links = [
      { url: "https://hocmai-thongbao-trungthuong.xyz/login", safe: false, reason: "Đuôi tên miền lạ (.xyz), nội dung dụ trúng thưởng yêu cầu đăng nhập → LỪA ĐẢO (Phishing)." },
      { url: "https://moet.gov.vn", safe: true, reason: "Trang chính thống của Bộ Giáo dục & Đào tạo (.gov.vn) có HTTPS." },
      { url: "http://faceb00k-support-otp.com", safe: false, reason: "Giả mạo chữ 'o' thành '00', dùng HTTP không mã hóa và đòi mã OTP → LỪA ĐẢO." }
    ];

    function checkPw(s) {
      let score = 0;
      if (s.length >= 8) score++;
      if (/[A-Z]/.test(s)) score++;
      if (/[a-z]/.test(s)) score++;
      if (/[0-9]/.test(s)) score++;
      if (/[^A-Za-z0-9]/.test(s)) score++;
      return score;
    }

    function render() {
      const sc = checkPw(pw);
      const label = sc <= 2 ? "Yếu 🔴" : (sc <= 3 ? "Trung bình 🟡" : "Mạnh 🟢");
      const lk = links[linkIdx];

      stage.innerHTML = `
        <div class="grid grid-2">
          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">🔑 Kiểm tra độ mạnh mật khẩu (mẫu giả định)</h4>
            <input id="sec-pw" class="input" value="${pw}" placeholder="Nhập mật khẩu giả định..." />
            <p class="mt-1">Đánh giá: <strong>${label} (${sc}/5 tiêu chí)</strong></p>
            <small class="text-muted">Tiêu chí: ≥8 ký tự, chữ HOA, chữ thường, số, ký tự đặc biệt.</small>
          </div>
          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">🕵️ Nhận diện đường link lừa đảo</h4>
            <div class="code-block" style="font-size:0.8rem">${lk.url}</div>
            <div class="form-row mt-1">
              <button class="btn btn-sm sec-chk" data-ans="true">An toàn ✅</button>
              <button class="btn btn-sm sec-chk" data-ans="false">Giả mạo / Lừa đảo ⚠️</button>
              <button class="btn btn-sm" id="sec-next">Link khác →</button>
            </div>
            <div id="sec-fb" class="mt-1"></div>
          </div>
        </div>
      `;
      stage.querySelector("#sec-pw").oninput = (e) => { pw = e.target.value; render(); };
      stage.querySelectorAll(".sec-chk").forEach((b) => {
        b.onclick = () => {
          const userSafe = b.dataset.ans === "true";
          const ok = userSafe === lk.safe;
          stage.querySelector("#sec-fb").innerHTML = `<div class="callout ${ok ? "callout-success" : "callout-danger"}">${ok ? "✅ Chính xác!" : "❌ Chưa đúng!"} ${lk.reason}</div>`;
        };
      });
      stage.querySelector("#sec-next").onclick = () => { linkIdx = (linkIdx + 1) % links.length; render(); };
    }
    resetBtn.onclick = () => { pw = "HocTin8!"; linkIdx = 0; render(); };
    render();
  }

  // 8. Typing Speed Game
  function mountTyping(stage, resetBtn) {
    const sentences = [
      "Thuật toán tuần tự rẽ nhánh và vòng lặp",
      "Bảo mật tài khoản bằng xác thực hai yếu tố",
      "Bảng tính dùng hàm SUM và AVERAGE",
      "CPU xử lý lệnh và RAM lưu trữ tạm thời"
    ];
    let cur = 0, timeLeft = 45, timerId = null, running = false, charsOk = 0;

    function renderIdle() {
      clearInterval(timerId);
      running = false;
      stage.innerHTML = `
        <div class="card" style="text-align:center">
          <h3>⌨️ Luyện gõ phím Tin học 8 (45 giây)</h3>
          <p class="text-muted">Gõ chính xác các câu hiển thị để đo tốc độ WPM!</p>
          <button id="tp-start" class="btn btn-tin btn-lg">🚀 Bắt đầu gõ</button>
        </div>
      `;
      stage.querySelector("#tp-start").onclick = start;
    }

    function start() {
      cur = 0; timeLeft = 45; charsOk = 0; running = true;
      renderPlay();
      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        const tEl = stage.querySelector("#tp-time");
        if (tEl) tEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerId);
          running = false;
          const wpm = Math.round((charsOk / 5) / (45 / 60));
          stage.innerHTML = `
            <div class="card" style="text-align:center">
              <h3>🏁 Hoàn thành!</h3>
              <p style="font-size:1.4rem;font-weight:800;color:#0891b2">Tốc độ: ~${wpm} WPM (${charsOk} ký tự đúng)</p>
              <button id="tp-again" class="btn btn-tin">🔄 Luyện lại</button>
            </div>
          `;
          stage.querySelector("#tp-again").onclick = start;
        }
      }, 1000);
    }

    function renderPlay() {
      if (!running) return;
      const target = sentences[cur % sentences.length];
      stage.innerHTML = `
        <div class="card" style="background:var(--surface-2)">
          <div class="flex-between mb-1">
            <span class="badge badge-tin">⏱️ Còn: <strong id="tp-time">${timeLeft}</strong>s</span>
            <span class="badge badge-success">✅ Ký tự đúng: ${charsOk}</span>
          </div>
          <div class="callout" style="font-size:1.1rem;font-weight:700">${target}</div>
          <input id="tp-in" class="input" placeholder="Gõ chính xác câu trên tại đây..." autocomplete="off" />
        </div>
      `;
      const inp = stage.querySelector("#tp-in");
      inp.focus();
      inp.oninput = () => {
        if (inp.value === target) {
          charsOk += target.length;
          cur++;
          renderPlay();
        }
      };
    }

    resetBtn.onclick = renderIdle;
    renderIdle();
  }

  window.Tin8Sims = {
    list: TIN_SIM_LIST,
    renderSimulation
  };
})();
