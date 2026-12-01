(function () {
  const TOPIC_NAMES = {
    "dai-so": "Đại số & Hằng đẳng thức",
    "phan-thuc": "Phân thức đại số",
    "phuong-trinh": "Phương trình",
    "bat-phuong-trinh": "Bất phương trình",
    "hinh-hoc": "Hình học (Tứ giác)",
    "ta-let-dong-dang": "Ta-lét & Tam giác đồng dạng",
    "hinh-khong-gian": "Hình không gian",
    "thong-ke": "Thống kê & Xác suất",
    "ky-nang": "Kỹ năng giải toán"
  };

  let currentRoute = "home";
  let selectedLessonId = null;
  let selectedSimId = "sim-identity";
  let activeExamSession = null;
  let activeExamTimer = null;
  let activeHsgSession = null;
  let activeHsgTimer = null;

  const mainEl = document.getElementById("main-content");

  function updateHeader() {
    const stats = window.Math8State.getStats();
    const stEl = document.getElementById("header-streak");
    if (stEl) stEl.textContent = stats.streak;
  }

  const SUBJECT_META = {
    toan: {
      icon: "📐",
      title: "Toán Lớp 8",
      subtitle: "Học Tốt, Thực Hành & Luyện Thi HSG",
      defaultRoute: "home",
      nav: [
        ["home", "🏠", "Trang chủ", false],
        ["theory", "📖", "Lý thuyết", false],
        ["simulations", "🧭", "Mô phỏng", false],
        ["exercises", "✍️", "Bài tập", false],
        ["exams", "📝", "Kiểm tra", false],
        ["advanced", "💎", "Toán nâng cao", true],
        ["hsg", "🏆", "Luyện thi HSG", true],
        ["progress", "📊", "Tiến độ", false],
        ["settings", "⚙️", "Cài đặt", false]
      ]
    },
    van: {
      icon: "📖",
      title: "Ngữ Văn Lớp 8",
      subtitle: "Học Tốt & Thực Hành Đọc Hiểu – Viết – Nói Nghe",
      defaultRoute: "van-home",
      nav: [
        ["van-home", "🏠", "Trang chủ", false],
        ["van-reading", "📖", "Đọc hiểu", false],
        ["van-vietnamese", "✍️", "Tiếng Việt & Bài tập", false],
        ["van-simulations", "🎭", "Mô phỏng", false],
        ["van-writing", "🖋️", "Luyện viết", false],
        ["van-speaking", "🗣️", "Nói & Nghe", false],
        ["van-exams", "📝", "Kiểm tra", false],
        ["van-progress", "📊", "Tiến độ", false],
        ["van-settings", "⚙️", "Cài đặt", false]
      ]
    },
    tinhoc: {
      icon: "💻",
      title: "Tin Học Lớp 8",
      subtitle: "Học Tốt & Thực Hành Thuật Toán – Bảng Tính – An Toàn Số",
      defaultRoute: "tin-home",
      nav: [
        ["tin-home", "🏠", "Trang chủ", false],
        ["tin-lessons", "📖", "Bài học", false],
        ["tin-simulations", "🧭", "Mô phỏng", false],
        ["tin-coding", "🧱", "Lập trình", false],
        ["tin-practice", "🖥️", "Thực hành", false],
        ["tin-exercises", "✍️", "Bài tập", false],
        ["tin-exams", "📝", "Kiểm tra", false],
        ["tin-progress", "📊", "Tiến độ", false],
        ["tin-settings", "⚙️", "Cài đặt", false]
      ]
    },
    gdcd: {
      icon: "⚖️",
      title: "GDCD Lớp 8",
      subtitle: "Học Tốt & Thực Hành Đạo Đức – Pháp Luật – Kỹ Năng Sống",
      defaultRoute: "gdcd-home",
      nav: [
        ["gdcd-home", "🏠", "Trang chủ", false],
        ["gdcd-lessons", "📖", "Bài học", false],
        ["gdcd-situations", "🌳", "Tình huống", false],
        ["gdcd-lifeskills", "🤝", "Kỹ năng sống", false],
        ["gdcd-exercises", "✍️", "Bài tập", false],
        ["gdcd-exams", "📝", "Kiểm tra", false],
        ["gdcd-progress", "📊", "Tiến độ", false],
        ["gdcd-settings", "⚙️", "Cài đặt", false]
      ]
    },
    hoahoc: {
      icon: "⚗️",
      title: "Hóa Học Lớp 8",
      subtitle: "Học Tốt & Thực Hành Nguyên Tử – Phản Ứng – Mol – Thí Nghiệm",
      defaultRoute: "hoa-home",
      nav: [
        ["hoa-home", "🏠", "Trang chủ", false],
        ["hoa-lessons", "📖", "Lý thuyết", false],
        ["hoa-simulations", "⚛️", "Mô phỏng", false],
        ["hoa-exercises", "✍️", "Bài tập", false],
        ["hoa-lab", "🧪", "Thí nghiệm", false],
        ["hoa-exams", "📝", "Kiểm tra", false],
        ["hoa-progress", "📊", "Tiến độ", false],
        ["hoa-settings", "⚙️", "Cài đặt", false]
      ]
    },
    vatly: {
      icon: "🧲",
      title: "Vật Lý Lớp 8",
      subtitle: "Học Tốt & Thực Hành Cơ Học – Áp Suất – Nhiệt Học",
      defaultRoute: "ly-home",
      nav: [
        ["ly-home", "🏠", "Trang chủ", false],
        ["ly-lessons", "📖", "Bài học", false],
        ["ly-simulations", "🧲", "Mô phỏng", false],
        ["ly-lab", "🧪", "Thí nghiệm", false],
        ["ly-exercises", "✍️", "Bài tập", false],
        ["ly-exams", "📝", "Kiểm tra", false],
        ["ly-progress", "📊", "Tiến độ", false],
        ["ly-settings", "⚙️", "Cài đặt", false],
      ],
    },
    sinhhoc: {
      icon: "🧬",
      title: "Sinh Học Lớp 8",
      subtitle: "Cơ Thể Người, Mô Hình & Chăm Sóc Sức Khỏe",
      defaultRoute: "sinh-home",
      nav: [
        ["sinh-home", "🏠", "Trang chủ", false],
        ["sinh-lessons", "📖", "Bài học", false],
        ["sinh-models", "🧍", "Mô hình cơ thể", false],
        ["sinh-lab", "🔬", "Thí nghiệm ảo", false],
        ["sinh-exercises", "✍️", "Bài tập", false],
        ["sinh-exams", "📝", "Kiểm tra", false],
        ["sinh-progress", "📊", "Tiến độ", false],
        ["sinh-settings", "⚙️", "Cài đặt", false],
      ],
    },
    dialy: {
      icon: "🗺️",
      title: "Địa Lý Lớp 8",
      subtitle: "Tự Nhiên, Dân Cư, Kinh Tế & Bản Đồ Việt Nam",
      defaultRoute: "dia-home",
      nav: [
        ["dia-home", "🏠", "Trang chủ", false],
        ["dia-lessons", "📖", "Bài học", false],
        ["dia-map", "🗺️", "Bản đồ", false],
        ["dia-charts", "📊", "Biểu đồ", false],
        ["dia-fieldtrip", "🧭", "Thực địa", false],
        ["dia-exercises", "✍️", "Bài tập", false],
        ["dia-exams", "📝", "Kiểm tra", false],
        ["dia-progress", "📈", "Tiến độ", false],
        ["dia-settings", "⚙️", "Cài đặt", false],
      ],
    },
    lichsu: {
      icon: "🏺",
      title: "Lịch Sử Lớp 8",
      subtitle: "Thế Giới Cận Đại, Việt Nam XVI–XIX & Tư Liệu",
      defaultRoute: "su-home",
      nav: [
        ["su-home", "🏠", "Trang chủ", false],
        ["su-lessons", "📖", "Bài học", false],
        ["su-timeline", "⏳", "Dòng thời gian", false],
        ["su-map", "🗺️", "Bản đồ", false],
        ["su-sources", "📜", "Tư liệu", false],
        ["su-exercises", "✍️", "Bài tập", false],
        ["su-exams", "📝", "Kiểm tra", false],
        ["su-progress", "📊", "Tiến độ", false],
        ["su-settings", "⚙️", "Cài đặt", false],
      ],
    },
    ngoaingu: {
      icon: "🇬🇧",
      title: "Tiếng Anh Lớp 8",
      subtitle: "Global Success (12 Units) & Luyện Thi HSG",
      defaultRoute: "eng-home",
      nav: [
        ["eng-home", "🏠", "Trang chủ", false],
        ["eng-vocab", "🔤", "Từ vựng", false],
        ["eng-grammar", "📐", "Ngữ pháp", false],
        ["eng-listen", "🎧", "Nghe", false],
        ["eng-speak", "🎤", "Nói", false],
        ["eng-read", "📖", "Đọc", false],
        ["eng-write", "✍️", "Viết", false],
        ["eng-exams", "📝", "Kiểm tra", false],
        ["eng-advanced", "✨", "Tiếng Anh nâng cao", true],
        ["eng-hsg", "🏆", "Luyện thi HSG", true],
        ["eng-progress", "📊", "Tiến độ", false],
        ["eng-settings", "⚙️", "Cài đặt", false],
      ],
    },
    congnghe: {
      icon: "🛠️",
      title: "Công Nghệ Lớp 8",
      subtitle: "Kết Nối Tri Thức (2026–2027)",
      defaultRoute: "cn-home",
      nav: [
        ["cn-home", "🏠", "Trang chủ", false],
        ["cn-lessons", "📖", "Bài học", false],
        ["cn-sims", "⚙️", "Mô phỏng", false],
        ["cn-exercises", "✍️", "Bài tập", false],
        ["cn-exams", "📝", "Kiểm tra", false],
        ["cn-progress", "📊", "Tiến độ", false],
        ["cn-settings", "⚙️", "Cài đặt", false],
      ],
    }
  };

  function buildSubjectNav(subj) {
    const meta = SUBJECT_META[subj] || SUBJECT_META.toan;
    const navEl = document.getElementById("main-nav");
    if (!navEl) return;
    navEl.innerHTML = meta.nav.map(([route, icon, label, isHsg]) => `
      <button class="nav-item ${isHsg ? "nav-hsg" : ""}" data-route="${route}">
        <span class="nav-icon">${icon}</span><span>${label}</span>
      </button>
    `).join("");
    navEl.querySelectorAll(".nav-item").forEach((btn) => {
      btn.onclick = () => navigate(btn.dataset.route);
    });
  }

  function switchSubject(subj) {
    window.Math8State.setActiveSubject(subj);
    const meta = SUBJECT_META[subj] || SUBJECT_META.toan;
    document.getElementById("brand-logo").textContent = meta.icon;
    document.getElementById("app-title").textContent = meta.title;
    document.getElementById("app-subtitle").textContent = meta.subtitle;

    document.querySelectorAll(".subject-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.subject === subj);
    });
    const sb = document.getElementById("subject-sidebar");
    if (sb) sb.classList.remove("open");

    buildSubjectNav(subj);
    if (window.Math8Assistant && window.Math8Assistant.updateQuickPrompts) {
      window.Math8Assistant.updateQuickPrompts(subj);
    }
    navigate(meta.defaultRoute, { subj });
  }

  function navigate(route, opts = {}) {
    window.Math8Utils.stopSpeaking();
    currentRoute = route;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.route === route);
    });
    const nav = document.getElementById("main-nav");
    if (nav) nav.classList.remove("open");

    if (route === "coming-soon") {
      const subj = opts.subj || window.Math8State.get().activeSubject;
      const meta = SUBJECT_META[subj] || SUBJECT_META.tinhoc;
      mainEl.innerHTML = `
        <div class="card" style="text-align:center;padding:2.5rem 1.25rem">
          <div style="font-size:3rem">${meta.icon}</div>
          <h2>${meta.title}</h2>
          <p class="text-muted">${meta.subtitle}</p>
          <div class="form-row" style="justify-content:center;margin-top:1rem">
            <button class="btn btn-primary" id="cs-toan">📐 Học Toán Lớp 8</button>
            <button class="btn btn-van" id="cs-van">📖 Học Ngữ Văn Lớp 8</button>
          </div>
        </div>
      `;
      mainEl.querySelector("#cs-toan").onclick = () => switchSubject("toan");
      mainEl.querySelector("#cs-van").onclick = () => switchSubject("van");
      return;
    }

    /* Môn tải theo nhu cầu: nạp mã & dữ liệu lần đầu mở, rồi vẽ lại đúng trang. */
    const lazySubj = window.StudyLoader && window.StudyLoader.subjectForRoute(route);
    if (lazySubj && !window.StudyLoader.isLoaded(lazySubj)) {
      mainEl.innerHTML = `<div class="card" style="text-align:center;padding:2rem 1rem" role="status">⏳ Đang tải nội dung môn học…</div>`;
      window.StudyLoader.load(lazySubj)
        .then(() => { if (currentRoute === route) navigate(route, opts); })
        .catch((err) => {
          if (currentRoute !== route) return;
          mainEl.innerHTML = `<div class="card" style="text-align:center;padding:2rem 1rem"><p>Không tải được nội dung môn học (${window.Math8Utils.escapeHtml(err.message)}).</p><button id="lazy-retry" class="btn btn-primary">Thử lại</button></div>`;
          mainEl.querySelector("#lazy-retry").onclick = () => navigate(route, opts);
        });
      return;
    }

    if (route.startsWith("van-")) {
      window.Van8App.render(route, opts);
      updateHeader();
      return;
    }

    if (route.startsWith("tin-")) {
      window.Tin8App.render(route, opts);
      updateHeader();
      return;
    }

    if (route.startsWith("gdcd-")) {
      window.Gdcd8App.render(route, opts);
      updateHeader();
      return;
    }

    if (route.startsWith("hoa-")) {
      window.Hoa8App.render(route, opts);
      updateHeader();
      return;
    }
    if (route.startsWith("ly-")) {
      window.Ly8App.render(route, opts);
      updateHeader();
      return;
    }
    if (route.startsWith("sinh-")) {
      window.Sinh8App.render(route, opts);
      updateHeader();
      return;
    }
    if (route.startsWith("dia-")) {
      window.Dia8App.render(route, opts);
      updateHeader();
      return;
    }
    if (route.startsWith("su-")) {
      window.Su8App.render(route, opts);
      updateHeader();
      return;
    }
    if (route.startsWith("eng-")) {
      window.Eng8App.render(route, opts);
      updateHeader();
      return;
    }
    if (route.startsWith("cn-")) {
      window.Cn8App.render(route, opts);
      updateHeader();
      return;
    }

    if (opts.lessonId) selectedLessonId = opts.lessonId;
    if (opts.simId) selectedSimId = opts.simId;

    if (route === "home") renderHome();
    else if (route === "theory") renderTheory();
    else if (route === "simulations") renderSimulations();
    else if (route === "exercises") renderExercises(opts);
    else if (route === "exams") renderExams(opts);
    else if (route === "advanced") renderAdvanced(opts);
    else if (route === "hsg") renderHsg();
    else if (route === "progress") renderProgress();
    else if (route === "settings") renderSettings();

    updateHeader();
    window.Math8Utils.renderMath(mainEl);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== 1. TRANG CHỦ ====================
  function renderHome() {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getStats();
    const lessonPct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    // Find next uncompleted lesson
    let nextLesson = content.curriculum[0]?.lessons[0];
    outer: for (const ch of content.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.completedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    mainEl.innerHTML = `
      <section class="hero-banner">
        <h2>📐 Chào mừng đến với Toán Lớp 8!</h2>
        <p>Lộ trình học chuẩn từ Lý thuyết trực quan → Mô phỏng tương tác → Bài tập gợi ý từng bước → Kiểm tra &amp; Luyện thi Học Sinh Giỏi 5 cấp độ.</p>
        <div class="form-row">
          <button class="btn btn-lg" id="qa-continue" style="background:#fff;color:#1d4ed8">▶️ Học tiếp: ${nextLesson ? nextLesson.title.split(":")[0] : "Bài 1"}</button>
          <button class="btn" id="qa-exercise" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">✍️ Luyện bài tập</button>
          <button class="btn" id="qa-15p" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⏱️ Kiểm tra 15 phút</button>
          <button class="btn" id="qa-final" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">🎓 Ôn thi hết môn</button>
          <button class="btn" id="qa-adv" style="background:#f59e0b;color:#111827;border-color:#f59e0b">💎 Luyện đề nâng cao</button>
          <button class="btn" id="qa-hsg" style="background:#7c3aed;color:#fff;border-color:#a78bfa">🏆 Luyện thi HSG</button>
        </div>
      </section>

      <section class="grid grid-4 mb-2">
        <div class="card stat-card">
          <span class="stat-label">📖 Bài đã học</span>
          <span class="stat-value">${stats.doneLessons} / ${stats.totalLessons}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${lessonPct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">⭐ Điểm trung bình</span>
          <span class="stat-value">${stats.avgScore} / 10</span>
          <span class="text-muted" style="font-size:0.82rem">Từ bài tập &amp; bài kiểm tra</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">🔥 Chuỗi ngày học</span>
          <span class="stat-value">${stats.streak} ngày</span>
          <span class="text-muted" style="font-size:0.82rem">Học đều mỗi ngày để giữ chuỗi!</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">✍️ Bài tập còn lại</span>
          <span class="stat-value">${stats.remainingEx} / ${stats.totalEx}</span>
          <span class="text-muted" style="font-size:0.82rem">Toán nâng cao: ${stats.hsgDone}/${stats.hsgTotal} bài</span>
        </div>
      </section>

      <section class="card mb-2">
        <div class="flex-between mb-1">
          <h3 style="margin:0">🗺️ Lộ trình học theo tuần &amp; theo chương</h3>
          <span class="badge badge-primary">${lessonPct}% hoàn thành</span>
        </div>
        <div class="grid grid-3">
          ${content.curriculum.map((ch) => {
            const done = ch.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return `
              <div class="card" style="padding:1rem;background:var(--surface-2)">
                <div class="flex-between mb-1">
                  <span class="badge badge-primary">${ch.week}</span>
                  <span class="badge ${done === total ? "badge-success" : ""}">${done}/${total} bài</span>
                </div>
                <h4 style="margin:0.25rem 0">${ch.title}</h4>
                <p class="text-muted" style="font-size:0.85rem;margin:0 0 0.75rem">${ch.description}</p>
                <div class="progress-track mb-1"><div class="progress-fill" style="width:${pct}%"></div></div>
                <button class="btn btn-sm btn-primary home-open-ch" data-lesson="${ch.lessons[0]?.id || ""}">Vào học →</button>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;

    mainEl.querySelector("#qa-continue").onclick = () => navigate("theory", { lessonId: nextLesson?.id });
    mainEl.querySelector("#qa-exercise").onclick = () => navigate("exercises");
    mainEl.querySelector("#qa-15p").onclick = () => navigate("exams", { startExamId: "exam-15p" });
    mainEl.querySelector("#qa-final").onclick = () => navigate("exams", { startExamId: "exam-final" });
    mainEl.querySelector("#qa-adv").onclick = () => navigate("advanced");
    mainEl.querySelector("#qa-hsg").onclick = () => navigate("hsg");
    mainEl.querySelectorAll(".home-open-ch").forEach((b) => {
      b.onclick = () => navigate("theory", { lessonId: b.dataset.lesson });
    });
  }

  // ==================== 2. LÝ THUYẾT TRỰC QUAN ====================
  function renderTheory() {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();
    const allLessons = content.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.completedLessons.includes(lesson.id);

    mainEl.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">📖 Mục lục bài học</h3>
          ${content.curriculum.map((ch) => `
            <div style="margin-bottom:0.5rem">
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:0.4rem 0">${ch.title}</div>
              ${ch.lessons.map((ls) => {
                const done = state.completedLessons.includes(ls.id);
                return `
                  <button class="list-item-btn ${ls.id === lesson.id ? "active" : ""}" data-lesson="${ls.id}">
                    <div class="flex-between">
                      <span style="font-weight:600;font-size:0.9rem">${ls.title}</span>
                      <span>${done ? "✅" : "○"}</span>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          `).join("")}
        </aside>

        <article class="card">
          <div class="flex-between mb-1">
            <div>
              <span class="badge badge-primary">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0">${lesson.title}</h2>
            </div>
            <div class="form-row">
              <button id="tts-btn" class="btn btn-sm">🔊 Đọc bài</button>
              <button id="toggle-done-btn" class="btn btn-sm ${isDone ? "btn-success" : "btn-primary"}">
                ${isDone ? "✅ Đã hoàn thành" : "☑️ Đánh dấu hoàn thành"}
              </button>
            </div>
          </div>

          <div class="callout">
            <strong>🎯 Mục tiêu bài học:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.25rem">
              ${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}
            </ul>
          </div>

          <h3>1. Kiến thức trọng tâm</h3>
          <ul>${lesson.coreKnowledge.map((k) => `<li>${k}</li>`).join("")}</ul>

          <h3>2. Công thức, Định lí &amp; Điều kiện áp dụng</h3>
          <div class="grid grid-2">
            ${lesson.formulas.map((f) => `
              <div class="card" style="padding:0.85rem;background:var(--surface-2)">
                <strong>${f.name}</strong>
                <div>${f.expr}</div>
                <small class="text-muted">Điều kiện: ${f.cond}</small>
              </div>
            `).join("")}
          </div>

          <h3 class="mt-2">3. Hình vẽ minh họa / Sơ đồ tư duy</h3>
          <div class="svg-diagram-box">${lesson.svgDiagram}</div>

          <h3 class="mt-2">4. Ví dụ mẫu có lời giải từng bước</h3>
          <div class="callout callout-success">
            <p style="margin:0 0 0.4rem"><strong>Đề bài:</strong> ${lesson.example.problem}</p>
            <ol style="margin:0;padding-left:1.25rem">
              ${lesson.example.steps.map((s) => `<li>${s}</li>`).join("")}
            </ol>
          </div>

          <h3>5. Ví dụ thực tế trong đời sống</h3>
          <div class="callout callout-warning">${lesson.realLife}</div>

          <div class="form-row mt-2">
            <button id="btn-simple-exp" class="btn btn-sm">💡 Giải thích đơn giản hơn</button>
            <button id="btn-adv-exp" class="btn btn-sm btn-hsg">💎 Phân tích nâng cao</button>
          </div>
          <div id="extra-explain-box" class="mt-1"></div>

          <div class="card mt-2" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">⚡ Kiểm tra nhanh sau bài học</h4>
            <p style="margin:0 0 0.5rem">${lesson.quickCheck.question}</p>
            <div class="option-list" id="qc-options">
              ${lesson.quickCheck.options.map((op, i) => `
                <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
              `).join("")}
            </div>
            <div id="qc-feedback"></div>
          </div>
        </article>
      </div>
    `;

    mainEl.querySelectorAll("[data-lesson]").forEach((btn) => {
      btn.onclick = () => {
        selectedLessonId = btn.dataset.lesson;
        renderTheory();
        window.Math8Utils.renderMath(mainEl);
      };
    });

    mainEl.querySelector("#toggle-done-btn").onclick = () => {
      window.Math8State.toggleLessonComplete(lesson.id);
      renderTheory();
      updateHeader();
      window.Math8Utils.renderMath(mainEl);
    };

    mainEl.querySelector("#tts-btn").onclick = () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.join(". ")}. Giải thích đơn giản: ${lesson.simpleExplain}`;
      window.Math8Utils.speakVietnamese(text);
    };

    const extraBox = mainEl.querySelector("#extra-explain-box");
    mainEl.querySelector("#btn-simple-exp").onclick = () => {
      extraBox.innerHTML = `<div class="callout"><strong>💡 Giải thích đơn giản hơn:</strong><br/>${lesson.simpleExplain}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };
    mainEl.querySelector("#btn-adv-exp").onclick = () => {
      extraBox.innerHTML = `<div class="callout callout-hsg"><strong>💎 Phân tích nâng cao (Hướng HSG):</strong><br/>${lesson.advancedAnalysis}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };

    const qcBtns = mainEl.querySelectorAll("#qc-options .option-btn");
    const qcFb = mainEl.querySelector("#qc-feedback");
    qcBtns.forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.i);
        qcBtns.forEach((b) => b.classList.remove("correct", "wrong"));
        if (idx === lesson.quickCheck.answerIndex) {
          btn.classList.add("correct");
          qcFb.innerHTML = `<div class="callout callout-success">✅ Chính xác! ${lesson.quickCheck.explain}</div>`;
        } else {
          btn.classList.add("wrong");
          qcFb.innerHTML = `<div class="callout callout-danger">❌ Chưa đúng. ${lesson.quickCheck.explain}</div>`;
        }
        window.Math8Utils.renderMath(qcFb);
      };
    });
  }

  // ==================== 3. MÔ PHỎNG TRỰC QUAN ====================
  function renderSimulations() {
    const sims = window.Math8Sims.list;
    mainEl.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">🧭 Danh sách mô phỏng (${sims.length})</h3>
          ${sims.map((s) => `
            <button class="list-item-btn ${s.id === selectedSimId ? "active" : ""}" data-sim="${s.id}">
              <strong>${s.icon} ${s.title}</strong>
            </button>
          `).join("")}
        </aside>
        <section id="sim-container"></section>
      </div>
    `;
    const simContainer = mainEl.querySelector("#sim-container");
    window.Math8Sims.renderSimulation(simContainer, selectedSimId, "guided");

    mainEl.querySelectorAll("[data-sim]").forEach((btn) => {
      btn.onclick = () => {
        selectedSimId = btn.dataset.sim;
        renderSimulations();
      };
    });
  }

  // ==================== 4. BÀI TẬP & LUYỆN TẬP ====================
  let exFilterTopic = "all";
  let exFilterLevel = "all";
  let exFilterMode = "all"; // all | weak
  let activeExerciseIdx = 0;

  function generateSimilarExercise(ex) {
    if (ex.similarGroup === "square-sum") {
      const k = Math.floor(Math.random() * 6) + 3;
      return {
        ...ex,
        id: ex.id + "-sim-" + k,
        question: `Bài tương tự: Khai triển biểu thức $(x + ${k})^2$ ta được kết quả là:`,
        options: [
          `$x^2 + ${2 * k}x + ${k * k}$`,
          `$x^2 + ${k}x + ${k * k}$`,
          `$x^2 + ${2 * k}x + ${2 * k}$`,
          `$x^2 + ${k * k}$`
        ],
        answer: 0,
        solution: `$(x + ${k})^2 = x^2 + 2\\cdot x\\cdot ${k} + ${k}^2 = x^2 + ${2 * k}x + ${k * k}$.`
      };
    }
    if (ex.similarGroup === "linear-eq") {
      const a = Math.floor(Math.random() * 4) + 2;
      const r = Math.floor(Math.random() * 7) + 2;
      return {
        ...ex,
        id: ex.id + "-sim-" + a + r,
        question: `Bài tương tự: Nghiệm của phương trình $${a}x - ${a * r} = 0$ là $x =$ ____.`,
        answerText: String(r),
        accepts: [String(r), `x=${r}`],
        solution: `$${a}x = ${a * r} \\Leftrightarrow x = ${r}$.`
      };
    }
    return null;
  }

  function renderExercises() {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();
    let list = content.exercises.slice();

    if (exFilterTopic !== "all") list = list.filter((e) => e.topicKey === exFilterTopic);
    if (exFilterLevel !== "all") list = list.filter((e) => e.level === exFilterLevel);
    if (exFilterMode === "weak") {
      list = list.filter((e) => {
        const h = state.exerciseHistory[e.id];
        return !h || !h.lastCorrect;
      });
    }

    if (activeExerciseIdx >= list.length) activeExerciseIdx = 0;
    const ex = list[activeExerciseIdx];

    mainEl.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <h2 style="margin:0">✍️ Ngân hàng Bài tập &amp; Luyện tập (${content.exercises.length} bài)</h2>
          <button id="ex-personal-btn" class="btn btn-sm ${exFilterMode === "weak" ? "btn-warning" : ""}">
            🎯 Luyện tập cá nhân hóa (Câu hay sai / chưa làm)
          </button>
        </div>
        <div class="grid grid-3">
          <div>
            <label style="font-size:0.85rem;font-weight:600">Chủ đề</label>
            <select id="ex-topic-sel">
              <option value="all">Tất cả chủ đề</option>
              ${Object.entries(TOPIC_NAMES).map(([k, v]) => `<option value="${k}" ${exFilterTopic === k ? "selected" : ""}>${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Mức độ</label>
            <select id="ex-level-sel">
              <option value="all">Tất cả mức độ</option>
              ${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Tính toán và chứng minh"].map((lv) => `<option value="${lv}" ${exFilterLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Danh sách lọc (${list.length} bài)</label>
            <select id="ex-jump-sel">
              ${list.map((item, idx) => {
                const h = state.exerciseHistory[item.id];
                const mark = h ? (h.lastCorrect ? "✅" : "❌") : "○";
                return `<option value="${idx}" ${idx === activeExerciseIdx ? "selected" : ""}>${mark} Câu ${idx + 1}: ${item.type} (${item.level})</option>`;
              }).join("")}
            </select>
          </div>
        </div>
      </div>

      ${ex ? renderExerciseCardHtml(ex, activeExerciseIdx, list.length) : `<div class="card"><p>Không có bài tập nào khớp bộ lọc hiện tại. Hãy đổi bộ lọc hoặc tắt chế độ cá nhân hóa!</p></div>`}
    `;

    mainEl.querySelector("#ex-topic-sel").onchange = (e) => { exFilterTopic = e.target.value; activeExerciseIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl); };
    mainEl.querySelector("#ex-level-sel").onchange = (e) => { exFilterLevel = e.target.value; activeExerciseIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl); };
    mainEl.querySelector("#ex-personal-btn").onclick = () => { exFilterMode = exFilterMode === "weak" ? "all" : "weak"; activeExerciseIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl); };
    const jumpSel = mainEl.querySelector("#ex-jump-sel");
    if (jumpSel) jumpSel.onchange = (e) => { activeExerciseIdx = Number(e.target.value); renderExercises(); window.Math8Utils.renderMath(mainEl); };

    if (ex) bindExerciseEvents(ex, list);
  }

  function renderExerciseCardHtml(ex, idx, total) {
    const hasOptions = Array.isArray(ex.options);
    return `
      <div class="card" id="active-ex-card">
        <div class="flex-between mb-1">
          <div class="form-row">
            <span class="badge badge-primary">${ex.chapter}</span>
            <span class="badge badge-warning">${ex.level}</span>
            <span class="badge">${ex.type}</span>
          </div>
          <span>Bài <strong>${idx + 1}</strong> / ${total}</span>
        </div>

        <h3 style="margin:0.6rem 0">${ex.question}</h3>

        ${hasOptions ? `
          <div class="option-list" id="ex-options">
            ${ex.options.map((op, i) => `
              <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
            `).join("")}
          </div>
        ` : `
          <div class="form-row mb-1">
            <input id="ex-text-input" class="input" style="max-width:320px" placeholder="Nhập đáp số của bạn..." />
            <button id="ex-submit-text" class="btn btn-primary">Kiểm tra</button>
          </div>
        `}

        <div id="ex-feedback"></div>

        <div class="flex-between mt-2">
          <div class="form-row">
            <button id="ex-hint-btn" class="btn btn-sm">💡 Gợi ý từng bước</button>
            <button id="ex-sol-btn" class="btn btn-sm">📖 Xem lời giải chi tiết</button>
            <button id="ex-similar-btn" class="btn btn-sm">🔁 Làm lại bài tương tự</button>
          </div>
          <div class="form-row">
            <button id="ex-prev-btn" class="btn btn-sm" ${idx === 0 ? "disabled" : ""}>← Trước</button>
            <button id="ex-next-btn" class="btn btn-sm btn-primary" ${idx >= total - 1 ? "disabled" : ""}>Tiếp →</button>
          </div>
        </div>
        <div id="ex-extra-area" class="mt-1"></div>
      </div>
    `;
  }

  function bindExerciseEvents(ex, list) {
    const fb = mainEl.querySelector("#ex-feedback");
    const extra = mainEl.querySelector("#ex-extra-area");
    let hintStep = 0;

    function onResult(isCorrect) {
      window.Math8State.recordExercise(ex, isCorrect);
      updateHeader();
      if (isCorrect) {
        fb.innerHTML = `<div class="callout callout-success">🎉 <strong>Chính xác!</strong> Tuyệt vời, bạn đã làm đúng bài này.</div>`;
      } else {
        fb.innerHTML = `
          <div class="callout callout-danger">
            <strong>❌ Chưa chính xác.</strong> Đừng lo! Hãy xem gợi ý từng bước bên dưới:<br/>
            <ol style="margin:0.4rem 0 0;padding-left:1.25rem">
              ${ex.hints.map((h) => `<li>${h}</li>`).join("")}
            </ol>
          </div>
        `;
      }
      window.Math8Utils.renderMath(fb);
    }

    if (Array.isArray(ex.options)) {
      const btns = mainEl.querySelectorAll("#ex-options .option-btn");
      btns.forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          btns.forEach((b) => b.classList.remove("correct", "wrong"));
          const ok = i === ex.answer;
          btn.classList.add(ok ? "correct" : "wrong");
          onResult(ok);
        };
      });
    } else {
      const submitBtn = mainEl.querySelector("#ex-submit-text");
      const inp = mainEl.querySelector("#ex-text-input");
      submitBtn.onclick = () => {
        const val = inp.value.trim().toLowerCase().replace(/\s+/g, "");
        const accepts = (ex.accepts || [ex.answerText]).map((s) => s.toLowerCase().replace(/\s+/g, ""));
        onResult(accepts.includes(val));
      };
    }

    mainEl.querySelector("#ex-hint-btn").onclick = () => {
      hintStep = Math.min(ex.hints.length, hintStep + 1);
      extra.innerHTML = `
        <div class="callout callout-warning">
          <strong>💡 Gợi ý (${hintStep}/${ex.hints.length}):</strong>
          <ol style="margin:0.3rem 0 0;padding-left:1.2rem">
            ${ex.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}
          </ol>
        </div>
      `;
      window.Math8Utils.renderMath(extra);
    };

    mainEl.querySelector("#ex-sol-btn").onclick = () => {
      extra.innerHTML = `<div class="callout callout-success"><strong>📖 Lời giải chi tiết:</strong><br/>${ex.solution}</div>`;
      window.Math8Utils.renderMath(extra);
    };

    mainEl.querySelector("#ex-similar-btn").onclick = () => {
      const simEx = generateSimilarExercise(ex);
      if (simEx) {
        const card = mainEl.querySelector("#active-ex-card");
        card.outerHTML = renderExerciseCardHtml(simEx, activeExerciseIdx, list.length);
        bindExerciseEvents(simEx, list);
        window.Math8Utils.renderMath(mainEl);
      } else {
        // Jump to another exercise in the same topic
        const sameTopicIdx = list.findIndex((item, i) => i !== activeExerciseIdx && item.topicKey === ex.topicKey);
        if (sameTopicIdx >= 0) {
          activeExerciseIdx = sameTopicIdx;
          renderExercises();
          window.Math8Utils.renderMath(mainEl);
        } else {
          window.Math8Utils.showToast("Bạn đang làm bài duy nhất trong bộ lọc này, hãy thử mở rộng bộ lọc!");
        }
      }
    };

    mainEl.querySelector("#ex-prev-btn").onclick = () => { if (activeExerciseIdx > 0) { activeExerciseIdx--; renderExercises(); window.Math8Utils.renderMath(mainEl); } };
    mainEl.querySelector("#ex-next-btn").onclick = () => { if (activeExerciseIdx < list.length - 1) { activeExerciseIdx++; renderExercises(); window.Math8Utils.renderMath(mainEl); } };
  }

  // ==================== 5. KIỂM TRA & ÔN THI HẾT MÔN ====================
  function renderExams(opts = {}) {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();

    if (opts.startExamId) {
      const found = [...content.exams.coreExams, ...state.savedExams].find((e) => e.id === opts.startExamId);
      if (found) startExamSession(found);
    }

    if (activeExamSession) {
      renderActiveExam();
      return;
    }

    mainEl.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.3rem">📝 Kiểm tra &amp; Ôn thi hết môn</h2>
        <p class="text-muted" style="margin:0">Chọn đề mẫu có sẵn (15 phút, 45 phút, Ôn chương, Ôn thi hết môn) hoặc tự tạo đề theo nhu cầu.</p>
      </div>

      <div class="grid grid-2 mb-2">
        ${content.exams.coreExams.map((ex) => `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge badge-primary">⏱️ ${ex.durationMin} phút</span>
              <span class="badge badge-warning">${ex.level}</span>
            </div>
            <h3 style="margin:0.25rem 0">${ex.title}</h3>
            <p class="text-muted" style="font-size:0.9rem">${ex.description}</p>
            <button class="btn btn-primary start-exam-btn" data-id="${ex.id}">🚀 Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">🛠️ Tạo đề kiểm tra tùy chỉnh / Ngẫu nhiên</h3>
        <div class="grid grid-3 mb-1">
          <div>
            <label>Chủ đề / Chương</label>
            <select id="ce-topic">
              <option value="all">Tổng hợp tất cả chủ đề</option>
              ${Object.entries(TOPIC_NAMES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Số câu hỏi</label>
            <select id="ce-count">
              <option value="5">5 câu</option>
              <option value="8" selected>8 câu</option>
              <option value="12">12 câu</option>
            </select>
          </div>
          <div>
            <label>Thời gian (phút)</label>
            <select id="ce-time">
              <option value="15">15 phút</option>
              <option value="30">30 phút</option>
              <option value="45" selected>45 phút</option>
              <option value="90">90 phút</option>
            </select>
          </div>
          <div>
            <label>Mức độ khó</label>
            <select id="ce-level">
              <option value="all">Hỗn hợp (Chuẩn)</option>
              <option value="easy">Dễ (Nhận biết &amp; Thông hiểu)</option>
              <option value="medium">Trung bình (Thông hiểu &amp; Vận dụng)</option>
              <option value="hard">Khó (Vận dụng &amp; Vận dụng cao)</option>
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;padding-top:1.4rem">
            <input type="checkbox" id="ce-proof" checked style="width:auto" />
            <label for="ce-proof">Có câu chứng minh / thực tế</label>
          </div>
        </div>
        <button id="ce-create-btn" class="btn btn-primary">🎲 Tạo đề &amp; Làm bài ngay</button>
      </div>

      ${state.savedExams.length ? `
        <div class="card mb-2">
          <h3 style="margin:0 0 0.5rem">💾 Đề đã lưu (${state.savedExams.length})</h3>
          <div class="form-row">
            ${state.savedExams.map((se) => `<button class="btn btn-sm start-saved-btn" data-id="${se.id}">📄 ${se.title}</button>`).join("")}
          </div>
        </div>
      ` : ""}
    `;

    mainEl.querySelectorAll(".start-exam-btn").forEach((b) => {
      b.onclick = () => {
        const found = content.exams.coreExams.find((e) => e.id === b.dataset.id);
        if (found) startExamSession(found);
      };
    });
    mainEl.querySelectorAll(".start-saved-btn").forEach((b) => {
      b.onclick = () => {
        const found = state.savedExams.find((e) => e.id === b.dataset.id);
        if (found) startExamSession(found);
      };
    });

    mainEl.querySelector("#ce-create-btn").onclick = () => {
      const topic = mainEl.querySelector("#ce-topic").value;
      const count = Number(mainEl.querySelector("#ce-count").value);
      const time = Number(mainEl.querySelector("#ce-time").value);
      const level = mainEl.querySelector("#ce-level").value;
      const includeProof = mainEl.querySelector("#ce-proof").checked;

      let pool = content.exercises.slice();
      if (topic !== "all") pool = pool.filter((e) => e.topicKey === topic);
      if (level === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (level === "medium") pool = pool.filter((e) => e.level === "Thông hiểu" || e.level === "Vận dụng");
      else if (level === "hard") pool = pool.filter((e) => e.level === "Vận dụng" || e.level === "Vận dụng cao" || e.level === "Tính toán và chứng minh");
      if (!includeProof) pool = pool.filter((e) => e.type !== "Chứng minh hình học" && e.type !== "Bài toán thực tế");

      if (pool.length === 0) pool = content.exercises.slice();
      window.StudySafety.shuffle(pool);
      const picked = pool.slice(0, Math.min(count, pool.length)).map((e, i) => ({
        id: "cust-" + i,
        type: Array.isArray(e.options) ? "mcq" : "fill",
        topicKey: e.topicKey,
        points: Math.round((10 / Math.min(count, pool.length)) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || [e.answerText],
        solution: e.solution
      }));

      const customExam = {
        id: "saved-" + Date.now(),
        title: `Đề tùy chỉnh (${topic === "all" ? "Tổng hợp" : TOPIC_NAMES[topic]}, ${picked.length} câu)`,
        mode: "custom",
        durationMin: time,
        level: level === "all" ? "Hỗn hợp" : level,
        questions: picked
      };
      startExamSession(customExam);
    };
  }

  function startExamSession(exam) {
    clearInterval(activeExamTimer);
    activeExamSession = {
      exam,
      answers: {},
      essayChecks: {},
      submitted: false,
      secondsLeft: exam.durationMin * 60
    };
    activeExamTimer = setInterval(() => {
      if (!activeExamSession || activeExamSession.submitted) {
        clearInterval(activeExamTimer);
        return;
      }
      activeExamSession.secondsLeft--;
      const tEl = document.getElementById("exam-timer-val");
      if (tEl) tEl.textContent = formatTime(activeExamSession.secondsLeft);
      if (activeExamSession.secondsLeft <= 0) {
        submitExamSession();
      }
    }, 1000);
    renderActiveExam();
    window.Math8Utils.renderMath(mainEl);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderActiveExam() {
    const { exam, answers, submitted, secondsLeft } = activeExamSession;
    mainEl.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">${exam.title}</h2>
            <small class="text-muted">Số câu: ${exam.questions.length} • Mức độ: ${exam.level}</small>
          </div>
          <div class="form-row">
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="exam-timer-val">${formatTime(secondsLeft)}</strong></span>
            <button id="exam-save-btn" class="btn btn-sm">💾 Lưu đề</button>
            <button id="exam-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card mb-2">
          <div class="flex-between mb-1">
            <strong>Câu ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge">${TOPIC_NAMES[q.topicKey] || q.topicKey}</span>
          </div>
          <p>${q.question}</p>
          ${q.type === "mcq" ? `
            <div class="option-list">
              ${q.options.map((op, i) => `
                <button class="option-btn exam-opt ${answers[q.id] === i ? "selected" : ""} ${submitted ? (i === q.answer ? "correct" : (answers[q.id] === i ? "wrong" : "")) : ""}" data-qid="${q.id}" data-i="${i}" ${submitted ? "disabled" : ""}>
                  <span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span>
                </button>
              `).join("")}
            </div>
          ` : q.type === "fill" ? `
            <input class="input exam-fill" data-qid="${q.id}" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp số..." ${submitted ? "disabled" : ""} />
          ` : `
            <textarea class="exam-essay" data-qid="${q.id}" placeholder="Trình bày lời giải tự luận / chứng minh của bạn..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ${q.rubric ? `<div class="callout mt-1"><strong>📋 Gợi ý tự chấm tự luận:</strong><ul style="margin:0.3rem 0 0;padding-left:1.2rem">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
          `}
          ${submitted ? `<div class="callout callout-success mt-1"><strong>Đáp án &amp; Lời giải:</strong> ${q.solution}</div>` : ""}
        </div>
      `).join("")}

      ${!submitted ? `
        <div class="card" style="text-align:center">
          <button id="exam-submit-btn" class="btn btn-primary btn-lg">📩 Nộp bài &amp; Chấm điểm</button>
        </div>
      ` : `<div id="exam-result-summary"></div>`}
    `;

    mainEl.querySelectorAll(".exam-opt").forEach((b) => {
      b.onclick = () => {
        activeExamSession.answers[b.dataset.qid] = Number(b.dataset.i);
        renderActiveExam();
        window.Math8Utils.renderMath(mainEl);
      };
    });
    mainEl.querySelectorAll(".exam-fill, .exam-essay").forEach((inp) => {
      inp.oninput = () => {
        activeExamSession.answers[inp.dataset.qid] = inp.value;
      };
    });
    mainEl.querySelector("#exam-save-btn").onclick = () => {
      window.Math8State.saveCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề thi vào danh sách cá nhân!");
    };
    mainEl.querySelector("#exam-exit-btn").onclick = () => {
      clearInterval(activeExamTimer);
      activeExamSession = null;
      renderExams();
      window.Math8Utils.renderMath(mainEl);
    };
    const subBtn = mainEl.querySelector("#exam-submit-btn");
    if (subBtn) subBtn.onclick = submitExamSession;

    if (submitted) renderExamSummary();
  }

  function submitExamSession() {
    clearInterval(activeExamTimer);
    activeExamSession.submitted = true;
    const { exam, answers } = activeExamSession;

    let score = 0, maxScore = 0;
    const topicBreakdown = {};

    exam.questions.forEach((q) => {
      maxScore += q.points;
      if (!topicBreakdown[q.topicKey]) topicBreakdown[q.topicKey] = { earned: 0, total: 0 };
      topicBreakdown[q.topicKey].total += q.points;

      let earned = 0;
      if (q.type === "mcq") {
        if (answers[q.id] === q.answer) earned = q.points;
      } else if (q.type === "fill") {
        const v = String(answers[q.id] || "").trim().toLowerCase().replace(/\s+/g, "");
        const accepts = (q.accepts || []).map((s) => s.toLowerCase().replace(/\s+/g, ""));
        if (accepts.includes(v)) earned = q.points;
      } else if (q.type === "essay") {
        // Give partial credit if student wrote a substantial solution
        const text = String(answers[q.id] || "").trim();
        if (text.length >= 25) earned = Math.round(q.points * 0.8 * 10) / 10;
      }
      score += earned;
      topicBreakdown[q.topicKey].earned += earned;
    });

    score = Math.round(score * 10) / 10;
    maxScore = Math.round(maxScore * 10) / 10;

    window.Math8State.recordExam({
      id: exam.id,
      title: exam.title,
      score,
      maxScore,
      topicBreakdown,
      date: new Date().toLocaleDateString("vi-VN")
    });

    activeExamSession.lastSummary = { score, maxScore, topicBreakdown };
    renderActiveExam();
    window.Math8Utils.renderMath(mainEl);
  }

  function renderExamSummary() {
    const sumEl = document.getElementById("exam-result-summary");
    if (!sumEl || !activeExamSession.lastSummary) return;
    const { score, maxScore, topicBreakdown } = activeExamSession.lastSummary;
    const weakTopics = Object.entries(topicBreakdown)
      .filter(([, v]) => v.total > 0 && v.earned / v.total < 0.7)
      .map(([k]) => TOPIC_NAMES[k] || k);

    sumEl.innerHTML = `
      <div class="card callout-success">
        <h2>📊 Kết quả bài làm: ${score} / ${maxScore} điểm (${Math.round((score / maxScore) * 100)}%)</h2>
        <h4>Phân tích theo chủ đề:</h4>
        <ul>
          ${Object.entries(topicBreakdown).map(([k, v]) => `
            <li><strong>${TOPIC_NAMES[k] || k}:</strong> ${Math.round(v.earned * 10) / 10} / ${v.total} điểm</li>
          `).join("")}
        </ul>
        <p><strong>🎯 Đề xuất lộ trình ôn tập riêng:</strong> ${weakTopics.length ? `Bạn nên ôn lại lý thuyết và làm thêm bài tập phần: <strong>${weakTopics.join(", ")}</strong>.` : "Tuyệt vời! Bạn đã nắm vững tất cả các chủ đề trong đề này. Hãy thử sức với phần Toán nâng cao!"}</p>
        <button id="exam-retake-btn" class="btn btn-primary">🔄 Làm lại đề này</button>
      </div>
    `;
    sumEl.querySelector("#exam-retake-btn").onclick = () => startExamSession(activeExamSession.exam);
  }

  // ==================== 6. TOÁN NÂNG CAO (5 CẤP ĐỘ, 8 CHUYÊN ĐỀ, 104 BÀI) ====================
  let advTopicFilter = "all";
  let advLevelFilter = "all";
  let advTab = "problems"; // problems | handbook | roadmaps

  function renderAdvanced() {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();
    const adv = content.advanced;

    // Daily Challenge deterministic by day of year
    const dayIdx = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % adv.problems.length;
    const dailyProb = adv.problems[dayIdx];

    let probs = adv.problems.slice();
    if (advTopicFilter !== "all") probs = probs.filter((p) => p.topicId === advTopicFilter);
    if (advLevelFilter !== "all") probs = probs.filter((p) => p.level === Number(advLevelFilter));

    mainEl.innerHTML = `
      <section class="hero-banner hero-hsg">
        <h2>💎 Toán Nâng Cao – Chinh phục Học Sinh Giỏi (5 Cấp độ)</h2>
        <p>Hệ thống ${adv.problems.length} bài toán chuyên sâu chia theo 8 chuyên đề &amp; 5 cấp độ từ Nền tảng đến Olympic Quốc gia – Quốc tế.</p>
        <div class="form-row">
          <button class="btn btn-sm ${advTab === "problems" ? "btn-warning" : ""}" id="adv-tab-prob">📚 Kho ${adv.problems.length} Bài toán</button>
          <button class="btn btn-sm ${advTab === "handbook" ? "btn-warning" : ""}" id="adv-tab-hb">📘 Sổ tay Công thức nâng cao</button>
          <button class="btn btn-sm ${advTab === "roadmaps" ? "btn-warning" : ""}" id="adv-tab-rm">🗓️ Lộ trình ôn thi 4/8/12 tuần</button>
        </div>
      </section>

      <!-- 5-level Readiness Bar -->
      <section class="grid grid-5 mb-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.75rem">
        ${adv.levels.map((lv) => {
          const lvProbs = adv.problems.filter((p) => p.level === lv.id);
          const done = lvProbs.filter((p) => state.hsgCompleted.includes(p.id)).length;
          const pct = lvProbs.length ? Math.round((done / lvProbs.length) * 100) : 0;
          const ready = done >= Math.min(lvProbs.length, 5);
          return `
            <div class="card card-hsg" style="padding:0.9rem">
              <div class="flex-between">
                <strong>${lv.badge} Cấp ${lv.id}</strong>
                <span class="badge ${ready ? "badge-success" : "badge-hsg"}">${done}/${lvProbs.length}</span>
              </div>
              <div style="font-size:0.82rem;font-weight:700;margin:0.25rem 0">${lv.name.split("–")[1] || lv.name}</div>
              <div class="progress-track mb-1"><div class="progress-fill hsg" style="width:${pct}%"></div></div>
              <small class="text-muted" style="font-size:0.76rem">${lv.target}</small>
            </div>
          `;
        }).join("")}
      </section>

      <!-- Daily Challenge -->
      <section class="card card-hsg mb-2">
        <div class="flex-between">
          <h3 style="margin:0">🌟 Thử thách mỗi ngày</h3>
          <span class="badge badge-hsg">Cấp ${dailyProb.level} • ${dailyProb.title}</span>
        </div>
        <p style="margin:0.5rem 0">${dailyProb.question}</p>
        <div class="form-row">
          <button class="btn btn-sm btn-hsg" id="daily-hint-btn">💡 Gợi ý</button>
          <button class="btn btn-sm" id="daily-sol-btn">📖 Lời giải</button>
        </div>
        <div id="daily-extra" class="mt-1"></div>
      </section>

      <div id="adv-body"></div>
    `;

    mainEl.querySelector("#daily-hint-btn").onclick = () => {
      const el = mainEl.querySelector("#daily-extra");
      el.innerHTML = `<div class="callout callout-warning">💡 <strong>Gợi ý:</strong> ${dailyProb.hint}</div>`;
      window.Math8Utils.renderMath(el);
    };
    mainEl.querySelector("#daily-sol-btn").onclick = () => {
      const el = mainEl.querySelector("#daily-extra");
      el.innerHTML = `<div class="callout callout-hsg"><strong>📖 Lời giải:</strong> ${dailyProb.solution}<br/><small><strong>🔧 Kỹ thuật:</strong> ${dailyProb.techniqueNote}</small></div>`;
      window.Math8Utils.renderMath(el);
    };

    mainEl.querySelector("#adv-tab-prob").onclick = () => { advTab = "problems"; renderAdvanced(); window.Math8Utils.renderMath(mainEl); };
    mainEl.querySelector("#adv-tab-hb").onclick = () => { advTab = "handbook"; renderAdvanced(); window.Math8Utils.renderMath(mainEl); };
    mainEl.querySelector("#adv-tab-rm").onclick = () => { advTab = "roadmaps"; renderAdvanced(); window.Math8Utils.renderMath(mainEl); };

    const body = mainEl.querySelector("#adv-body");
    if (advTab === "handbook") {
      body.innerHTML = `
        <div class="grid grid-2">
          ${adv.handbook.map((hb) => `
            <div class="card card-hsg">
              <h3 style="margin:0 0 0.5rem">📘 ${hb.title}</h3>
              <ul style="padding-left:1.2rem;margin:0">
                ${hb.items.map((it) => `<li style="margin-bottom:0.4rem">${it}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      `;
      return;
    }

    if (advTab === "roadmaps") {
      body.innerHTML = `
        <div class="grid grid-3">
          ${adv.roadmaps.map((rm) => `
            <div class="card card-hsg">
              <h3 style="margin:0 0 0.5rem">🗓️ ${rm.title}</h3>
              <ul style="padding-left:1.2rem;margin:0">
                ${rm.weeks.map((w) => `<li style="margin-bottom:0.45rem">${w}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      `;
      return;
    }

    // Problems list
    body.innerHTML = `
      <div class="card mb-2">
        <div class="grid grid-2">
          <div>
            <label style="font-weight:600;font-size:0.85rem">Chuyên đề (${adv.topics.length} chuyên đề)</label>
            <select id="adv-topic-sel">
              <option value="all">Tất cả chuyên đề (${adv.problems.length} bài)</option>
              ${adv.topics.map((t) => `<option value="${t.id}" ${advTopicFilter === t.id ? "selected" : ""}>${t.icon} ${t.name}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-weight:600;font-size:0.85rem">Cấp độ HSG</label>
            <select id="adv-level-sel">
              <option value="all">Tất cả 5 cấp độ</option>
              ${adv.levels.map((lv) => `<option value="${lv.id}" ${String(advLevelFilter) === String(lv.id) ? "selected" : ""}>${lv.badge} ${lv.name}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div class="grid">
        ${probs.map((p, idx) => {
          const done = state.hsgCompleted.includes(p.id);
          return `
            <div class="card card-hsg">
              <div class="flex-between mb-1">
                <div class="form-row">
                  <span class="badge badge-hsg">Cấp ${p.level}</span>
                  <strong>Bài ${idx + 1}: ${p.title}</strong>
                </div>
                <button class="btn btn-sm ${done ? "btn-success" : "btn-hsg"} adv-done-btn" data-id="${p.id}">
                  ${done ? "✅ Đã giải" : "☑️ Đánh dấu đã giải"}
                </button>
              </div>
              <p>${p.question}</p>
              <div class="form-row">
                <button class="btn btn-sm adv-hint-btn" data-id="${p.id}">💡 Gợi ý hướng làm</button>
                <button class="btn btn-sm adv-sol-btn" data-id="${p.id}">📖 Lời giải &amp; Kỹ thuật</button>
              </div>
              <div id="adv-ext-${p.id}" class="mt-1"></div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    body.querySelector("#adv-topic-sel").onchange = (e) => { advTopicFilter = e.target.value; renderAdvanced(); window.Math8Utils.renderMath(mainEl); };
    body.querySelector("#adv-level-sel").onchange = (e) => { advLevelFilter = e.target.value; renderAdvanced(); window.Math8Utils.renderMath(mainEl); };

    body.querySelectorAll(".adv-done-btn").forEach((b) => {
      b.onclick = () => {
        window.Math8State.toggleHsgProblem(b.dataset.id);
        renderAdvanced();
        window.Math8Utils.renderMath(mainEl);
      };
    });
    body.querySelectorAll(".adv-hint-btn").forEach((b) => {
      b.onclick = () => {
        const p = adv.problems.find((x) => x.id === b.dataset.id);
        const box = body.querySelector(`#adv-ext-${p.id}`);
        box.innerHTML = `<div class="callout callout-warning">💡 <strong>Gợi ý:</strong> ${p.hint}</div>`;
        window.Math8Utils.renderMath(box);
      };
    });
    body.querySelectorAll(".adv-sol-btn").forEach((b) => {
      b.onclick = () => {
        const p = adv.problems.find((x) => x.id === b.dataset.id);
        const box = body.querySelector(`#adv-ext-${p.id}`);
        box.innerHTML = `
          <div class="callout callout-hsg">
            <strong>📖 Lời giải chi tiết:</strong><br/>${p.solution}<br/><br/>
            <strong>🔧 Ghi chú kỹ thuật giải:</strong> ${p.techniqueNote}
          </div>
        `;
        window.Math8Utils.renderMath(box);
      };
    });
  }

  // ==================== 7. LUYỆN THI HSG (5 ĐỀ THEO CẤP) ====================
  function renderHsg() {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();

    if (activeHsgSession) {
      renderActiveHsgExam();
      return;
    }

    mainEl.innerHTML = `
      <section class="hero-banner hero-hsg">
        <h2>🏆 Phòng Luyện Thi Học Sinh Giỏi (Cấp 1 – Cấp 5)</h2>
        <p>Bộ đề chuẩn cấu trúc thi HSG trường, quận/huyện, tỉnh/thành phố và Olympic quốc tế, kèm ma trận điểm, ghi chú kỹ thuật và xếp hạng nội bộ.</p>
      </section>

      <div class="grid grid-2 mb-2">
        ${content.exams.hsgExams.map((hx) => `
          <div class="card card-hsg">
            <div class="flex-between mb-1">
              <span class="badge badge-hsg">Cấp ${hx.level} • ${hx.durationMin} phút</span>
              <span class="badge badge-warning">Thang ${hx.totalPoints} điểm</span>
            </div>
            <h3 style="margin:0.25rem 0">${hx.title}</h3>
            <p class="text-muted" style="font-size:0.86rem">Ma trận: ${hx.matrix}</p>
            <button class="btn btn-hsg start-hsg-btn" data-id="${hx.id}">⏱️ Thi thử tính giờ</button>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.5rem">🏅 Bảng xếp hạng nội bộ &amp; Lịch sử thi HSG</h3>
        ${state.hsgExamHistory.length === 0 ? `<p class="text-muted">Chưa có lượt thi HSG nào. Hãy chọn một đề bên trên để thử sức!</p>` : `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Đề thi</th><th>Cấp độ</th><th>Điểm</th><th>Xếp hạng</th><th>Ngày</th></tr></thead>
              <tbody>
                ${state.hsgExamHistory.map((h) => {
                  const pct = (h.score / h.totalPoints) * 100;
                  const rank = pct >= 85 ? "🥇 Giải Nhất" : pct >= 70 ? "🥈 Giải Nhì" : pct >= 55 ? "🥉 Giải Ba" : "🎖️ Khuyến khích";
                  return `<tr><td>${h.title}</td><td>Cấp ${h.level}</td><td><strong>${h.score}/${h.totalPoints}</strong></td><td>${rank}</td><td>${h.date}</td></tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    mainEl.querySelectorAll(".start-hsg-btn").forEach((b) => {
      b.onclick = () => {
        const hx = content.exams.hsgExams.find((x) => x.id === b.dataset.id);
        if (!hx) return;
        clearInterval(activeHsgTimer);
        activeHsgSession = {
          exam: hx,
          answers: {},
          selfScores: {},
          submitted: false,
          secondsLeft: hx.durationMin * 60
        };
        activeHsgTimer = setInterval(() => {
          if (!activeHsgSession || activeHsgSession.submitted) { clearInterval(activeHsgTimer); return; }
          activeHsgSession.secondsLeft--;
          const el = document.getElementById("hsg-timer-val");
          if (el) el.textContent = formatTime(activeHsgSession.secondsLeft);
          if (activeHsgSession.secondsLeft <= 0) {
            activeHsgSession.submitted = true;
            renderActiveHsgExam();
          }
        }, 1000);
        renderActiveHsgExam();
        window.Math8Utils.renderMath(mainEl);
      };
    });
  }

  function renderActiveHsgExam() {
    const { exam, answers, selfScores, submitted, secondsLeft } = activeHsgSession;
    mainEl.innerHTML = `
      <div class="card card-hsg mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">${exam.title}</h2>
            <small class="text-muted">Ma trận: ${exam.matrix}</small>
          </div>
          <div class="form-row">
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="hsg-timer-val">${formatTime(secondsLeft)}</strong></span>
            <button id="hsg-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card card-hsg mb-2">
          <div class="flex-between mb-1">
            <strong>Bài ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge badge-hsg">${q.topic}</span>
          </div>
          <p>${q.question}</p>
          <textarea class="hsg-ans" data-qid="${q.id}" placeholder="Nháp hoặc trình bày lời giải của bạn..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
          ${submitted ? `
            <div class="callout callout-hsg mt-1">
              <strong>📖 Lời giải chi tiết:</strong><br/>${q.solution}<br/><br/>
              <strong>🔧 Kỹ thuật giải:</strong> ${q.techniqueNote}
            </div>
            <div class="form-row mt-1">
              <label style="font-weight:700">Tự chấm điểm bài này (tối đa ${q.points}đ):</label>
              <input type="number" min="0" max="${q.points}" step="0.5" class="input hsg-self-score" data-qid="${q.id}" value="${selfScores[q.id] ?? 0}" style="width:110px" />
            </div>
          ` : ""}
        </div>
      `).join("")}

      <div class="card" style="text-align:center">
        ${!submitted ? `<button id="hsg-submit-btn" class="btn btn-hsg btn-lg">📩 Nộp bài &amp; Xem đáp án chấm điểm</button>` : `<button id="hsg-save-score-btn" class="btn btn-success btn-lg">🏅 Lưu điểm vào Bảng xếp hạng</button>`}
      </div>
    `;

    mainEl.querySelectorAll(".hsg-ans").forEach((ta) => {
      ta.oninput = () => { activeHsgSession.answers[ta.dataset.qid] = ta.value; };
    });
    mainEl.querySelector("#hsg-exit-btn").onclick = () => {
      clearInterval(activeHsgTimer);
      activeHsgSession = null;
      renderHsg();
    };

    const subBtn = mainEl.querySelector("#hsg-submit-btn");
    if (subBtn) {
      subBtn.onclick = () => {
        clearInterval(activeHsgTimer);
        activeHsgSession.submitted = true;
        /* Không tự cho điểm: học sinh đối chiếu lời giải mẫu rồi tự chấm từng bài (mặc định 0). */
        exam.questions.forEach((q) => { activeHsgSession.selfScores[q.id] = 0; });
        renderActiveHsgExam();
        window.Math8Utils.renderMath(mainEl);
      };
    }

    const saveScoreBtn = mainEl.querySelector("#hsg-save-score-btn");
    if (saveScoreBtn) {
      mainEl.querySelectorAll(".hsg-self-score").forEach((inp) => {
        inp.oninput = () => { activeHsgSession.selfScores[inp.dataset.qid] = Math.min(Number(inp.max), Math.max(0, Number(inp.value) || 0)); };
      });
      saveScoreBtn.onclick = () => {
        const total = Object.values(activeHsgSession.selfScores).reduce((a, b) => a + b, 0);
        window.Math8State.recordHsgExam({
          id: exam.id,
          title: exam.title,
          level: exam.level,
          score: Math.round(total * 10) / 10,
          totalPoints: exam.totalPoints,
          date: new Date().toLocaleDateString("vi-VN")
        });
        window.Math8Utils.showToast(`Đã lưu kết quả ${total}/${exam.totalPoints} điểm!`);
        activeHsgSession = null;
        renderHsg();
      };
    }
  }

  // ==================== 8. TIẾN ĐỘ ====================
  function renderProgress() {
    const content = window.Math8State.getContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getStats();

    // Compute topic accuracy
    const topicStats = {};
    content.exercises.forEach((ex) => {
      if (!topicStats[ex.topicKey]) topicStats[ex.topicKey] = { total: 0, doneCorrect: 0, attempts: 0 };
      topicStats[ex.topicKey].total += 1;
      const h = state.exerciseHistory[ex.id];
      if (h) {
        topicStats[ex.topicKey].attempts += h.attempts;
        if (h.lastCorrect) topicStats[ex.topicKey].doneCorrect += 1;
      }
    });

    const badges = [
      { icon: "🌱", name: "Khởi động", ok: stats.doneLessons >= 1 },
      { icon: "📖", name: "Chăm chỉ (5 bài)", ok: stats.doneLessons >= 5 },
      { icon: "✍️", name: "Thực hành (15 bài tập)", ok: stats.correctEx >= 15 },
      { icon: "🔥", name: "Giữ nhịp (3 ngày)", ok: stats.streak >= 3 },
      { icon: "💎", name: "Chinh phục HSG (10 bài)", ok: stats.hsgDone >= 10 }
    ];

    mainEl.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.5rem">📊 Báo cáo Tiến độ &amp; Năng lực Học tập</h2>
        <div class="form-row">
          ${badges.map((b) => `<span class="badge ${b.ok ? "badge-success" : ""}" style="opacity:${b.ok ? 1 : 0.45};padding:0.45rem 0.75rem">${b.icon} ${b.name} ${b.ok ? "✓" : ""}</span>`).join("")}
        </div>
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">📈 Mức độ thành thạo theo từng chuyên đề</h3>
        <div class="grid grid-2">
          ${Object.entries(topicStats).map(([k, v]) => {
            const pct = v.total ? Math.round((v.doneCorrect / v.total) * 100) : 0;
            return `
              <div>
                <div class="flex-between"><strong>${TOPIC_NAMES[k] || k}</strong><span>${v.doneCorrect}/${v.total} (${pct}%)</span></div>
                <div class="progress-track mt-1"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.5rem">📝 Lịch sử các bài kiểm tra gần đây</h3>
        ${state.examHistory.length === 0 ? `<p class="text-muted">Chưa có bài kiểm tra nào được nộp.</p>` : `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tên đề</th><th>Điểm</th><th>Ngày</th></tr></thead>
              <tbody>
                ${state.examHistory.map((e) => `<tr><td>${e.title}</td><td><strong>${e.score} / ${e.maxScore}</strong></td><td>${e.date}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  // ==================== 9. CÀI ĐẶT & CẤU HÌNH NỘI DUNG ====================
  function renderSettings() {
    const state = window.Math8State.get();
    const content = window.Math8State.getContent();

    mainEl.innerHTML = `
      <div class="grid grid-2 mb-2">
        <div class="card">
          <h3 style="margin:0 0 0.75rem">🎨 Giao diện &amp; Hiển thị</h3>
          <div class="mb-2">
            <label style="font-weight:600">Chế độ màu:</label>
            <div class="form-row mt-1">
              <button id="set-light" class="btn btn-sm ${state.settings.theme === "light" ? "btn-primary" : ""}">☀️ Sáng (Light)</button>
              <button id="set-dark" class="btn btn-sm ${state.settings.theme === "dark" ? "btn-primary" : ""}">🌙 Tối (Dark)</button>
            </div>
          </div>
          <div>
            <label style="font-weight:600">Cỡ chữ:</label>
            <div class="form-row mt-1">
              ${[["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"], ["xl", "Rất lớn"]].map(([k, lb]) => `
                <button class="btn btn-sm set-font-btn ${state.settings.fontSize === k ? "btn-primary" : ""}" data-font="${k}">${lb}</button>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 0.75rem">💾 Sao lưu &amp; Khôi phục dữ liệu (JSON)</h3>
          <p class="text-muted" style="font-size:0.88rem">Xuất toàn bộ tiến độ, điểm số, cấu hình nội dung ra file JSON hoặc nhập lại để không mất dữ liệu.</p>
          <div class="form-row mb-1">
            <button id="export-json-btn" class="btn btn-primary btn-sm">⬇️ Xuất dữ liệu JSON</button>
            <label class="btn btn-sm" style="cursor:pointer">⬆️ Nhập file JSON<input id="import-json-file" type="file" accept=".json" hidden /></label>
          </div>
          <button id="reset-all-btn" class="btn btn-danger btn-sm">🗑️ Xóa toàn bộ tiến độ</button>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0">⚙️ Cấu hình nội dung chương trình (JSON)</h3>
            <small class="text-muted">Cho phép giáo viên/phụ huynh cập nhật hoặc thay thế chương, bài học, mục tiêu và đề thi mà không cần sửa mã nguồn.</small>
          </div>
          <button id="cfg-reset-default" class="btn btn-sm">↩️ Khôi phục nội dung mặc định</button>
        </div>
        <label style="font-weight:600">Chỉnh sửa dữ liệu Chương &amp; Bài học (curriculum JSON):</label>
        <textarea id="cfg-curriculum-json" class="mono" style="min-height:240px;font-size:0.82rem;margin-top:0.4rem">${window.Math8Utils.escapeHtml(JSON.stringify(content.curriculum, null, 2))}</textarea>
        <div class="form-row mt-1">
          <button id="cfg-save-btn" class="btn btn-primary">💾 Lưu cấu hình nội dung</button>
        </div>
      </div>
    `;

    mainEl.querySelector("#set-light").onclick = () => { window.Math8State.setTheme("light"); renderSettings(); };
    mainEl.querySelector("#set-dark").onclick = () => { window.Math8State.setTheme("dark"); renderSettings(); };
    mainEl.querySelectorAll(".set-font-btn").forEach((b) => {
      b.onclick = () => { window.Math8State.setFontSize(b.dataset.font); renderSettings(); };
    });

    mainEl.querySelector("#export-json-btn").onclick = () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "toan8-tien-do.json";
      a.click();
    };

    mainEl.querySelector("#import-json-file").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.Math8State.importJSON(reader.result);
          window.Math8Utils.showToast("Đã nhập dữ liệu học tập thành công!");
          navigate("home");
        } catch (err) {
          window.Math8Utils.showToast("File JSON không hợp lệ: " + err.message);
        }
      };
      reader.readAsText(file);
    };

    mainEl.querySelector("#reset-all-btn").onclick = () => {
      if (confirm("Bạn chắc chắn muốn xóa toàn bộ tiến độ học tập?")) {
        window.Math8State.resetAll();
        window.Math8Utils.showToast("Đã đặt lại toàn bộ dữ liệu.");
        navigate("home");
      }
    };

    mainEl.querySelector("#cfg-save-btn").onclick = () => {
      try {
        const parsed = JSON.parse(mainEl.querySelector("#cfg-curriculum-json").value);
        if (!Array.isArray(parsed)) throw new Error("Dữ liệu phải là mảng các chương.");
        window.Math8State.setCustomContent({ curriculum: parsed });
        window.Math8Utils.showToast("Đã lưu cấu hình chương trình mới!");
      } catch (err) {
        window.Math8Utils.showToast("Lỗi JSON: " + err.message);
      }
    };

    mainEl.querySelector("#cfg-reset-default").onclick = () => {
      window.Math8State.setCustomContent(null);
      window.Math8Utils.showToast("Đã khôi phục nội dung mặc định.");
      renderSettings();
    };
  }

  // ==================== INIT ====================
  function init() {
    const st = window.Math8State.get();
    window.Math8State.touchStreak();
    document.documentElement.setAttribute("data-theme", st.settings.theme || "light");
    document.documentElement.setAttribute("data-font", st.settings.fontSize || "md");

    document.querySelectorAll(".subject-btn").forEach((btn) => {
      btn.onclick = () => switchSubject(btn.dataset.subject);
    });

    const sbToggle = document.getElementById("subject-sidebar-toggle");
    if (sbToggle) {
      sbToggle.onclick = () => {
        document.getElementById("subject-sidebar").classList.toggle("open");
      };
    }

    document.getElementById("mobile-menu-btn").onclick = () => {
      document.getElementById("main-nav").classList.toggle("open");
    };

    document.getElementById("theme-toggle-btn").onclick = () => {
      const cur = window.Math8State.get().settings.theme;
      const next = cur === "dark" ? "light" : "dark";
      window.Math8State.setTheme(next);
      document.getElementById("theme-toggle-btn").textContent = next === "dark" ? "☀️" : "🌙";
    };

    const fontOrder = ["sm", "md", "lg", "xl"];
    document.getElementById("font-size-btn").onclick = () => {
      const cur = window.Math8State.get().settings.fontSize;
      const next = fontOrder[(fontOrder.indexOf(cur) + 1) % fontOrder.length];
      window.Math8State.setFontSize(next);
      window.Math8Utils.showToast(`Cỡ chữ: ${next.toUpperCase()}`);
    };

    window.Math8Assistant.init();
    switchSubject(st.activeSubject || "toan");
  }

  window.StudyApp = { navigate, switchSubject };
  window.addEventListener("DOMContentLoaded", init);
})();
