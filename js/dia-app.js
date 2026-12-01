(function () {
  const DIA_TOPICS = {
    "tu-nhien": "Vị trí địa lí & Địa hình",
    "khi-hau-thuy-van": "Khí hậu & Thủy văn",
    "dat-sinh-vat": "Đất, Sinh vật & Kỹ năng Địa lí",
    "dan-cu-kinh-te": "Dân cư & Kinh tế Việt Nam"
  };

  let selectedLessonId = null;
  let selectedSimKey = "map";
  let dexTopic = "all";
  let dexLevel = "all";
  let dexType = "all";
  let dexMode = "all";
  let dexIdx = 0;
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

    if (route === "dia-home") renderHome();
    else if (route === "dia-lessons") renderLessons();
    else if (route === "dia-map") renderMapHub();
    else if (route === "dia-charts") renderChartsHub();
    else if (route === "dia-fieldtrip") renderFieldtripHub();
    else if (route === "dia-exercises") renderExercises();
    else if (route === "dia-exams") renderExams(opts);
    else if (route === "dia-progress") renderProgress();
    else if (route === "dia-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ ĐỊA LÝ 8
  function renderHome() {
    const dc = window.Math8State.getDiaContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getDiaStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = dc.curriculum[0]?.lessons[0];
    outer: for (const ch of dc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.diaCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    mainEl().innerHTML = `
      <section class="hero-banner hero-dia">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">🗺️ ĐỊA LÝ LỚP 8 • TỰ NHIÊN – DÂN CƯ – KINH TẾ VIỆT NAM</span>
          <h2>Địa Lý Lớp 8 – Học Tốt &amp; Thực Hành</h2>
          <p>Học chắc kiến thức địa lí Việt Nam từ vị trí, địa hình, khí hậu, sông ngòi đến dân cư, kinh tế và kỹ năng đọc bản đồ – biểu đồ.</p>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-primary" data-go="dia-lessons" data-lesson="${nextLesson ? nextLesson.id : ""}">▶ Học tiếp</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="dia-map">🗺️ Luyện đọc bản đồ</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="dia-charts">📊 Xem biểu đồ</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="dia-exams" data-exam="dia-15p">⏱️ Kiểm tra 15 phút</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="dia-exams" data-exam="dia-final">🎓 Ôn thi hết môn</button>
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
          <strong>Tiến độ chương trình Địa lý 8</strong>
          <span class="badge badge-dia">${pct}%</span>
        </div>
        <div class="progress-track" style="margin-top:0.5rem;"><div class="progress-fill dia" style="width:${pct}%"></div></div>
      </div>

      <h3 class="section-title" style="margin-top:1.1rem;">📅 Lộ trình học theo tuần &amp; chương</h3>
      <div class="grid grid-2">
        ${dc.curriculum.map((ch) => {
          const done = ch.lessons.filter((l) => state.diaCompletedLessons.includes(l.id)).length;
          return `
            <div class="card">
              <div class="flex-between">
                <span class="badge badge-dia">${ch.week}</span>
                <span class="text-muted">${done}/${ch.lessons.length} bài</span>
              </div>
              <h4 style="margin:0.45rem 0 0.25rem;">${ch.title}</h4>
              <p class="text-muted" style="font-size:0.9rem;">${ch.description}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.55rem;">
                ${ch.lessons.map((l) => `<button class="btn btn-xs ${state.diaCompletedLessons.includes(l.id) ? "btn-dia" : "btn-outline"}" data-go="dia-lessons" data-lesson="${l.id}">${state.diaCompletedLessons.includes(l.id) ? "✓ " : ""}${l.title.split(":")[0]}</button>`).join("")}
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
    const dc = window.Math8State.getDiaContent();
    const state = window.Math8State.get();
    const allLessons = dc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.diaCompletedLessons.includes(lesson.id);

    mainEl().innerHTML = `
      <div class="grid-sidebar" style="display:grid;grid-template-columns:270px 1fr;gap:1rem;align-items:start;">
        <aside class="card" style="padding:0.8rem;">
          <h4 style="margin:0 0 0.6rem;">📖 Danh mục bài học</h4>
          ${dc.curriculum.map((ch) => `
            <div style="margin-bottom:0.7rem;">
              <div class="text-muted" style="font-size:0.78rem;font-weight:700;margin-bottom:0.25rem;">${ch.title}</div>
              ${ch.lessons.map((l) => `
                <button class="btn btn-sm ${l.id === lesson.id ? "btn-dia" : "btn-outline"} dia-lesson-pick" data-id="${l.id}" style="width:100%;justify-content:flex-start;text-align:left;margin-bottom:0.25rem;">
                  ${state.diaCompletedLessons.includes(l.id) ? "✅ " : ""}${l.title}
                </button>
              `).join("")}
            </div>
          `).join("")}
        </aside>

        <article class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="badge badge-dia">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0;">${lesson.title}</h2>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="dia-speak-btn">🔊 Đọc bài</button>
              <button class="btn btn-sm ${isDone ? "btn-dia" : "btn-outline"}" id="dia-done-btn">${isDone ? "✓ Đã hoàn thành" : "Đánh dấu đã học"}</button>
            </div>
          </div>

          <div class="callout info" style="margin-top:0.85rem;">
            <strong>🎯 Mục tiêu bài học:</strong>
            <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
          </div>

          <h4 style="margin-top:1rem;">📌 Kiến thức trọng tâm</h4>
          <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.coreKnowledge.map((k) => `<li style="margin-bottom:0.35rem;">${k}</li>`).join("")}</ul>

          <div class="card" style="margin-top:0.85rem;text-align:center;background:var(--surface-2);">
            <div class="text-muted" style="font-size:0.85rem;margin-bottom:0.35rem;">Lược đồ &amp; Hình minh họa</div>
            ${lesson.svgDiagram}
            <div class="text-muted" style="font-size:0.85rem;margin-top:0.45rem;"><strong>Số liệu thống kê:</strong> ${lesson.dataTable}</div>
          </div>

          <div class="grid grid-2" style="margin-top:0.85rem;">
            <div class="callout ok"><strong>🔗 Quan hệ Tự nhiên – Kinh tế – Xã hội:</strong><br>${lesson.relationText}</div>
            <div class="callout info"><strong>🇻🇳 Ví dụ thực tế ở Việt Nam:</strong><br>${lesson.realLife}</div>
          </div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-sm btn-outline" id="dia-simple-btn">💡 Giải thích đơn giản hơn</button>
            <button class="btn btn-sm btn-outline" id="dia-adv-btn">🔬 Phân tích nâng cao</button>
            <button class="btn btn-sm btn-dia" data-go="dia-map">🗺️ Mở bản đồ tương tác</button>
          </div>
          <div id="dia-extra-box" style="margin-top:0.6rem;"></div>

          <div class="card" style="margin-top:1rem;background:var(--surface-2);">
            <strong>⚡ Kiểm tra nhanh sau bài:</strong>
            <p style="margin:0.35rem 0 0.5rem;">${lesson.quickCheck.question}</p>
            <div class="grid grid-2">
              ${lesson.quickCheck.options.map((opt, idx) => `<button class="btn btn-sm btn-outline dia-qc-opt" data-idx="${idx}" style="text-align:left;justify-content:flex-start;">${opt}</button>`).join("")}
            </div>
            <div id="dia-qc-fb" style="margin-top:0.5rem;"></div>
          </div>
        </article>
      </div>
    `;

    mainEl().querySelectorAll(".dia-lesson-pick").forEach((b) => {
      b.addEventListener("click", () => { selectedLessonId = b.dataset.id; renderLessons(); window.Math8Utils.renderMath(mainEl()); });
    });
    mainEl().querySelector("#dia-done-btn").addEventListener("click", () => {
      window.Math8State.toggleDiaLessonComplete(lesson.id);
      renderLessons();
      window.Math8Utils.renderMath(mainEl());
    });
    mainEl().querySelector("#dia-speak-btn").addEventListener("click", () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.map((x) => x.replace(/<[^>]+>/g, "")).join(". ")}`;
      window.Math8Utils.speakVietnamese(text);
    });
    mainEl().querySelector("#dia-simple-btn").addEventListener("click", () => {
      const box = mainEl().querySelector("#dia-extra-box");
      box.innerHTML = `<div class="callout info"><strong>💡 Giải thích đơn giản:</strong> ${lesson.simpleExplain}</div>`;
      window.Math8Utils.renderMath(box);
    });
    mainEl().querySelector("#dia-adv-btn").addEventListener("click", () => {
      const box = mainEl().querySelector("#dia-extra-box");
      box.innerHTML = `<div class="callout ok"><strong>🔬 Phân tích nâng cao:</strong> ${lesson.advancedAnalysis}</div>`;
      window.Math8Utils.renderMath(box);
    });
    mainEl().querySelectorAll(".dia-qc-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const fb = mainEl().querySelector("#dia-qc-fb");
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

  // 3. BẢN ĐỒ & MÔ PHỎNG TỰ NHIÊN (map, climate, river)
  function renderMapHub() {
    const tabs = [
      ["map", "🗺️ Bản đồ Việt Nam"],
      ["climate", "🌦️ Khí hậu & Đai cao"],
      ["river", "🌊 Sông ngòi & Chế độ nước"]
    ];
    if (!tabs.some((t) => t[0] === selectedSimKey)) selectedSimKey = "map";
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🗺️ Bản đồ &amp; Mô phỏng Tự nhiên Việt Nam</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-dia" : "btn-outline"} dia-sim-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="dia-map-mount"></div>
    `;
    window.Dia8Sims.render(selectedSimKey, mainEl().querySelector("#dia-map-mount"));
    mainEl().querySelectorAll(".dia-sim-tab").forEach((b) => {
      b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderMapHub(); });
    });
  }

  // 4. BIỂU ĐỒ & THÁP DÂN SỐ (charts, pyramid)
  function renderChartsHub() {
    const tabs = [
      ["charts", "📊 Biểu đồ Kinh tế – Dân số"],
      ["pyramid", "👥 Tháp dân số"]
    ];
    if (!tabs.some((t) => t[0] === selectedSimKey)) selectedSimKey = "charts";
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">📊 Biểu đồ &amp; Tháp dân số tương tác</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-dia" : "btn-outline"} dia-chart-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="dia-chart-mount"></div>
    `;
    window.Dia8Sims.render(selectedSimKey, mainEl().querySelector("#dia-chart-mount"));
    mainEl().querySelectorAll(".dia-chart-tab").forEach((b) => {
      b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderChartsHub(); });
    });
  }

  // 5. THỰC ĐỊA ẢO, THIÊN TAI & QUY HOẠCH ĐẤT (fieldtrip, disaster, landuse)
  function renderFieldtripHub() {
    const tabs = [
      ["fieldtrip", "🧭 Chuyến đi thực địa ảo"],
      ["disaster", "🌀 Thiên tai & Ứng phó"],
      ["landuse", "🌱 Quy hoạch sử dụng đất"]
    ];
    if (!tabs.some((t) => t[0] === selectedSimKey)) selectedSimKey = "fieldtrip";
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🧭 Thực địa ảo, Thiên tai &amp; Sử dụng đất</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, lbl]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-dia" : "btn-outline"} dia-ft-tab" data-k="${k}">${lbl}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="dia-ft-mount"></div>
    `;
    window.Dia8Sims.render(selectedSimKey, mainEl().querySelector("#dia-ft-mount"));
    mainEl().querySelectorAll(".dia-ft-tab").forEach((b) => {
      b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderFieldtripHub(); });
    });
  }

  // 6. BÀI TẬP & LUYỆN TẬP
  function renderExercises() {
    const dc = window.Math8State.getDiaContent();
    const state = window.Math8State.get();
    const types = [...new Set(dc.exercises.map((e) => e.type))];
    const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Phân tích bản đồ, biểu đồ và số liệu"];

    let list = dc.exercises.filter((e) => {
      if (dexMode === "weak") {
        const h = state.diaExerciseHistory[e.id];
        if (!h || h.lastCorrect) return false;
      }
      if (dexTopic !== "all" && e.topicKey !== dexTopic) return false;
      if (dexLevel !== "all" && e.level !== dexLevel) return false;
      if (dexType !== "all" && e.type !== dexType) return false;
      return true;
    });
    if (list.length === 0 && dexMode === "weak") {
      list = dc.exercises;
      dexMode = "all";
      window.Math8Utils.showToast("Chưa có câu làm sai nào — hiển thị toàn bộ ngân hàng bài tập.");
    }
    if (dexIdx >= list.length) dexIdx = 0;
    const ex = list[dexIdx];

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">✍️ Ngân hàng Bài tập Địa lý 8 (${list.length} bài)</h3>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button class="btn btn-xs ${dexMode === "all" ? "btn-dia" : "btn-outline"}" id="dex-mode-all">Tất cả</button>
            <button class="btn btn-xs ${dexMode === "weak" ? "btn-dia" : "btn-outline"}" id="dex-mode-weak">🎯 Luyện câu hay sai</button>
          </div>
        </div>
        <div class="grid grid-3" style="margin-top:0.65rem;">
          <select id="dex-topic"><option value="all">Tất cả chủ đề</option>${Object.entries(DIA_TOPICS).map(([k, v]) => `<option value="${k}" ${dexTopic === k ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select id="dex-level"><option value="all">Tất cả mức độ</option>${levels.map((lv) => `<option value="${lv}" ${dexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}</select>
          <select id="dex-type"><option value="all">Tất cả dạng bài</option>${types.map((t) => `<option value="${t}" ${dexType === t ? "selected" : ""}>${t}</option>`).join("")}</select>
        </div>
      </div>

      ${ex ? `
        <div class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <span class="badge badge-dia">${ex.chapter}</span>
              <span class="badge">${ex.level}</span>
              <span class="badge">${ex.type}</span>
            </div>
            <span class="text-muted">Câu ${dexIdx + 1}/${list.length}</span>
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0.75rem 0;">${ex.question}</p>

          ${ex.options ? `
            <div class="grid grid-2" id="dex-opts">
              ${ex.options.map((o, i) => `<button class="btn btn-outline dex-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${String.fromCharCode(65 + i)}. ${o}</button>`).join("")}
            </div>
          ` : `
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              ${ex.isOpenEnded ? `<textarea id="dex-input" rows="3" placeholder="Viết đoạn văn ngắn giải thích hiện tượng địa lí..." style="width:100%;"></textarea>` : `<input id="dex-input" type="text" placeholder="Nhập đáp án hoặc kết quả số..." style="flex:1;min-width:200px;" />`}
              <button class="btn btn-dia" id="dex-check-btn">Kiểm tra</button>
            </div>
          `}

          <div id="dex-fb" style="margin-top:0.75rem;"></div>

          <div class="flex-between" style="margin-top:0.85rem;flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="dex-hint-btn">💡 Gợi ý từng bước</button>
              <button class="btn btn-sm btn-outline" id="dex-sol-btn">📖 Xem lời giải chi tiết</button>
              <button class="btn btn-sm btn-outline" id="dex-sim-btn">🔄 Làm lại bài tương tự</button>
            </div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="dex-prev">◀ Trước</button>
              <button class="btn btn-sm btn-dia" id="dex-next">Tiếp ▶</button>
            </div>
          </div>
          <div id="dex-extra" style="margin-top:0.65rem;"></div>
        </div>
      ` : `<div class="callout warn">Không có bài tập phù hợp bộ lọc hiện tại.</div>`}
    `;

    mainEl().querySelector("#dex-mode-all").addEventListener("click", () => { dexMode = "all"; dexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#dex-mode-weak").addEventListener("click", () => { dexMode = "weak"; dexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#dex-topic").addEventListener("change", (e) => { dexTopic = e.target.value; dexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#dex-level").addEventListener("change", (e) => { dexLevel = e.target.value; dexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#dex-type").addEventListener("change", (e) => { dexType = e.target.value; dexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });

    if (!ex) return;
    let hintStep = 0;
    const fbEl = mainEl().querySelector("#dex-fb");
    const extraEl = mainEl().querySelector("#dex-extra");

    const showWrongWithStepHint = () => {
      const stepHint = ex.hints && ex.hints[0] ? ex.hints[0] : "Xác định yêu cầu và đọc bản đồ/số liệu.";
      fbEl.innerHTML = `<div class="callout warn"><strong>Chưa chính xác.</strong> Gợi ý bước 1: ${stepHint}</div>`;
      window.Math8Utils.renderMath(fbEl);
    };

    mainEl().querySelectorAll(".dex-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const ok = Number(b.dataset.i) === ex.answer;
        window.Math8State.recordDiaExercise(ex, ok);
        if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${ex.solution}</div>`;
        else showWrongWithStepHint();
        window.Math8Utils.renderMath(fbEl);
      });
    });

    const checkBtn = mainEl().querySelector("#dex-check-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const val = (mainEl().querySelector("#dex-input").value || "").trim().toLowerCase();
        if (!val) return window.Math8Utils.showToast("Hãy nhập câu trả lời trước khi kiểm tra.");
        if (ex.isOpenEnded) {
          const hits = (ex.sampleKeywords || []).filter((kw) => val.includes(kw.toLowerCase()));
          const ok = hits.length >= 2 || val.length >= 30;
          window.Math8State.recordDiaExercise(ex, ok);
          fbEl.innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Bài viết đạt yêu cầu!" : "Cần bổ sung thêm ý chính."}</strong> Từ khóa gợi ý có mặt: ${hits.length}/${(ex.sampleKeywords || []).length}.<br><em>Gợi ý mẫu:</em> ${ex.solution}</div>`;
        } else {
          const norm = val.replace(/\s+/g, "");
          const ok = (ex.accepts || [ex.answerText]).some((a) => a.toLowerCase().replace(/\s+/g, "") === norm);
          window.Math8State.recordDiaExercise(ex, ok);
          if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Chính xác!</strong> ${ex.solution}</div>`;
          else showWrongWithStepHint();
        }
        window.Math8Utils.renderMath(fbEl);
      });
    }

    mainEl().querySelector("#dex-hint-btn").addEventListener("click", () => {
      const hints = ex.hints || [];
      if (!hints.length) return;
      hintStep = Math.min(hints.length, hintStep + 1);
      extraEl.innerHTML = `<div class="callout info"><strong>💡 Gợi ý từng bước (${hintStep}/${hints.length}):</strong><ol style="margin:0.3rem 0 0 1.2rem;">${hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol></div>`;
      window.Math8Utils.renderMath(extraEl);
    });
    mainEl().querySelector("#dex-sol-btn").addEventListener("click", () => {
      extraEl.innerHTML = `<div class="callout ok"><strong>📖 Lời giải chi tiết:</strong> ${ex.solution}</div>`;
      window.Math8Utils.renderMath(extraEl);
    });
    mainEl().querySelector("#dex-sim-btn").addEventListener("click", () => {
      const pool = dc.exercises.filter((x) => x.topicKey === ex.topicKey && x.id !== ex.id);
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const found = list.findIndex((x) => x.id === pick.id);
        if (found >= 0) dexIdx = found;
        else { dexTopic = "all"; dexLevel = "all"; dexType = "all"; dexIdx = dc.exercises.findIndex((x) => x.id === pick.id); }
        renderExercises();
        window.Math8Utils.renderMath(mainEl());
      } else {
        window.Math8Utils.showToast("Đã hiển thị hết câu trong chủ đề này.");
      }
    });
    mainEl().querySelector("#dex-prev").addEventListener("click", () => { dexIdx = (dexIdx - 1 + list.length) % list.length; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#dex-next").addEventListener("click", () => { dexIdx = (dexIdx + 1) % list.length; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
  }

  // 7. KIỂM TRA & ÔN THI HẾT MÔN
  function renderExams(opts = {}) {
    const dc = window.Math8State.getDiaContent();
    const state = window.Math8State.get();
    const exams = dc.exams.coreExams || [];

    if (opts.examId) {
      const found = exams.find((x) => x.id === opts.examId) || state.diaSavedExams.find((x) => x.id === opts.examId);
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
            <div class="flex-between"><span class="badge badge-dia">${ex.mode.toUpperCase()}</span><span class="text-muted">⏱️ ${ex.durationMin} phút • ${ex.questions.length} câu</span></div>
            <h4 style="margin:0.45rem 0 0.25rem;">${ex.title}</h4>
            <p class="text-muted" style="font-size:0.9rem;">${ex.description}</p>
            <button class="btn btn-dia btn-sm dia-start-exam" data-id="${ex.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">🎲 Tạo đề kiểm tra Địa lý ngẫu nhiên</h3>
        <div class="grid grid-4">
          <label>Chủ đề / Chương:
            <select id="de-topic"><option value="all">Tổng hợp các chương</option>${Object.entries(DIA_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
          </label>
          <label>Số câu hỏi:
            <select id="de-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </label>
          <label>Thời gian (phút):
            <select id="de-min"><option value="15">15 phút</option><option value="30">30 phút</option><option value="45" selected>45 phút</option></select>
          </label>
          <label>Mức độ:
            <select id="de-diff"><option value="all">Tổng hợp</option><option value="easy">Dễ (Nhận biết – Thông hiểu)</option><option value="hard">Vận dụng – Phân tích số liệu</option></select>
          </label>
        </div>
        <label style="display:inline-flex;align-items:center;gap:0.4rem;margin-top:0.65rem;">
          <input type="checkbox" id="de-skill" checked /> Bao gồm đọc bản đồ, biểu đồ &amp; tính toán
        </label>
        <div style="margin-top:0.75rem;">
          <button class="btn btn-dia" id="de-build-btn">Tạo &amp; Làm đề ngay</button>
        </div>
      </div>

      ${state.diaSavedExams.length ? `
        <div class="card" style="margin-top:1rem;">
          <h4 style="margin-top:0;">💾 Đề đã lưu (${state.diaSavedExams.length})</h4>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${state.diaSavedExams.map((sv) => `<button class="btn btn-sm btn-outline dia-start-saved" data-id="${sv.id}">Làm lại: ${sv.title}</button>`).join("")}
          </div>
        </div>
      ` : ""}
    `;

    mainEl().querySelectorAll(".dia-start-exam").forEach((b) => {
      b.addEventListener("click", () => {
        const found = exams.find((x) => x.id === b.dataset.id);
        if (found) { startExam(found); renderActiveExam(); }
      });
    });
    mainEl().querySelectorAll(".dia-start-saved").forEach((b) => {
      b.addEventListener("click", () => {
        const found = state.diaSavedExams.find((x) => x.id === b.dataset.id);
        if (found) { startExam(found); renderActiveExam(); }
      });
    });
    mainEl().querySelector("#de-build-btn").addEventListener("click", () => {
      const topic = mainEl().querySelector("#de-topic").value;
      const count = Number(mainEl().querySelector("#de-count").value);
      const mins = Number(mainEl().querySelector("#de-min").value);
      const diff = mainEl().querySelector("#de-diff").value;
      const includeSkill = mainEl().querySelector("#de-skill").checked;

      let pool = dc.exercises.filter((e) => (topic === "all" || e.topicKey === topic));
      if (!includeSkill) pool = pool.filter((e) => !e.isOpenEnded && e.type !== "Tính toán đơn giản" && !e.type.includes("biểu đồ") && !e.type.includes("bản đồ"));
      if (diff === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (diff === "hard") pool = pool.filter((e) => e.level === "Vận dụng" || e.level === "Vận dụng cao" || e.level.includes("Phân tích"));
      if (pool.length < 3) pool = dc.exercises.slice();

      const picked = window.StudySafety.shuffle(pool.slice()).slice(0, count).map((e, i) => ({
        id: "dcust-" + i,
        type: e.options ? "mcq" : (e.isOpenEnded ? "essay" : "fill"),
        topicKey: e.topicKey,
        points: Math.round((10 / count) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || (e.answerText ? [e.answerText] : []),
        rubric: e.sampleKeywords ? [`Nêu được các từ khóa chính: ${e.sampleKeywords.join(", ")}.`] : undefined,
        solution: e.solution
      }));

      startExam({
        id: "dia-cust-" + Date.now(),
        title: `Đề tự tạo (${topic === "all" ? "Tổng hợp" : DIA_TOPICS[topic]})`,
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
      const tEl = document.getElementById("dia-exam-timer");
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
            <span class="badge badge-dia">⏱️ <strong id="dia-exam-timer">${formatTime(remainingSec)}</strong></span>
            <button class="btn btn-sm btn-outline" id="dia-save-exam-btn">💾 Lưu đề</button>
            <button class="btn btn-sm btn-outline" id="dia-exit-exam-btn">Thoát</button>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:0.85rem;margin-top:0.85rem;">
        ${exam.questions.map((q, idx) => `
          <div class="card">
            <div class="flex-between"><strong>Câu ${idx + 1} (${q.points} điểm)</strong><span class="badge">${DIA_TOPICS[q.topicKey] || "Địa lý 8"}</span></div>
            <p style="margin:0.45rem 0;">${q.question}</p>
            ${q.type === "mcq" ? `
              <div class="grid grid-2">
                ${q.options.map((o, oi) => `
                  <label style="display:flex;align-items:center;gap:0.4rem;padding:0.45rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                    <input type="radio" name="dq-${q.id}" value="${oi}" ${answers[q.id] === oi ? "checked" : ""} />
                    <span>${o}</span>
                  </label>
                `).join("")}
              </div>
            ` : q.type === "essay" ? `
              <textarea class="de-essay-inp" data-qid="${q.id}" rows="3" placeholder="Viết câu trả lời tự luận..." style="width:100%;">${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ` : `
              <input class="de-fill-inp" data-qid="${q.id}" type="text" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp án..." style="width:100%;" />
            `}
          </div>
        `).join("")}
      </div>

      <div style="margin-top:1rem;">
        <button class="btn btn-dia" id="dia-submit-exam-btn">Nộp bài &amp; Xem phân tích</button>
      </div>
    `;

    mainEl().querySelectorAll('input[type="radio"]').forEach((r) => {
      r.addEventListener("change", () => {
        activeExam.answers[r.name.replace("dq-", "")] = Number(r.value);
      });
    });
    mainEl().querySelectorAll(".de-fill-inp, .de-essay-inp").forEach((inp) => {
      inp.addEventListener("input", () => { activeExam.answers[inp.dataset.qid] = inp.value; });
    });
    mainEl().querySelector("#dia-save-exam-btn").addEventListener("click", () => {
      window.Math8State.saveDiaCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề kiểm tra vào bộ nhớ trình duyệt.");
    });
    mainEl().querySelector("#dia-exit-exam-btn").addEventListener("click", () => {
      clearInterval(activeTimer);
      activeExam = null;
      renderExams();
    });
    mainEl().querySelector("#dia-submit-exam-btn").addEventListener("click", gradeExam);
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
    const weakTopics = Object.entries(byTopic).filter(([, v]) => v.max > 0 && v.got / v.max < 0.65).map(([k]) => DIA_TOPICS[k] || k);

    window.Math8State.recordDiaExam({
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
            <span class="badge badge-dia">KẾT QUẢ BÀI THI</span>
            <h2 style="margin:0.35rem 0;">Điểm đạt được: ${score} / ${maxScore}</h2>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-outline" id="de-retake">🔄 Làm lại đề này</button>
            <button class="btn btn-sm btn-dia" id="de-back">Về danh sách đề</button>
          </div>
        </div>
        <div class="callout ${weakTopics.length ? "warn" : "ok"}" style="margin-top:0.75rem;">
          <strong>📊 Phân tích chủ đề &amp; Lộ trình ôn tập:</strong><br>
          ${weakTopics.length ? `Cần ôn kỹ lại các chủ đề: <strong>${weakTopics.join(", ")}</strong> bằng Bản đồ tương tác &amp; Biểu đồ.` : "Bạn nắm vững đều các chủ đề Địa lý tự nhiên, dân cư và kinh tế trong đề thi này!"}
        </div>
      </div>

      <div style="display:grid;gap:0.75rem;margin-top:0.85rem;">
        ${details.map((d, i) => `
          <div class="card">
            <div class="flex-between"><strong>Câu ${i + 1} (${d.got}/${d.q.points} điểm)</strong><span class="badge ${d.status === "ok" ? "badge-dia" : ""}">${d.status === "ok" ? "Đúng" : d.status === "partial" ? "Tự luận (gợi ý chấm)" : "Cần xem lại"}</span></div>
            <p style="margin:0.4rem 0;">${d.q.question}</p>
            ${d.q.rubric ? `<div class="callout info"><strong>Tiêu chí gợi ý chấm tự luận:</strong><ul style="margin:0.25rem 0 0 1.1rem;">${d.q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
            <div class="callout ok" style="margin-top:0.45rem;"><strong>Lời giải:</strong> ${d.q.solution}</div>
          </div>
        `).join("")}
      </div>
    `;
    window.Math8Utils.renderMath(mainEl());
    mainEl().querySelector("#de-retake").addEventListener("click", () => { startExam(exam); renderActiveExam(); });
    mainEl().querySelector("#de-back").addEventListener("click", () => { activeExam = null; renderExams(); });
  }

  // 8. TIẾN ĐỘ HỌC TẬP
  function renderProgress() {
    const dc = window.Math8State.getDiaContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getDiaStats();

    const badges = [
      ["🧭", "Nhà Thám hiểm Trẻ", stats.doneLessons >= 2],
      ["🗺️", "Bậc thầy Đọc Bản đồ", stats.doneLessons >= 5],
      ["📊", "Chuyên gia Số liệu", stats.correctEx >= 20],
      ["🏆", "Chinh phục Địa lý 8", state.diaExamHistory.length >= 2]
    ];

    mainEl().innerHTML = `
      <div class="grid grid-4">
        <div class="card stat-card"><span class="stat-label">Bài đã hoàn thành</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài tập làm đúng</span><strong class="stat-value">${stats.correctEx}/${stats.totalEx}</strong></div>
        <div class="card stat-card"><span class="stat-label">Điểm TB bài thi</span><strong class="stat-value">${stats.avgScore || "—"}</strong></div>
        <div class="card stat-card"><span class="stat-label">Số đề đã nộp</span><strong class="stat-value">${state.diaExamHistory.length}</strong></div>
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
        ${dc.curriculum.map((ch) => {
          const done = ch.lessons.filter((l) => state.diaCompletedLessons.includes(l.id)).length;
          const pct = Math.round((done / ch.lessons.length) * 100);
          return `
            <div style="margin-bottom:0.65rem;">
              <div class="flex-between"><span>${ch.title}</span><strong>${done}/${ch.lessons.length} (${pct}%)</strong></div>
              <div class="progress-track" style="margin-top:0.25rem;"><div class="progress-fill dia" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // 9. CÀI ĐẶT & CẤU HÌNH NỘI DUNG
  function renderSettings() {
    const dc = window.Math8State.getDiaContent();
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">⚙️ Cấu hình nội dung Địa lý Lớp 8 (JSON)</h3>
        <p class="text-muted">Bạn có thể chỉnh sửa chương, bài học, mục tiêu, số liệu, câu hỏi hoặc đề thi theo tài liệu riêng mà không cần sửa mã nguồn.</p>
        <textarea id="dia-json-editor" rows="14" style="width:100%;font-family:'JetBrains Mono',monospace;font-size:0.85rem;">${window.Math8Utils.escapeHtml(JSON.stringify(dc, null, 2))}</textarea>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
          <button class="btn btn-dia btn-sm" id="dia-save-json">💾 Lưu cấu hình nội dung</button>
          <button class="btn btn-outline btn-sm" id="dia-reset-json">↺ Khôi phục mặc định</button>
          <button class="btn btn-outline btn-sm" id="dia-export-all">⬇️ Xuất toàn bộ dữ liệu học tập</button>
        </div>
      </div>
    `;

    mainEl().querySelector("#dia-save-json").addEventListener("click", () => {
      try {
        const parsed = JSON.parse(mainEl().querySelector("#dia-json-editor").value);
        window.Math8State.setDiaCustomContent(parsed);
        window.Math8Utils.showToast("Đã lưu cấu hình nội dung Địa lý 8.");
      } catch (err) {
        window.Math8Utils.showToast("JSON không hợp lệ: " + err.message);
      }
    });
    mainEl().querySelector("#dia-reset-json").addEventListener("click", () => {
      window.Math8State.setDiaCustomContent(null);
      renderSettings();
      window.Math8Utils.showToast("Đã khôi phục nội dung Địa lý 8 mặc định.");
    });
    mainEl().querySelector("#dia-export-all").addEventListener("click", () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "studyai-lop8-backup.json";
      a.click();
    });
  }

  window.Dia8App = { render };
})();
