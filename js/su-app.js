(function () {
  const SU_TOPICS = {
    "the-gioi-can-dai": "Thế giới cận đại (XVI–XIX)",
    "viet-nam-xvi-xviii": "Việt Nam (XVI–XVIII)",
    "viet-nam-xix": "Triều Nguyễn & Kỹ năng Lịch sử",
    "the-gioi-cuoi-xix-dau-xx": "Đế quốc, Thế chiến I & KHKT"
  };

  let selectedLessonId = null;
  let selectedSimKey = "timeline";
  let uexTopic = "all";
  let uexLevel = "all";
  let uexType = "all";
  let uexMode = "all";
  let uexIdx = 0;
  let activeExam = null;
  let activeTimer = null;

  function mainEl() {
    return document.getElementById("main-content");
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function render(route, opts = {}) {
    window.Math8Utils.stopSpeaking();
    if (opts.lessonId) selectedLessonId = opts.lessonId;
    if (opts.simKey) selectedSimKey = opts.simKey;

    if (route === "su-home") renderHome();
    else if (route === "su-lessons") renderLessons();
    else if (route === "su-timeline") renderTimelineHub();
    else if (route === "su-map") renderMapHub();
    else if (route === "su-sources") renderSourcesHub();
    else if (route === "su-exercises") renderExercises();
    else if (route === "su-exams") renderExams(opts);
    else if (route === "su-progress") renderProgress();
    else if (route === "su-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ LỊCH SỬ 8
  function renderHome() {
    const sc = window.Math8State.getSuContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getSuStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = sc.curriculum[0]?.lessons[0];
    outer: for (const ch of sc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.suCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    mainEl().innerHTML = `
      <section class="hero-banner hero-su">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">🏺 LỊCH SỬ LỚP 8 • THẾ GIỚI &amp; VIỆT NAM XVI–XX</span>
          <h2>Lịch Sử Lớp 8 – Học Tốt &amp; Thực Hành</h2>
          <p>Khám phá dòng chảy lịch sử từ Cách mạng tư sản, Cách mạng công nghiệp đến Phong trào Tây Sơn, Triều Nguyễn và kỹ năng đọc tư liệu.</p>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-primary" data-go="su-lessons" data-lesson="${nextLesson ? nextLesson.id : ""}">▶ Học tiếp</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="su-sources">📜 Luyện đọc tư liệu</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="su-timeline">⏳ Xem dòng thời gian</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="su-exams" data-exam="su-15p">⏱️ Kiểm tra 15 phút</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="su-exams" data-exam="su-final">🎓 Ôn thi hết môn</button>
          </div>
        </div>
      </section>

      <section class="grid grid-4" style="margin-top:1rem;">
        <div class="card stat-card"><span class="stat-label">Bài học hoàn thành</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Điểm trung bình</span><strong class="stat-value">${stats.avgScore || "—"}</strong></div>
        <div class="card stat-card"><span class="stat-label">Chuỗi ngày học</span><strong class="stat-value">🔥 ${stats.streak} ngày</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài tập còn lại</span><strong class="stat-value">${stats.remainingEx}/${stats.totalEx}</strong></div>
      </section>

      <div class="card" style="margin-top:1rem;">
        <div class="flex-between">
          <strong>Tiến độ chương trình Lịch sử 8</strong>
          <span class="badge badge-su">${pct}%</span>
        </div>
        <div class="progress-track" style="margin-top:0.5rem;"><div class="progress-fill su" style="width:${pct}%"></div></div>
      </div>

      <h3 class="section-title" style="margin-top:1.1rem;">📅 Lộ trình học theo tuần &amp; chương</h3>
      <div class="grid grid-2">
        ${sc.curriculum.map((ch) => {
          const done = ch.lessons.filter((l) => state.suCompletedLessons.includes(l.id)).length;
          return `
            <div class="card">
              <div class="flex-between">
                <span class="badge badge-su">${ch.week}</span>
                <span class="text-muted">${done}/${ch.lessons.length} bài</span>
              </div>
              <h4 style="margin:0.45rem 0 0.25rem;">${ch.title}</h4>
              <p class="text-muted" style="font-size:0.9rem;">${ch.description}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.55rem;">
                ${ch.lessons.map((l) => `<button class="btn btn-xs ${state.suCompletedLessons.includes(l.id) ? "btn-su" : "btn-outline"}" data-go="su-lessons" data-lesson="${l.id}">${state.suCompletedLessons.includes(l.id) ? "✓ " : ""}${l.title.split(":")[0]}</button>`).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    mainEl().querySelectorAll("[data-go]").forEach((b) => {
      b.addEventListener("click", () => {
        window.StudyApp.navigate(b.dataset.go, {
          lessonId: b.dataset.lesson || undefined,
          examId: b.dataset.exam || undefined
        });
      });
    });
  }

  // 2. BÀI HỌC TRỰC QUAN
  function renderLessons() {
    const sc = window.Math8State.getSuContent();
    const state = window.Math8State.get();
    const allLessons = sc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.suCompletedLessons.includes(lesson.id);

    mainEl().innerHTML = `
      <div class="grid-sidebar" style="display:grid;grid-template-columns:270px 1fr;gap:1rem;align-items:start;">
        <aside class="card" style="padding:0.8rem;">
          <h4 style="margin:0 0 0.6rem;">📖 Danh mục bài học</h4>
          ${sc.curriculum.map((ch) => `
            <div style="margin-bottom:0.7rem;">
              <div class="text-muted" style="font-size:0.78rem;font-weight:700;margin-bottom:0.25rem;">${ch.title}</div>
              ${ch.lessons.map((l) => `
                <button class="btn btn-sm ${l.id === lesson.id ? "btn-su" : "btn-outline"} su-lesson-pick" data-id="${l.id}" style="width:100%;justify-content:flex-start;text-align:left;margin-bottom:0.25rem;">
                  ${state.suCompletedLessons.includes(l.id) ? "✅ " : ""}${l.title}
                </button>
              `).join("")}
            </div>
          `).join("")}
        </aside>

        <article class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="badge badge-su">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0;">${lesson.title}</h2>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="su-speak-btn">🔊 Đọc bài</button>
              <button class="btn btn-sm ${isDone ? "btn-su" : "btn-outline"}" id="su-done-btn">${isDone ? "✓ Đã hoàn thành" : "Đánh dấu đã học"}</button>
            </div>
          </div>

          <div class="callout info" style="margin-top:0.85rem;">
            <strong>🎯 Mục tiêu bài học:</strong>
            <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
          </div>

          <p style="margin-top:0.75rem;"><strong>⏳ Bối cảnh lịch sử:</strong> ${lesson.context}</p>

          <h4 style="margin-top:0.9rem;">📌 Kiến thức trọng tâm</h4>
          <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.coreKnowledge.map((k) => `<li style="margin-bottom:0.35rem;">${k}</li>`).join("")}</ul>

          <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
            <strong>🗓️ Dòng thời gian diễn biến chính:</strong>
            <div style="display:grid;gap:0.35rem;margin-top:0.45rem;">
              ${lesson.timeline.map(([yr, ev]) => `<div><span class="badge badge-su">${yr}</span> ${ev}</div>`).join("")}
            </div>
          </div>

          <div class="grid grid-2" style="margin-top:0.85rem;">
            <div class="callout ok"><strong>🏆 Kết quả, Ý nghĩa &amp; Bài học:</strong><br>${lesson.outcome}</div>
            <div class="callout info"><strong>📜 Tư liệu lịch sử &amp; Khai thác:</strong><br><em>${lesson.sourceText}</em><br><small class="text-muted">Câu hỏi: ${lesson.sourceQuestion}</small></div>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-sm btn-outline" id="su-simple-btn">💡 Giải thích đơn giản hơn</button>
            <button class="btn btn-sm btn-outline" id="su-adv-btn">🔬 Phân tích nâng cao</button>
            <button class="btn btn-sm btn-su" data-go="su-timeline">⏳ Mở mô phỏng tương tác</button>
          </div>
          <div id="su-extra-box" style="margin-top:0.6rem;"></div>

          <div class="card" style="margin-top:1rem;background:var(--surface-2);">
            <strong>⚡ Kiểm tra nhanh sau bài:</strong>
            <p style="margin:0.35rem 0 0.5rem;">${lesson.quickCheck.question}</p>
            <div class="grid grid-2">
              ${lesson.quickCheck.options.map((opt, idx) => `<button class="btn btn-sm btn-outline su-qc-opt" data-idx="${idx}" style="text-align:left;justify-content:flex-start;">${opt}</button>`).join("")}
            </div>
            <div id="su-qc-fb" style="margin-top:0.5rem;"></div>
          </div>
        </article>
      </div>
    `;

    mainEl().querySelectorAll(".su-lesson-pick").forEach((b) => {
      b.addEventListener("click", () => { selectedLessonId = b.dataset.id; renderLessons(); window.Math8Utils.renderMath(mainEl()); });
    });
    mainEl().querySelector("#su-done-btn").addEventListener("click", () => {
      window.Math8State.toggleSuLessonComplete(lesson.id);
      renderLessons();
      window.Math8Utils.renderMath(mainEl());
    });
    mainEl().querySelector("#su-speak-btn").addEventListener("click", () => {
      const text = `${lesson.title}. Bối cảnh: ${lesson.context}. Kiến thức trọng tâm: ${lesson.coreKnowledge.map((x) => x.replace(/<[^>]+>/g, "")).join(". ")}`;
      window.Math8Utils.speakVietnamese(text);
    });
    mainEl().querySelector("#su-simple-btn").addEventListener("click", () => {
      const box = mainEl().querySelector("#su-extra-box");
      box.innerHTML = `<div class="callout info"><strong>💡 Giải thích đơn giản:</strong> ${lesson.simpleExplain}</div>`;
    });
    mainEl().querySelector("#su-adv-btn").addEventListener("click", () => {
      const box = mainEl().querySelector("#su-extra-box");
      box.innerHTML = `<div class="callout ok"><strong>🔬 Phân tích nâng cao:</strong> ${lesson.advancedAnalysis}</div>`;
    });
    mainEl().querySelectorAll(".su-qc-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const fb = mainEl().querySelector("#su-qc-fb");
        if (idx === lesson.quickCheck.answerIndex) {
          fb.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${lesson.quickCheck.explain}</div>`;
        } else {
          fb.innerHTML = `<div class="callout warn"><strong>Chưa đúng.</strong> ${lesson.quickCheck.explain}</div>`;
        }
      });
    });
    mainEl().querySelectorAll("[data-go]").forEach((b) => {
      b.addEventListener("click", () => window.StudyApp.navigate(b.dataset.go));
    });
  }

  // 3. DÒNG THỜI GIAN & SƠ ĐỒ TƯ DUY (timeline, mindmap, compare)
  function renderTimelineHub() {
    const tabs = [
      ["timeline", "⏳ Dòng thời gian kéo–thả"],
      ["mindmap", "🧠 Sơ đồ tư duy"],
      ["compare", "⚖️ So sánh sự kiện"]
    ];
    if (!tabs.some((t) => t[0] === selectedSimKey)) selectedSimKey = "timeline";
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">⏳ Dòng thời gian, Sơ đồ tư duy &amp; So sánh</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-su" : "btn-outline"} su-tl-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="su-tl-mount"></div>
    `;
    window.Su8Sims.render(selectedSimKey, mainEl().querySelector("#su-tl-mount"));
    mainEl().querySelectorAll(".su-tl-tab").forEach((b) => {
      b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderTimelineHub(); });
    });
  }

  // 4. BẢN ĐỒ & NHÂN VẬT LỊCH SỬ (map, figures, decision)
  function renderMapHub() {
    const tabs = [
      ["map", "🗺️ Bản đồ lịch sử"],
      ["figures", "👤 Nhân vật lịch sử"],
      ["decision", "⚖️ Ra quyết định lịch sử"]
    ];
    if (!tabs.some((t) => t[0] === selectedSimKey)) selectedSimKey = "map";
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🗺️ Bản đồ, Nhân vật &amp; Tình huống Lịch sử</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-su" : "btn-outline"} su-mp-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="su-mp-mount"></div>
    `;
    window.Su8Sims.render(selectedSimKey, mainEl().querySelector("#su-mp-mount"));
    mainEl().querySelectorAll(".su-mp-tab").forEach((b) => {
      b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderMapHub(); });
    });
  }

  // 5. PHÒNG TƯ LIỆU & BẢO TÀNG ẢO (sources, museum)
  function renderSourcesHub() {
    const tabs = [
      ["sources", "📜 Phòng tư liệu lịch sử"],
      ["museum", "🏛️ Bảo tàng ảo"]
    ];
    if (!tabs.some((t) => t[0] === selectedSimKey)) selectedSimKey = "sources";
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">📜 Phòng Tư liệu &amp; Bảo tàng ảo Lịch sử 8</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-su" : "btn-outline"} su-sr-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="su-sr-mount"></div>
    `;
    window.Su8Sims.render(selectedSimKey, mainEl().querySelector("#su-sr-mount"));
    mainEl().querySelectorAll(".su-sr-tab").forEach((b) => {
      b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderSourcesHub(); });
    });
  }

  // 6. BÀI TẬP & LUYỆN TẬP
  function renderExercises() {
    const sc = window.Math8State.getSuContent();
    const state = window.Math8State.get();
    const types = [...new Set(sc.exercises.map((e) => e.type))];
    const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Phân tích và đánh giá"];

    let list = sc.exercises.filter((e) => {
      if (uexMode === "weak") {
        const h = state.suExerciseHistory[e.id];
        if (!h || h.lastCorrect) return false;
      }
      if (uexTopic !== "all" && e.topicKey !== uexTopic) return false;
      if (uexLevel !== "all" && e.level !== uexLevel) return false;
      if (uexType !== "all" && e.type !== uexType) return false;
      return true;
    });
    if (list.length === 0 && uexMode === "weak") {
      list = sc.exercises;
      uexMode = "all";
      window.Math8Utils.showToast("Chưa có câu làm sai nào — hiển thị toàn bộ ngân hàng bài tập.");
    }
    if (uexIdx >= list.length) uexIdx = 0;
    const ex = list[uexIdx];

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">✍️ Ngân hàng Bài tập Lịch sử 8 (${list.length} bài)</h3>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button class="btn btn-xs ${uexMode === "all" ? "btn-su" : "btn-outline"}" id="uex-mode-all">Tất cả</button>
            <button class="btn btn-xs ${uexMode === "weak" ? "btn-su" : "btn-outline"}" id="uex-mode-weak">🎯 Luyện câu hay sai</button>
          </div>
        </div>
        <div class="grid grid-3" style="margin-top:0.65rem;">
          <select id="uex-topic"><option value="all">Tất cả chủ đề</option>${Object.entries(SU_TOPICS).map(([k, v]) => `<option value="${k}" ${uexTopic === k ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select id="uex-level"><option value="all">Tất cả mức độ</option>${levels.map((lv) => `<option value="${lv}" ${uexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}</select>
          <select id="uex-type"><option value="all">Tất cả dạng bài</option>${types.map((t) => `<option value="${t}" ${uexType === t ? "selected" : ""}>${t}</option>`).join("")}</select>
        </div>
      </div>

      ${ex ? `
        <div class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <span class="badge badge-su">${ex.chapter}</span>
              <span class="badge">${ex.level}</span>
              <span class="badge">${ex.type}</span>
            </div>
            <span class="text-muted">Câu ${uexIdx + 1}/${list.length}</span>
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0.75rem 0;">${ex.question}</p>

          ${ex.options ? `
            <div class="grid grid-2" id="uex-opts">
              ${ex.options.map((o, i) => `<button class="btn btn-outline uex-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${String.fromCharCode(65 + i)}. ${o}</button>`).join("")}
            </div>
          ` : `
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              ${ex.isOpenEnded ? `<textarea id="uex-input" rows="3" placeholder="Viết đoạn văn ngắn nêu suy nghĩ hoặc bài học lịch sử..." style="width:100%;"></textarea>` : `<input id="uex-input" type="text" placeholder="Nhập câu trả lời hoặc mốc thời gian/tên nhân vật..." style="flex:1;min-width:200px;" />`}
              <button class="btn btn-su" id="uex-check-btn">Kiểm tra</button>
            </div>
          `}

          <div id="uex-fb" style="margin-top:0.75rem;"></div>

          <div class="flex-between" style="margin-top:0.85rem;flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="uex-hint-btn">💡 Gợi ý từng bước</button>
              <button class="btn btn-sm btn-outline" id="uex-sol-btn">📖 Xem lời giải chi tiết</button>
              <button class="btn btn-sm btn-outline" id="uex-sim-btn">🔄 Làm lại bài tương tự</button>
            </div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="uex-prev">◀ Trước</button>
              <button class="btn btn-sm btn-su" id="uex-next">Tiếp ▶</button>
            </div>
          </div>
          <div id="uex-extra" style="margin-top:0.65rem;"></div>
        </div>
      ` : `<div class="callout warn">Không có bài tập phù hợp bộ lọc hiện tại.</div>`}
    `;

    mainEl().querySelector("#uex-mode-all").addEventListener("click", () => { uexMode = "all"; uexIdx = 0; renderExercises(); });
    mainEl().querySelector("#uex-mode-weak").addEventListener("click", () => { uexMode = "weak"; uexIdx = 0; renderExercises(); });
    mainEl().querySelector("#uex-topic").addEventListener("change", (e) => { uexTopic = e.target.value; uexIdx = 0; renderExercises(); });
    mainEl().querySelector("#uex-level").addEventListener("change", (e) => { uexLevel = e.target.value; uexIdx = 0; renderExercises(); });
    mainEl().querySelector("#uex-type").addEventListener("change", (e) => { uexType = e.target.value; uexIdx = 0; renderExercises(); });

    if (!ex) return;
    let hintStep = 0;
    const fbEl = mainEl().querySelector("#uex-fb");
    const extraEl = mainEl().querySelector("#uex-extra");

    const showWrongWithStepHint = () => {
      const stepHint = ex.hints && ex.hints[0] ? ex.hints[0] : "Xác định mốc thời gian và sự kiện chính.";
      fbEl.innerHTML = `<div class="callout warn"><strong>Chưa chính xác.</strong> Gợi ý bước 1: ${stepHint}</div>`;
    };

    mainEl().querySelectorAll(".uex-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const ok = Number(b.dataset.i) === ex.answer;
        window.Math8State.recordSuExercise(ex, ok);
        if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${ex.solution}</div>`;
        else showWrongWithStepHint();
      });
    });

    const checkBtn = mainEl().querySelector("#uex-check-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const val = (mainEl().querySelector("#uex-input").value || "").trim().toLowerCase();
        if (!val) return window.Math8Utils.showToast("Hãy nhập câu trả lời trước khi kiểm tra.");
        if (ex.isOpenEnded) {
          const hits = (ex.sampleKeywords || []).filter((kw) => val.includes(kw.toLowerCase()));
          const ok = hits.length >= 2 || val.length >= 30;
          window.Math8State.recordSuExercise(ex, ok);
          fbEl.innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Bài viết đạt yêu cầu!" : "Cần bổ sung thêm ý chính."}</strong> Từ khóa gợi ý có mặt: ${hits.length}/${(ex.sampleKeywords || []).length}.<br><em>Gợi ý mẫu:</em> ${ex.solution}</div>`;
        } else {
          const norm = val.replace(/\s+/g, " ");
          const ok = (ex.accepts || [ex.answerText]).some((a) => a.toLowerCase().trim() === norm);
          window.Math8State.recordSuExercise(ex, ok);
          if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${ex.solution}</div>`;
          else showWrongWithStepHint();
        }
      });
    }

    mainEl().querySelector("#uex-hint-btn").addEventListener("click", () => {
      const hints = ex.hints || [];
      if (!hints.length) return;
      hintStep = Math.min(hints.length, hintStep + 1);
      extraEl.innerHTML = `<div class="callout info"><strong>💡 Gợi ý từng bước (${hintStep}/${hints.length}):</strong><ol style="margin:0.3rem 0 0 1.2rem;">${hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol></div>`;
    });
    mainEl().querySelector("#uex-sol-btn").addEventListener("click", () => {
      extraEl.innerHTML = `<div class="callout ok"><strong>📖 Lời giải chi tiết:</strong> ${ex.solution}</div>`;
    });
    mainEl().querySelector("#uex-sim-btn").addEventListener("click", () => {
      const pool = sc.exercises.filter((x) => x.topicKey === ex.topicKey && x.id !== ex.id);
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const found = list.findIndex((x) => x.id === pick.id);
        if (found >= 0) uexIdx = found;
        else { uexTopic = "all"; uexLevel = "all"; uexType = "all"; uexIdx = sc.exercises.findIndex((x) => x.id === pick.id); }
        renderExercises();
      } else {
        window.Math8Utils.showToast("Đã hiển thị hết câu trong chủ đề này.");
      }
    });
    mainEl().querySelector("#uex-prev").addEventListener("click", () => { uexIdx = (uexIdx - 1 + list.length) % list.length; renderExercises(); });
    mainEl().querySelector("#uex-next").addEventListener("click", () => { uexIdx = (uexIdx + 1) % list.length; renderExercises(); });
  }

  // 7. KIỂM TRA & ÔN THI HẾT MÔN
  function renderExams(opts = {}) {
    const sc = window.Math8State.getSuContent();
    const state = window.Math8State.get();
    const exams = sc.exams.coreExams || [];

    if (opts.examId) {
      const found = exams.find((x) => x.id === opts.examId) || state.suSavedExams.find((x) => x.id === opts.examId);
      if (found) startExam(found);
    }

    if (activeExam) {
      renderActiveExam();
      return;
    }

    mainEl().innerHTML = `
      <div class="grid grid-2">
        ${exams.map((ex) => `
          <div class="card">
            <div class="flex-between"><span class="badge badge-su">${ex.mode.toUpperCase()}</span><span class="text-muted">⏱️ ${ex.durationMin} phút • ${ex.questions.length} câu</span></div>
            <h4 style="margin:0.45rem 0 0.25rem;">${ex.title}</h4>
            <p class="text-muted" style="font-size:0.9rem;">${ex.description}</p>
            <button class="btn btn-su btn-sm su-start-exam" data-id="${ex.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">🎲 Tạo đề kiểm tra Lịch sử ngẫu nhiên</h3>
        <div class="grid grid-4">
          <label>Chủ đề / Chương:
            <select id="ue-topic"><option value="all">Tổng hợp các chương</option>${Object.entries(SU_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
          </label>
          <label>Số câu hỏi:
            <select id="ue-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </label>
          <label>Thời gian (phút):
            <select id="ue-min"><option value="15">15 phút</option><option value="30">30 phút</option><option value="45" selected>45 phút</option></select>
          </label>
          <label>Mức độ:
            <select id="ue-diff"><option value="all">Tổng hợp</option><option value="easy">Dễ (Nhận biết – Thông hiểu)</option><option value="hard">Vận dụng – Phân tích tư liệu</option></select>
          </label>
        </div>
        <label style="display:inline-flex;align-items:center;gap:0.4rem;margin-top:0.65rem;">
          <input type="checkbox" id="ue-src" checked /> Bao gồm câu đọc tư liệu &amp; tự luận
        </label>
        <div style="margin-top:0.75rem;">
          <button class="btn btn-su" id="ue-build-btn">Tạo &amp; Làm đề ngay</button>
        </div>
      </div>

      ${state.suSavedExams.length ? `
        <div class="card" style="margin-top:1rem;">
          <h4 style="margin-top:0;">💾 Đề đã lưu (${state.suSavedExams.length})</h4>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${state.suSavedExams.map((sv) => `<button class="btn btn-sm btn-outline su-start-saved" data-id="${sv.id}">Làm lại: ${sv.title}</button>`).join("")}
          </div>
        </div>
      ` : ""}
    `;

    mainEl().querySelectorAll(".su-start-exam").forEach((b) => {
      b.addEventListener("click", () => {
        const found = exams.find((x) => x.id === b.dataset.id);
        if (found) { startExam(found); renderActiveExam(); }
      });
    });
    mainEl().querySelectorAll(".su-start-saved").forEach((b) => {
      b.addEventListener("click", () => {
        const found = state.suSavedExams.find((x) => x.id === b.dataset.id);
        if (found) { startExam(found); renderActiveExam(); }
      });
    });
    mainEl().querySelector("#ue-build-btn").addEventListener("click", () => {
      const topic = mainEl().querySelector("#ue-topic").value;
      const count = Number(mainEl().querySelector("#ue-count").value);
      const mins = Number(mainEl().querySelector("#ue-min").value);
      const diff = mainEl().querySelector("#ue-diff").value;
      const includeSrc = mainEl().querySelector("#ue-src").checked;

      let pool = sc.exercises.filter((e) => (topic === "all" || e.topicKey === topic));
      if (!includeSrc) pool = pool.filter((e) => !e.isOpenEnded && !e.type.includes("tư liệu"));
      if (diff === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (diff === "hard") pool = pool.filter((e) => e.level === "Vận dụng" || e.level === "Vận dụng cao" || e.level.includes("Phân tích"));
      if (pool.length < 3) pool = sc.exercises.slice();

      const picked = window.StudySafety.shuffle(pool.slice()).slice(0, count).map((e, i) => ({
        id: "ucust-" + i,
        type: e.options ? "mcq" : (e.isOpenEnded ? "essay" : "fill"),
        topicKey: e.topicKey,
        points: Math.round((10 / count) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || (e.answerText ? [e.answerText] : []),
        rubric: e.sampleKeywords ? [`Nêu được các ý chính: ${e.sampleKeywords.join(", ")}.`] : undefined,
        solution: e.solution
      }));

      startExam({
        id: "su-cust-" + Date.now(),
        title: `Đề tự tạo (${topic === "all" ? "Tổng hợp" : SU_TOPICS[topic]})`,
        mode: "custom",
        durationMin: mins,
        questions: picked
      });
      renderActiveExam();
    });
  }

  function startExam(exam) {
    clearInterval(activeTimer);
    activeExam = { exam, answers: {}, remainingSec: exam.durationMin * 60, submitted: false };
    activeTimer = setInterval(() => {
      if (!activeExam || activeExam.submitted) { clearInterval(activeTimer); return; }
      activeExam.remainingSec -= 1;
      const tEl = document.getElementById("su-exam-timer");
      if (tEl) tEl.textContent = formatTime(Math.max(0, activeExam.remainingSec));
      if (activeExam.remainingSec <= 0) {
        clearInterval(activeTimer);
        gradeExam();
      }
    }, 1000);
  }

  function renderActiveExam() {
    const { exam, answers, remainingSec } = activeExam;
    mainEl().innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <div>
            <h3 style="margin:0;">${exam.title}</h3>
            <span class="text-muted">${exam.questions.length} câu hỏi</span>
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center;">
            <span class="badge badge-su">⏱️ <strong id="su-exam-timer">${formatTime(remainingSec)}</strong></span>
            <button class="btn btn-sm btn-outline" id="su-save-exam-btn">💾 Lưu đề</button>
            <button class="btn btn-sm btn-outline" id="su-exit-exam-btn">Thoát</button>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:0.85rem;margin-top:0.85rem;">
        ${exam.questions.map((q, idx) => `
          <div class="card">
            <div class="flex-between"><strong>Câu ${idx + 1} (${q.points} điểm)</strong><span class="badge">${SU_TOPICS[q.topicKey] || "Lịch sử 8"}</span></div>
            <p style="margin:0.45rem 0;">${q.question}</p>
            ${q.type === "mcq" ? `
              <div class="grid grid-2">
                ${q.options.map((o, oi) => `
                  <label style="display:flex;align-items:center;gap:0.4rem;padding:0.45rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                    <input type="radio" name="uq-${q.id}" value="${oi}" ${answers[q.id] === oi ? "checked" : ""} />
                    <span>${o}</span>
                  </label>
                `).join("")}
              </div>
            ` : q.type === "essay" ? `
              <textarea class="ue-essay-inp" data-qid="${q.id}" rows="3" placeholder="Viết câu trả lời tự luận..." style="width:100%;">${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ` : `
              <input class="ue-fill-inp" data-qid="${q.id}" type="text" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp án..." style="width:100%;" />
            `}
          </div>
        `).join("")}
      </div>

      <div style="margin-top:1rem;">
        <button class="btn btn-su" id="su-submit-exam-btn">Nộp bài &amp; Xem phân tích</button>
      </div>
    `;

    mainEl().querySelectorAll('input[type="radio"]').forEach((r) => {
      r.addEventListener("change", () => {
        activeExam.answers[r.name.replace("uq-", "")] = Number(r.value);
      });
    });
    mainEl().querySelectorAll(".ue-fill-inp, .ue-essay-inp").forEach((inp) => {
      inp.addEventListener("input", () => { activeExam.answers[inp.dataset.qid] = inp.value; });
    });
    mainEl().querySelector("#su-save-exam-btn").addEventListener("click", () => {
      window.Math8State.saveSuCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề kiểm tra vào bộ nhớ trình duyệt.");
    });
    mainEl().querySelector("#su-exit-exam-btn").addEventListener("click", () => {
      clearInterval(activeTimer);
      activeExam = null;
      renderExams();
    });
    mainEl().querySelector("#su-submit-exam-btn").addEventListener("click", gradeExam);
  }

  function gradeExam() {
    clearInterval(activeTimer);
    activeExam.submitted = true;
    const { exam, answers } = activeExam;
    let score = 0;
    let maxScore = 0;
    const byTopic = {};

    const details = exam.questions.map((q) => {
      maxScore += q.points;
      byTopic[q.topicKey] = byTopic[q.topicKey] || { got: 0, max: 0 };
      byTopic[q.topicKey].max += q.points;

      let got = 0;
      let status = "wrong";
      if (q.type === "mcq") {
        if (answers[q.id] === q.answer) { got = q.points; status = "ok"; }
      } else if (q.type === "fill") {
        const v = String(answers[q.id] || "").trim().toLowerCase().replace(/\s+/g, " ");
        if ((q.accepts || []).some((a) => a.toLowerCase().trim() === v)) { got = q.points; status = "ok"; }
      } else if (q.type === "essay") {
        const v = String(answers[q.id] || "").trim();
        if (v.length >= 25) { got = Math.round(q.points * 0.8 * 10) / 10; status = "partial"; }
      }
      score += got;
      byTopic[q.topicKey].got += got;
      return { q, got, status };
    });

    score = Math.round(score * 10) / 10;
    maxScore = Math.round(maxScore * 10) / 10;
    const weakTopics = Object.entries(byTopic).filter(([, v]) => v.max > 0 && v.got / v.max < 0.65).map(([k]) => SU_TOPICS[k] || k);

    window.Math8State.recordSuExam({
      id: exam.id,
      title: exam.title,
      score,
      maxScore,
      date: new Date().toLocaleDateString("vi-VN"),
      byTopic
    });

    mainEl().innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <div>
            <span class="badge badge-su">KẾT QUẢ BÀI THI</span>
            <h2 style="margin:0.35rem 0;">Điểm đạt được: ${score} / ${maxScore}</h2>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-outline" id="ue-retake">🔄 Làm lại đề này</button>
            <button class="btn btn-sm btn-su" id="ue-back">Về danh sách đề</button>
          </div>
        </div>
        <div class="callout ${weakTopics.length ? "warn" : "ok"}" style="margin-top:0.75rem;">
          <strong>📊 Phân tích chủ đề &amp; Lộ trình ôn tập:</strong><br>
          ${weakTopics.length ? `Cần ôn kỹ lại các chủ đề: <strong>${weakTopics.join(", ")}</strong> qua Dòng thời gian &amp; Phòng tư liệu.` : "Bạn nắm vững đều cả Lịch sử Thế giới, Việt Nam và Kỹ năng Lịch sử trong đề thi này!"}
        </div>
      </div>

      <div style="display:grid;gap:0.75rem;margin-top:0.85rem;">
        ${details.map((d, i) => `
          <div class="card">
            <div class="flex-between"><strong>Câu ${i + 1} (${d.got}/${d.q.points} điểm)</strong><span class="badge ${d.status === "ok" ? "badge-su" : ""}">${d.status === "ok" ? "Đúng" : d.status === "partial" ? "Tự luận (gợi ý chấm)" : "Cần xem lại"}</span></div>
            <p style="margin:0.4rem 0;">${d.q.question}</p>
            ${d.q.rubric ? `<div class="callout info"><strong>Tiêu chí gợi ý chấm tự luận:</strong><ul style="margin:0.25rem 0 0 1.1rem;">${d.q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
            <div class="callout ok" style="margin-top:0.45rem;"><strong>Lời giải:</strong> ${d.q.solution}</div>
          </div>
        `).join("")}
      </div>
    `;
    mainEl().querySelector("#ue-retake").addEventListener("click", () => { startExam(exam); renderActiveExam(); });
    mainEl().querySelector("#ue-back").addEventListener("click", () => { activeExam = null; renderExams(); });
  }

  // 8. TIẾN ĐỘ HỌC TẬP
  function renderProgress() {
    const sc = window.Math8State.getSuContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getSuStats();

    const badges = [
      ["⏳", "Người giữ Dòng thời gian", stats.doneLessons >= 2],
      ["📜", "Nhà Khảo cứu Tư liệu", stats.doneLessons >= 5],
      ["✍️", "Chinh phục 20 câu Sử", stats.correctEx >= 20],
      ["🏆", "Sử gia Lớp 8", state.suExamHistory.length >= 2]
    ];

    mainEl().innerHTML = `
      <div class="grid grid-4">
        <div class="card stat-card"><span class="stat-label">Bài đã hoàn thành</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài tập làm đúng</span><strong class="stat-value">${stats.correctEx}/${stats.totalEx}</strong></div>
        <div class="card stat-card"><span class="stat-label">Điểm TB bài thi</span><strong class="stat-value">${stats.avgScore || "—"}</strong></div>
        <div class="card stat-card"><span class="stat-label">Số đề đã nộp</span><strong class="stat-value">${state.suExamHistory.length}</strong></div>
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">🏅 Huy hiệu đạt được</h3>
        <div class="grid grid-4">
          ${badges.map(([ic, nm, unlocked]) => `
            <div class="card" style="text-align:center;opacity:${unlocked ? "1" : "0.45"};">
              <div style="font-size:2rem;">${ic}</div>
              <strong>${nm}</strong>
              <div class="text-muted" style="font-size:0.8rem;">${unlocked ? "Đã mở khóa" : "Chưa đạt"}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">📈 Tiến độ theo từng chương</h3>
        ${sc.curriculum.map((ch) => {
          const done = ch.lessons.filter((l) => state.suCompletedLessons.includes(l.id)).length;
          const pct = Math.round((done / ch.lessons.length) * 100);
          return `
            <div style="margin-bottom:0.65rem;">
              <div class="flex-between"><span>${ch.title}</span><strong>${done}/${ch.lessons.length} (${pct}%)</strong></div>
              <div class="progress-track" style="margin-top:0.25rem;"><div class="progress-fill su" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // 9. CÀI ĐẶT & CẤU HÌNH NỘI DUNG
  function renderSettings() {
    const sc = window.Math8State.getSuContent();
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">⚙️ Cấu hình nội dung Lịch sử Lớp 8 (JSON)</h3>
        <p class="text-muted">Bạn có thể chỉnh sửa chương, bài học, mốc thời gian, mục tiêu, câu hỏi hoặc đề thi theo tài liệu riêng mà không cần sửa mã nguồn.</p>
        <textarea id="su-json-editor" rows="14" style="width:100%;font-family:'JetBrains Mono',monospace;font-size:0.85rem;">${window.Math8Utils.escapeHtml(JSON.stringify(sc, null, 2))}</textarea>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
          <button class="btn btn-su btn-sm" id="su-save-json">💾 Lưu cấu hình nội dung</button>
          <button class="btn btn-outline btn-sm" id="su-reset-json">↺ Khôi phục mặc định</button>
          <button class="btn btn-outline btn-sm" id="su-export-all">⬇️ Xuất toàn bộ dữ liệu học tập</button>
        </div>
      </div>
    `;

    mainEl().querySelector("#su-save-json").addEventListener("click", () => {
      try {
        const parsed = JSON.parse(mainEl().querySelector("#su-json-editor").value);
        window.Math8State.setSuCustomContent(parsed);
        window.Math8Utils.showToast("Đã lưu cấu hình nội dung Lịch sử 8.");
      } catch (err) {
        window.Math8Utils.showToast("JSON không hợp lệ: " + err.message);
      }
    });
    mainEl().querySelector("#su-reset-json").addEventListener("click", () => {
      window.Math8State.setSuCustomContent(null);
      renderSettings();
      window.Math8Utils.showToast("Đã khôi phục nội dung Lịch sử 8 mặc định.");
    });
    mainEl().querySelector("#su-export-all").addEventListener("click", () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "studyai-lop8-backup.json";
      a.click();
    });
  }

  window.Su8App = { render };
})();
