(function () {
  function attachEngShell(root, cfg) {
    let guided = true;
    root.innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.6rem;">
          <div>
            <h3 style="margin:0;">${cfg.title}</h3>
            <p class="text-muted" style="margin:0.25rem 0 0;"><strong>Objective / Mục tiêu:</strong> ${cfg.goal}</p>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-eng" id="esim-mode-btn">🧭 Có hướng dẫn</button>
            <button type="button" class="btn btn-sm btn-outline" id="esim-reset-btn">↺ Đặt lại</button>
          </div>
        </div>
        <div id="esim-guide-box" class="callout info" style="margin-top:0.75rem;">
          <strong>Hướng dẫn từng bước:</strong>
          <ol style="margin:0.35rem 0 0.35rem 1.2rem;">${cfg.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
          <div><strong>Kết quả cần đạt:</strong> ${cfg.expected}</div>
        </div>
        <div id="esim-stage" style="margin-top:0.85rem;"></div>
        <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
          <strong>🔎 Câu hỏi quan sát &amp; suy luận:</strong>
          <p style="margin:0.35rem 0 0.5rem;">${cfg.question.text}</p>
          <div class="grid grid-2">
            ${cfg.question.options.map((o, i) => `<button type="button" class="btn btn-outline btn-sm esim-q-opt" data-idx="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
          </div>
          <div id="esim-q-fb" style="margin-top:0.5rem;"></div>
        </div>
      </div>
    `;

    const guideBox = root.querySelector("#esim-guide-box");
    const modeBtn = root.querySelector("#esim-mode-btn");
    modeBtn.addEventListener("click", () => {
      guided = !guided;
      guideBox.style.display = guided ? "block" : "none";
      modeBtn.textContent = guided ? "🧭 Có hướng dẫn" : "🧪 Thử nghiệm tự do";
    });

    const stage = root.querySelector("#esim-stage");
    let resetFn = cfg.mount(stage);

    root.querySelector("#esim-reset-btn").addEventListener("click", () => {
      if (typeof resetFn === "function") resetFn();
      else resetFn = cfg.mount(stage);
      window.Math8Utils.showToast("Đã đặt lại hoạt động.");
    });

    root.querySelectorAll(".esim-q-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const fb = root.querySelector("#esim-q-fb");
        if (idx === cfg.question.answer) {
          fb.innerHTML = `<div class="callout ok"><strong>Correct!</strong> ${cfg.question.explain}</div>`;
        } else {
          fb.innerHTML = `<div class="callout warn"><strong>Not quite.</strong> ${cfg.question.explain}</div>`;
        }
      });
    });
  }

  function renderPronunciationLab(container) {
    const samples = [
      { word: "peaceful", ipa: "/ˈpiːsfl/", tip: "Nhấn âm 1 (PEACE-ful), âm /iː/ kéo dài." },
      { word: "hospitable", ipa: "/hɒˈspɪtəbl/", tip: "Nhấn âm 2 (hos-PI-ta-ble) hoặc /ˈhɒspɪtəbl/." },
      { word: "volunteer", ipa: "/ˌvɒlənˈtɪə(r)/", tip: "Đuôi -eer nhấn trọng âm ở âm cuối (-TEER)." },
      { word: "Life in the countryside is peaceful.", ipa: "/laɪf ɪn ðə ˈkʌntrisaɪd ɪz ˈpiːsfl/", tip: "Nối âm 'life in' (/laɪfɪn/), nhấn vào countryside và peaceful." }
    ];
    attachEngShell(container, {
      title: "1. Phòng luyện Phát âm & Nhận diện Giọng nói",
      goal: "Nghe phát âm mẫu tiếng Anh chuẩn, luyện đọc theo và kiểm tra nhận diện giọng nói (Web Speech API).",
      steps: [
        "Chọn 1 từ hoặc câu mẫu bên dưới.",
        "Bấm '🔊 Nghe mẫu' để nghe phát âm tiếng Anh chuẩn.",
        "Bấm '🎤 Thu âm & So sánh' để đọc to (nếu trình duyệt hỗ trợ nhận diện giọng nói)."
      ],
      expected: "Đọc rõ trọng âm từ và nối âm tự nhiên.",
      question: {
        text: "Trong từ 'volunteer' (/ˌvɒlənˈtɪə(r)/), trọng âm chính rơi vào âm tiết nào?",
        options: ["Âm tiết thứ 3 (-teer)", "Âm tiết thứ 1 (vol-)", "Âm tiết thứ 2 (-un-)", "Không có trọng âm"],
        answer: 0,
        explain: "Các từ kết thúc bằng -eer, -ee, -ese thường nhận trọng âm chính ở âm tiết cuối."
      },
      mount(stage) {
        let idx = 0;
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            ${samples.map((s, i) => `<button type="button" class="btn btn-xs ${i === 0 ? "btn-eng" : "btn-outline"} pr-pick" data-i="${i}">${s.word}</button>`).join("")}
          </div>
          <div class="card" style="background:var(--surface-2);">
            <h4 id="pr-word" style="margin:0;"></h4>
            <div id="pr-ipa" class="text-muted" style="font-family:'JetBrains Mono',monospace;margin:0.25rem 0;"></div>
            <p id="pr-tip" style="margin:0.35rem 0 0.75rem;"></p>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-eng" id="pr-play">🔊 Nghe mẫu (EN)</button>
              <button type="button" class="btn btn-sm btn-outline" id="pr-rec">🎤 Thu âm &amp; So sánh</button>
            </div>
            <div id="pr-rec-out" class="callout info" style="margin-top:0.65rem;">
              ${SR ? "Trình duyệt hỗ trợ nhận diện giọng nói tiếng Anh. Nhấn 'Thu âm' và đọc to." : "Lưu ý giới hạn: Trình duyệt/môi trường hiện tại không hỗ trợ Web Speech Recognition (thu âm trực tiếp). Bạn vẫn có thể bấm 'Nghe mẫu' và tự đọc to theo."}
            </div>
          </div>
        `;
        const show = (i) => {
          idx = i;
          const s = samples[i];
          stage.querySelector("#pr-word").textContent = s.word;
          stage.querySelector("#pr-ipa").textContent = s.ipa;
          stage.querySelector("#pr-tip").textContent = "💡 " + s.tip;
        };
        stage.querySelectorAll(".pr-pick").forEach((b) => b.addEventListener("click", () => {
          stage.querySelectorAll(".pr-pick").forEach((x) => x.className = x === b ? "btn btn-xs btn-eng pr-pick" : "btn btn-xs btn-outline pr-pick");
          show(Number(b.dataset.i));
        }));
        stage.querySelector("#pr-play").addEventListener("click", () => window.Math8Utils.speakEnglish(samples[idx].word));
        stage.querySelector("#pr-rec").addEventListener("click", () => {
          const out = stage.querySelector("#pr-rec-out");
          if (!SR) {
            out.innerHTML = "<strong>Giới hạn trình duyệt:</strong> Trình duyệt hiện tại không hỗ trợ SpeechRecognition API. Hãy nghe mẫu và tự luyện đọc to!";
            return;
          }
          const rec = new SR();
          rec.lang = "en-US";
          rec.interimResults = false;
          out.textContent = "🎙️ Đang lắng nghe... Hãy đọc to câu/từ mẫu!";
          rec.onresult = (ev) => {
            const said = ev.results[0][0].transcript;
            const match = said.toLowerCase().includes(samples[idx].word.toLowerCase().replace(".", ""));
            out.innerHTML = `Bạn vừa đọc: <strong>"${said}"</strong> → ${match ? "✅ Rất chuẩn!" : "🔄 Thử đọc rõ trọng âm lại lần nữa nhé!"}`;
          };
          rec.onerror = () => { out.textContent = "Không thu được âm thanh (cần cấp quyền micro hoặc chạy trên HTTPS/localhost)."; };
          rec.start();
        });
        show(0);
        return () => show(0);
      }
    });
  }

  function renderGrammarDiagram(container) {
    const models = {
      passive: {
        title: "Câu bị động (Passive Voice): 'Solar panels were installed by students.'",
        parts: [
          ["Solar panels", "Chủ ngữ chịu tác động (Object cũ chuyển lên)"],
          ["were installed", "To be (chia theo thì QKĐ & số nhiều) + V3/ed"],
          ["by students.", "Tác nhân thực hiện (có thể bỏ nếu không rõ)"]
        ]
      },
      cond2: {
        title: "Câu điều kiện loại 2: 'If I were you, I would practise English daily.'",
        parts: [
          ["If I were you,", "Mệnh đề điều kiện (V2/ed; 'to be' luôn dùng 'were')"],
          ["I would practise", "Mệnh đề chính (would / could + V-inf)"],
          ["English daily.", "Tân ngữ & trạng từ tần suất"]
        ]
      },
      rel: {
        title: "Mệnh đề quan hệ: 'The girl who won the prize is my classmate.'",
        parts: [
          ["The girl", "Danh từ chỉ người làm chủ ngữ chính"],
          ["who won the prize", "Mệnh đề quan hệ xác định bổ nghĩa cho 'The girl'"],
          ["is my classmate.", "Động từ & bổ ngữ của mệnh đề chính"]
        ]
      }
    };
    attachEngShell(container, {
      title: "2. Sơ đồ Ngữ pháp tương tác",
      goal: "Nhận diện vai trò từng thành phần trong câu Bị động, Điều kiện loại 2 và Mệnh đề quan hệ.",
      steps: [
        "Chọn mẫu cấu trúc câu bên dưới.",
        "Bấm vào từng khối từ trong câu để xem chức năng ngữ pháp."
      ],
      expected: "Phân tích đúng cấu tạo câu mà không nhầm lẫn thì hay đại từ.",
      question: {
        text: "Trong câu bị động 'Solar panels were installed last year', thành phần nào quyết định thì của câu?",
        options: ["Động từ to be ('were')", "Danh từ 'Solar panels'", "Trạng từ 'last year' đứng đầu", "Giới từ 'by'"],
        answer: 0,
        explain: "Động từ 'to be' (am/is/are/was/were/will be) chia thì cho câu bị động, còn V3 giữ nguyên."
      },
      mount(stage) {
        let k = "passive";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            <button class="btn btn-sm btn-eng gm-pick" data-k="passive">Passive Voice</button>
            <button class="btn btn-sm btn-outline gm-pick" data-k="cond2">Conditional Type 2</button>
            <button class="btn btn-sm btn-outline gm-pick" data-k="rel">Relative Clause</button>
          </div>
          <div class="card" style="background:var(--surface-2);">
            <h4 id="gm-title" style="margin-top:0;"></h4>
            <div id="gm-parts" style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.65rem;"></div>
            <div id="gm-info" class="callout info">Bấm vào một khối từ ở trên để xem giải thích.</div>
          </div>
        `;
        const show = () => {
          const m = models[k];
          stage.querySelector("#gm-title").textContent = m.title;
          const pBox = stage.querySelector("#gm-parts");
          pBox.innerHTML = m.parts.map(([txt], i) => `<button type="button" class="btn btn-sm btn-outline gm-part" data-i="${i}">${txt}</button>`).join("");
          pBox.querySelectorAll(".gm-part").forEach((b) => b.addEventListener("click", () => {
            const idx = Number(b.dataset.i);
            stage.querySelector("#gm-info").innerHTML = `<strong>${m.parts[idx][0]}:</strong> ${m.parts[idx][1]}`;
          }));
        };
        stage.querySelectorAll(".gm-pick").forEach((b) => b.addEventListener("click", () => {
          k = b.dataset.k;
          stage.querySelectorAll(".gm-pick").forEach((x) => x.className = x === b ? "btn btn-sm btn-eng gm-pick" : "btn btn-sm btn-outline gm-pick");
          show();
        }));
        show();
        return () => { k = "passive"; show(); };
      }
    });
  }

  function renderFlashcards(container) {
    const cards = window.ENG8_DATA.curriculum.flatMap((c) => c.lessons.flatMap((l) => l.vocab));
    attachEngShell(container, {
      title: "3. Thẻ Từ vựng Thông minh (Smart Flashcards)",
      goal: "Ghi nhớ từ vựng theo chủ đề qua lật thẻ, phát âm và tự đặt câu ví dụ.",
      steps: [
        "Bấm vào thẻ để lật xem nghĩa tiếng Việt và câu ví dụ.",
        "Bấm '🔊 Phát âm' để nghe cách đọc chuẩn.",
        "Gõ 1 câu ví dụ của riêng bạn chứa từ vựng đó."
      ],
      expected: "Thuộc mặt chữ, phiên âm IPA và biết đặt câu đúng ngữ cảnh.",
      question: {
        text: "Từ nào có nghĩa là 'nạn phá rừng'?",
        options: ["deforestation", "hospitality", "telepathy", "skyscraper"],
        answer: 0,
        explain: "deforestation (/ˌdiːˌfɒrɪˈsteɪʃn/) = nạn phá rừng."
      },
      mount(stage) {
        let idx = 0;
        let flipped = false;
        stage.innerHTML = `
          <div class="card" id="fc-card" style="text-align:center;cursor:pointer;min-height:130px;background:var(--surface-2);"></div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.65rem;">
            <button class="btn btn-sm btn-outline" id="fc-prev">◀ Thẻ trước</button>
            <button class="btn btn-sm btn-eng" id="fc-speak">🔊 Phát âm</button>
            <button class="btn btn-sm btn-outline" id="fc-flip">🔄 Lật thẻ</button>
            <button class="btn btn-sm btn-outline" id="fc-next">Thẻ tiếp ▶</button>
          </div>
          <div style="display:flex;gap:0.45rem;margin-top:0.65rem;flex-wrap:wrap;">
            <input id="fc-sent" type="text" placeholder="Tự đặt 1 câu tiếng Anh với từ này..." style="flex:1;min-width:200px;" />
            <button class="btn btn-sm btn-eng" id="fc-check">Kiểm tra câu</button>
          </div>
          <div id="fc-fb" style="margin-top:0.5rem;"></div>
        `;
        const draw = () => {
          const c = cards[idx];
          const el = stage.querySelector("#fc-card");
          if (!flipped) {
            el.innerHTML = `<span class="badge badge-eng">${idx + 1}/${cards.length} • ${c.pos}</span><h2 style="margin:0.5rem 0 0.2rem;">${c.word}</h2><div class="text-muted">${c.ipa}</div><small class="text-muted">(Bấm vào thẻ để xem nghĩa)</small>`;
          } else {
            el.innerHTML = `<span class="badge badge-eng">${c.word}</span><h3 style="margin:0.45rem 0;">${c.meaning}</h3><p style="margin:0;"><em>"${c.example}"</em></p>`;
          }
        };
        stage.querySelector("#fc-card").addEventListener("click", () => { flipped = !flipped; draw(); });
        stage.querySelector("#fc-flip").addEventListener("click", () => { flipped = !flipped; draw(); });
        stage.querySelector("#fc-prev").addEventListener("click", () => { idx = (idx - 1 + cards.length) % cards.length; flipped = false; draw(); });
        stage.querySelector("#fc-next").addEventListener("click", () => { idx = (idx + 1) % cards.length; flipped = false; draw(); });
        stage.querySelector("#fc-speak").addEventListener("click", () => window.Math8Utils.speakEnglish(cards[idx].word));
        stage.querySelector("#fc-check").addEventListener("click", () => {
          const v = stage.querySelector("#fc-sent").value.trim();
          const w = cards[idx].word.toLowerCase();
          const ok = v.toLowerCase().includes(w) && v.split(/\s+/).length >= 4;
          stage.querySelector("#fc-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Tuyệt vời! Câu của bạn có chứa từ khóa và đủ ý." : `Hãy viết câu đầy đủ (>= 4 từ) có chứa từ '${cards[idx].word}'.`}</div>`;
        });
        draw();
        return () => { idx = 0; flipped = false; draw(); };
      }
    });
  }

  function renderDialogueSim(container) {
    const scenes = [
      { prompt: "Foreigner: 'Excuse me, what do Vietnamese people usually do at Tet?'", opts: ["We clean our houses, worship ancestors, and give lucky money.", "Tet is a mountain in Australia.", "I don't know my own country."], ans: 0 },
      { prompt: "Classmate: 'Our club is planting trees this Sunday. Would you like to join?'", opts: ["I'd love to! What time should we meet?", "Yes, I planted last year.", "No, trees are noisy."], ans: 0 }
    ];
    attachEngShell(container, {
      title: "4. Hội thoại Giao tiếp Tương tác",
      goal: "Thực hành phản xạ giao tiếp tiếng Anh tự nhiên và lịch sự trong tình huống thực tế.",
      steps: [
        "Nghe câu hỏi gợi mở của người đối thoại.",
        "Chọn câu trả lời phù hợp ngữ cảnh và lịch sự nhất."
      ],
      expected: "Phản hồi đúng ngữ pháp, đúng văn hóa giao tiếp.",
      question: {
        text: "Khi muốn chấp nhận lời mời một cách hào hứng và lịch sự, câu nào tự nhiên nhất?",
        options: ["I'd love to! Thanks for inviting me.", "I must go.", "You are welcome.", "Never mind."],
        answer: 0,
        explain: "'I'd love to!' là cách nhận lời mời thân thiện và tự nhiên."
      },
      mount(stage) {
        let i = 0;
        stage.innerHTML = `<div id="dg-box" class="card" style="background:var(--surface-2);"></div>`;
        const show = () => {
          const s = scenes[i];
          stage.querySelector("#dg-box").innerHTML = `
            <div class="flex-between"><span class="badge badge-eng">Tình huống ${i + 1}/${scenes.length}</span><button class="btn btn-xs btn-eng" id="dg-say">🔊 Nghe câu hỏi</button></div>
            <p style="font-weight:600;margin:0.6rem 0;">${s.prompt}</p>
            <div style="display:grid;gap:0.4rem;">
              ${s.opts.map((o, oi) => `<button class="btn btn-sm btn-outline dg-opt" data-o="${oi}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
            </div>
            <div id="dg-fb" style="margin-top:0.55rem;"></div>
            <button class="btn btn-xs btn-outline" id="dg-next" style="margin-top:0.5rem;">Tình huống khác ▶</button>
          `;
          stage.querySelector("#dg-say").addEventListener("click", () => window.Math8Utils.speakEnglish(s.prompt));
          stage.querySelectorAll(".dg-opt").forEach((b) => b.addEventListener("click", () => {
            const ok = Number(b.dataset.o) === s.ans;
            stage.querySelector("#dg-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Great response!" : "Chưa phù hợp ngữ cảnh, thử lại nhé!"}</div>`;
          }));
          stage.querySelector("#dg-next").addEventListener("click", () => { i = (i + 1) % scenes.length; show(); });
        };
        show();
        return () => { i = 0; show(); };
      }
    });
  }

  function renderListeningLab(container) {
    const tracks = [
      {
        title: "Track 1: Green School Campaign",
        transcript: "Hello everyone! This Saturday morning, our school is holding a Green Day event. Students will collect plastic bottles at 8 o'clock and plant 50 young trees in the schoolyard.",
        q: "How many young trees will students plant?",
        ans: "50"
      },
      {
        title: "Track 2: Studying Abroad",
        transcript: "Liam moved from Canada to Viet Nam last September. He enjoys eating pho and riding his bicycle around the peaceful villages near Ha Noi.",
        q: "Which country did Liam come from?",
        ans: "canada"
      }
    ];
    attachEngShell(container, {
      title: "5. Phòng luyện Nghe hiểu (Listening Lab)",
      goal: "Luyện nghe thông tin chi tiết bằng giọng đọc tiếng Anh và đối chiếu transcript.",
      steps: [
        "Bấm '🔊 Phát Audio' để nghe đoạn độc thoại.",
        "Nhập câu trả lời vào ô trống trước khi mở Transcript."
      ],
      expected: "Nghe được từ khóa số liệu và tên riêng chính xác.",
      question: {
        text: "Trước khi bấm nghe một bài điền từ, bước nào giúp bạn nghe hiệu quả nhất?",
        options: ["Đọc trước câu hỏi và dự đoán loại từ cần điền (số, tên, động từ)", "Nhắm mắt và không đọc câu hỏi", "Dịch từng chữ sang tiếng Việt", "Tua nhanh gấp 5 lần"],
        answer: 0,
        explain: "Dự đoán loại từ giúp não bắt đúng từ khóa ngay khi audio đọc tới."
      },
      mount(stage) {
        let i = 0;
        stage.innerHTML = `<div id="ls-box" class="card" style="background:var(--surface-2);"></div>`;
        const show = () => {
          const t = tracks[i];
          stage.querySelector("#ls-box").innerHTML = `
            <div class="flex-between"><strong id="ls-title">${t.title}</strong><button class="btn btn-xs btn-outline" id="ls-switch">Đổi bài nghe</button></div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin:0.6rem 0;">
              <button class="btn btn-sm btn-eng" id="ls-play">🔊 Phát Audio (EN)</button>
              <button class="btn btn-sm btn-outline" id="ls-show-tr">📜 Hiện/Ẩn Transcript</button>
            </div>
            <div id="ls-tr" class="callout info" style="display:none;margin-bottom:0.6rem;">${t.transcript}</div>
            <p style="margin:0.4rem 0;"><strong>Question:</strong> ${t.q}</p>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <input id="ls-inp" type="text" placeholder="Nhập đáp án nghe được..." style="flex:1;min-width:180px;" />
              <button class="btn btn-sm btn-eng" id="ls-check">Kiểm tra</button>
            </div>
            <div id="ls-fb" style="margin-top:0.5rem;"></div>
          `;
          stage.querySelector("#ls-play").addEventListener("click", () => window.Math8Utils.speakEnglish(t.transcript));
          stage.querySelector("#ls-show-tr").addEventListener("click", () => {
            const tr = stage.querySelector("#ls-tr");
            tr.style.display = tr.style.display === "none" ? "block" : "none";
          });
          stage.querySelector("#ls-check").addEventListener("click", () => {
            const v = stage.querySelector("#ls-inp").value.trim().toLowerCase();
            const ok = v === t.ans;
            stage.querySelector("#ls-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Exact match! Nghe rất tốt." : `Chưa đúng. Đáp án là: <strong>${t.ans}</strong>`}</div>`;
          });
          stage.querySelector("#ls-switch").addEventListener("click", () => { i = (i + 1) % tracks.length; show(); });
        };
        show();
        return () => { i = 0; show(); };
      }
    });
  }

  function renderWritingLab(container) {
    attachEngShell(container, {
      title: "6. Phòng luyện Viết & Gợi ý Ngữ pháp",
      goal: "Viết đoạn văn ngắn tiếng Anh có từ nối mạch lạc và kiểm tra độ dài – từ khóa tự động.",
      steps: [
        "Đọc đề bài gợi ý và danh sách từ nối nên dùng.",
        "Viết đoạn văn 40–70 từ vào khung soạn thảo và bấm 'Phân tích bài viết'."
      ],
      expected: "Bài viết đủ ý, có ít nhất 2 từ nối logic (First, Moreover, However, Therefore).",
      question: {
        text: "Nhóm từ nối nào dùng để bổ sung ý cùng chiều trong đoạn văn tiếng Anh?",
        options: ["Moreover / Furthermore / In addition", "However / Nevertheless", "Although / Even though", "Instead of"],
        answer: 0,
        explain: "Moreover, Furthermore, In addition dùng để bổ sung thêm luận điểm cùng chiều."
      },
      mount(stage) {
        stage.innerHTML = `
          <div class="card" style="background:var(--surface-2);">
            <p style="margin-top:0;"><strong>Topic:</strong> Write 4–5 sentences about <em>how technology helps Grade 8 students learn English</em>. (Suggested linkers: <em>First, Moreover, However, In conclusion</em>)</p>
            <textarea id="wr-inp" rows="4" style="width:100%;" placeholder="In my opinion, technology helps students learn English effectively. First, ..."></textarea>
            <div style="margin-top:0.55rem;"><button class="btn btn-sm btn-eng" id="wr-check">🔍 Phân tích bài viết</button></div>
            <div id="wr-fb" style="margin-top:0.6rem;"></div>
          </div>
        `;
        stage.querySelector("#wr-check").addEventListener("click", () => {
          const txt = stage.querySelector("#wr-inp").value.trim();
          const words = txt ? txt.split(/\s+/).length : 0;
          const linkers = ["first", "second", "moreover", "furthermore", "however", "therefore", "conclusion", "addition"].filter((l) => txt.toLowerCase().includes(l));
          stage.querySelector("#wr-fb").innerHTML = `
            <div class="callout ${words >= 25 && linkers.length >= 2 ? "ok" : "info"}">
              <strong>Kết quả kiểm tra nhanh:</strong><br>
              • Số từ: <strong>${words}</strong> (mục tiêu 35–70 từ)<br>
              • Từ nối phát hiện: <strong>${linkers.length ? linkers.join(", ") : "Chưa thấy (hãy thêm First, Moreover, In conclusion)"}</strong><br>
              • Gợi ý từ vựng nâng cao: <em>interactive apps, pronunciation, convenient, over-reliance</em>.
            </div>
          `;
        });
        return () => { stage.querySelector("#wr-inp").value = ""; stage.querySelector("#wr-fb").innerHTML = ""; };
      }
    });
  }

  function renderScrambleSim(container) {
    const puzzles = [
      ["If", "we", "plant", "more", "trees,", "the", "air", "will", "be", "cleaner."],
      ["Ha Noi,", "which", "is", "our", "capital,", "has", "many", "ancient", "streets."]
    ];
    attachEngShell(container, {
      title: "7. Trò chơi Ghép câu & Sắp xếp từ",
      goal: "Củng cố trật tự từ trong câu điều kiện và mệnh đề quan hệ.",
      steps: ["Bấm lần lượt vào các từ xáo trộn để xếp thành câu đúng hoàn chỉnh.", "Bấm 'Kiểm tra câu' hoặc 'Xóa làm lại'."],
      expected: "Xếp đúng hoàn toàn trật tự từ chuẩn ngữ pháp.",
      question: {
        text: "Trong mệnh đề quan hệ không xác định có dấu phẩy, ta dùng đại từ nào thay cho danh từ chỉ địa điểm làm chủ ngữ?",
        options: ["which", "that", "who", "whom"],
        answer: 0,
        explain: "Không bao giờ dùng 'that' sau dấu phẩy; dùng 'which'."
      },
      mount(stage) {
        let pIdx = 0;
        let picked = [];
        let pool = puzzles[pIdx].slice().sort(() => Math.random() - 0.5);
        const draw = () => {
          stage.innerHTML = `
            <div class="card" style="background:var(--surface-2);">
              <div class="flex-between"><span class="badge badge-eng">Câu ${pIdx + 1}/${puzzles.length}</span><button class="btn btn-xs btn-outline" id="sc-switch">Đổi câu</button></div>
              <div style="min-height:46px;padding:0.5rem;border:1px dashed var(--border);border-radius:8px;margin:0.6rem 0;display:flex;gap:0.35rem;flex-wrap:wrap;">
                ${picked.map((w, i) => `<button class="btn btn-xs btn-eng sc-rem" data-i="${i}">${w}</button>`).join("") || '<span class="text-muted">Bấm vào các từ bên dưới để ghép câu...</span>'}
              </div>
              <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.65rem;">
                ${pool.map((w, i) => `<button class="btn btn-xs btn-outline sc-add" data-i="${i}">${w}</button>`).join("")}
              </div>
              <button class="btn btn-sm btn-eng" id="sc-check">Kiểm tra câu</button>
              <div id="sc-fb" style="margin-top:0.5rem;"></div>
            </div>
          `;
          stage.querySelectorAll(".sc-add").forEach((b) => b.addEventListener("click", () => {
            const i = Number(b.dataset.i);
            picked.push(pool.splice(i, 1)[0]);
            draw();
          }));
          stage.querySelectorAll(".sc-rem").forEach((b) => b.addEventListener("click", () => {
            const i = Number(b.dataset.i);
            pool.push(picked.splice(i, 1)[0]);
            draw();
          }));
          stage.querySelector("#sc-check").addEventListener("click", () => {
            const ok = picked.join(" ") === puzzles[pIdx].join(" ");
            stage.querySelector("#sc-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Perfect sentence!" : "Thứ tự chưa chuẩn, thử điều chỉnh lại nhé!"}</div>`;
          });
          stage.querySelector("#sc-switch").addEventListener("click", () => {
            pIdx = (pIdx + 1) % puzzles.length;
            picked = [];
            pool = puzzles[pIdx].slice().sort(() => Math.random() - 0.5);
            draw();
          });
        };
        draw();
        return () => { picked = []; pool = puzzles[pIdx].slice().sort(() => Math.random() - 0.5); draw(); };
      }
    });
  }

  function renderCultureMap(container) {
    const countries = {
      uk: { name: "🇬🇧 The United Kingdom (UK)", cap: "London", symbol: "Big Ben, Stonehenge, Union Jack", note: "Tiếng Anh Anh (BrE): flat, underground, autumn, biscuit." },
      usa: { name: "🇺🇸 The United States (USA)", cap: "Washington, D.C.", symbol: "Statue of Liberty, Grand Canyon", note: "Tiếng Anh Mỹ (AmE): apartment, subway, fall, cookie." },
      aus: { name: "🇦🇺 Australia", cap: "Canberra (not Sydney!)", symbol: "Sydney Opera House, Kangaroo, Koala", note: "Nổi tiếng với nhiều loài thú có túi độc đáo và nền giáo dục quốc tế." },
      can: { name: "🇨🇦 Canada", cap: "Ottawa", symbol: "Red Maple Leaf, Niagara Falls", note: "Quốc gia song ngữ (tiếng Anh và tiếng Pháp) nổi tiếng đa văn hóa." },
      nz: { name: "🇳🇿 New Zealand", cap: "Wellington", symbol: "Kiwi bird, Maori culture", note: "Cảnh quan thiên nhiên hùng vĩ, văn hóa Maori bản địa đặc sắc." }
    };
    attachEngShell(container, {
      title: "8. Bản đồ Văn hóa Các nước nói Tiếng Anh",
      goal: "Khám phá thủ đô, biểu tượng và sự khác biệt từ vựng của 5 quốc gia nói tiếng Anh lớn.",
      steps: ["Bấm chọn từng quốc gia bên dưới.", "Ghi nhớ thủ đô (tránh nhầm Sydney/Toronto là thủ đô!) và từ vựng BrE vs AmE."],
      expected: "Phân biệt chính xác thủ đô và biểu tượng của UK, USA, Australia, Canada, New Zealand.",
      question: {
        text: "Thủ đô chính thức của Australia là thành phố nào?",
        options: ["Canberra", "Sydney", "Melbourne", "Perth"],
        answer: 0,
        explain: "Sydney là thành phố lớn nhất nhưng Canberra mới là thủ đô của Australia (tương tự Ottawa là thủ đô Canada)."
      },
      mount(stage) {
        let cur = "uk";
        stage.innerHTML = `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.75rem;">
            ${Object.entries(countries).map(([k, v]) => `<button class="btn btn-sm ${k === cur ? "btn-eng" : "btn-outline"} cul-btn" data-k="${k}">${v.name}</button>`).join("")}
          </div>
          <div id="cul-box" class="card" style="background:var(--surface-2);"></div>
        `;
        const show = (k) => {
          const c = countries[k];
          stage.querySelector("#cul-box").innerHTML = `
            <h4 style="margin-top:0;">${c.name}</h4>
            <p><strong>🏛️ Capital:</strong> ${c.cap}</p>
            <p><strong>🌟 Cultural Icons:</strong> ${c.symbol}</p>
            <p style="margin-bottom:0;"><strong>🗣️ Language Note:</strong> ${c.note}</p>
          `;
        };
        stage.querySelectorAll(".cul-btn").forEach((b) => b.addEventListener("click", () => {
          stage.querySelectorAll(".cul-btn").forEach((x) => x.className = x === b ? "btn btn-sm btn-eng cul-btn" : "btn btn-sm btn-outline cul-btn");
          show(b.dataset.k);
        }));
        show(cur);
        return () => show("uk");
      }
    });
  }

  window.Eng8Sims = {
    render(simKey, container) {
      const map = {
        pronunciation: renderPronunciationLab,
        grammar: renderGrammarDiagram,
        flashcard: renderFlashcards,
        dialogue: renderDialogueSim,
        listening: renderListeningLab,
        writing: renderWritingLab,
        scramble: renderScrambleSim,
        culture: renderCultureMap
      };
      (map[simKey] || renderPronunciationLab)(container);
    }
  };
})();
