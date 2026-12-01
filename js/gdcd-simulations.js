(function () {
  const GDCD_SIM_LIST = [
    {
      id: "gsim-tree",
      title: "1. Cây Tình huống & Hệ quả",
      icon: "🌳",
      summary: "Chọn một tình huống thực tế, bấm vào từng nhánh cách ứng xử để thấy ngay kết quả và hệ quả lâu dài.",
      steps: [
        "Bước 1: Chọn một tình huống ở thanh phía trên (Tài sản, Lẽ phải, Tín ngưỡng).",
        "Bước 2: Bấm thử từng nhánh hành động A, B, C để quan sát hệ quả tương ứng.",
        "Bước 3: So sánh các hệ quả để chọn cách ứng xử chuẩn mực nhất."
      ],
      safetyTip: "Nếu ngoài đời em gặp tình huống bị ép buộc hoặc đe dọa, hãy luôn ưu tiên sự an toàn của bản thân và tìm người lớn tin cậy hỗ trợ.",
      question: {
        prompt: "Khi nhặt được chiếc ví có giấy tờ quan trọng trên đường, nhánh hành động nào mang lại hệ quả tích cực và đúng pháp luật?",
        options: [
          "Giao nộp cho công an/nhà trường để tìm trả lại người đánh rơi",
          "Giữ lại tiền và vứt giấy tờ đi",
          "Đem bán lại cho người khác",
          "Lấy làm của riêng"
        ],
        answer: 0,
        explain: "Trả lại của rơi vừa giúp người mất tìm lại tài sản, vừa thực hiện đúng nghĩa vụ tôn trọng tài sản."
      }
    },
    {
      id: "gsim-decision",
      title: "2. Mô phỏng Ra quyết định Đạo đức & Pháp luật",
      icon: "⚖️",
      summary: "Đặt mình vào các tình huống khó xử (bạn thân nhờ chép bài, rủ đi xe không đội mũ...), ra quyết định và xem phân tích.",
      steps: [
        "Bước 1: Đọc kỹ tình huống đang hiển thị.",
        "Bước 2: Chọn quyết định của em trong 3 phương án.",
        "Bước 3: Đọc phân tích về tính đúng đắn theo chuẩn mực đạo đức & pháp luật."
      ],
      safetyTip: "Mọi tình huống mô phỏng đều nhằm rèn kỹ năng phân tích, không phán xét cá nhân. Hãy chia sẻ với thầy cô hoặc cha mẹ nếu gặp tình huống khó ngoài đời.",
      question: {
        prompt: "Trước lời rủ rê vi phạm nội quy hoặc pháp luật từ bạn bè, điều gì giúp ta ra quyết định đúng đắn nhất?",
        options: [
          "Đặt chuẩn mực đạo đức, pháp luật và sự an toàn lâu dài lên trên sự nể nang nhất thời",
          "Làm theo số đông cho khỏi lạc lõng",
          "Nhắm mắt làm liều rồi tính sau",
          "Sợ mất lòng bạn nên đồng ý"
        ],
        answer: 0,
        explain: "Bản lĩnh bảo vệ lẽ phải giúp ta tránh xa rủi ro và giữ được tình bạn lành mạnh."
      }
    },
    {
      id: "gsim-mindmap",
      title: "3. Sơ đồ tư duy Bài học GDCD",
      icon: "🗺️",
      summary: "Bấm vào 4 nhánh (Khái niệm, Biểu hiện, Ý nghĩa, Cách rèn luyện) của từng chủ đề để ghi nhớ nhanh.",
      steps: [
        "Bước 1: Chọn chủ đề bài học muốn ôn.",
        "Bước 2: Bấm lần lượt vào 4 nhánh của sơ đồ tư duy.",
        "Bước 3: Tự liên hệ 1 việc em có thể làm ngay tuần này."
      ],
      safetyTip: "Học GDCD hiệu quả nhất là biến kiến thức thành thói quen ứng xử tử tế hàng ngày.",
      question: {
        prompt: "Nhánh nào trong sơ đồ tư duy giúp ta biết cụ thể mình cần hành động như thế nào trong cuộc sống hàng ngày?",
        options: ["Cách rèn luyện & Biểu hiện", "Chỉ đọc khái niệm", "Chỉ học thuộc năm ban hành", "Không nhánh nào"],
        answer: 0,
        explain: "Nhánh Biểu hiện và Cách rèn luyện chỉ rõ các hành động cụ thể hàng ngày."
      }
    },
    {
      id: "gsim-room",
      title: "4. Phòng Xử lí Tình huống (Bạo lực, Gia đình, Tài sản, Tín ngưỡng)",
      icon: "🛡️",
      summary: "Thực hành xử lí 4 nhóm tình huống nhạy cảm: Bạo lực học đường, Xung đột gia đình, Tôn trọng tài sản và Tín ngưỡng.",
      steps: [
        "Bước 1: Chọn một lĩnh vực tình huống (Bạo lực học đường, Gia đình, Tài sản, Tín ngưỡng).",
        "Bước 2: Chọn hướng xử lí an toàn và đúng chuẩn mực nhất.",
        "Bước 3: Xem lời khuyên an toàn tâm lí và kênh hỗ trợ."
      ],
      safetyTip: "AN TOÀN TÂM LÍ: Nếu em đang trải qua bạo lực gia đình hay học đường, em KHÔNG có lỗi! Hãy nói ngay với cha mẹ, thầy cô tư vấn hoặc gọi Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7).",
      question: {
        prompt: "Khi chứng kiến bạn bị bạo lực học đường, cách xử lí vừa an toàn vừa hiệu quả nhất là gì?",
        options: [
          "Không cổ vũ hay quay clip; nhanh chóng báo thầy cô, giám thị và hỗ trợ bạn đến nơi an toàn",
          "Đứng xem và quay video đăng mạng",
          "Lao vào đánh nhau tay đôi",
          "Im lặng bỏ đi như không thấy"
        ],
        answer: 0,
        explain: "Báo ngay cho thầy cô/người có trách nhiệm và không phát tán clip bạo lực là hành động đúng đắn."
      }
    },
    {
      id: "gsim-dialogue",
      title: "5. Mô phỏng Hội thoại Ứng xử Chuẩn mực",
      icon: "💬",
      summary: "Chọn lời nói phù hợp chuẩn mực đạo đức và kỹ năng giao tiếp phi bạo lực trong gia đình và trường học.",
      steps: [
        "Bước 1: Đọc bối cảnh hội thoại.",
        "Bước 2: Chọn câu trả lời em cho là khéo léo, tôn trọng nhất.",
        "Bước 3: Quan sát phản hồi cảm xúc của người đối diện."
      ],
      safetyTip: "Lời nói có sức mạnh chữa lành hoặc gây tổn thương. Hãy luôn chọn ngôn từ bình tĩnh, tôn trọng.",
      question: {
        prompt: "Khi bất đồng ý kiến với bố mẹ về giờ giấc học tập và giải trí, cách nói nào giúp bố mẹ dễ lắng nghe em hơn?",
        options: [
          "Chờ lúc vui vẻ, trình bày rõ thời gian biểu học tập của con và xin phép bố mẹ khung giờ nghỉ ngơi hợp lý",
          "Đóng sầm cửa phòng và không nói chuyện",
          "Cãi lại lớn tiếng ngay lập tức",
          "Tự ý làm theo ý mình"
        ],
        answer: 0,
        explain: "Trình bày bình tĩnh kèm kế hoạch cụ thể thể hiện sự trưởng thành và tôn trọng cha mẹ."
      }
    },
    {
      id: "gsim-compare",
      title: "6. Bảng So sánh Hành vi Đúng – Sai & Hậu quả",
      icon: "📊",
      summary: "Đối chiếu trực tiếp các cặp hành vi Đúng vs Sai trong đời sống học sinh để thấy rõ hậu quả pháp lý và đạo đức.",
      steps: [
        "Bước 1: Chọn chủ đề so sánh (Tài sản, Môi trường số, Lao động, Pháp luật).",
        "Bước 2: Đọc kỹ bảng đối chiếu Hành vi đúng – Hành vi sai – Hậu quả.",
        "Bước 3: Trả lời câu hỏi vận dụng bên dưới."
      ],
      safetyTip: "Hiểu rõ hậu quả của hành vi sai giúp ta tự giác phòng tránh từ sớm.",
      question: {
        prompt: "Hậu quả lớn nhất của hành vi tụ tập đua xe, vượt đèn đỏ là gì?",
        options: [
          "Gây nguy hiểm trực tiếp đến tính mạng bản thân, người khác và bị xử phạt theo pháp luật",
          "Chỉ bị nhắc nhở nhẹ",
          "Giúp rèn luyện thể lực",
          "Không có hậu quả gì"
        ],
        answer: 0,
        explain: "Vi phạm an toàn giao thông đe dọa tính mạng và chịu trách nhiệm pháp lý nghiêm khắc."
      }
    },
    {
      id: "gsim-house",
      title: "7. Ngôi nhà Quyền & Nghĩa vụ Công dân",
      icon: "🏠",
      summary: "Bấm vào từng phòng (Phòng Gia đình, Phòng Nhà trường, Phòng Lao động, Phòng Cộng đồng) để khám phá Quyền và Nghĩa vụ.",
      steps: [
        "Bước 1: Bấm chọn một căn phòng trong Ngôi nhà Công dân.",
        "Bước 2: Đối chiếu cột 'Quyền được hưởng' và cột 'Nghĩa vụ phải làm'.",
        "Bước 3: Kiểm tra xem em đã thực hiện tốt nghĩa vụ nào trong tuần qua."
      ],
      safetyTip: "Nếu quyền cơ bản của trẻ em bị xâm phạm (như bị bạo hành, bị ép bỏ học), hãy liên hệ người lớn tin cậy hoặc gọi 111.",
      question: {
        prompt: "Trong Ngôi nhà Quyền và Nghĩa vụ, câu nào diễn đạt đúng nhất mối quan hệ giữa Quyền và Nghĩa vụ?",
        options: [
          "Quyền luôn đi đôi với Nghĩa vụ; hưởng quyền phải gắn với thực hiện nghĩa vụ",
          "Chỉ có quyền, không cần nghĩa vụ",
          "Trẻ em chỉ có nghĩa vụ, không có quyền",
          "Quyền và nghĩa vụ hoàn toàn tách rời"
        ],
        answer: 0,
        explain: "Công dân luôn có quyền song hành cùng nghĩa vụ tương ứng."
      }
    },
    {
      id: "gsim-game",
      title: "8. Trò chơi Tình huống Nhanh (45 giây)",
      icon: "🎯",
      summary: "Thử thách phản xạ xử lí nhanh các tình huống GDCD lớp 8 trong 45 giây để ghi điểm và giữ chuỗi Combo!",
      steps: [
        "Bước 1: Nhấn 'Bắt đầu chơi' để khởi động đồng hồ 45 giây.",
        "Bước 2: Chọn nhanh phương án ứng xử đúng chuẩn mực nhất.",
        "Bước 3: Xem tổng điểm và thử thách lại để đạt kỷ lục mới."
      ],
      safetyTip: "Ngoài đời thực, khi gặp tình huống căng thẳng, đừng vội phản ứng trong 1 giây — hãy dành vài giây hít thở bình tĩnh rồi mới quyết định.",
      question: {
        prompt: "Khi nhận được tin nhắn đe dọa trên mạng xã hội, hành động đầu tiên là:",
        options: [
          "Chụp ảnh màn hình làm bằng chứng, chặn tài khoản và báo ngay cho cha mẹ/thầy cô",
          "Chửi lại ngay lập tức",
          "Xóa hết tin nhắn và im lặng chịu đựng",
          "Hẹn gặp mặt giải quyết riêng"
        ],
        answer: 0,
        explain: "Lưu bằng chứng, chặn tài khoản và nhờ người lớn hỗ trợ là cách bảo vệ bản thân an toàn nhất."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = GDCD_SIM_LIST.find((s) => s.id === simId) || GDCD_SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="gsim-mode-guided" class="btn btn-sm ${isGuided ? "btn-gdcd" : ""}">🧭 Có hướng dẫn</button>
            <button id="gsim-mode-free" class="btn btn-sm ${!isGuided ? "btn-gdcd" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="gsim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-1">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.2rem">${sim.steps.map((st) => `<li>${st}</li>`).join("")}</ul>
          </div>
        ` : `<div class="callout callout-success mb-1"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể tự do khám phá mọi nhánh tình huống và đối chiếu hệ quả!</div>`}

        <div class="callout callout-warning mb-2" style="font-size:0.88rem">
          💛 <strong>An toàn tâm lí &amp; Hỗ trợ:</strong> ${sim.safetyTip}
        </div>

        <div id="gsim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.45rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="gsim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="gsim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#gsim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#gsim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#gsim-q-options .option-btn");
    const fb = container.querySelector("#gsim-q-feedback");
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

    const stage = container.querySelector("#gsim-stage");
    const resetBtn = container.querySelector("#gsim-reset-btn");

    if (sim.id === "gsim-tree") mountTree(stage, resetBtn);
    else if (sim.id === "gsim-decision") mountDecision(stage, resetBtn);
    else if (sim.id === "gsim-mindmap") mountMindmap(stage, resetBtn);
    else if (sim.id === "gsim-room") mountSituationRoom(stage, resetBtn);
    else if (sim.id === "gsim-dialogue") mountDialogue(stage, resetBtn);
    else if (sim.id === "gsim-compare") mountCompare(stage, resetBtn);
    else if (sim.id === "gsim-house") mountHouse(stage, resetBtn);
    else if (sim.id === "gsim-game") mountGame(stage, resetBtn);
  }

  // 1. Situation Tree
  function mountTree(stage, resetBtn) {
    const cases = [
      {
        id: "wallet", name: "Tình huống 1: Nhặt được ví tiền",
        root: "Trên đường đi học về, em nhặt được một chiếc ví có 500.000đ và thẻ căn cước.",
        branches: [
          { label: "Nhánh A: Nộp công an / thầy cô tìm người trả", ok: true, outcome: "Người mất nhận lại được giấy tờ quan trọng, em nhận được lời cảm ơn và giữ trọn lương tâm trong sáng." },
          { label: "Nhánh B: Lấy tiền tiêu, vứt thẻ căn cước", ok: false, outcome: "Vi phạm nghĩa vụ tôn trọng tài sản, gây khó khăn lớn cho người mất giấy tờ và luôn lo sợ." },
          { label: "Nhánh C: Bỏ mặc giữa đường", ok: false, outcome: "Chiếc ví có thể bị người xấu nhặt mất hoặc hỏng do mưa nắng." }
        ]
      },
      {
        id: "cheat", name: "Tình huống 2: Thấy bạn quay cóp",
        root: "Trong giờ kiểm tra, bạn ngồi cạnh em lén mở vở chép bài.",
        branches: [
          { label: "Nhánh A: Khẽ nhắc bạn cất vở và tự làm bài", ok: true, outcome: "Bạn kịp dừng sai phạm, tránh bị điểm 0 kỷ luật và học được tính trung thực." },
          { label: "Nhánh B: Cho bạn chép cùng bài của mình", ok: false, outcome: "Tiếp tay cho gian lận, cả hai có thể bị lập biên bản và bạn không tiến bộ." },
          { label: "Nhánh C: Quát to ầm ĩ giữa phòng thi", ok: false, outcome: "Gây mất trật tự phòng thi, làm ảnh hưởng tâm lý cả lớp." }
        ]
      }
    ];
    let cIdx = 0, bIdx = 0;

    function render() {
      const c = cases[cIdx];
      const b = c.branches[bIdx];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${cases.map((x, i) => `<button class="btn btn-sm ${i === cIdx ? "btn-gdcd" : ""}" data-ci="${i}">${x.name}</button>`).join("")}
        </div>
        <div class="card" style="background:var(--surface-2)">
          <p style="font-weight:700;margin-top:0">🌱 Gốc tình huống: ${c.root}</p>
          <div class="grid grid-3 mb-1">
            ${c.branches.map((br, i) => `
              <button class="btn btn-sm ${i === bIdx ? "btn-gdcd" : ""}" data-bi="${i}">${br.label}</button>
            `).join("")}
          </div>
          <div class="callout ${b.ok ? "callout-success" : "callout-danger"}">
            <strong>Hệ quả:</strong> ${b.outcome}
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-ci]").forEach((el) => { el.onclick = () => { cIdx = Number(el.dataset.ci); bIdx = 0; render(); }; });
      stage.querySelectorAll("[data-bi]").forEach((el) => { el.onclick = () => { bIdx = Number(el.dataset.bi); render(); }; });
    }
    resetBtn.onclick = () => { cIdx = 0; bIdx = 0; render(); };
    render();
  }

  // 2. Decision Simulator
  function mountDecision(stage, resetBtn) {
    const scenarios = [
      {
        title: "Bạn rủ đi xe đạp điện không đội mũ bảo hiểm",
        desc: "Trời nắng gắt, bạn Hùng bảo: 'Đoạn đường ngắn xíu à, khỏi đội mũ bảo hiểm cho mát!'. Em quyết định thế nào?",
        choices: [
          { txt: "Kiên quyết đội mũ bảo hiểm và khuyên Hùng cùng đội để bảo vệ an toàn", ok: true, fb: "Chính xác! Tuân thủ pháp luật giao thông bảo vệ tính mạng chính mình." },
          { txt: "Đồng ý không đội vì đường ngắn", ok: false, fb: "Chưa đúng! Tai nạn có thể xảy ra bất cứ lúc nào và hành vi này vi phạm luật giao thông." }
        ]
      },
      {
        title: "Thấy thông tin xúc phạm một bạn trên nhóm lớp",
        desc: "Một tài khoản ẩn danh tung ảnh chế trêu chọc ngoại hình của bạn A vào nhóm chat lớp.",
        choices: [
          { txt: "Không chia sẻ hay cười đùa, nhắn tin động viên bạn A và báo giáo viên chủ nhiệm xử lý", ok: true, fb: "Tuyệt vời! Em đã bảo vệ lẽ phải và ngăn chặn bạo lực mạng." },
          { txt: "Thả biểu tượng 'Haha' cho vui", ok: false, fb: "Hành động này vô tình tiếp tay cho bạo lực tinh thần, gây tổn thương sâu sắc cho bạn A." }
        ]
      }
    ];
    let idx = 0, fbHtml = "";
    function render() {
      const s = scenarios[idx];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${scenarios.map((x, i) => `<button class="btn btn-sm ${i === idx ? "btn-gdcd" : ""}" data-di="${i}">Tình huống ${i + 1}</button>`).join("")}
        </div>
        <div class="card" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.4rem">${s.title}</h4>
          <p>${s.desc}</p>
          <div class="option-list">
            ${s.choices.map((c, i) => `<button class="option-btn dec-btn" data-i="${i}">${c.txt}</button>`).join("")}
          </div>
          ${fbHtml}
        </div>
      `;
      stage.querySelectorAll("[data-di]").forEach((b) => { b.onclick = () => { idx = Number(b.dataset.di); fbHtml = ""; render(); }; });
      stage.querySelectorAll(".dec-btn").forEach((b) => {
        b.onclick = () => {
          const c = s.choices[Number(b.dataset.i)];
          fbHtml = `<div class="callout ${c.ok ? "callout-success" : "callout-danger"}">${c.fb}</div>`;
          render();
        };
      });
    }
    resetBtn.onclick = () => { idx = 0; fbHtml = ""; render(); };
    render();
  }

  // 3. Mindmap
  function mountMindmap(stage, resetBtn) {
    const topics = {
      "le-phai": {
        name: "Bảo vệ lẽ phải",
        branches: {
          "Khái niệm": "Lẽ phải là những điều đúng đắn, phù hợp với đạo lý và lợi ích chung của xã hội.",
          "Biểu hiện": "Dũng cảm nói sự thật, ủng hộ người làm đúng, không bao che sai phạm.",
          "Ý nghĩa": "Giúp mỗi người có cách ứng xử phù hợp, làm lành mạnh các mối quan hệ xã hội.",
          "Cách rèn luyện": "Trung thực trong học tập, dám nhận lỗi khi sai và góp ý xây dựng với bạn bè."
        }
      },
      "lao-dong": {
        name: "Lao động cần cù, sáng tạo",
        branches: {
          "Khái niệm": "Cần cù là chăm chỉ đều đặn; sáng tạo là suy nghĩ tìm tòi cách làm mới hiệu quả hơn.",
          "Biểu hiện": "Tự giác học bài, tìm phương pháp ghi nhớ thông minh, cải tiến công cụ làm việc.",
          "Ý nghĩa": "Nâng cao năng suất, chất lượng công việc và hoàn thiện bản thân.",
          "Cách rèn luyện": "Lập thời gian biểu khoa học, kiên trì không bỏ cuộc trước bài tập khó."
        }
      }
    };
    let tKey = "le-phai", bKey = "Khái niệm";
    function render() {
      const t = topics[tKey];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${Object.entries(topics).map(([k, v]) => `<button class="btn btn-sm ${tKey === k ? "btn-gdcd" : ""}" data-tk="${k}">${v.name}</button>`).join("")}
        </div>
        <div class="card" style="background:var(--surface-2);text-align:center">
          <div style="display:inline-block;padding:0.6rem 1.2rem;border-radius:12px;background:#d97706;color:#fff;font-weight:800;margin-bottom:0.5rem">📌 ${t.name}</div>
          <div class="mindmap-branches" style="justify-content:center">
            ${Object.keys(t.branches).map((bk) => `<button class="mindmap-node ${bKey === bk ? "active" : ""}" data-bk="${bk}">${bk}</button>`).join("")}
          </div>
          <div class="callout callout-success" style="text-align:left"><strong>${bKey}:</strong> ${t.branches[bKey]}</div>
        </div>
      `;
      stage.querySelectorAll("[data-tk]").forEach((b) => { b.onclick = () => { tKey = b.dataset.tk; bKey = "Khái niệm"; render(); }; });
      stage.querySelectorAll("[data-bk]").forEach((b) => { b.onclick = () => { bKey = b.dataset.bk; render(); }; });
    }
    resetBtn.onclick = () => { tKey = "le-phai"; bKey = "Khái niệm"; render(); };
    render();
  }

  // 4. Situation Handling Room
  function mountSituationRoom(stage, resetBtn) {
    const rooms = [
      { id: "blhd", label: "Bạo lực học đường", prob: "Bạn bị một nhóm học sinh lớp trên chặn đường đòi tiền và đe dọa.", guide: "Không đối đầu một mình; giữ bình tĩnh rời đến nơi đông người (phòng bảo vệ/giáo viên) và báo ngay cho cha mẹ, thầy cô hoặc gọi 111." },
      { id: "giadinh", label: "Xung đột gia đình", prob: "Bố mẹ đang cãi nhau to tiếng khiến em rất lo lắng và sợ hãi.", guide: "Tìm nơi an toàn trong nhà hoặc sang nhà người thân đáng tin cậy; khi mọi người bình tĩnh hãy chia sẻ cảm xúc; nếu có bạo lực nghiêm trọng, gọi người thân hoặc 111/113." },
      { id: "taisan", label: "Tôn trọng tài sản", prob: "Em thấy một bạn lấy trộm bút của bạn cùng bàn.", guide: "Nhắc nhở riêng nhẹ nhàng để bạn trả lại, nếu bạn không nghe thì báo cô giáo chủ nhiệm giải quyết kín đáo, tôn trọng." },
      { id: "tinnguong", label: "Tín ngưỡng & Tôn giáo", prob: "Có trang web quảng cáo 'bói giải hạn online' giá 200.000đ để thi đậu.", guide: "Đây là mê tín dị đoan và lừa đảo! Tuyệt đối không chuyển tiền, hãy ôn bài chăm chỉ và báo người lớn." }
    ];
    let sel = "blhd";
    function render() {
      const r = rooms.find((x) => x.id === sel);
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${rooms.map((x) => `<button class="btn btn-sm ${x.id === sel ? "btn-gdcd" : ""}" data-rm="${x.id}">${x.label}</button>`).join("")}
        </div>
        <div class="card" style="background:var(--surface-2)">
          <p><strong>⚠️ Tình huống:</strong> ${r.prob}</p>
          <div class="callout callout-success"><strong>🛡️ Hướng xử lí an toàn &amp; chuẩn mực:</strong><br/>${r.guide}</div>
        </div>
      `;
      stage.querySelectorAll("[data-rm]").forEach((b) => { b.onclick = () => { sel = b.dataset.rm; render(); }; });
    }
    resetBtn.onclick = () => { sel = "blhd"; render(); };
    render();
  }

  // 5. Dialogue Simulator
  function mountDialogue(stage, resetBtn) {
    const dialogs = [
      {
        context: "Bạn thân lỡ làm rách quyển vở ghi chép của em và đang rất áy náy.",
        opts: [
          { t: "'Không sao đâu, bạn lỡ tay thôi mà! Tụi mình dán băng keo lại là dùng tiếp được ngay.'", ok: true, msg: "Lời nói bao dung giúp bạn đỡ áy náy và giữ tình bạn bền chặt." },
          { t: "'Cậu hậu đậu quá đi mất, đền quyển mới ngay!'", ok: false, msg: "Lời nói gay gắt khiến bạn tổn thương dù bạn không cố ý." }
        ]
      }
    ];
    let fb = "";
    function render() {
      const d = dialogs[0];
      stage.innerHTML = `
        <div class="card" style="background:var(--surface-2)">
          <p><strong>💬 Tình huống:</strong> ${d.context}</p>
          <div class="option-list">
            ${d.opts.map((o, i) => `<button class="option-btn gdlg-opt" data-i="${i}">${o.t}</button>`).join("")}
          </div>
          ${fb}
        </div>
      `;
      stage.querySelectorAll(".gdlg-opt").forEach((b) => {
        b.onclick = () => {
          const o = d.opts[Number(b.dataset.i)];
          fb = `<div class="callout ${o.ok ? "callout-success" : "callout-danger"}">${o.msg}</div>`;
          render();
        };
      });
    }
    resetBtn.onclick = () => { fb = ""; render(); };
    render();
  }

  // 6. Right vs Wrong Behavior Compare Table
  function mountCompare(stage, resetBtn) {
    const rows = [
      ["Tài sản công", "Giữ gìn bàn ghế, tắt điện quạt khi ra khỏi lớp", "Vẽ bậy lên tường, phá hỏng thiết bị", "Tiết kiệm cho trường vs Phải bồi thường & kỷ luật"],
      ["Mạng xã hội", "Giao tiếp lịch sự, kiểm chứng tin trước khi chia sẻ", "Lập nhóm nói xấu, tung tin giả về bạn", "An toàn, được quý mến vs Bạo lực mạng, vi phạm pháp luật"],
      ["Giao thông", "Đội mũ bảo hiểm, đi đúng phần đường", "Vượt đèn đỏ, đi dàn hàng ngang", "An toàn tính mạng vs Nguy cơ tai nạn & xử phạt"]
    ];
    stage.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Lĩnh vực</th><th>✅ Hành vi ĐÚNG</th><th>❌ Hành vi SAI</th><th>⚖️ Hậu quả / Kết quả</th></tr></thead>
          <tbody>${rows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    `;
    resetBtn.onclick = () => {};
  }

  // 7. House of Rights & Duties
  function mountHouse(stage, resetBtn) {
    const rooms = [
      { id: "fam", name: "🛋️ Phòng Gia đình", rights: "Được cha mẹ yêu thương, nuôi dưỡng, học tập, bảo vệ khỏi bạo lực.", duties: "Kính trọng, hiếu thảo với ông bà cha mẹ; giúp việc nhà vừa sức." },
      { id: "sch", name: "🏫 Phòng Nhà trường", rights: "Được học tập bình đẳng, phát triển năng khiếu, học trong môi trường an toàn.", duties: "Chấp hành nội quy, tôn trọng thầy cô, đoàn kết với bạn bè." },
      { id: "lab", name: "🛠️ Phòng Lao động", rights: "Được bảo vệ khỏi công việc nặng nhọc, độc hại khi chưa thành niên.", duties: "Rèn thói quen lao động cần cù, sáng tạo và tôn trọng mọi nghề nghiệp." },
      { id: "com", name: "🌍 Phòng Cộng đồng", rights: "Được tự do tín ngưỡng, tôn trọng tài sản hợp pháp, bảo vệ sức khỏe.", duties: "Tuân thủ pháp luật, giữ vệ sinh công cộng, bảo vệ di sản và môi trường." }
    ];
    let cur = "fam";
    function render() {
      const r = rooms.find((x) => x.id === cur);
      stage.innerHTML = `
        <div class="grid grid-4 mb-1">
          ${rooms.map((rm) => `<button class="btn btn-sm ${rm.id === cur ? "btn-gdcd" : ""}" data-hr="${rm.id}">${rm.name}</button>`).join("")}
        </div>
        <div class="grid grid-2">
          <div class="callout callout-success"><strong>🌟 Quyền được hưởng:</strong><br/>${r.rights}</div>
          <div class="callout callout-warning"><strong>📌 Nghĩa vụ cần làm:</strong><br/>${r.duties}</div>
        </div>
      `;
      stage.querySelectorAll("[data-hr]").forEach((b) => { b.onclick = () => { cur = b.dataset.hr; render(); }; });
    }
    resetBtn.onclick = () => { cur = "fam"; render(); };
    render();
  }

  // 8. Situation Game (45s)
  function mountGame(stage, resetBtn) {
    const bank = [
      { q: "Nhặt được của rơi có giá trị, em nên:", opts: ["Trả lại người mất / nộp công an", "Giữ làm của riêng"], ans: 0 },
      { q: "Thấy bạn bị cô lập, bắt nạt, em nên:", opts: ["Động viên bạn và báo thầy cô", "Quay clip đăng mạng"], ans: 0 },
      { q: "Số tổng đài Quốc gia Bảo vệ Trẻ em là:", opts: ["111", "114"], ans: 0 },
      { q: "Khi vào chùa hoặc nhà thờ, em cần:", opts: ["Ăn mặc lịch sự, giữ trật tự", "Nói cười ồn ào"], ans: 0 },
      { q: "Bị rủ hút thuốc lá điện tử, em sẽ:", opts: ["Từ chối dứt khoát và rời đi", "Thử một lần cho biết"], ans: 0 }
    ];
    let score = 0, combo = 0, timeLeft = 45, timerId = null, running = false;

    function renderIdle() {
      clearInterval(timerId); running = false;
      stage.innerHTML = `<div class="card" style="text-align:center"><h3>🎯 Trò chơi Tình huống GDCD 8 (45 giây)</h3><button id="gg-start" class="btn btn-gdcd btn-lg">🚀 Bắt đầu chơi</button></div>`;
      stage.querySelector("#gg-start").onclick = start;
    }

    function start() {
      score = 0; combo = 0; timeLeft = 45; running = true; nextQ();
      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        const tEl = stage.querySelector("#gg-time");
        if (tEl) tEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerId); running = false;
          stage.innerHTML = `<div class="card" style="text-align:center"><h3>🏁 Hết giờ!</h3><p style="font-size:1.4rem;font-weight:800;color:#d97706">Tổng điểm: ${score}</p><button id="gg-again" class="btn btn-gdcd">🔄 Chơi lại</button></div>`;
          stage.querySelector("#gg-again").onclick = start;
        }
      }, 1000);
    }

    function nextQ() {
      if (!running) return;
      const item = bank[Math.floor(Math.random() * bank.length)];
      stage.innerHTML = `
        <div class="card">
          <div class="flex-between mb-1">
            <span class="badge badge-gdcd">⏱️ Còn: <strong id="gg-time">${timeLeft}</strong>s</span>
            <span class="badge badge-warning">🔥 Combo: ${combo}</span>
            <span class="badge badge-success">⭐ Điểm: ${score}</span>
          </div>
          <h3 style="margin:0.5rem 0">${item.q}</h3>
          <div class="option-list">${item.opts.map((o, i) => `<button class="option-btn gg-opt" data-i="${i}">${o}</button>`).join("")}</div>
        </div>
      `;
      stage.querySelectorAll(".gg-opt").forEach((b) => {
        b.onclick = () => {
          if (Number(b.dataset.i) === item.ans) { combo++; score += 10 + combo * 2; } else { combo = 0; }
          nextQ();
        };
      });
    }
    resetBtn.onclick = renderIdle;
    renderIdle();
  }

  window.Gdcd8Sims = {
    list: GDCD_SIM_LIST,
    renderSimulation
  };
})();
