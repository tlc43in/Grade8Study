(function () {
  const SINH_TOPICS = {
    "khai-quat-van-dong": "Khái quát & Hệ vận động",
    "tuan-hoan-ho-hap": "Tuần hoàn & Hô hấp",
    "tieu-hoa-trao-doi-chat": "Tiêu hóa & Trao đổi chất",
    "bai-tiet-da": "Bài tiết & Da",
    "than-kinh-noi-tiet-sinh-san": "Thần kinh, Nội tiết & Sinh sản",
    "sinh-thai": "Sinh vật & Môi trường"
  };

  let selectedLessonId = null;
  let selectedSimKey = "body";
  let sexTopic = "all";
  let sexLevel = "all";
  let sexType = "all";
  let sexMode = "all";
  let sexIdx = 0;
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

    if (route === "sinh-home") renderHome();
    else if (route === "sinh-lessons") renderLessons();
    else if (route === "sinh-models") renderModels();
    else if (route === "sinh-lab") renderLabHub();
    else if (route === "sinh-exercises") renderExercises();
    else if (route === "sinh-exams") renderExams(opts);
    else if (route === "sinh-progress") renderProgress();
    else if (route === "sinh-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ SINH HỌC 8
  function renderHome() {
    const sc = window.Math8State.getSinhContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getSinhStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = sc.curriculum[0]?.lessons[0];
    outer: for (const ch of sc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.sinhCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    mainEl().innerHTML = `
      <section class="hero-banner hero-sinh">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">🧬 SINH HỌC LỚP 8 • CƠ THỂ NGƯỜI &amp; VỆ SINH</span>
          <h2>Sinh Học Lớp 8 – Học Tốt &amp; Thực Hành</h2>
          <p>Khám phá cấu tạo tế bào, bộ xương, trái tim, lá phổi, hệ tiêu hóa, thần kinh và cách chăm sóc sức khỏe khoa học.</p>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-primary" data-go="sinh-lessons" data-lesson="${nextLesson ? nextLesson.id : ""}">▶ Học tiếp</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="sinh-models">🧍 Xem mô hình cơ thể</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="sinh-exercises">✍️ Luyện bài tập</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="sinh-exams" data-exam="sinh-15p">⏱️ Kiểm tra 15 phút</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="sinh-exams" data-exam="sinh-final">🎓 Ôn thi hết môn</button>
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
          <strong>Tiến độ chương trình Sinh học 8</strong>
          <span class="badge badge-sinh">${pct}%</span>
        </div>
        <div class="progress-track" style="margin-top:0.5rem;"><div class="progress-fill sinh" style="width:${pct}%"></div></div>
      </div>

      <h3 class="section-title" style="margin-top:1.1rem;">📅 Lộ trình học theo tuần &amp; chương</h3>
      <div class="grid grid-2">
        ${sc.curriculum.map((ch) => {
          const done = ch.lessons.filter((l) => state.sinhCompletedLessons.includes(l.id)).length;
          return `
            <div class="card">
              <div class="flex-between">
                <span class="badge badge-sinh">${ch.week}</span>
                <span class="text-muted">${done}/${ch.lessons.length} bài</span>
              </div>
              <h4 style="margin:0.45rem 0 0.25rem;">${ch.title}</h4>
              <p class="text-muted" style="font-size:0.9rem;">${ch.description}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.55rem;">
                ${ch.lessons.map((l) => `<button class="btn btn-xs ${state.sinhCompletedLessons.includes(l.id) ? "btn-sinh" : "btn-outline"}" data-go="sinh-lessons" data-lesson="${l.id}">${state.sinhCompletedLessons.includes(l.id) ? "✓ " : ""}${l.title.split(":")[0]}</button>`).join("")}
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
    const sc = window.Math8State.getSinhContent();
    const state = window.Math8State.get();
    const allLessons = sc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.sinhCompletedLessons.includes(lesson.id);

    mainEl().innerHTML = `
      <div class="grid-sidebar" style="display:grid;grid-template-columns:270px 1fr;gap:1rem;align-items:start;">
        <aside class="card" style="padding:0.8rem;">
          <h4 style="margin:0 0 0.6rem;">📖 Danh mục bài học</h4>
          ${sc.curriculum.map((ch) => `
            <div style="margin-bottom:0.7rem;">
              <div class="text-muted" style="font-size:0.78rem;font-weight:700;margin-bottom:0.25rem;">${ch.title}</div>
              ${ch.lessons.map((l) => `
                <button class="btn btn-sm ${l.id === lesson.id ? "btn-sinh" : "btn-outline"} sinh-lesson-pick" data-id="${l.id}" style="width:100%;justify-content:flex-start;text-align:left;margin-bottom:0.25rem;">
                  ${state.sinhCompletedLessons.includes(l.id) ? "✅ " : ""}${l.title}
                </button>
              `).join("")}
            </div>
          `).join("")}
        </aside>

        <article class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="badge badge-sinh">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0;">${lesson.title}</h2>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="sinh-speak-btn">🔊 Đọc bài</button>
              <button class="btn btn-sm ${isDone ? "btn-sinh" : "btn-outline"}" id="sinh-done-btn">${isDone ? "✓ Đã hoàn thành" : "Đánh dấu đã học"}</button>
            </div>
          </div>

          <div class="callout info" style="margin-top:0.85rem;">
            <strong>🎯 Mục tiêu bài học:</strong>
            <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
          </div>

          <h4 style="margin-top:1rem;">📌 Kiến thức trọng tâm &amp; Cấu tạo – Chức năng</h4>
          <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.coreKnowledge.map((k) => `<li style="margin-bottom:0.35rem;">${k}</li>`).join("")}</ul>

          <div class="card" style="margin-top:0.85rem;text-align:center;background:var(--surface-2);">
            <div class="text-muted" style="font-size:0.85rem;margin-bottom:0.35rem;">Sơ đồ trực quan</div>
            ${lesson.svgDiagram}
          </div>

          <h4 style="margin-top:1rem;">🔗 Mối liên hệ cơ quan &amp; Công thức ghi nhớ</h4>
          <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.formulas.map((f) => `<li style="margin-bottom:0.3rem;">${f}</li>`).join("")}</ul>

          <div class="grid grid-2" style="margin-top:0.85rem;">
            <div class="callout ok"><strong>🌱 Liên hệ thực tế &amp; Chăm sóc sức khỏe:</strong><br>${lesson.realLife}</div>
            <div class="callout warn"><strong>🩺 Lưu ý y tế &amp; An toàn:</strong><br>${lesson.safetyNote}</div>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-sm btn-outline" id="sinh-simple-btn">💡 Giải thích đơn giản hơn</button>
            <button class="btn btn-sm btn-outline" id="sinh-adv-btn">🔬 Phân tích nâng cao</button>
            <button class="btn btn-sm btn-sinh" data-go="sinh-models">🧍 Mở mô hình tương tác</button>
          </div>
          <div id="sinh-extra-box" style="margin-top:0.6rem;"></div>

          <div class="card" style="margin-top:1rem;background:var(--surface-2);">
            <strong>⚡ Kiểm tra nhanh sau bài:</strong>
            <p style="margin:0.35rem 0 0.5rem;">${lesson.quickCheck.question}</p>
            <div class="grid grid-2">
              ${lesson.quickCheck.options.map((opt, idx) => `<button class="btn btn-sm btn-outline sinh-qc-opt" data-idx="${idx}" style="text-align:left;justify-content:flex-start;">${opt}</button>`).join("")}
            </div>
            <div id="sinh-qc-fb" style="margin-top:0.5rem;"></div>
          </div>
        </article>
      </div>
    `;

    mainEl().querySelectorAll(".sinh-lesson-pick").forEach((b) => {
      b.addEventListener("click", () => { selectedLessonId = b.dataset.id; renderLessons(); window.Math8Utils.renderMath(mainEl()); });
    });
    mainEl().querySelector("#sinh-done-btn").addEventListener("click", () => {
      window.Math8State.toggleSinhLessonComplete(lesson.id);
      renderLessons();
      window.Math8Utils.renderMath(mainEl());
    });
    mainEl().querySelector("#sinh-speak-btn").addEventListener("click", () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.map((x) => x.replace(/<[^>]+>/g, "")).join(". ")}`;
      window.Math8Utils.speakVietnamese(text);
    });
    mainEl().querySelector("#sinh-simple-btn").addEventListener("click", () => {
      const box = mainEl().querySelector("#sinh-extra-box");
      box.innerHTML = `<div class="callout info"><strong>💡 Giải thích đơn giản:</strong> ${lesson.simpleExplain}</div>`;
      window.Math8Utils.renderMath(box);
    });
    mainEl().querySelector("#sinh-adv-btn").addEventListener("click", () => {
      const box = mainEl().querySelector("#sinh-extra-box");
      box.innerHTML = `<div class="callout ok"><strong>🔬 Phân tích nâng cao:</strong> ${lesson.advancedAnalysis}</div>`;
      window.Math8Utils.renderMath(box);
    });
    mainEl().querySelectorAll(".sinh-qc-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const fb = mainEl().querySelector("#sinh-qc-fb");
        if (idx === lesson.quickCheck.answerIndex) {
          fb.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${lesson.quickCheck.explain}</div>`;
        } else {
          fb.innerHTML = `<div class="callout warn"><strong>Chưa đúng.</strong> ${lesson.quickCheck.explain}</div>`;
        }
        window.Math8Utils.renderMath(fb);
      });
    });
    mainEl().querySelectorAll("[data-go]").forEach((b) => {
      b.addEventListener("click", () => window.StudyApp.navigate(b.dataset.go));
    });
  }

  // 3. MÔ HÌNH CƠ THỂ & MÔ PHỎNG TƯƠNG TÁC (7 mô phỏng)
  function renderModels() {
    const sims = [
      ["body", "🧍 Cơ thể người"],
      ["skeleton", "🦴 Xương – Cơ"],
      ["circulation", "🫀 Tuần hoàn"],
      ["respiration", "🫁 Hô hấp"],
      ["digestion", "🥣 Tiêu hóa"],
      ["nutrition", "🥗 Tháp dinh dưỡng"],
      ["reflex", "⚡ Cung phản xạ"]
    ];
    if (!sims.some((s) => s[0] === selectedSimKey)) selectedSimKey = "body";

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🧍 Mô hình cơ thể &amp; Mô phỏng Sinh học 8</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${sims.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-sinh" : "btn-outline"} sinh-sim-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="sinh-sim-mount"></div>
    `;
    window.Sinh8Sims.render(selectedSimKey, mainEl().querySelector("#sinh-sim-mount"));
    mainEl().querySelectorAll(".sinh-sim-tab").forEach((b) => {
      b.addEventListener("click", () => {
        selectedSimKey = b.dataset.k;
        renderModels();
      });
    });
  }

  // 4. PHÒNG THÍ NGHIỆM ẢO
  function renderLabHub() {
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <h3 style="margin:0;">🔬 Phòng thí nghiệm ảo Sinh học 8</h3>
        <p class="text-muted" style="margin:0.25rem 0 0;">Quan sát tiêu bản hiển vi, thực hành đo nhịp tim/nhịp thở và kiểm tra thị lực cơ bản.</p>
      </div>
      <div id="sinh-lab-mount"></div>
    `;
    window.Sinh8Sims.render("lab", mainEl().querySelector("#sinh-lab-mount"));
  }

  // 5. BÀI TẬP & LUYỆN TẬP
  function renderExercises() {
    const sc = window.Math8State.getSinhContent();
    const state = window.Math8State.get();
    const types = [...new Set(sc.exercises.map((e) => e.type))];
    const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Phân tích cấu tạo – chức năng"];

    let list = sc.exercises.filter((e) => {
      if (sexMode === "weak") {
        const h = state.sinhExerciseHistory[e.id];
        if (!h || h.lastCorrect) return false;
      }
      if (sexTopic !== "all" && e.topicKey !== sexTopic) return false;
      if (sexLevel !== "all" && e.level !== sexLevel) return false;
      if (sexType !== "all" && e.type !== sexType) return false;
      return true;
    });
    if (list.length === 0 && sexMode === "weak") {
      list = sc.exercises;
      sexMode = "all";
      window.Math8Utils.showToast("Chưa có câu làm sai nào — hiển thị toàn bộ ngân hàng bài tập.");
    }
    if (sexIdx >= list.length) sexIdx = 0;
    const ex = list[sexIdx];

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">✍️ Ngân hàng Bài tập Sinh học 8 (${list.length} bài)</h3>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button class="btn btn-xs ${sexMode === "all" ? "btn-sinh" : "btn-outline"}" id="sex-mode-all">Tất cả</button>
            <button class="btn btn-xs ${sexMode === "weak" ? "btn-sinh" : "btn-outline"}" id="sex-mode-weak">🎯 Luyện câu hay sai</button>
          </div>
        </div>
        <div class="grid grid-3" style="margin-top:0.65rem;">
          <select id="sex-topic"><option value="all">Tất cả chủ đề</option>${Object.entries(SINH_TOPICS).map(([k, v]) => `<option value="${k}" ${sexTopic === k ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select id="sex-level"><option value="all">Tất cả mức độ</option>${levels.map((lv) => `<option value="${lv}" ${sexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}</select>
          <select id="sex-type"><option value="all">Tất cả dạng bài</option>${types.map((t) => `<option value="${t}" ${sexType === t ? "selected" : ""}>${t}</option>`).join("")}</select>
        </div>
      </div>

      ${ex ? `
        <div class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <span class="badge badge-sinh">${ex.chapter}</span>
              <span class="badge">${ex.level}</span>
              <span class="badge">${ex.type}</span>
            </div>
            <span class="text-muted">Câu ${sexIdx + 1}/${list.length}</span>
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0.75rem 0;">${ex.question}</p>

          ${ex.options ? `
            <div class="grid grid-2" id="sex-opts">
              ${ex.options.map((o, i) => `<button class="btn btn-outline sex-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${String.fromCharCode(65 + i)}. ${o}</button>`).join("")}
            </div>
          ` : `
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              ${ex.isOpenEnded ? `<textarea id="sex-input" rows="3" placeholder="Viết đoạn văn giải thích ngắn (3–4 câu)..." style="width:100%;"></textarea>` : `<input id="sex-input" type="text" placeholder="Nhập câu trả lời hoặc kết quả số..." style="flex:1;min-width:200px;" />`}
              <button class="btn btn-sinh" id="sex-check-btn">Kiểm tra</button>
            </div>
          `}

          <div id="sex-fb" style="margin-top:0.75rem;"></div>

          <div class="flex-between" style="margin-top:0.85rem;flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="sex-hint-btn">💡 Gợi ý từng bước</button>
              <button class="btn btn-sm btn-outline" id="sex-sol-btn">📖 Xem lời giải chi tiết</button>
              <button class="btn btn-sm btn-outline" id="sex-sim-btn">🔄 Làm lại bài tương tự</button>
            </div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="sex-prev">◀ Trước</button>
              <button class="btn btn-sm btn-sinh" id="sex-next">Tiếp ▶</button>
            </div>
          </div>
          <div id="sex-extra" style="margin-top:0.65rem;"></div>
        </div>
      ` : `<div class="callout warn">Không có bài tập phù hợp bộ lọc hiện tại.</div>`}
    `;

    mainEl().querySelector("#sex-mode-all").addEventListener("click", () => { sexMode = "all"; sexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#sex-mode-weak").addEventListener("click", () => { sexMode = "weak"; sexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#sex-topic").addEventListener("change", (e) => { sexTopic = e.target.value; sexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#sex-level").addEventListener("change", (e) => { sexLevel = e.target.value; sexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#sex-type").addEventListener("change", (e) => { sexType = e.target.value; sexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });

    if (!ex) return;
    let hintStep = 0;
    const fbEl = mainEl().querySelector("#sex-fb");
    const extraEl = mainEl().querySelector("#sex-extra");

    const showWrongWithStepHint = () => {
      const stepHint = ex.hints && ex.hints[0] ? ex.hints[0] : "Xác định cơ quan liên quan và chức năng chính.";
      fbEl.innerHTML = `<div class="callout warn"><strong>Chưa chính xác.</strong> Gợi ý bước 1: ${stepHint}</div>`;
      window.Math8Utils.renderMath(fbEl);
    };

    mainEl().querySelectorAll(".sex-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const ok = Number(b.dataset.i) === ex.answer;
        window.Math8State.recordSinhExercise(ex, ok);
        if (ok) {
          fbEl.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${ex.solution}</div>`;
        } else {
          showWrongWithStepHint();
        }
        window.Math8Utils.renderMath(fbEl);
      });
    });

    const checkBtn = mainEl().querySelector("#sex-check-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const val = (mainEl().querySelector("#sex-input").value || "").trim().toLowerCase();
        if (!val) return window.Math8Utils.showToast("Hãy nhập câu trả lời trước khi kiểm tra.");
        if (ex.isOpenEnded) {
          const hits = (ex.sampleKeywords || []).filter((kw) => val.includes(kw.toLowerCase()));
          const ok = hits.length >= 2 || val.length >= 30;
          window.Math8State.recordSinhExercise(ex, ok);
          fbEl.innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Bài viết đạt yêu cầu!" : "Cần bổ sung thêm ý chính."}</strong> Từ khóa gợi ý có mặt: ${hits.length}/${(ex.sampleKeywords || []).length}.<br><em>Gợi ý mẫu:</em> ${ex.solution}</div>`;
        } else {
          const norm = val.replace(/\s+/g, "");
          const ok = (ex.accepts || [ex.answerText]).some((a) => a.toLowerCase().replace(/\s+/g, "") === norm);
          window.Math8State.recordSinhExercise(ex, ok);
          if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${ex.solution}</div>`;
          else showWrongWithStepHint();
        }
        window.Math8Utils.renderMath(fbEl);
      });
    }

    mainEl().querySelector("#sex-hint-btn").addEventListener("click", () => {
      const hints = ex.hints || [];
      if (!hints.length) return;
      hintStep = Math.min(hints.length, hintStep + 1);
      extraEl.innerHTML = `<div class="callout info"><strong>💡 Gợi ý từng bước (${hintStep}/${hints.length}):</strong><ol style="margin:0.3rem 0 0 1.2rem;">${hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol></div>`;
      window.Math8Utils.renderMath(extraEl);
    });
    mainEl().querySelector("#sex-sol-btn").addEventListener("click", () => {
      extraEl.innerHTML = `<div class="callout ok"><strong>📖 Lời giải chi tiết:</strong> ${ex.solution}</div>`;
      window.Math8Utils.renderMath(extraEl);
    });
    mainEl().querySelector("#sex-sim-btn").addEventListener("click", () => {
      const pool = sc.exercises.filter((x) => x.topicKey === ex.topicKey && x.id !== ex.id);
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const found = list.findIndex((x) => x.id === pick.id);
        if (found >= 0) sexIdx = found;
        else { sexTopic = "all"; sexLevel = "all"; sexType = "all"; sexIdx = sc.exercises.findIndex((x) => x.id === pick.id); }
        renderExercises();
        window.Math8Utils.renderMath(mainEl());
      } else {
        window.Math8Utils.showToast("Đã hiển thị hết câu trong chủ đề này.");
      }
    });
    mainEl().querySelector("#sex-prev").addEventListener("click", () => { sexIdx = (sexIdx - 1 + list.length) % list.length; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#sex-next").addEventListener("click", () => { sexIdx = (sexIdx + 1) % list.length; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
  }

  // 6. KIỂM TRA & ÔN THI HẾT MÔN
  function renderExams(opts = {}) {
    const sc = window.Math8State.getSinhContent();
    const state = window.Math8State.get();
    const exams = sc.exams.coreExams || [];

    if (opts.examId) {
      const found = exams.find((x) => x.id === opts.examId) || state.sinhSavedExams.find((x) => x.id === opts.examId);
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
            <div class="flex-between"><span class="badge badge-sinh">${ex.mode.toUpperCase()}</span><span class="text-muted">⏱️ ${ex.durationMin} phút • ${ex.questions.length} câu</span></div>
            <h4 style="margin:0.45rem 0 0.25rem;">${ex.title}</h4>
            <p class="text-muted" style="font-size:0.9rem;">${ex.description}</p>
            <button class="btn btn-sinh btn-sm sinh-start-exam" data-id="${ex.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">🎲 Tạo đề kiểm tra ngẫu nhiên theo yêu cầu</h3>
        <div class="grid grid-4">
          <label>Chủ đề / Hệ cơ quan:
            <select id="se-topic"><option value="all">Tổng hợp các chương</option>${Object.entries(SINH_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
          </label>
          <label>Số câu hỏi:
            <select id="se-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </label>
          <label>Thời gian (phút):
            <select id="se-min"><option value="15">15 phút</option><option value="30">30 phút</option><option value="45" selected>45 phút</option></select>
          </label>
          <label>Mức độ:
            <select id="se-diff"><option value="all">Tổng hợp</option><option value="easy">Dễ (Nhận biết – Thông hiểu)</option><option value="hard">Vận dụng – Phân tích</option></select>
          </label>
        </div>
        <label style="display:inline-flex;align-items:center;gap:0.4rem;margin-top:0.65rem;">
          <input type="checkbox" id="se-essay" checked /> Bao gồm câu đọc sơ đồ &amp; tự luận
        </label>
        <div style="margin-top:0.75rem;">
          <button class="btn btn-sinh" id="se-build-btn">Tạo &amp; Làm đề ngay</button>
        </div>
      </div>

      ${state.sinhSavedExams.length ? `
        <div class="card" style="margin-top:1rem;">
          <h4 style="margin-top:0;">💾 Đề đã lưu (${state.sinhSavedExams.length})</h4>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${state.sinhSavedExams.map((sv) => `<button class="btn btn-sm btn-outline sinh-start-saved" data-id="${sv.id}">Làm lại: ${sv.title}</button>`).join("")}
          </div>
        </div>
      ` : ""}
    `;

    mainEl().querySelectorAll(".sinh-start-exam").forEach((b) => {
      b.addEventListener("click", () => {
        const found = exams.find((x) => x.id === b.dataset.id);
        if (found) { startExam(found); renderActiveExam(); }
      });
    });
    mainEl().querySelectorAll(".sinh-start-saved").forEach((b) => {
      b.addEventListener("click", () => {
        const found = state.sinhSavedExams.find((x) => x.id === b.dataset.id);
        if (found) { startExam(found); renderActiveExam(); }
      });
    });
    mainEl().querySelector("#se-build-btn").addEventListener("click", () => {
      const topic = mainEl().querySelector("#se-topic").value;
      const count = Number(mainEl().querySelector("#se-count").value);
      const mins = Number(mainEl().querySelector("#se-min").value);
      const diff = mainEl().querySelector("#se-diff").value;
      const includeEssay = mainEl().querySelector("#se-essay").checked;

      let pool = sc.exercises.filter((e) => (topic === "all" || e.topicKey === topic));
      if (!includeEssay) pool = pool.filter((e) => !e.isOpenEnded && !e.type.includes("Đọc sơ đồ"));
      if (diff === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (diff === "hard") pool = pool.filter((e) => e.level === "Vận dụng" || e.level === "Vận dụng cao" || e.level.includes("Phân tích"));
      if (pool.length < 3) pool = sc.exercises.slice();

      const picked = window.StudySafety.shuffle(pool.slice()).slice(0, count).map((e, i) => ({
        id: "cust-" + i,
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

      const customExam = {
        id: "sinh-cust-" + Date.now(),
        title: `Đề tự tạo (${topic === "all" ? "Tổng hợp" : SINH_TOPICS[topic]})`,
        mode: "custom",
        durationMin: mins,
        questions: picked
      };
      startExam(customExam);
      renderActiveExam();
    });
  }

  function startExam(exam) {
    clearInterval(activeTimer);
    activeExam = { exam, answers: {}, remainingSec: exam.durationMin * 60, submitted: false };
    activeTimer = setInterval(() => {
      if (!activeExam || activeExam.submitted) { clearInterval(activeTimer); return; }
      activeExam.remainingSec -= 1;
      const tEl = document.getElementById("sinh-exam-timer");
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
            <span class="badge badge-sinh">⏱️ <strong id="sinh-exam-timer">${formatTime(remainingSec)}</strong></span>
            <button class="btn btn-sm btn-outline" id="sinh-save-exam-btn">💾 Lưu đề</button>
            <button class="btn btn-sm btn-outline" id="sinh-exit-exam-btn">Thoát</button>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:0.85rem;margin-top:0.85rem;">
        ${exam.questions.map((q, idx) => `
          <div class="card">
            <div class="flex-between"><strong>Câu ${idx + 1} (${q.points} điểm)</strong><span class="badge">${SINH_TOPICS[q.topicKey] || "Sinh học 8"}</span></div>
            <p style="margin:0.45rem 0;">${q.question}</p>
            ${q.type === "mcq" ? `
              <div class="grid grid-2">
                ${q.options.map((o, oi) => `
                  <label style="display:flex;align-items:center;gap:0.4rem;padding:0.45rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                    <input type="radio" name="sq-${q.id}" value="${oi}" ${answers[q.id] === oi ? "checked" : ""} />
                    <span>${o}</span>
                  </label>
                `).join("")}
              </div>
            ` : q.type === "essay" ? `
              <textarea class="se-essay-inp" data-qid="${q.id}" rows="3" placeholder="Viết câu trả lời tự luận..." style="width:100%;">${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ` : `
              <input class="se-fill-inp" data-qid="${q.id}" type="text" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp án..." style="width:100%;" />
            `}
          </div>
        `).join("")}
      </div>

      <div style="margin-top:1rem;">
        <button class="btn btn-sinh" id="sinh-submit-exam-btn">Nộp bài &amp; Xem phân tích</button>
      </div>
    `;

    mainEl().querySelectorAll('input[type="radio"]').forEach((r) => {
      r.addEventListener("change", () => {
        const qid = r.name.replace("sq-", "");
        activeExam.answers[qid] = Number(r.value);
      });
    });
    mainEl().querySelectorAll(".se-fill-inp, .se-essay-inp").forEach((inp) => {
      inp.addEventListener("input", () => { activeExam.answers[inp.dataset.qid] = inp.value; });
    });
    mainEl().querySelector("#sinh-save-exam-btn").addEventListener("click", () => {
      window.Math8State.saveSinhCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề kiểm tra vào bộ nhớ trình duyệt.");
    });
    mainEl().querySelector("#sinh-exit-exam-btn").addEventListener("click", () => {
      clearInterval(activeTimer);
      activeExam = null;
      renderExams();
    });
    mainEl().querySelector("#sinh-submit-exam-btn").addEventListener("click", gradeExam);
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
        const v = String(answers[q.id] || "").trim().toLowerCase().replace(/\s+/g, "");
        if ((q.accepts || []).some((a) => a.toLowerCase().replace(/\s+/g, "") === v)) { got = q.points; status = "ok"; }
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
    const weakTopics = Object.entries(byTopic).filter(([, v]) => v.max > 0 && v.got / v.max < 0.65).map(([k]) => SINH_TOPICS[k] || k);

    window.Math8State.recordSinhExam({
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
            <span class="badge badge-sinh">KẾT QUẢ BÀI THI</span>
            <h2 style="margin:0.35rem 0;">Điểm đạt được: ${score} / ${maxScore}</h2>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-outline" id="se-retake">🔄 Làm lại đề này</button>
            <button class="btn btn-sm btn-sinh" id="se-back">Về danh sách đề</button>
          </div>
        </div>
        <div class="callout ${weakTopics.length ? "warn" : "ok"}" style="margin-top:0.75rem;">
          <strong>📊 Phân tích chủ đề &amp; Lộ trình ôn tập:</strong><br>
          ${weakTopics.length ? `Cần ôn kỹ lại các chủ đề: <strong>${weakTopics.join(", ")}</strong> qua mục Bài học &amp; Mô hình tương tác.` : "Bạn nắm vững đều các hệ cơ quan trong đề kiểm tra này!"}
        </div>
      </div>

      <div style="display:grid;gap:0.75rem;margin-top:0.85rem;">
        ${details.map((d, i) => `
          <div class="card">
            <div class="flex-between"><strong>Câu ${i + 1} (${d.got}/${d.q.points} điểm)</strong><span class="badge ${d.status === "ok" ? "badge-sinh" : ""}">${d.status === "ok" ? "Đúng" : d.status === "partial" ? "Tự luận (gợi ý chấm)" : "Cần xem lại"}</span></div>
            <p style="margin:0.4rem 0;">${d.q.question}</p>
            ${d.q.rubric ? `<div class="callout info"><strong>Tiêu chí gợi ý chấm tự luận:</strong><ul style="margin:0.25rem 0 0 1.1rem;">${d.q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
            <div class="callout ok" style="margin-top:0.45rem;"><strong>Lời giải:</strong> ${d.q.solution}</div>
          </div>
        `).join("")}
      </div>
    `;
    window.Math8Utils.renderMath(mainEl());
    mainEl().querySelector("#se-retake").addEventListener("click", () => { startExam(exam); renderActiveExam(); });
    mainEl().querySelector("#se-back").addEventListener("click", () => { activeExam = null; renderExams(); });
  }

  // 7. TIẾN ĐỘ HỌC TẬP
  function renderProgress() {
    const sc = window.Math8State.getSinhContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getSinhStats();

    const badges = [
      ["🔬", "Nhà Sinh học Tập sự", stats.doneLessons >= 2],
      ["🫀", "Chuyên gia Cơ thể người", stats.doneLessons >= 6],
      ["✍️", "Chinh phục 20 bài tập", stats.correctEx >= 20],
      ["🏆", "Vượt vũ môn Sinh học 8", state.sinhExamHistory.length >= 2]
    ];

    mainEl().innerHTML = `
      <div class="grid grid-4">
        <div class="card stat-card"><span class="stat-label">Bài đã hoàn thành</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài tập làm đúng</span><strong class="stat-value">${stats.correctEx}/${stats.totalEx}</strong></div>
        <div class="card stat-card"><span class="stat-label">Điểm TB bài thi</span><strong class="stat-value">${stats.avgScore || "—"}</strong></div>
        <div class="card stat-card"><span class="stat-label">Số đề đã nộp</span><strong class="stat-value">${state.sinhExamHistory.length}</strong></div>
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
          const done = ch.lessons.filter((l) => state.sinhCompletedLessons.includes(l.id)).length;
          const pct = Math.round((done / ch.lessons.length) * 100);
          return `
            <div style="margin-bottom:0.65rem;">
              <div class="flex-between"><span>${ch.title}</span><strong>${done}/${ch.lessons.length} (${pct}%)</strong></div>
              <div class="progress-track" style="margin-top:0.25rem;"><div class="progress-fill sinh" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // 8. CÀI ĐẶT & CẤU HÌNH NỘI DUNG
  function renderSettings() {
    const sc = window.Math8State.getSinhContent();
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">⚙️ Cấu hình nội dung Sinh học Lớp 8 (JSON)</h3>
        <p class="text-muted">Bạn có thể chỉnh sửa chương, bài học, mục tiêu, câu hỏi hoặc đề kiểm tra theo sách giáo khoa/tài liệu riêng mà không cần sửa mã nguồn.</p>
        <textarea id="sinh-json-editor" rows="14" style="width:100%;font-family:'JetBrains Mono',monospace;font-size:0.85rem;">${window.Math8Utils.escapeHtml(JSON.stringify(sc, null, 2))}</textarea>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
          <button class="btn btn-sinh btn-sm" id="sinh-save-json">💾 Lưu cấu hình nội dung</button>
          <button class="btn btn-outline btn-sm" id="sinh-reset-json">↺ Khôi phục mặc định</button>
          <button class="btn btn-outline btn-sm" id="sinh-export-all">⬇️ Xuất toàn bộ dữ liệu học tập</button>
        </div>
      </div>
    `;

    mainEl().querySelector("#sinh-save-json").addEventListener("click", () => {
      try {
        const parsed = JSON.parse(mainEl().querySelector("#sinh-json-editor").value);
        window.Math8State.setSinhCustomContent(parsed);
        window.Math8Utils.showToast("Đã lưu cấu hình nội dung Sinh học 8.");
      } catch (err) {
        window.Math8Utils.showToast("JSON không hợp lệ: " + err.message);
      }
    });
    mainEl().querySelector("#sinh-reset-json").addEventListener("click", () => {
      window.Math8State.setSinhCustomContent(null);
      renderSettings();
      window.Math8Utils.showToast("Đã khôi phục nội dung Sinh học 8 mặc định.");
    });
    mainEl().querySelector("#sinh-export-all").addEventListener("click", () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "studyai-lop8-backup.json";
      a.click();
    });
  }

  window.Sinh8App = { render };
})();
