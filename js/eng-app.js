(function () {
  const ENG_TOPICS = {
    "vocab-phonetics": "Phonetics & Vocabulary",
    "grammar-core": "Core Grammar (Tenses, Passive, Conditionals)",
    "skills-culture": "Clauses, Modals & Culture",
    "skills-exam": "Integrated Skills & Exam Mastery"
  };

  let selectedLessonId = null;
  let eexTopic = "all";
  let eexLevel = "all";
  let eexType = "all";
  let eexMode = "all";
  let eexIdx = 0;

  let hsgLvFilter = 1;
  let hsgTopicFilter = "all";
  let hsgIdx = 0;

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

    if (route === "eng-home") renderHome();
    else if (route === "eng-vocab") renderVocabHub();
    else if (route === "eng-grammar") renderGrammarLessons();
    else if (route === "eng-listen") renderSkillSim("listening");
    else if (route === "eng-speak") renderSpeakingHub();
    else if (route === "eng-read") renderReadingExercises();
    else if (route === "eng-write") renderSkillSim("writing");
    else if (route === "eng-exams") renderExams(opts);
    else if (route === "eng-advanced") renderAdvancedArea();
    else if (route === "eng-hsg") renderHsgArena();
    else if (route === "eng-progress") renderProgress();
    else if (route === "eng-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ TIẾNG ANH 8
  function renderHome() {
    const ec = window.Math8State.getEngContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getEngStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = ec.curriculum[0]?.lessons[0];
    outer: for (const ch of ec.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.engCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    mainEl().innerHTML = `
      <section class="hero-banner hero-eng">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">🇬🇧 ENGLISH GRADE 8 • CƠ BẢN &amp; LUYỆN THI HSG</span>
          <h2>Tiếng Anh Lớp 8 – Học Tốt, Thực Hành &amp; Luyện Thi HSG</h2>
          <p>Lộ trình song ngữ Việt – Anh: Từ vựng &amp; Ngữ pháp → Nghe – Nói – Đọc – Viết → Kiểm tra định kì &amp; Hệ thống 5 cấp độ Học sinh giỏi.</p>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-primary" data-go="eng-grammar" data-lesson="${nextLesson ? nextLesson.id : ""}">▶ Học tiếp</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="eng-vocab">🔤 Luyện từ vựng</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="eng-listen">🎧 Luyện nghe</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="eng-speak">🎤 Luyện nói</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="eng-exams" data-exam="eng-15p">⏱️ Kiểm tra 15 phút</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="eng-exams" data-exam="eng-final">🎓 Ôn thi hết môn</button>
            <button class="btn btn-hsg" data-go="eng-hsg">🏆 Luyện thi HSG (5 cấp)</button>
          </div>
        </div>
      </section>

      <section class="grid grid-4" style="margin-top:1rem;">
        <div class="card stat-card"><span class="stat-label">Bài đã học</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Điểm trung bình</span><strong class="stat-value">${stats.avgScore || "—"}</strong></div>
        <div class="card stat-card"><span class="stat-label">Chuỗi ngày học</span><strong class="stat-value">🔥 ${stats.streak} ngày</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài tập còn lại</span><strong class="stat-value">${stats.remainingEx}/${stats.totalEx}</strong></div>
      </section>

      <div class="card" style="margin-top:1rem;">
        <div class="flex-between">
          <strong>Tiến độ chương trình Tiếng Anh 8</strong>
          <span class="badge badge-eng">${pct}%</span>
        </div>
        <div class="progress-track" style="margin-top:0.5rem;"><div class="progress-fill eng" style="width:${pct}%"></div></div>
      </div>

      <h3 class="section-title" style="margin-top:1.1rem;">📅 Lộ trình học theo tuần &amp; Units</h3>
      <div class="grid grid-2">
        ${ec.curriculum.map((ch) => {
          const done = ch.lessons.filter((l) => state.engCompletedLessons.includes(l.id)).length;
          return `
            <div class="card">
              <div class="flex-between">
                <span class="badge badge-eng">${ch.week}</span>
                <span class="text-muted">${done}/${ch.lessons.length} bài</span>
              </div>
              <h4 style="margin:0.45rem 0 0.25rem;">${ch.title}</h4>
              <p class="text-muted" style="font-size:0.9rem;">${ch.description}</p>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.55rem;">
                ${ch.lessons.map((l) => `<button class="btn btn-xs ${state.engCompletedLessons.includes(l.id) ? "btn-eng" : "btn-outline"}" data-go="eng-grammar" data-lesson="${l.id}">${state.engCompletedLessons.includes(l.id) ? "✓ " : ""}${l.title.split(":")[0]}</button>`).join("")}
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

  // 2. TỪ VỰNG (Flashcards + Bảng từ vựng + Văn hóa các nước nói tiếng Anh)
  function renderVocabHub() {
    const ec = window.Math8State.getEngContent();
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🔤 Từ vựng Tiếng Anh 8, Flashcards &amp; Bản đồ Văn hóa</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            <button class="btn btn-xs btn-eng v-tab" data-t="flashcard">🃏 Flashcards thông minh</button>
            <button class="btn btn-xs btn-outline v-tab" data-t="culture">🌍 Văn hóa các nước nói tiếng Anh</button>
            <button class="btn btn-xs btn-outline v-tab" data-t="list">📋 Danh sách từ vựng theo Unit</button>
          </div>
        </div>
      </div>
      <div id="eng-vocab-mount"></div>
    `;
    const mount = mainEl().querySelector("#eng-vocab-mount");
    const openTab = (t) => {
      if (t === "flashcard" || t === "culture") {
        window.Eng8Sims.render(t, mount);
      } else {
        mount.innerHTML = ec.curriculum.flatMap((c) => c.lessons).map((ls) => `
          <div class="card" style="margin-bottom:0.85rem;">
            <h4 style="margin-top:0;">${ls.title}</h4>
            <div class="grid grid-2">
              ${ls.vocab.map((v) => `
                <div class="card" style="background:var(--surface-2);padding:0.75rem;">
                  <div class="flex-between">
                    <strong>${v.word} <span class="text-muted">(${v.pos}) ${v.ipa}</span></strong>
                    <button class="btn btn-xs btn-eng eng-say-w" data-w="${v.word}">🔊</button>
                  </div>
                  <div>${v.meaning}</div>
                  <small class="text-muted"><em>"${v.example}"</em></small>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("");
        mount.querySelectorAll(".eng-say-w").forEach((b) => b.addEventListener("click", () => window.Math8Utils.speakEnglish(b.dataset.w)));
      }
    };
    mainEl().querySelectorAll(".v-tab").forEach((b) => b.addEventListener("click", () => {
      mainEl().querySelectorAll(".v-tab").forEach((x) => x.className = x === b ? "btn btn-xs btn-eng v-tab" : "btn btn-xs btn-outline v-tab");
      openTab(b.dataset.t);
    }));
    openTab("flashcard");
  }

  // 3. NGỮ PHÁP & LÝ THUYẾT TRỰC QUAN
  function renderGrammarLessons() {
    const ec = window.Math8State.getEngContent();
    const state = window.Math8State.get();
    const allLessons = ec.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.engCompletedLessons.includes(lesson.id);

    mainEl().innerHTML = `
      <div class="grid-sidebar" style="display:grid;grid-template-columns:270px 1fr;gap:1rem;align-items:start;">
        <aside class="card" style="padding:0.8rem;">
          <h4 style="margin:0 0 0.6rem;">📖 Units (Lý thuyết &amp; Ngữ pháp)</h4>
          ${ec.curriculum.map((ch) => `
            <div style="margin-bottom:0.7rem;">
              <div class="text-muted" style="font-size:0.78rem;font-weight:700;margin-bottom:0.25rem;">${ch.title}</div>
              ${ch.lessons.map((l) => `
                <button class="btn btn-sm ${l.id === lesson.id ? "btn-eng" : "btn-outline"} eng-lesson-pick" data-id="${l.id}" style="width:100%;justify-content:flex-start;text-align:left;margin-bottom:0.25rem;">
                  ${state.engCompletedLessons.includes(l.id) ? "✅ " : ""}${l.title}
                </button>
              `).join("")}
            </div>
          `).join("")}
        </aside>

        <article class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
            <div>
              <span class="badge badge-eng">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0;">${lesson.title}</h2>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="eng-speak-en">🔊 Read (EN)</button>
              <button class="btn btn-sm btn-outline" id="eng-speak-vi">🔊 Đọc (VI)</button>
              <button class="btn btn-sm ${isDone ? "btn-eng" : "btn-outline"}" id="eng-done-btn">${isDone ? "✓ Đã hoàn thành" : "Đánh dấu đã học"}</button>
            </div>
          </div>

          <div class="grid grid-2" style="margin-top:0.85rem;">
            <div class="callout info">
              <strong>🎯 Mục tiêu (Tiếng Việt):</strong>
              <ul style="margin:0.35rem 0 0 1.1rem;">${lesson.objectivesVi.map((o) => `<li>${o}</li>`).join("")}</ul>
            </div>
            <div class="callout info">
              <strong>🎯 Objectives (English):</strong>
              <ul style="margin:0.35rem 0 0 1.1rem;">${lesson.objectivesEn.map((o) => `<li>${o}</li>`).join("")}</ul>
            </div>
          </div>

          <h4 style="margin-top:0.9rem;">🔤 Key Vocabulary (Từ vựng trọng tâm)</h4>
          <div class="grid grid-2">
            ${lesson.vocab.map((v) => `
              <div class="card" style="background:var(--surface-2);padding:0.65rem;">
                <div class="flex-between"><strong>${v.word} <span class="text-muted">${v.ipa}</span></strong><button class="btn btn-xs btn-eng eng-v-say" data-w="${v.word}">🔊</button></div>
                <div>${v.meaning} • <em class="text-muted">${v.example}</em></div>
              </div>
            `).join("")}
          </div>

          <h4 style="margin-top:1rem;">📐 Grammar &amp; Structures (Ngữ pháp trọng tâm)</h4>
          <ul style="margin:0.35rem 0 0 1.2rem;">${lesson.grammar.map((g) => `<li style="margin-bottom:0.35rem;">${g}</li>`).join("")}</ul>

          <div class="callout ok" style="margin-top:0.75rem;"><strong>🌍 Real-life Example:</strong> ${lesson.realLife}</div>

          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-sm btn-outline" id="eng-simple-btn">💡 Giải thích đơn giản hơn</button>
            <button class="btn btn-sm btn-outline" id="eng-adv-btn">🔬 Phân tích nâng cao</button>
            <button class="btn btn-sm btn-eng" id="eng-open-diag">🧩 Mở Sơ đồ Ngữ pháp</button>
          </div>
          <div id="eng-extra-box" style="margin-top:0.6rem;"></div>

          <div class="card" style="margin-top:1rem;background:var(--surface-2);">
            <strong>⚡ Quick Check:</strong>
            <p style="margin:0.35rem 0 0.5rem;">${lesson.quickCheck.question}</p>
            <div class="grid grid-2">
              ${lesson.quickCheck.options.map((opt, idx) => `<button class="btn btn-sm btn-outline eng-qc-opt" data-idx="${idx}" style="text-align:left;justify-content:flex-start;">${opt}</button>`).join("")}
            </div>
            <div id="eng-qc-fb" style="margin-top:0.5rem;"></div>
          </div>
        </article>
      </div>
    `;

    mainEl().querySelectorAll(".eng-lesson-pick").forEach((b) => b.addEventListener("click", () => { selectedLessonId = b.dataset.id; renderGrammarLessons(); window.Math8Utils.renderMath(mainEl()); }));
    mainEl().querySelectorAll(".eng-v-say").forEach((b) => b.addEventListener("click", () => window.Math8Utils.speakEnglish(b.dataset.w)));
    mainEl().querySelector("#eng-done-btn").addEventListener("click", () => { window.Math8State.toggleEngLessonComplete(lesson.id); renderGrammarLessons(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#eng-speak-en").addEventListener("click", () => window.Math8Utils.speakEnglish(`${lesson.title}. ${lesson.objectivesEn.join(". ")}`));
    mainEl().querySelector("#eng-speak-vi").addEventListener("click", () => window.Math8Utils.speakVietnamese(`${lesson.title}. ${lesson.objectivesVi.join(". ")}`));
    mainEl().querySelector("#eng-simple-btn").addEventListener("click", () => { mainEl().querySelector("#eng-extra-box").innerHTML = `<div class="callout info"><strong>💡 Giải thích đơn giản:</strong> ${lesson.simpleExplain}</div>`; });
    mainEl().querySelector("#eng-adv-btn").addEventListener("click", () => { mainEl().querySelector("#eng-extra-box").innerHTML = `<div class="callout ok"><strong>🔬 Phân tích nâng cao:</strong> ${lesson.advancedAnalysis}</div>`; });
    mainEl().querySelector("#eng-open-diag").addEventListener("click", () => window.Eng8Sims.render("grammar", mainEl().querySelector("#eng-extra-box")));
    mainEl().querySelectorAll(".eng-qc-opt").forEach((b) => b.addEventListener("click", () => {
      const ok = Number(b.dataset.idx) === lesson.quickCheck.answerIndex;
      mainEl().querySelector("#eng-qc-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Correct!" : "Not quite."}</strong> ${lesson.quickCheck.explain}</div>`;
    }));
  }

  // 4. NGHE / VIẾT (Dùng Eng8Sims)
  function renderSkillSim(simKey) {
    mainEl().innerHTML = `<div id="eng-skill-mount"></div>`;
    window.Eng8Sims.render(simKey, mainEl().querySelector("#eng-skill-mount"));
  }

  // 5. NÓI (Phát âm + Hội thoại)
  function renderSpeakingHub() {
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🎤 Kỹ năng Nói &amp; Phát âm (Speaking Lab)</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            <button class="btn btn-xs btn-eng sp-tab" data-k="pronunciation">🗣️ Phòng luyện phát âm</button>
            <button class="btn btn-xs btn-outline sp-tab" data-k="dialogue">💬 Hội thoại giao tiếp</button>
            <button class="btn btn-xs btn-outline sp-tab" data-k="scramble">🧩 Ghép câu giao tiếp</button>
          </div>
        </div>
      </div>
      <div id="eng-sp-mount"></div>
    `;
    const mount = mainEl().querySelector("#eng-sp-mount");
    window.Eng8Sims.render("pronunciation", mount);
    mainEl().querySelectorAll(".sp-tab").forEach((b) => b.addEventListener("click", () => {
      mainEl().querySelectorAll(".sp-tab").forEach((x) => x.className = x === b ? "btn btn-xs btn-eng sp-tab" : "btn btn-xs btn-outline sp-tab");
      window.Eng8Sims.render(b.dataset.k, mount);
    }));
  }

  // 6. ĐỌC & BÀI TẬP CƠ BẢN (64 bài tập)
  function renderReadingExercises() {
    const ec = window.Math8State.getEngContent();
    const state = window.Math8State.get();
    const types = [...new Set(ec.exercises.map((e) => e.type))];
    const levels = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Nghe – Nói – Đọc – Viết"];

    let list = ec.exercises.filter((e) => {
      if (eexMode === "weak") {
        const h = state.engExerciseHistory[e.id];
        if (!h || h.lastCorrect) return false;
      }
      if (eexTopic !== "all" && e.topicKey !== eexTopic) return false;
      if (eexLevel !== "all" && e.level !== eexLevel) return false;
      if (eexType !== "all" && e.type !== eexType) return false;
      return true;
    });
    if (list.length === 0 && eexMode === "weak") {
      list = ec.exercises;
      eexMode = "all";
      window.Math8Utils.showToast("Chưa có câu làm sai nào — hiển thị toàn bộ 64 bài tập.");
    }
    if (eexIdx >= list.length) eexIdx = 0;
    const ex = list[eexIdx];

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">📖 Luyện Đọc hiểu &amp; Ngân hàng Bài tập (${list.length} câu)</h3>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            <button class="btn btn-xs ${eexMode === "all" ? "btn-eng" : "btn-outline"}" id="eex-mode-all">Tất cả</button>
            <button class="btn btn-xs ${eexMode === "weak" ? "btn-eng" : "btn-outline"}" id="eex-mode-weak">🎯 Luyện câu hay sai</button>
          </div>
        </div>
        <div class="grid grid-3" style="margin-top:0.65rem;">
          <select id="eex-topic"><option value="all">Tất cả chủ điểm</option>${Object.entries(ENG_TOPICS).map(([k, v]) => `<option value="${k}" ${eexTopic === k ? "selected" : ""}>${v}</option>`).join("")}</select>
          <select id="eex-level"><option value="all">Tất cả mức độ</option>${levels.map((lv) => `<option value="${lv}" ${eexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}</select>
          <select id="eex-type"><option value="all">Tất cả dạng bài</option>${types.map((t) => `<option value="${t}" ${eexType === t ? "selected" : ""}>${t}</option>`).join("")}</select>
        </div>
      </div>

      ${ex ? `
        <div class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <span class="badge badge-eng">${ex.chapter}</span>
              <span class="badge">${ex.level}</span>
              <span class="badge">${ex.type}</span>
            </div>
            <span class="text-muted">Question ${eexIdx + 1}/${list.length}</span>
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0.75rem 0;">${ex.question}</p>

          ${ex.options ? `
            <div class="grid grid-2">
              ${ex.options.map((o, i) => `<button class="btn btn-outline eex-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
            </div>
          ` : `
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
              ${ex.isOpenEnded ? `<textarea id="eex-input" rows="3" placeholder="Write your short English paragraph here..." style="width:100%;"></textarea>` : `<input id="eex-input" type="text" placeholder="Type your answer..." style="flex:1;min-width:200px;" />`}
              <button class="btn btn-eng" id="eex-check-btn">Check Answer</button>
            </div>
          `}

          <div id="eex-fb" style="margin-top:0.75rem;"></div>

          <div class="flex-between" style="margin-top:0.85rem;flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="eex-hint-btn">💡 Gợi ý từng bước</button>
              <button class="btn btn-sm btn-outline" id="eex-sol-btn">📖 Xem lời giải chi tiết</button>
              <button class="btn btn-sm btn-outline" id="eex-sim-btn">🔄 Làm lại bài tương tự</button>
            </div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="eex-prev">◀ Prev</button>
              <button class="btn btn-sm btn-eng" id="eex-next">Next ▶</button>
            </div>
          </div>
          <div id="eex-extra" style="margin-top:0.65rem;"></div>
        </div>
      ` : `<div class="callout warn">Không có bài tập phù hợp bộ lọc.</div>`}
    `;

    mainEl().querySelector("#eex-mode-all").addEventListener("click", () => { eexMode = "all"; eexIdx = 0; renderReadingExercises(); });
    mainEl().querySelector("#eex-mode-weak").addEventListener("click", () => { eexMode = "weak"; eexIdx = 0; renderReadingExercises(); });
    mainEl().querySelector("#eex-topic").addEventListener("change", (e) => { eexTopic = e.target.value; eexIdx = 0; renderReadingExercises(); });
    mainEl().querySelector("#eex-level").addEventListener("change", (e) => { eexLevel = e.target.value; eexIdx = 0; renderReadingExercises(); });
    mainEl().querySelector("#eex-type").addEventListener("change", (e) => { eexType = e.target.value; eexIdx = 0; renderReadingExercises(); });

    if (!ex) return;
    let hintStep = 0;
    const fbEl = mainEl().querySelector("#eex-fb");
    const extraEl = mainEl().querySelector("#eex-extra");

    const showWrong = () => {
      const h = ex.hints && ex.hints[0] ? ex.hints[0] : "Xác định yêu cầu và nhận diện cấu trúc ngữ pháp.";
      fbEl.innerHTML = `<div class="callout warn"><strong>Chưa đúng.</strong> Gợi ý bước 1: ${h}</div>`;
    };

    mainEl().querySelectorAll(".eex-opt").forEach((b) => b.addEventListener("click", () => {
      const ok = Number(b.dataset.i) === ex.answer;
      window.Math8State.recordEngExercise(ex, ok);
      if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Correct!</strong> ${ex.solution}</div>`;
      else showWrong();
    }));

    const checkBtn = mainEl().querySelector("#eex-check-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const val = (mainEl().querySelector("#eex-input").value || "").trim().toLowerCase();
        if (!val) return window.Math8Utils.showToast("Please enter your answer.");
        if (ex.isOpenEnded) {
          const hits = (ex.sampleKeywords || []).filter((kw) => val.includes(kw.toLowerCase()));
          const ok = hits.length >= 2 || val.length >= 30;
          window.Math8State.recordEngExercise(ex, ok);
          fbEl.innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Good writing!" : "Needs more details."}</strong> Keywords matched: ${hits.length}/${(ex.sampleKeywords || []).length}.<br>${ex.solution}</div>`;
        } else {
          const ok = (ex.accepts || [ex.answerText]).some((a) => a.toLowerCase().trim() === val);
          window.Math8State.recordEngExercise(ex, ok);
          if (ok) fbEl.innerHTML = `<div class="callout ok"><strong>Correct!</strong> ${ex.solution}</div>`;
          else showWrong();
        }
      });
    }

    mainEl().querySelector("#eex-hint-btn").addEventListener("click", () => {
      const hints = ex.hints || [];
      if (!hints.length) return;
      hintStep = Math.min(hints.length, hintStep + 1);
      extraEl.innerHTML = `<div class="callout info"><strong>💡 Step-by-step Hint (${hintStep}/${hints.length}):</strong><ol style="margin:0.3rem 0 0 1.2rem;">${hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol></div>`;
    });
    mainEl().querySelector("#eex-sol-btn").addEventListener("click", () => { extraEl.innerHTML = `<div class="callout ok"><strong>📖 Detailed Solution:</strong> ${ex.solution}</div>`; });
    mainEl().querySelector("#eex-sim-btn").addEventListener("click", () => {
      const pool = ec.exercises.filter((x) => x.topicKey === ex.topicKey && x.id !== ex.id);
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const found = list.findIndex((x) => x.id === pick.id);
        if (found >= 0) eexIdx = found;
        else { eexTopic = "all"; eexLevel = "all"; eexType = "all"; eexIdx = ec.exercises.findIndex((x) => x.id === pick.id); }
        renderReadingExercises();
      }
    });
    mainEl().querySelector("#eex-prev").addEventListener("click", () => { eexIdx = (eexIdx - 1 + list.length) % list.length; renderReadingExercises(); });
    mainEl().querySelector("#eex-next").addEventListener("click", () => { eexIdx = (eexIdx + 1) % list.length; renderReadingExercises(); });
  }

  // 7. KIỂM TRA & ÔN THI HẾT MÔN
  function renderExams(opts = {}) {
    const ec = window.Math8State.getEngContent();
    const state = window.Math8State.get();
    const exams = ec.exams.coreExams || [];

    if (opts.examId) {
      const found = [...exams, ...(ec.exams.hsgExams || []), ...state.engSavedExams].find((x) => x.id === opts.examId);
      if (found) startExam(found, Boolean(found.level && typeof found.level === "number"));
    }

    if (activeExam) {
      renderActiveExam();
      return;
    }

    mainEl().innerHTML = `
      <div class="grid grid-2">
        ${exams.map((ex) => `
          <div class="card">
            <div class="flex-between"><span class="badge badge-eng">${ex.mode.toUpperCase()}</span><span class="text-muted">⏱️ ${ex.durationMin} phút • ${ex.questions.length} câu</span></div>
            <h4 style="margin:0.45rem 0 0.25rem;">${ex.title}</h4>
            <p class="text-muted" style="font-size:0.9rem;">${ex.description}</p>
            <button class="btn btn-eng btn-sm eng-start-exam" data-id="${ex.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">🎲 Tạo đề kiểm tra Tiếng Anh ngẫu nhiên</h3>
        <div class="grid grid-4">
          <label>Chủ điểm:
            <select id="ee-topic"><option value="all">Tổng hợp</option>${Object.entries(ENG_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
          </label>
          <label>Số câu:
            <select id="ee-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </label>
          <label>Thời gian:
            <select id="ee-min"><option value="15">15 phút</option><option value="30">30 phút</option><option value="45" selected>45 phút</option></select>
          </label>
          <label>Mức độ:
            <select id="ee-diff"><option value="all">Tổng hợp</option><option value="easy">Cơ bản</option><option value="hard">Vận dụng</option></select>
          </label>
        </div>
        <label style="display:inline-flex;align-items:center;gap:0.4rem;margin-top:0.65rem;">
          <input type="checkbox" id="ee-skills" checked /> Bao gồm Nghe, Đọc hiểu &amp; Viết
        </label>
        <div style="margin-top:0.75rem;">
          <button class="btn btn-eng" id="ee-build-btn">Tạo &amp; Làm đề ngay</button>
        </div>
      </div>

      ${state.engSavedExams.length ? `
        <div class="card" style="margin-top:1rem;">
          <h4 style="margin-top:0;">💾 Đề đã lưu (${state.engSavedExams.length})</h4>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${state.engSavedExams.map((sv) => `<button class="btn btn-sm btn-outline eng-start-saved" data-id="${sv.id}">Làm lại: ${sv.title}</button>`).join("")}
          </div>
        </div>
      ` : ""}
    `;

    mainEl().querySelectorAll(".eng-start-exam").forEach((b) => b.addEventListener("click", () => {
      const found = exams.find((x) => x.id === b.dataset.id);
      if (found) { startExam(found, false); renderActiveExam(); }
    }));
    mainEl().querySelectorAll(".eng-start-saved").forEach((b) => b.addEventListener("click", () => {
      const found = state.engSavedExams.find((x) => x.id === b.dataset.id);
      if (found) { startExam(found, false); renderActiveExam(); }
    }));
    mainEl().querySelector("#ee-build-btn").addEventListener("click", () => {
      const topic = mainEl().querySelector("#ee-topic").value;
      const count = Number(mainEl().querySelector("#ee-count").value);
      const mins = Number(mainEl().querySelector("#ee-min").value);
      const diff = mainEl().querySelector("#ee-diff").value;
      const includeSkills = mainEl().querySelector("#ee-skills").checked;

      let pool = ec.exercises.filter((e) => topic === "all" || e.topicKey === topic);
      if (!includeSkills) pool = pool.filter((e) => !e.isOpenEnded && e.level !== "Nghe – Nói – Đọc – Viết");
      if (diff === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (diff === "hard") pool = pool.filter((e) => e.level === "Vận dụng" || e.level === "Vận dụng cao");
      if (pool.length < 3) pool = ec.exercises.slice();

      const picked = window.StudySafety.shuffle(pool.slice()).slice(0, count).map((e, i) => ({
        id: "ecust-" + i,
        type: e.options ? "mcq" : (e.isOpenEnded ? "essay" : "fill"),
        topicKey: e.topicKey,
        points: Math.round((10 / count) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || (e.answerText ? [e.answerText] : []),
        rubric: e.sampleKeywords ? [`Keywords: ${e.sampleKeywords.join(", ")}.`] : undefined,
        solution: e.solution
      }));

      startExam({
        id: "eng-cust-" + Date.now(),
        title: `Custom Test (${topic === "all" ? "Mixed" : ENG_TOPICS[topic]})`,
        mode: "custom",
        durationMin: mins,
        questions: picked
      }, false);
      renderActiveExam();
    });
  }

  function startExam(exam, isHsg) {
    clearInterval(activeTimer);
    activeExam = { exam, isHsg, answers: {}, remainingSec: exam.durationMin * 60, submitted: false };
    activeTimer = setInterval(() => {
      if (!activeExam || activeExam.submitted) { clearInterval(activeTimer); return; }
      activeExam.remainingSec -= 1;
      const tEl = document.getElementById("eng-exam-timer");
      if (tEl) tEl.textContent = formatTime(Math.max(0, activeExam.remainingSec));
      if (activeExam.remainingSec <= 0) { clearInterval(activeTimer); gradeExam(); }
    }, 1000);
  }

  function renderActiveExam() {
    const { exam, isHsg, answers, remainingSec } = activeExam;
    mainEl().innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <div>
            <span class="badge ${isHsg ? "badge-hsg" : "badge-eng"}">${isHsg ? "HSG EXAM" : "EXAM"}</span>
            <h3 style="margin:0.25rem 0 0;">${exam.title}</h3>
            ${exam.matrix ? `<small class="text-muted">${exam.matrix}</small>` : ""}
          </div>
          <div style="display:flex;gap:0.5rem;align-items:center;">
            <span class="badge ${isHsg ? "badge-hsg" : "badge-eng"}">⏱️ <strong id="eng-exam-timer">${formatTime(remainingSec)}</strong></span>
            <button class="btn btn-sm btn-outline" id="eng-save-exam-btn">💾 Lưu đề</button>
            <button class="btn btn-sm btn-outline" id="eng-exit-exam-btn">Thoát</button>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:0.85rem;margin-top:0.85rem;">
        ${exam.questions.map((q, idx) => `
          <div class="card">
            <div class="flex-between">
              <strong>Question ${idx + 1} (${q.points} pts)</strong>
              ${q.transcript ? `<button type="button" class="btn btn-xs btn-eng eng-ex-listen" data-tr="${q.transcript.replace(/"/g, "&quot;")}">🔊 Nghe Audio</button>` : ""}
            </div>
            <p style="margin:0.45rem 0;">${q.question}</p>
            ${q.type === "mcq" ? `
              <div class="grid grid-2">
                ${q.options.map((o, oi) => `
                  <label style="display:flex;align-items:center;gap:0.4rem;padding:0.45rem;border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                    <input type="radio" name="eq-${q.id}" value="${oi}" ${answers[q.id] === oi ? "checked" : ""} />
                    <span>${o}</span>
                  </label>
                `).join("")}
              </div>
            ` : q.type === "essay" ? `
              <textarea class="ee-essay-inp" data-qid="${q.id}" rows="3" placeholder="Write your essay/paragraph..." style="width:100%;">${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ` : `
              <input class="ee-fill-inp" data-qid="${q.id}" type="text" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Type your answer..." style="width:100%;" />
            `}
          </div>
        `).join("")}
      </div>

      <div style="margin-top:1rem;">
        <button class="btn ${isHsg ? "btn-hsg" : "btn-eng"}" id="eng-submit-exam-btn">Nộp bài &amp; Xem phân tích</button>
      </div>
    `;

    mainEl().querySelectorAll(".eng-ex-listen").forEach((b) => b.addEventListener("click", () => window.Math8Utils.speakEnglish(b.dataset.tr)));
    mainEl().querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener("change", () => { activeExam.answers[r.name.replace("eq-", "")] = Number(r.value); }));
    mainEl().querySelectorAll(".ee-fill-inp, .ee-essay-inp").forEach((inp) => inp.addEventListener("input", () => { activeExam.answers[inp.dataset.qid] = inp.value; }));
    mainEl().querySelector("#eng-save-exam-btn").addEventListener("click", () => {
      window.Math8State.saveEngCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề thi vào bộ nhớ trình duyệt.");
    });
    mainEl().querySelector("#eng-exit-exam-btn").addEventListener("click", () => {
      clearInterval(activeTimer);
      const backToHsg = activeExam.isHsg;
      activeExam = null;
      if (backToHsg) renderHsgArena();
      else renderExams();
    });
    mainEl().querySelector("#eng-submit-exam-btn").addEventListener("click", gradeExam);
  }

  function gradeExam() {
    clearInterval(activeTimer);
    activeExam.submitted = true;
    const { exam, isHsg, answers } = activeExam;
    let score = 0;
    let maxScore = 0;
    const byTopic = {};

    const details = exam.questions.map((q) => {
      maxScore += q.points;
      const tk = q.topicKey || "hsg";
      byTopic[tk] = byTopic[tk] || { got: 0, max: 0 };
      byTopic[tk].max += q.points;

      let got = 0;
      let status = "wrong";
      if (q.type === "mcq") {
        if (answers[q.id] === q.answer) { got = q.points; status = "ok"; }
      } else if (q.type === "fill") {
        const v = String(answers[q.id] || "").trim().toLowerCase();
        if ((q.accepts || []).some((a) => a.toLowerCase().trim() === v)) { got = q.points; status = "ok"; }
      } else if (q.type === "essay") {
        const v = String(answers[q.id] || "").trim();
        if (v.length >= 30) { got = Math.round(q.points * 0.8 * 10) / 10; status = "partial"; }
      }
      score += got;
      byTopic[tk].got += got;
      return { q, got, status };
    });

    score = Math.round(score * 10) / 10;
    maxScore = Math.round(maxScore * 10) / 10;
    const rank = score >= maxScore * 0.85 ? "🥇 Xuất sắc (Top HSG)" : score >= maxScore * 0.65 ? "🥈 Khá Giỏi" : "🥉 Cần ôn thêm";

    if (isHsg) {
      window.Math8State.recordEngHsgExam({ id: exam.id, title: exam.title, score, maxScore, rank, date: new Date().toLocaleDateString("vi-VN") });
    } else {
      window.Math8State.recordEngExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN"), byTopic });
    }

    mainEl().innerHTML = `
      <div class="card">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <div>
            <span class="badge ${isHsg ? "badge-hsg" : "badge-eng"}">KẾT QUẢ BÀI THI • ${rank}</span>
            <h2 style="margin:0.35rem 0;">Score: ${score} / ${maxScore}</h2>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-sm btn-outline" id="ee-retake">🔄 Làm lại đề</button>
            <button class="btn btn-sm ${isHsg ? "btn-hsg" : "btn-eng"}" id="ee-back">Quay lại</button>
          </div>
        </div>
      </div>

      <div style="display:grid;gap:0.75rem;margin-top:0.85rem;">
        ${details.map((d, i) => `
          <div class="card">
            <div class="flex-between"><strong>Question ${i + 1} (${d.got}/${d.q.points})</strong><span class="badge">${d.status === "ok" ? "Correct" : d.status === "partial" ? "Essay Rubric" : "Review"}</span></div>
            <p style="margin:0.4rem 0;">${d.q.question}</p>
            ${d.q.rubric ? `<div class="callout info"><strong>Tiêu chí chấm viết:</strong><ul style="margin:0.25rem 0 0 1.1rem;">${d.q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
            <div class="callout ok" style="margin-top:0.45rem;"><strong>Solution:</strong> ${d.q.solution}</div>
          </div>
        `).join("")}
      </div>
    `;
    mainEl().querySelector("#ee-retake").addEventListener("click", () => { startExam(exam, isHsg); renderActiveExam(); });
    mainEl().querySelector("#ee-back").addEventListener("click", () => { activeExam = null; if (isHsg) renderHsgArena(); else renderExams(); });
  }

  // 8. TIẾN ĐỘ & 9. CÀI ĐẶT
  function renderProgress() {
    const ec = window.Math8State.getEngContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getEngStats();
    const badges = [
      ["🔤", "Vocab Explorer", stats.doneLessons >= 2],
      ["🎧", "4-Skill Learner", stats.correctEx >= 15],
      ["🏅", "HSG Challenger", stats.hsgDone >= 10],
      ["🏆", "Master of Grade 8 English", state.engHsgExamHistory.length >= 1]
    ];

    mainEl().innerHTML = `
      <div class="grid grid-4">
        <div class="card stat-card"><span class="stat-label">Units hoàn thành</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài cơ bản đúng</span><strong class="stat-value">${stats.correctEx}/${stats.totalEx}</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài HSG đã giải</span><strong class="stat-value" style="color:#9333ea;">${stats.hsgDone}/${ec.advanced.exercises.length}</strong></div>
        <div class="card stat-card"><span class="stat-label">Đề HSG đã nộp</span><strong class="stat-value">${state.engHsgExamHistory.length}</strong></div>
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">🏅 Huy hiệu đạt được</h3>
        <div class="grid grid-4">
          ${badges.map(([ic, nm, ok]) => `<div class="card" style="text-align:center;opacity:${ok ? "1" : "0.45"};"><div style="font-size:2rem;">${ic}</div><strong>${nm}</strong><div class="text-muted" style="font-size:0.8rem;">${ok ? "Unlocked" : "Locked"}</div></div>`).join("")}
        </div>
      </div>
    `;
  }

  function renderSettings() {
    const ec = window.Math8State.getEngContent();
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">⚙️ Cấu hình nội dung Tiếng Anh 8 (JSON)</h3>
        <p class="text-muted">Chỉnh sửa chương trình (hệ 7 năm / 10 năm), từ vựng, bài tập hoặc đề thi mà không cần sửa mã nguồn.</p>
        <textarea id="eng-json-editor" rows="14" style="width:100%;font-family:'JetBrains Mono',monospace;font-size:0.85rem;">${window.Math8Utils.escapeHtml(JSON.stringify(ec, null, 2))}</textarea>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
          <button class="btn btn-eng btn-sm" id="eng-save-json">💾 Lưu cấu hình nội dung</button>
          <button class="btn btn-outline btn-sm" id="eng-reset-json">↺ Khôi phục mặc định</button>
          <button class="btn btn-outline btn-sm" id="eng-export-all">⬇️ Xuất toàn bộ dữ liệu JSON</button>
        </div>
      </div>
    `;
    mainEl().querySelector("#eng-save-json").addEventListener("click", () => {
      try {
        window.Math8State.setEngCustomContent(JSON.parse(mainEl().querySelector("#eng-json-editor").value));
        window.Math8Utils.showToast("Đã lưu cấu hình nội dung Tiếng Anh 8.");
      } catch (err) {
        window.Math8Utils.showToast("JSON không hợp lệ: " + err.message);
      }
    });
    mainEl().querySelector("#eng-reset-json").addEventListener("click", () => {
      window.Math8State.setEngCustomContent(null);
      renderSettings();
      window.Math8Utils.showToast("Đã khôi phục mặc định.");
    });
    mainEl().querySelector("#eng-export-all").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([window.Math8State.exportJSON()], { type: "application/json" }));
      a.download = "studyai-lop8-backup.json";
      a.click();
    });
  }

  // 10. TIẾNG ANH NÂNG CAO (Sổ tay, Lộ trình 4/8/12 tuần, Ngân hàng 105 bài 9 chuyên đề)
  function renderAdvancedArea() {
    const adv = window.Math8State.getEngContent().advanced;
    const state = window.Math8State.get();
    let list = adv.exercises.filter((e) => e.level === hsgLvFilter && (hsgTopicFilter === "all" || e.topic === hsgTopicFilter));
    if (hsgIdx >= list.length) hsgIdx = 0;
    const item = list[hsgIdx];

    mainEl().innerHTML = `
      <section class="hero-banner hero-eng-hsg">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">✨ TIẾNG ANH NÂNG CAO • 5 CẤP ĐỘ • 9 CHUYÊN ĐỀ</span>
          <h2>Tiếng Anh Nâng Cao &amp; Sổ Tay Cấu Trúc HSG</h2>
          <p>Kho ${adv.exercises.length} bài tập chuyên sâu (Đảo ngữ, Giả định, Collocations, Word Formation, Transformation, Reading Inference) kèm ghi chú kỹ thuật.</p>
        </div>
      </section>

      <div class="grid grid-3" style="margin-top:1rem;">
        ${adv.roadmaps.map((rm) => `<div class="card"><span class="badge badge-hsg">${rm.title}</span><p class="text-muted" style="font-size:0.86rem;margin:0.4rem 0 0;">${rm.desc}</p></div>`).join("")}
      </div>

      <div class="card" style="margin-top:1rem;">
        <h3 style="margin-top:0;">📘 Sổ tay Ngữ pháp &amp; Cấu trúc nâng cao</h3>
        <div class="grid grid-2">
          ${adv.handbook.map((hb) => `<div class="card" style="background:var(--surface-2);"><strong>${hb.title}</strong><div class="text-muted" style="font-size:0.86rem;margin-top:0.25rem;">${hb.formula}</div></div>`).join("")}
        </div>
      </div>

      <div class="card" style="margin-top:1rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">🧠 Ngân hàng 105 bài tập nâng cao (${list.length} bài đang lọc)</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${[1, 2, 3, 4, 5].map((lv) => `<button class="btn btn-xs ${hsgLvFilter === lv ? "btn-hsg" : "btn-outline"} adv-lv" data-lv="${lv}">Cấp ${lv}</button>`).join("")}
          </div>
        </div>
        <div style="margin-top:0.65rem;">
          <select id="adv-topic" style="width:100%;max-width:420px;">
            <option value="all">Tất cả 9 chuyên đề nâng cao</option>
            ${Object.entries(adv.topics).map(([k, v]) => `<option value="${k}" ${hsgTopicFilter === k ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </div>
      </div>

      ${item ? `
        <div class="card" style="margin-top:0.85rem;">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.4rem;">
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
              <span class="badge badge-hsg">Cấp ${item.level}</span>
              <span class="badge">${adv.topics[item.topic] || item.topic}</span>
              <span class="badge">${state.engHsgCompleted.includes(item.id) ? "✅ Đã giải" : item.type}</span>
            </div>
            <span class="text-muted">Bài ${hsgIdx + 1}/${list.length}</span>
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0.75rem 0;">${item.question}</p>
          ${item.options ? `
            <div class="grid grid-2">
              ${item.options.map((o, i) => `<button class="btn btn-outline adv-opt" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}
            </div>
          ` : `
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              ${item.isOpenEnded ? `<textarea id="adv-inp" rows="3" placeholder="Write your advanced response..." style="width:100%;"></textarea>` : `<input id="adv-inp" type="text" placeholder="Type your answer..." style="flex:1;min-width:200px;" />`}
              <button class="btn btn-hsg" id="adv-check">Kiểm tra</button>
            </div>
          `}
          <div id="adv-fb" style="margin-top:0.75rem;"></div>
          <div class="flex-between" style="margin-top:0.85rem;">
            <button class="btn btn-sm btn-outline" id="adv-sol">📖 Lời giải &amp; Ghi chú kỹ thuật</button>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="adv-prev">◀ Trước</button>
              <button class="btn btn-sm btn-hsg" id="adv-next">Tiếp ▶</button>
            </div>
          </div>
          <div id="adv-extra" style="margin-top:0.55rem;"></div>
        </div>
      ` : ""}
    `;

    mainEl().querySelectorAll(".adv-lv").forEach((b) => b.addEventListener("click", () => { hsgLvFilter = Number(b.dataset.lv); hsgIdx = 0; renderAdvancedArea(); }));
    mainEl().querySelector("#adv-topic").addEventListener("change", (e) => { hsgTopicFilter = e.target.value; hsgIdx = 0; renderAdvancedArea(); });
    if (!item) return;

    const fb = mainEl().querySelector("#adv-fb");
    mainEl().querySelectorAll(".adv-opt").forEach((b) => b.addEventListener("click", () => {
      const ok = Number(b.dataset.i) === item.answer;
      if (ok) window.Math8State.recordEngHsg(item.id);
      fb.innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Chính xác!" : "Chưa đúng."}</strong> ${item.solution}<br><em>🔧 Kỹ thuật:</em> ${item.techNote}</div>`;
    }));
    const chk = mainEl().querySelector("#adv-check");
    if (chk) {
      chk.addEventListener("click", () => {
        const val = mainEl().querySelector("#adv-inp").value.trim().toLowerCase();
        const ok = item.isOpenEnded ? val.length >= 30 : (item.accepts || []).some((a) => a.toLowerCase().trim() === val);
        if (ok) window.Math8State.recordEngHsg(item.id);
        fb.innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Xuất sắc!" : "Kiểm tra lại cấu trúc."}</strong> ${item.solution}<br><em>🔧 Kỹ thuật:</em> ${item.techNote}</div>`;
      });
    }
    mainEl().querySelector("#adv-sol").addEventListener("click", () => {
      mainEl().querySelector("#adv-extra").innerHTML = `<div class="callout info"><strong>📖 Lời giải:</strong> ${item.solution}<br><strong>🔧 Ghi chú kỹ thuật:</strong> ${item.techNote}</div>`;
    });
    mainEl().querySelector("#adv-prev").addEventListener("click", () => { hsgIdx = (hsgIdx - 1 + list.length) % list.length; renderAdvancedArea(); });
    mainEl().querySelector("#adv-next").addEventListener("click", () => { hsgIdx = (hsgIdx + 1) % list.length; renderAdvancedArea(); });
  }

  // 11. LUYỆN THI HSG (5 đề theo cấp 1–5 + Thử thách mỗi ngày + Mức sẵn sàng)
  function renderHsgArena() {
    const ec = window.Math8State.getEngContent();
    const state = window.Math8State.get();
    const hsgExams = ec.exams.hsgExams || [];
    const todayKey = new Date().toISOString().slice(0, 10);
    const dailyEx = ec.advanced.exercises[new Date().getDate() % ec.advanced.exercises.length];

    if (activeExam && activeExam.isHsg) {
      renderActiveExam();
      return;
    }

    mainEl().innerHTML = `
      <section class="hero-banner hero-eng-hsg">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">🏆 ĐẤU TRƯỜNG LUYỆN THI HỌC SINH GIỎI (5 CẤP ĐỘ)</span>
          <h2>Luyện Thi HSG Tiếng Anh 8: Trường → Quận/Huyện → Tỉnh/TP → Quốc Gia &amp; Quốc Tế</h2>
          <p>Làm đề mô phỏng theo ma trận điểm chuẩn, có đáp án chi tiết, transcript nghe và xếp hạng nội bộ.</p>
        </div>
      </section>

      <div class="card" style="margin-top:1rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <div>
            <span class="badge badge-hsg">⚡ THỬ THÁCH MỖI NGÀY (${todayKey})</span>
            <p style="font-weight:600;margin:0.4rem 0;">${dailyEx.question}</p>
          </div>
          <span class="badge">${state.engDailySolved[todayKey] ? "✅ Đã hoàn thành hôm nay" : "Chưa giải"}</span>
        </div>
        ${dailyEx.options ? `
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            ${dailyEx.options.map((o, i) => `<button class="btn btn-xs btn-outline hsg-daily-opt" data-i="${i}">${o}</button>`).join("")}
          </div>
        ` : `<button class="btn btn-xs btn-hsg" id="hsg-daily-sol">Xem đáp án &amp; Đánh dấu</button>`}
        <div id="hsg-daily-fb" style="margin-top:0.5rem;"></div>
      </div>

      <h3 class="section-title" style="margin-top:1.1rem;">🎯 5 Cấp độ &amp; Tiêu chí Sẵn sàng Dự thi</h3>
      <div class="grid grid-2">
        ${ec.advanced.levels.map((lv) => {
          const exam = hsgExams.find((x) => x.level === lv.level);
          const doneCount = ec.advanced.exercises.filter((e) => e.level === lv.level && state.engHsgCompleted.includes(e.id)).length;
          return `
            <div class="card">
              <div class="flex-between"><span class="badge badge-hsg">${lv.name}</span><span class="text-muted">${doneCount}/21 bài</span></div>
              <p style="margin:0.4rem 0;">${lv.target}</p>
              <div class="callout info" style="margin-bottom:0.65rem;"><strong>Tiêu chí:</strong> ${lv.readiness}</div>
              ${exam ? `<button class="btn btn-sm btn-hsg hsg-start-exam" data-id="${exam.id}">📝 Thi thử ${exam.title.split("–")[0]} (${exam.durationMin}')</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>

      ${state.engHsgExamHistory.length ? `
        <div class="card" style="margin-top:1rem;">
          <h4 style="margin-top:0;">🏅 Bảng xếp hạng nội bộ &amp; Lịch sử thi HSG</h4>
          ${state.engHsgExamHistory.slice(0, 6).map((r) => `<div class="flex-between" style="padding:0.3rem 0;border-bottom:1px solid var(--border);"><span>${r.title} (${r.date})</span><strong>${r.score}/${r.maxScore} • ${r.rank}</strong></div>`).join("")}
        </div>
      ` : ""}
    `;

    mainEl().querySelectorAll(".hsg-start-exam").forEach((b) => b.addEventListener("click", () => {
      const found = hsgExams.find((x) => x.id === b.dataset.id);
      if (found) { startExam(found, true); renderActiveExam(); }
    }));
    mainEl().querySelectorAll(".hsg-daily-opt").forEach((b) => b.addEventListener("click", () => {
      const ok = Number(b.dataset.i) === dailyEx.answer;
      if (ok) window.Math8State.markEngDailySolved(todayKey);
      mainEl().querySelector("#hsg-daily-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "Tuyệt vời! " : "Thử lại: "}${dailyEx.solution}</div>`;
    }));
    const dSol = mainEl().querySelector("#hsg-daily-sol");
    if (dSol) {
      dSol.addEventListener("click", () => {
        window.Math8State.markEngDailySolved(todayKey);
        mainEl().querySelector("#hsg-daily-fb").innerHTML = `<div class="callout ok">${dailyEx.solution}</div>`;
      });
    }
  }

  window.Eng8App = { render };
})();
