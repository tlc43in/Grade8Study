(function () {
  const VAN_SIM_LIST = [
    {
      id: "vsim-mindmap",
      title: "1. Sơ đồ tư duy Văn bản",
      icon: "🗺️",
      summary: "Bấm vào các nhánh để khám phá nhanh Tác giả, Nhân vật, Sự kiện, Nghệ thuật và Thông điệp của tác phẩm.",
      steps: [
        "Bước 1: Chọn tác phẩm muốn ôn tập ở danh sách phía trên.",
        "Bước 2: Bấm lần lượt vào 5 nhánh (Tác giả, Nhân vật, Sự kiện, Nghệ thuật, Chủ đề) để xem chi tiết.",
        "Bước 3: Tự nhẩm lại toàn bộ sơ đồ trước khi trả lời câu hỏi bên dưới."
      ],
      safetyTip: "Khi tóm tắt tác phẩm trên sơ đồ tư duy, dùng từ khóa ngắn gọn, trích dẫn chính xác tên tác giả và không xuyên tạc nội dung nhân văn của văn bản.",
      question: {
        prompt: "Nhánh nào trong sơ đồ tư duy giúp ta trả lời câu hỏi 'Tác phẩm muốn gửi gắm bài học gì đến người đọc?'",
        options: ["Chủ đề & Thông điệp", "Hoàn cảnh sáng tác", "Biện pháp nghệ thuật", "Độ dài văn bản"],
        answer: 0,
        explain: "Chủ đề & Thông điệp khái quát tư tưởng cốt lõi và bài học nhân văn mà tác giả gửi gắm."
      }
    },
    {
      id: "vsim-timeline",
      title: "2. Dòng thời gian Truyện",
      icon: "⏳",
      summary: "Sắp xếp các sự kiện chính của truyện theo đúng trình tự thời gian để nắm vững cốt truyện.",
      steps: [
        "Bước 1: Chọn truyện (*Lão Hạc* hoặc *Tức nước vỡ bờ*).",
        "Bước 2: Dùng nút ⬆️ / ⬇️ để sắp xếp các thẻ sự kiện từ mở đầu đến kết thúc.",
        "Bước 3: Nhấn 'Kiểm tra trình tự' để đối chiếu với cốt truyện gốc."
      ],
      safetyTip: "Kể lại cốt truyện cần trung thành với diễn biến gốc, không thêm chi tiết bạo lực hay phản cảm ngoài tác phẩm.",
      question: {
        prompt: "Trong <em>Tức nước vỡ bờ</em>, sự kiện nào diễn ra ngay trước khi chị Dậu quật ngã tên cai lệ?",
        options: [
          "Chị Dậu thiết tha van xin nhưng cai lệ vẫn xông vào định trói anh Dậu",
          "Anh Dậu chạy ra đồng làm việc",
          "Lí trưởng đến tặng gạo cho nhà chị Dậu",
          "Chị Dậu đi chợ bán khoai"
        ],
        answer: 0,
        explain: "Chính sự tàn ác của cai lệ khi không màng lời van xin mà xông vào đánh trói anh Dậu đã làm 'tức nước vỡ bờ'."
      }
    },
    {
      id: "vsim-character",
      title: "3. Phân tích Nhân vật tương tác",
      icon: "🎭",
      summary: "Chọn nhân vật văn học để khám phá đặc điểm tính cách, dẫn chứng tiêu biểu và nghệ thuật xây dựng nhân vật.",
      steps: [
        "Bước 1: Chọn nhân vật (Bé Hồng, Chị Dậu, Lão Hạc, Ông đồ).",
        "Bước 2: Chuyển qua lại các thẻ Đặc điểm – Dẫn chứng – Nghệ thuật – Đánh giá.",
        "Bước 3: Ghi nhớ ít nhất 1 dẫn chứng nguyên văn để dùng khi viết đoạn văn."
      ],
      safetyTip: "Khi nhận xét nhân vật phản diện (như bà cô hay cai lệ), dùng ngôn ngữ phân tích văn học khách quan, không dùng từ ngữ thô tục.",
      question: {
        prompt: "Khi phân tích nhân vật văn học, yếu tố nào giúp nhận xét của em có sức thuyết phục nhất?",
        options: [
          "Kết hợp nêu đặc điểm tính cách kèm dẫn chứng chi tiết, lời thoại trong văn bản",
          "Chỉ kể lại tên nhân vật nhiều lần",
          "Chỉ viết cảm xúc chung chung không có dẫn chứng",
          "Đoán tính cách nhân vật không cần đọc truyện"
        ],
        answer: 0,
        explain: "Mọi nhận xét về nhân vật đều cần có dẫn chứng cụ thể (hành động, lời nói, tâm trạng) từ tác phẩm."
      }
    },
    {
      id: "vsim-compare",
      title: "4. So sánh Hai văn bản / Hai nhân vật",
      icon: "⚖️",
      summary: "Đặt hai tác phẩm hoặc hai nhân vật lên bảng tiêu chí để thấy rõ điểm giống và nét độc đáo riêng.",
      steps: [
        "Bước 1: Chọn cặp so sánh (Chiếu dời đô vs Nước Đại Việt ta; Lão Hạc vs Chị Dậu; Đập đá ở Côn Lôn vs Khi con tu hú).",
        "Bước 2: Bấm vào từng tiêu chí (Hoàn cảnh, Tư tưởng, Nghệ thuật) để xem đối chiếu.",
        "Bước 3: Rút ra điểm chung và điểm riêng nổi bật."
      ],
      safetyTip: "So sánh văn học nhằm tôn vinh nét đẹp riêng của mỗi tác phẩm, tránh chê bai phiến diện.",
      question: {
        prompt: "Điểm chung lớn nhất giữa <em>Chiếu dời đô</em> và <em>Nước Đại Việt ta</em> là gì?",
        options: [
          "Đều là văn nghị luận trung đại mẫu mực, thể hiện tầm nhìn và lòng yêu nước sâu sắc",
          "Đều viết bằng thể thơ lục bát",
          "Đều kể chuyện về tuổi thơ",
          "Đều là văn bản thông tin khoa học"
        ],
        answer: 0,
        explain: "Cả hai đều là áng văn nghị luận trung đại xuất sắc vì lợi ích và chủ quyền dân tộc."
      }
    },
    {
      id: "vsim-writing",
      title: "5. Phòng Luyện viết Tương tác",
      icon: "✍️",
      summary: "Chọn đề bài, sắp xếp dàn ý bằng thẻ kéo/chuyển vị trí, viết đoạn văn và nhận gợi ý kiểm tra tự động.",
      steps: [
        "Bước 1: Chọn đề bài (Biểu cảm, Tự sự, Nghị luận hoặc Thuyết minh).",
        "Bước 2: Sắp xếp các thẻ ý theo thứ tự Mở – Thân – Kết.",
        "Bước 3: Viết đoạn văn vào khung soạn thảo và nhấn 'Phân tích đoạn văn' để nhận gợi ý."
      ],
      safetyTip: "Luôn sử dụng ngôn từ trong sáng, chân thành, tích cực; tôn trọng chuẩn mực chính tả tiếng Việt và không sao chép nguyên văn bài mẫu.",
      question: {
        prompt: "Để đoạn văn nghị luận hoặc biểu cảm mạch lạc, câu đầu tiên của đoạn diễn dịch nên làm nhiệm vụ gì?",
        options: [
          "Nêu khái quát ý chính (câu chủ đề) của cả đoạn",
          "Kể một chuyện không liên quan để câu giờ",
          "Chỉ ghi một dấu chấm hỏi",
          "Lặp lại đề bài nguyên văn không biến đổi"
        ],
        answer: 0,
        explain: "Câu chủ đề ở đầu đoạn diễn dịch định hướng toàn bộ các câu triển khai phía sau."
      }
    },
    {
      id: "vsim-dialogue",
      title: "6. Mô phỏng Hội thoại – Nói & Nghe",
      icon: "🗣️",
      summary: "Thực hành xử lý tình huống giao tiếp học đường và đời sống với thái độ lắng nghe, phản biện văn minh.",
      steps: [
        "Bước 1: Đọc tình huống giao tiếp đang hiển thị.",
        "Bước 2: Chọn lời thoại/cách ứng xử bạn cho là phù hợp nhất.",
        "Bước 3: Xem phản hồi về tác động tâm lý và gợi ý cách nói khéo léo hơn."
      ],
      safetyTip: "Trong giao tiếp thực tế và trực tuyến, luôn giữ thái độ bình tĩnh, tôn trọng, tránh lời nói gây tổn thương hoặc công kích cá nhân.",
      question: {
        prompt: "Khi cần từ chối một lời đề nghị của bạn thân mà không làm bạn buồn, em nên áp dụng biện pháp nào?",
        options: [
          "Nói giảm nói tránh, giải thích lý do chân thành và gợi ý phương án thay thế",
          "Nói thẳng thừng bằng giọng cáu gắt",
          "Im lặng bỏ đi không giải thích",
          "Đồng ý cho xong rồi không làm"
        ],
        answer: 0,
        explain: "Nói giảm nói tránh kết hợp lý do chân thành giúp giữ gìn tình bạn và thể hiện sự tôn trọng."
      }
    },
    {
      id: "vsim-theater",
      title: "7. Sân khấu hóa Tác phẩm",
      icon: "🎬",
      summary: "Nhập vai nhân vật trong phân cảnh kịch tính (*Tức nước vỡ bờ*, *Trong lòng mẹ*) để hiểu rõ xung đột truyện.",
      steps: [
        "Bước 1: Chọn phân cảnh tác phẩm muốn diễn lại.",
        "Bước 2: Bấm chọn nhân vật và lời thoại tiếp theo theo đúng diễn biến tâm lý.",
        "Bước 3: Quan sát thanh 'Mức độ xung đột' và lời bình nghệ thuật sau mỗi lượt thoại."
      ],
      safetyTip: "Khi diễn kịch hay sân khấu hóa trên lớp, tập trung thể hiện nội tâm và thông điệp nhân văn, tránh cường điệu bạo lực.",
      question: {
        prompt: "Đỉnh điểm xung đột trong cảnh chị Dậu đối đầu với cai lệ dạy cho người đọc điều gì?",
        options: [
          "Sức mạnh phản kháng tiềm tàng của người phụ nữ hiền lành khi bảo vệ người thân yêu",
          "Cai lệ là người tốt bụng",
          "Chị Dậu thích gây gổ với hàng xóm",
          "Không có xung đột nào xảy ra"
        ],
        answer: 0,
        explain: "Tình thương chồng con và sự dồn nén quá mức đã biến người phụ nữ nhẫn nhục thành người phản kháng mạnh mẽ."
      }
    },
    {
      id: "vsim-wordgame",
      title: "8. Trò chơi Ngôn ngữ Tiếng Việt",
      icon: "🎮",
      summary: "Thử thách 45 giây nhận diện biện pháp tu từ, từ tượng hình/tượng thanh, kiểu câu và sửa lỗi ngữ pháp!",
      steps: [
        "Bước 1: Nhấn 'Bắt đầu chơi' để khởi động đồng hồ 45 giây.",
        "Bước 2: Chọn đáp án đúng thật nhanh để tích lũy chuỗi Combo.",
        "Bước 3: Xem lại câu hỏi vận dụng bên dưới sau khi kết thúc lượt chơi."
      ],
      safetyTip: "Giữ gìn sự trong sáng của tiếng Việt: dùng từ đúng nghĩa, đúng ngữ cảnh và hạn chế pha trộn ngôn ngữ thiếu chuẩn mực khi viết văn.",
      question: {
        prompt: "Từ nào sau đây là từ tượng thanh mô phỏng tiếng nước chảy?",
        options: ["róc rách", "lênh khênh", "khúc khuỷu", "mũm mĩm"],
        answer: 0,
        explain: "'róc rách' mô phỏng âm thanh của dòng suối nhỏ chảy qua khe đá."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = VAN_SIM_LIST.find((s) => s.id === simId) || VAN_SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="vsim-mode-guided" class="btn btn-sm ${isGuided ? "btn-van" : ""}">🧭 Có hướng dẫn</button>
            <button id="vsim-mode-free" class="btn btn-sm ${!isGuided ? "btn-van" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="vsim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-1">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.2rem">
              ${sim.steps.map((st) => `<li>${st}</li>`).join("")}
            </ul>
          </div>
        ` : `<div class="callout callout-success mb-1"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể tự do khám phá, thử các phương án và sáng tạo nội dung!</div>`}

        <div class="callout callout-warning mb-2" style="font-size:0.88rem">
          🛡️ <strong>Gợi ý an toàn nội dung &amp; ngôn từ:</strong> ${sim.safetyTip}
        </div>

        <div id="vsim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.45rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="vsim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="vsim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#vsim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#vsim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#vsim-q-options .option-btn");
    const fb = container.querySelector("#vsim-q-feedback");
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

    const stage = container.querySelector("#vsim-stage");
    const resetBtn = container.querySelector("#vsim-reset-btn");

    if (sim.id === "vsim-mindmap") mountMindmap(stage, resetBtn);
    else if (sim.id === "vsim-timeline") mountTimeline(stage, resetBtn);
    else if (sim.id === "vsim-character") mountCharacter(stage, resetBtn);
    else if (sim.id === "vsim-compare") mountCompare(stage, resetBtn);
    else if (sim.id === "vsim-writing") mountWritingRoom(stage, resetBtn);
    else if (sim.id === "vsim-dialogue") mountDialogue(stage, resetBtn);
    else if (sim.id === "vsim-theater") mountTheater(stage, resetBtn);
    else if (sim.id === "vsim-wordgame") mountWordGame(stage, resetBtn);
  }

  // 1. Mindmap
  function mountMindmap(stage, resetBtn) {
    const works = {
      "toi-di-hoc": {
        name: "Tôi đi học (Thanh Tịnh)",
        branches: {
          "Tác giả & Hoàn cảnh": "Thanh Tịnh (1911–1988), in trong tập <em>Quê mẹ</em> (1941). Phong cách nhẹ nhàng, giàu chất thơ.",
          "Nhân vật": "Nhân vật 'tôi' (hồi hộp, bỡ ngỡ, trong sáng); Mẹ (dịu dàng, âu yếm dắt tay con); Ông đốc (từ tốn, nhân hậu).",
          "Sự kiện chính": "Trên con đường làng tới trường → Sân trường đông vui → Xếp hàng vào lớp và đón giờ học đầu tiên.",
          "Nghệ thuật": "Kết hợp tự sự + miêu tả + biểu cảm; so sánh tinh tế ('như mấy cành hoa tươi', 'như con chim con').",
          "Chủ đề & Thông điệp": "Kỷ niệm thiêng liêng ngày đầu đến trường, nuôi dưỡng tình yêu học tập và lòng biết ơn thầy cô, cha mẹ."
        }
      },
      "lao-hac": {
        name: "Lão Hạc (Nam Cao)",
        branches: {
          "Tác giả & Hoàn cảnh": "Nam Cao (1915–1951), viết năm 1943 – bức tranh hiện thực nông thôn trước Cách mạng tháng Tám.",
          "Nhân vật": "Lão Hạc (nghèo khổ, thương con, giàu tự trọng); Ông giáo (nhân hậu, thấu cảm); Cậu Vàng (kỷ vật tình phụ tử).",
          "Sự kiện chính": "Con trai đi đồn điền → Lão bán cậu Vàng trong đau đớn → Gửi tiền và vườn cho ông giáo → Cái chết dữ dội.",
          "Nghệ thuật": "Ngôi kể thứ nhất qua ông giáo, miêu tả tâm lý bậc thầy, ngôn ngữ đối thoại – độc thoại nội tâm sâu sắc.",
          "Chủ đề & Thông điệp": "Trân trọng vẻ đẹp nhân phẩm của người nông dân nghèo: dù đói khổ vẫn giữ trọn lòng tự trọng và tình thương con."
        }
      },
      "que-huong": {
        name: "Quê hương (Tế Hanh)",
        branches: {
          "Tác giả & Hoàn cảnh": "Tế Hanh (1921–2009), viết năm 1939 khi tác giả mới 18 tuổi đang học xa nhà tại Huế.",
          "Nhân vật": "Người dân chài làn da ngăm rám nắng, nồng thắm vị biển; hình ảnh con thuyền và cánh buồm mang hồn làng.",
          "Sự kiện chính": "Cảnh đoàn thuyền ra khơi lúc bình minh → Cảnh thuyền cá trở về tấp nập → Nỗi nhớ quê hương da diết.",
          "Nghệ thuật": "Thể thơ 8 chữ hiện đại, so sánh ('như mảnh hồn làng'), nhân hóa, ẩn dụ chuyển đổi cảm giác.",
          "Chủ đề & Thông điệp": "Tình yêu quê hương sâu nặng, gắn bó máu thịt với thiên nhiên và người lao động."
        }
      }
    };

    let curWork = "toi-di-hoc", curBranch = "Tác giả & Hoàn cảnh";
    function render() {
      const w = works[curWork];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${Object.entries(works).map(([k, v]) => `
            <button class="btn btn-sm ${curWork === k ? "btn-van" : ""}" data-wk="${k}">${v.name}</button>
          `).join("")}
        </div>
        <div class="card" style="background:var(--surface-2);text-align:center">
          <div style="display:inline-block;padding:0.65rem 1.25rem;border-radius:12px;background:#0f766e;color:#fff;font-weight:800;margin-bottom:0.6rem">
            📖 ${w.name}
          </div>
          <div class="mindmap-branches" style="justify-content:center">
            ${Object.keys(w.branches).map((br) => `
              <button class="mindmap-node ${curBranch === br ? "active" : ""}" data-br="${br}">${br}</button>
            `).join("")}
          </div>
          <div class="callout callout-success" style="text-align:left">
            <strong>📌 ${curBranch}:</strong><br/>${w.branches[curBranch]}
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-wk]").forEach((b) => {
        b.onclick = () => { curWork = b.dataset.wk; curBranch = Object.keys(works[curWork].branches)[0]; render(); };
      });
      stage.querySelectorAll("[data-br]").forEach((b) => {
        b.onclick = () => { curBranch = b.dataset.br; render(); };
      });
    }
    resetBtn.onclick = () => { curWork = "toi-di-hoc"; curBranch = "Tác giả & Hoàn cảnh"; render(); };
    render();
  }

  // 2. Story Timeline
  function mountTimeline(stage, resetBtn) {
    const stories = {
      laohac: {
        name: "Lão Hạc (Nam Cao)",
        correct: [
          "1. Con trai lão Hạc phẫn chí bỏ đi làm phu đồn điền cao su, để lại cậu Vàng.",
          "2. Vì túng quẫn và ốm đau, lão Hạc đành bán cậu Vàng rồi òa khóc vì ân hận.",
          "3. Lão mang 30 đồng bạc và văn tự mảnh vườn sang gửi ông giáo giữ hộ cho con.",
          "4. Lão xin Binh Tư ít bả chó và kết thúc cuộc đời trong đau đớn để giữ trọn tự trọng."
        ]
      },
      tucnuoc: {
        name: "Tức nước vỡ bờ (Ngô Tất Tố)",
        correct: [
          "1. Anh Dậu ốm nặng vừa tỉnh dậy, chị Dậu múc bát cháo đặt trước mặt chồng.",
          "2. Cai lệ và người nhà lí trưởng sầm sập xông vào đòi sưu, quát tháo ầm ĩ.",
          "3. Chị Dậu run run van xin nhưng cai lệ vẫn bịch vào ngực chị và sấn đến trói anh Dậu.",
          "4. Tức nước vỡ bờ, chị Dậu vùng lên túm cổ cai lệ ấn dúi ra cửa và quật ngã người nhà lí trưởng."
        ]
      }
    };

    let curKey = "laohac";
    let items = [];

    function shuffleOrder() {
      const arr = stories[curKey].correct.slice();
      // Deterministic non-sorted shuffle
      items = [arr[2], arr[0], arr[3], arr[1]];
    }

    function render() {
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${Object.entries(stories).map(([k, v]) => `
            <button class="btn btn-sm ${curKey === k ? "btn-van" : ""}" data-st="${k}">${v.name}</button>
          `).join("")}
        </div>
        <div class="grid" style="gap:0.5rem">
          ${items.map((txt, idx) => `
            <div class="card flex-between" style="padding:0.7rem 0.9rem;background:var(--surface-2)">
              <span>${txt}</span>
              <div class="form-row">
                <button class="btn btn-sm tl-up" data-i="${idx}" ${idx === 0 ? "disabled" : ""}>⬆️</button>
                <button class="btn btn-sm tl-dn" data-i="${idx}" ${idx === items.length - 1 ? "disabled" : ""}>⬇️</button>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="form-row mt-1">
          <button id="tl-check" class="btn btn-van btn-sm">✅ Kiểm tra trình tự</button>
          <button id="tl-solve" class="btn btn-sm">📖 Xem thứ tự đúng</button>
        </div>
        <div id="tl-fb" class="mt-1"></div>
      `;

      stage.querySelectorAll("[data-st]").forEach((b) => {
        b.onclick = () => { curKey = b.dataset.st; shuffleOrder(); render(); };
      });
      stage.querySelectorAll(".tl-up").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          [items[i - 1], items[i]] = [items[i], items[i - 1]];
          render();
        };
      });
      stage.querySelectorAll(".tl-dn").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          [items[i + 1], items[i]] = [items[i], items[i + 1]];
          render();
        };
      });
      stage.querySelector("#tl-check").onclick = () => {
        const ok = items.every((t, i) => t === stories[curKey].correct[i]);
        stage.querySelector("#tl-fb").innerHTML = ok
          ? `<div class="callout callout-success">🎉 Tuyệt vời! Bạn đã sắp xếp đúng trình tự cốt truyện.</div>`
          : `<div class="callout callout-danger">❌ Thứ tự chưa khớp hoàn toàn. Hãy chú ý số thứ tự diễn biến tâm lý từ mở đầu đến cao trào nhé!</div>`;
      };
      stage.querySelector("#tl-solve").onclick = () => {
        items = stories[curKey].correct.slice();
        render();
      };
    }

    shuffleOrder();
    resetBtn.onclick = () => { shuffleOrder(); render(); };
    render();
  }

  // 3. Character Analyzer
  function mountCharacter(stage, resetBtn) {
    const chars = [
      {
        id: "behong", name: "Bé Hồng (Trong lòng mẹ)",
        traits: "Nhạy cảm, thông minh, giàu tình yêu thương mẹ và căm ghét hủ tục phong kiến.",
        evidence: "Không tin lời gièm pha của bà cô; khi gặp mẹ thì 'chạy theo, thở hồng hộc', cảm nhận hơi ấm tình mẫu tử.",
        art: "Miêu tả nội tâm tinh tế kết hợp động từ mạnh và hình ảnh so sánh giàu cảm xúc.",
        comment: "Đại diện cho tuổi thơ chịu nhiều thiệt thòi nhưng có trái tim nhân hậu, khao khát yêu thương."
      },
      {
        id: "chidau", name: "Chị Dậu (Tức nước vỡ bờ)",
        traits: "Hiền dịu, thương chồng con hết mực nhưng kiên cường, mạnh mẽ khi bị dồn đến bước đường cùng.",
        evidence: "Nhường phần ăn, nấu cháo cho chồng; ban đầu van xin ('Cháu van ông') rồi vùng lên quật ngã cai lệ ('Mày trói ngay chồng bà đi...').",
        art: "Nghệ thuật tương phản trong lời nói, hành động; thay đổi cách xưng hô sắc nét.",
        comment: "Tiêu biểu cho vẻ đẹp và sức sống tiềm tàng của người phụ nữ nông dân Việt Nam."
      },
      {
        id: "laohac", name: "Lão Hạc (Lão Hạc)",
        traits: "Hiền lành, chất phác, hết lòng thương con và giữ trọn lòng tự trọng đến phút cuối.",
        evidence: "Đau đớn khóc khi bán cậu Vàng; gửi ông giáo 30 đồng bạc lo ma chay và giữ mảnh vườn cho con.",
        art: "Khắc họa ngoại hình ('mặt co rúm lại') và diễn biến tâm lý chân thực qua lời kể của ông giáo.",
        comment: "Khẳng định phẩm chất cao quý ẩn sau vẻ ngoài nghèo khổ của người nông dân."
      },
      {
        id: "ongdo", name: "Ông đồ (Ông đồ)",
        traits: "Tài hoa, cần mẫn giữ nét chữ đẹp của dân tộc nhưng dần cô đơn, bị lãng quên.",
        evidence: "'Bao nhiêu người thuê viết / Tấm tắc ngợi khen tài' đối lập với 'Người thuê viết nay đâu?'.",
        art: "Tả cảnh ngụ tình ('Giấy đỏ buồn không thắm / Mực đọng trong nghiên sầu'), kết cấu đầu cuối tương ứng.",
        comment: "Gợi niềm thương cảm sâu sắc trước sự mai một của một giá trị văn hóa truyền thống."
      }
    ];
    let selId = "behong";

    function render() {
      const c = chars.find((x) => x.id === selId);
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${chars.map((x) => `<button class="btn btn-sm ${x.id === selId ? "btn-van" : ""}" data-ch="${x.id}">${x.name}</button>`).join("")}
        </div>
        <div class="grid grid-2">
          <div class="card" style="background:var(--surface-2)"><strong>🌟 Đặc điểm tính cách</strong><p style="margin:0.35rem 0 0">${c.traits}</p></div>
          <div class="card" style="background:var(--surface-2)"><strong>📖 Dẫn chứng tiêu biểu</strong><p style="margin:0.35rem 0 0">${c.evidence}</p></div>
          <div class="card" style="background:var(--surface-2)"><strong>🎨 Nghệ thuật khắc họa</strong><p style="margin:0.35rem 0 0">${c.art}</p></div>
          <div class="card" style="background:var(--surface-2)"><strong>💬 Nhận xét &amp; Ý nghĩa</strong><p style="margin:0.35rem 0 0">${c.comment}</p></div>
        </div>
      `;
      stage.querySelectorAll("[data-ch]").forEach((b) => {
        b.onclick = () => { selId = b.dataset.ch; render(); };
      });
    }
    resetBtn.onclick = () => { selId = "behong"; render(); };
    render();
  }

  // 4. Compare 2 Texts / Characters
  function mountCompare(stage, resetBtn) {
    const pairs = [
      {
        id: "nghiluan", label: "Chiếu dời đô vs Nước Đại Việt ta",
        aName: "Chiếu dời đô (Lý Công Uẩn – 1010)", bName: "Nước Đại Việt ta (Nguyễn Trãi – 1428)",
        rows: [
          ["Thể loại", "Chiếu (ban bố chủ trương lớn)", "Cáo (tổng kết chiến thắng, tuyên bố độc lập)"],
          ["Mục đích", "Thuyết phục dời đô từ Hoa Lư về Đại La", "Khẳng định chân lý độc lập dân tộc & nhân nghĩa"],
          ["Điểm chung", "Văn chính luận trung đại mẫu mực, lập luận chặt chẽ, giàu lòng tự hào dân tộc", "Văn chính luận trung đại mẫu mực, lập luận chặt chẽ, giàu lòng tự hào dân tộc"]
        ]
      },
      {
        id: "nhanvat", label: "Lão Hạc vs Chị Dậu",
        aName: "Lão Hạc (Nam Cao)", bName: "Chị Dậu (Ngô Tất Tố)",
        rows: [
          ["Hoàn cảnh", "Nghèo đói, cô độc, con trai đi đồn điền", "Bị sưu thuế đè nặng, chồng ốm liệt giường"],
          ["Cách ứng xử", "Âm thầm hy sinh, giữ lòng tự trọng", "Vùng lên phản kháng trực diện bọn tay sai"],
          ["Điểm chung", "Người nông dân giàu tình yêu thương gia đình và phẩm chất cao đẹp", "Người nông dân giàu tình yêu thương gia đình và phẩm chất cao đẹp"]
        ]
      }
    ];
    let pairId = "nghiluan";

    function render() {
      const p = pairs.find((x) => x.id === pairId);
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${pairs.map((x) => `<button class="btn btn-sm ${x.id === pairId ? "btn-van" : ""}" data-pr="${x.id}">${x.label}</button>`).join("")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tiêu chí</th><th>${p.aName}</th><th>${p.bName}</th></tr></thead>
            <tbody>
              ${p.rows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
      stage.querySelectorAll("[data-pr]").forEach((b) => {
        b.onclick = () => { pairId = b.dataset.pr; render(); };
      });
    }
    resetBtn.onclick = () => { pairId = "nghiluan"; render(); };
    render();
  }

  // 5. Interactive Writing Room
  function mountWritingRoom(stage, resetBtn) {
    const prompts = [
      {
        id: "w-nl", title: "Nghị luận: Bảo vệ môi trường học đường",
        cards: [
          "Mở bài: Nêu vấn đề giữ gìn trường lớp xanh – sạch – đẹp.",
          "Thân bài 1: Thực trạng xả rác, dùng đồ nhựa một lần.",
          "Thân bài 2: Giải pháp phân loại rác, trồng cây, dùng bình nước cá nhân.",
          "Kết bài: Khẳng định trách nhiệm và kêu gọi hành động."
        ],
        keywords: ["môi trường", "rác", "học sinh", "hành động", "trách nhiệm"]
      },
      {
        id: "w-bc", title: "Biểu cảm: Cảm nhận về tình mẫu tử trong 'Trong lòng mẹ'",
        cards: [
          "Mở bài: Giới thiệu đoạn trích 'Trong lòng mẹ' và tình mẫu tử thiêng liêng.",
          "Thân bài 1: Nỗi đau của bé Hồng trước lời cay nghiệt của bà cô.",
          "Thân bài 2: Niềm hạnh phúc vỡ òa khi bé Hồng được sà vào lòng mẹ.",
          "Kết bài: Khẳng định sức mạnh kỳ diệu của tình mẹ."
        ],
        keywords: ["bé hồng", "mẹ", "tình mẫu tử", "hạnh phúc", "nguyên hồng"]
      }
    ];
    let curP = prompts[0];
    let outline = [curP.cards[1], curP.cards[0], curP.cards[3], curP.cards[2]];
    let draft = "";

    function render() {
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${prompts.map((p) => `<button class="btn btn-sm ${p.id === curP.id ? "btn-van" : ""}" data-wp="${p.id}">${p.title}</button>`).join("")}
        </div>
        <div class="grid grid-2">
          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.5rem">1. Sắp xếp thẻ dàn ý (Mở → Thân → Kết)</h4>
            ${outline.map((c, i) => `
              <div class="card flex-between mb-1" style="padding:0.55rem 0.75rem">
                <span style="font-size:0.88rem">${c}</span>
                <div class="form-row">
                  <button class="btn btn-sm wr-up" data-i="${i}" ${i === 0 ? "disabled" : ""}>⬆️</button>
                  <button class="btn btn-sm wr-dn" data-i="${i}" ${i === outline.length - 1 ? "disabled" : ""}>⬇️</button>
                </div>
              </div>
            `).join("")}
            <button id="wr-check-ol" class="btn btn-sm btn-van">Kiểm tra dàn ý</button>
            <div id="wr-ol-fb" class="mt-1"></div>
          </div>

          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.5rem">2. Viết đoạn văn (5–8 câu)</h4>
            <textarea id="wr-text" placeholder="Viết đoạn văn của em tại đây...">${window.Math8Utils.escapeHtml(draft)}</textarea>
            <div class="form-row mt-1">
              <button id="wr-analyze" class="btn btn-sm btn-primary">🔍 Phân tích &amp; Gợi ý sửa bài</button>
            </div>
            <div id="wr-fb" class="mt-1"></div>
          </div>
        </div>
      `;

      stage.querySelectorAll("[data-wp]").forEach((b) => {
        b.onclick = () => {
          curP = prompts.find((x) => x.id === b.dataset.wp);
          outline = [curP.cards[1], curP.cards[0], curP.cards[3], curP.cards[2]];
          render();
        };
      });
      stage.querySelectorAll(".wr-up").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          draft = stage.querySelector("#wr-text").value;
          [outline[i - 1], outline[i]] = [outline[i], outline[i - 1]];
          render();
        };
      });
      stage.querySelectorAll(".wr-dn").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          draft = stage.querySelector("#wr-text").value;
          [outline[i + 1], outline[i]] = [outline[i], outline[i + 1]];
          render();
        };
      });
      stage.querySelector("#wr-check-ol").onclick = () => {
        const ok = outline.every((c, i) => c === curP.cards[i]);
        stage.querySelector("#wr-ol-fb").innerHTML = ok
          ? `<div class="callout callout-success">✅ Dàn ý chuẩn Mở – Thân – Kết!</div>`
          : `<div class="callout callout-warning">💡 Gợi ý: Mở bài luôn đứng đầu, Kết bài đứng cuối.</div>`;
      };
      stage.querySelector("#wr-analyze").onclick = () => {
        draft = stage.querySelector("#wr-text").value.trim();
        const words = draft ? draft.split(/\s+/).length : 0;
        const sentences = draft ? draft.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
        const lower = draft.toLowerCase();
        const hitKw = curP.keywords.filter((k) => lower.includes(k));
        const hasLink = /(tuy nhiên|ngoài ra|bên cạnh đó|vì vậy|do đó|qua đó|không chỉ|mà còn)/i.test(lower);

        stage.querySelector("#wr-fb").innerHTML = `
          <div class="callout">
            <strong>📊 Nhận xét tự động:</strong><br/>
            • Độ dài: <strong>${words} từ</strong>, khoảng <strong>${sentences} câu</strong> ${sentences >= 4 ? "✅ (Đạt độ dài đoạn văn)" : "⚠️ (Nên viết thêm khoảng 5–8 câu để đủ ý)"}.<br/>
            • Từ khóa trọng tâm: Đã dùng ${hitKw.length}/${curP.keywords.length} (${hitKw.join(", ") || "chưa có"}).<br/>
            • Liên kết câu: ${hasLink ? "✅ Có sử dụng từ ngữ liên kết mạch lạc." : "💡 Gợi ý: Thử thêm từ nối như <em>'Qua đó', 'Không chỉ vậy', 'Vì vậy'</em> để đoạn văn mượt hơn."}
          </div>
        `;
      };
    }

    resetBtn.onclick = () => { draft = ""; outline = [curP.cards[1], curP.cards[0], curP.cards[3], curP.cards[2]]; render(); };
    render();
  }

  // 6. Dialogue / Speaking & Listening Simulation
  function mountDialogue(stage, resetBtn) {
    const scenarios = [
      {
        title: "Tình huống 1: Bạn cùng nhóm quên làm phần slide thuyết trình",
        context: "Sáng mai nhóm phải thuyết trình môn Ngữ văn, nhưng bạn A nhắn tin báo chưa làm kịp phần của mình.",
        choices: [
          { text: "'Không sao đâu, bạn gửi ý chính cho mình trong tối nay nhé, hai đứa mình cùng hoàn thiện cho kịp sáng mai!'", score: "Xuất sắc", msg: "Lời nói bình tĩnh, hợp tác và giữ tinh thần đồng đội." },
          { text: "'Sao bạn vô trách nhiệm thế, mình báo cô giáo loại tên bạn ra!'", score: "Chưa khéo", msg: "Dễ gây căng thẳng, làm tan rã tinh thần làm việc nhóm." }
        ]
      },
      {
        title: "Tình huống 2: Phản biện ý kiến bạn trong giờ Đọc hiểu",
        context: "Bạn B cho rằng Lão Hạc bán cậu Vàng vì không thương chó. Em muốn nêu góc nhìn khác.",
        choices: [
          { text: "'Mình hiểu góc nhìn của bạn, nhưng theo chi tiết lão Hạc khóc rưng rức và ân hận, mình nghĩ lão rất thương cậu Vàng mà chỉ vì hoàn cảnh quá cùng quẫn.'", score: "Xuất sắc", msg: "Phản biện tôn trọng, có dẫn chứng văn bản thuyết phục." },
          { text: "'Bạn đọc truyện kiểu gì mà nói sai bét vậy?'", score: "Chưa khéo", msg: "Thiếu tôn trọng người nói và không đưa ra dẫn chứng." }
        ]
      }
    ];
    let idx = 0, feedback = "";

    function render() {
      const sc = scenarios[idx];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${scenarios.map((s, i) => `<button class="btn btn-sm ${i === idx ? "btn-van" : ""}" data-sc="${i}">Tình huống ${i + 1}</button>`).join("")}
        </div>
        <div class="card" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.4rem">${sc.title}</h4>
          <p>${sc.context}</p>
          <div class="option-list">
            ${sc.choices.map((ch, i) => `<button class="option-btn dlg-ch" data-i="${i}">${ch.text}</button>`).join("")}
          </div>
          ${feedback}
        </div>
      `;
      stage.querySelectorAll("[data-sc]").forEach((b) => {
        b.onclick = () => { idx = Number(b.dataset.sc); feedback = ""; render(); };
      });
      stage.querySelectorAll(".dlg-ch").forEach((b) => {
        b.onclick = () => {
          const ch = sc.choices[Number(b.dataset.i)];
          feedback = `<div class="callout ${ch.score === "Xuất sắc" ? "callout-success" : "callout-danger"}"><strong>${ch.score}:</strong> ${ch.msg}</div>`;
          render();
        };
      });
    }
    resetBtn.onclick = () => { idx = 0; feedback = ""; render(); };
    render();
  }

  // 7. Theater / Dramatization
  function mountTheater(stage, resetBtn) {
    const scenes = [
      { actor: "Cai lệ", line: "Thằng kia! Ông tưởng mày chết đêm qua, còn sống đấy à? Nộp tiền sưu mau!", tension: 45, note: "Giọng hách dịch, tàn nhẫn mở đầu xung đột." },
      { actor: "Chị Dậu", line: "Cháu van ông, nhà cháu vừa mới tỉnh được một lúc, ông tha cho!", tension: 70, note: "Chị Dậu nhẫn nhục, hạ mình cầu xin để bảo vệ chồng." },
      { actor: "Cai lệ", line: "Mày nói láo! (Bịch vào ngực chị Dậu rồi sấn đến trói anh Dậu)", tension: 90, note: "Giọt nước tràn ly – xung đột lên đến đỉnh điểm." },
      { actor: "Chị Dậu", line: "Chồng tôi đau ốm, ông không được phép hành hạ! Mày trói ngay chồng bà đi, bà cho mày xem!", tension: 100, note: "Tức nước vỡ bờ! Chị Dậu vùng lên đánh ngã cai lệ, khẳng định sức mạnh phản kháng." }
    ];
    let step = 0;

    function render() {
      const cur = scenes[step];
      stage.innerHTML = `
        <div class="card" style="background:var(--surface-2)">
          <div class="flex-between mb-1">
            <strong>🎬 Phân cảnh: Tức nước vỡ bờ (Chương XVIII – Tắt đèn)</strong>
            <span class="badge badge-danger">Mức độ xung đột: ${cur.tension}%</span>
          </div>
          <div class="progress-track mb-1"><div class="progress-fill" style="width:${cur.tension}%;background:#dc2626"></div></div>
          <div class="quote-box">
            <strong>🎭 ${cur.actor}:</strong> "${cur.line}"
          </div>
          <p class="text-muted" style="font-size:0.9rem">💡 <em>Phân tích diễn biến:</em> ${cur.note}</p>
          <div class="form-row">
            <button id="th-prev" class="btn btn-sm" ${step === 0 ? "disabled" : ""}>← Lời thoại trước</button>
            <button id="th-next" class="btn btn-sm btn-van" ${step >= scenes.length - 1 ? "disabled" : ""}>Lời thoại tiếp theo →</button>
          </div>
        </div>
      `;
      stage.querySelector("#th-prev").onclick = () => { if (step > 0) { step--; render(); } };
      stage.querySelector("#th-next").onclick = () => { if (step < scenes.length - 1) { step++; render(); } };
    }
    resetBtn.onclick = () => { step = 0; render(); };
    render();
  }

  // 8. Language Game
  function mountWordGame(stage, resetBtn) {
    const bank = [
      { q: "'Móm mém' thuộc loại từ nào?", opts: ["Từ tượng hình", "Từ tượng thanh", "Thán từ"], ans: 0 },
      { q: "'Lộp độp' thuộc loại từ nào?", opts: ["Từ tượng thanh", "Từ tượng hình", "Trợ từ"], ans: 0 },
      { q: "'Nó ăn những 3 bát cơm' – 'những' là:", opts: ["Trợ từ", "Tình thái từ", "Thán từ"], ans: 0 },
      { q: "'Bác đã đi rồi sao!' dùng phép tu từ:", opts: ["Nói giảm nói tránh", "Nói quá", "Chơi chữ"], ans: 0 },
      { q: "'Trời mưa nên đường trơn' là câu gì?", opts: ["Câu ghép", "Câu đơn", "Câu đặc biệt"], ans: 0 },
      { q: "Dấu ngoặc kép dùng để:", opts: ["Đánh dấu lời dẫn trực tiếp", "Chú thích năm sinh", "Kết thúc câu hỏi"], ans: 0 }
    ];
    let score = 0, combo = 0, timeLeft = 45, timerId = null, running = false;

    function renderIdle() {
      clearInterval(timerId);
      running = false;
      stage.innerHTML = `
        <div class="card" style="text-align:center">
          <h3>🎮 Thử thách Ngôn ngữ Tiếng Việt 8 (45 giây)</h3>
          <p class="text-muted">Nhận diện nhanh từ tượng hình/tượng thanh, biện pháp tu từ, câu ghép và dấu câu!</p>
          <button id="vg-start" class="btn btn-van btn-lg">🚀 Bắt đầu chơi</button>
        </div>
      `;
      stage.querySelector("#vg-start").onclick = start;
    }

    function start() {
      score = 0; combo = 0; timeLeft = 45; running = true;
      nextQ();
      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        const tEl = stage.querySelector("#vg-time");
        if (tEl) tEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerId);
          running = false;
          stage.innerHTML = `
            <div class="card" style="text-align:center">
              <h3>🏁 Hết giờ!</h3>
              <p style="font-size:1.4rem;font-weight:800;color:#0f766e">Tổng điểm: ${score}</p>
              <button id="vg-again" class="btn btn-van">🔄 Chơi lại</button>
            </div>
          `;
          stage.querySelector("#vg-again").onclick = start;
        }
      }, 1000);
    }

    function nextQ() {
      if (!running) return;
      const item = bank[Math.floor(Math.random() * bank.length)];
      stage.innerHTML = `
        <div class="card">
          <div class="flex-between mb-1">
            <span class="badge badge-van">⏱️ Còn: <strong id="vg-time">${timeLeft}</strong>s</span>
            <span class="badge badge-warning">🔥 Combo: ${combo}</span>
            <span class="badge badge-success">⭐ Điểm: ${score}</span>
          </div>
          <h3 style="margin:0.5rem 0">${item.q}</h3>
          <div class="option-list">
            ${item.opts.map((o, i) => `<button class="option-btn vg-opt" data-i="${i}">${o}</button>`).join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll(".vg-opt").forEach((btn) => {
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

  window.Van8Sims = {
    list: VAN_SIM_LIST,
    renderSimulation
  };
})();
