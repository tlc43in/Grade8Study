(function () {
  const TIN_TOPICS = {
    "may-tinh": "Máy tính & Phần mềm",
    "mang": "Mạng & Internet",
    "ung-dung": "Ứng dụng Tin học",
    "lap-trinh": "Thuật toán & Lập trình",
    "an-toan": "An toàn thông tin & Đạo đức số"
  };

  let selectedTinLessonId = null;
  let selectedTinSimId = "tsim-hardware";
  let texTopic = "all";
  let texLevel = "all";
  let texMode = "all";
  let texIdx = 0;
  let activeTinExam = null;
  let activeTinTimer = null;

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
    if (opts.lessonId) selectedTinLessonId = opts.lessonId;
    if (opts.simId) selectedTinSimId = opts.simId;

    if (route === "tin-home") renderHome();
    else if (route === "tin-lessons") renderLessons();
    else if (route === "tin-simulations") renderSimulations();
    else if (route === "tin-coding") renderCodingHub();
    else if (route === "tin-practice") renderPracticeHub();
    else if (route === "tin-exercises") renderExercises();
    else if (route === "tin-exams") renderExams(opts);
    else if (route === "tin-progress") renderProgress();
    else if (route === "tin-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ TIN HỌC 8
  function renderHome() {
    const tc = window.Math8State.getTinContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getTinStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = tc.curriculum[0]?.lessons[0];
    outer: for (const ch of tc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.tinCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    const el = mainEl();
    el.innerHTML = `
      <section class="hero-banner hero-tin">
        <h2>💻 Tin Học Lớp 8 – Học Tốt &amp; Thực Hành</h2>
        <p>Lộ trình toàn diện: Kiến thức nền → Mô phỏng phần cứng, mạng &amp; thuật toán → Lập trình khối → Thực hành Bảng tính &amp; Soạn thảo → Ôn thi hết môn.</p>
        <div class="form-row">
          <button class="btn btn-lg" id="tq-continue" style="background:#fff;color:#0e7490">▶️ Học tiếp: ${nextLesson ? nextLesson.title.split(":")[0] : "Bài 1"}</button>
          <button class="btn" id="tq-algo" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⚙️ Luyện thuật toán</button>
          <button class="btn" id="tq-typing" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⌨️ Thực hành gõ phím</button>
          <button class="btn" id="tq-15p" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⏱️ Kiểm tra 15 phút</button>
          <button class="btn" id="tq-final" style="background:#f59e0b;color:#111827;border-color:#f59e0b">🎓 Ôn thi hết môn</button>
        </div>
      </section>

      <section class="grid grid-4 mb-2">
        <div class="card stat-card">
          <span class="stat-label">📖 Bài đã học</span>
          <span class="stat-value" style="color:#0891b2">${stats.doneLessons} / ${stats.totalLessons}</span>
          <div class="progress-track"><div class="progress-fill tin" style="width:${pct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">⭐ Điểm trung bình</span>
          <span class="stat-value" style="color:#0891b2">${stats.avgScore} / 10</span>
          <span class="text-muted" style="font-size:0.82rem">Từ bài tập &amp; kiểm tra Tin</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">🔥 Chuỗi ngày học</span>
          <span class="stat-value" style="color:#d97706">${stats.streak} ngày</span>
          <span class="text-muted" style="font-size:0.82rem">Rèn kỹ năng số mỗi ngày!</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">✍️ Bài tập còn lại</span>
          <span class="stat-value" style="color:#0891b2">${stats.remainingEx} / ${stats.totalEx}</span>
          <span class="text-muted" style="font-size:0.82rem">Đã hoàn thành: ${stats.correctEx} câu</span>
        </div>
      </section>

      <section class="card">
        <div class="flex-between mb-1">
          <h3 style="margin:0">🗺️ Lộ trình học Tin học 8 theo tuần &amp; theo chương</h3>
          <span class="badge badge-tin">${pct}% hoàn thành</span>
        </div>
        <div class="grid grid-2">
          ${tc.curriculum.map((ch) => {
            const done = ch.lessons.filter((l) => state.tinCompletedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const chPct = total ? Math.round((done / total) * 100) : 0;
            return `
              <div class="card" style="padding:1rem;background:var(--surface-2)">
                <div class="flex-between mb-1">
                  <span class="badge badge-tin">${ch.week}</span>
                  <span class="badge ${done === total ? "badge-success" : ""}">${done}/${total} bài</span>
                </div>
                <h4 style="margin:0.25rem 0">${ch.title}</h4>
                <p class="text-muted" style="font-size:0.85rem;margin:0 0 0.75rem">${ch.description}</p>
                <div class="progress-track mb-1"><div class="progress-fill tin" style="width:${chPct}%"></div></div>
                <button class="btn btn-sm btn-tin tin-open-ch" data-lesson="${ch.lessons[0]?.id || ""}">Vào học →</button>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;

    el.querySelector("#tq-continue").onclick = () => window.StudyApp.navigate("tin-lessons", { lessonId: nextLesson?.id });
    el.querySelector("#tq-algo").onclick = () => window.StudyApp.navigate("tin-coding");
    el.querySelector("#tq-typing").onclick = () => window.StudyApp.navigate("tin-simulations", { simId: "tsim-typing" });
    el.querySelector("#tq-15p").onclick = () => window.StudyApp.navigate("tin-exams", { startExamId: "tin-15p" });
    el.querySelector("#tq-final").onclick = () => window.StudyApp.navigate("tin-exams", { startExamId: "tin-final" });
    el.querySelectorAll(".tin-open-ch").forEach((b) => {
      b.onclick = () => window.StudyApp.navigate("tin-lessons", { lessonId: b.dataset.lesson });
    });
  }

  // 2. BÀI HỌC TRỰC QUAN
  function renderLessons() {
    const tc = window.Math8State.getTinContent();
    const state = window.Math8State.get();
    const allLessons = tc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedTinLessonId || !allLessons.some((l) => l.id === selectedTinLessonId)) {
      selectedTinLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedTinLessonId);
    const isDone = state.tinCompletedLessons.includes(lesson.id);

    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">📖 Mục lục Bài học Tin 8</h3>
          ${tc.curriculum.map((ch) => `
            <div style="margin-bottom:0.5rem">
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:0.4rem 0">${ch.title}</div>
              ${ch.lessons.map((ls) => {
                const done = state.tinCompletedLessons.includes(ls.id);
                return `
                  <button class="list-item-btn ${ls.id === lesson.id ? "active" : ""}" data-tlesson="${ls.id}">
                    <div class="flex-between">
                      <span style="font-weight:600;font-size:0.88rem">${ls.title}</span>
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
              <span class="badge badge-tin">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0">${lesson.title}</h2>
            </div>
            <div class="form-row">
              <button id="ttts-btn" class="btn btn-sm">🔊 Đọc bài</button>
              <button id="ttoggle-done" class="btn btn-sm ${isDone ? "btn-success" : "btn-tin"}">
                ${isDone ? "✅ Đã hoàn thành" : "☑️ Đánh dấu hoàn thành"}
              </button>
            </div>
          </div>

          <div class="callout">
            <strong>🎯 Mục tiêu bài học:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.25rem">${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
          </div>

          <h3>1. Kiến thức trọng tâm</h3>
          <ul>${lesson.coreKnowledge.map((k) => `<li>${k}</li>`).join("")}</ul>

          <h3>2. Sơ đồ minh họa trực quan</h3>
          <div class="svg-diagram-box">${lesson.svgDiagram}</div>

          <h3 class="mt-2">3. Ví dụ thực tế &amp; Thao tác mẫu từng bước</h3>
          <div class="callout callout-success">
            <ul style="margin:0;padding-left:1.25rem">${lesson.realLifeSteps.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>

          <h3>4. Lưu ý An toàn thông tin &amp; Quy tắc sử dụng</h3>
          <div class="callout callout-danger">🛡️ ${lesson.safetyNote}</div>

          <div class="form-row mt-2">
            <button id="tbtn-simple" class="btn btn-sm">💡 Giải thích đơn giản hơn</button>
            <button id="tbtn-adv" class="btn btn-sm btn-tin">🔍 Phân tích nâng cao</button>
          </div>
          <div id="textra-box" class="mt-1"></div>

          <div class="card mt-2" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">⚡ Kiểm tra nhanh sau bài học</h4>
            <p style="margin:0 0 0.5rem">${lesson.quickCheck.question}</p>
            <div class="option-list" id="tqc-options">
              ${lesson.quickCheck.options.map((op, i) => `
                <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
              `).join("")}
            </div>
            <div id="tqc-fb"></div>
          </div>
        </article>
      </div>
    `;

    el.querySelectorAll("[data-tlesson]").forEach((b) => {
      b.onclick = () => { selectedTinLessonId = b.dataset.tlesson; renderLessons(); window.Math8Utils.renderMath(el); };
    });
    el.querySelector("#ttoggle-done").onclick = () => {
      window.Math8State.toggleTinLessonComplete(lesson.id);
      renderLessons();
      window.Math8Utils.renderMath(el);
    };
    el.querySelector("#ttts-btn").onclick = () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.join(". ")}. Lưu ý an toàn: ${lesson.safetyNote}`;
      window.Math8Utils.speakVietnamese(text);
    };

    const extraBox = el.querySelector("#textra-box");
    el.querySelector("#tbtn-simple").onclick = () => {
      extraBox.innerHTML = `<div class="callout"><strong>💡 Giải thích đơn giản hơn:</strong><br/>${lesson.simpleExplain}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };
    el.querySelector("#tbtn-adv").onclick = () => {
      extraBox.innerHTML = `<div class="callout callout-success"><strong>🔍 Phân tích chuyên sâu:</strong><br/>${lesson.advancedAnalysis}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };

    const qcBtns = el.querySelectorAll("#tqc-options .option-btn");
    const qcFb = el.querySelector("#tqc-fb");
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
      };
    });
  }

  // 3. MÔ PHỎNG TRỰC QUAN
  function renderSimulations() {
    const sims = window.Tin8Sims.list;
    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">🧭 Mô phỏng Tin học (${sims.length})</h3>
          ${sims.map((s) => `
            <button class="list-item-btn ${s.id === selectedTinSimId ? "active" : ""}" data-tsim="${s.id}">
              <strong>${s.icon} ${s.title}</strong>
            </button>
          `).join("")}
        </aside>
        <section id="tsim-container"></section>
      </div>
    `;
    window.Tin8Sims.renderSimulation(el.querySelector("#tsim-container"), selectedTinSimId, "guided");
    el.querySelectorAll("[data-tsim]").forEach((b) => {
      b.onclick = () => { selectedTinSimId = b.dataset.tsim; renderSimulations(); };
    });
  }

  // 4. LẬP TRÌNH & THUẬT TOÁN HUB
  function renderCodingHub() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🧱 Khu vực Lập trình Khối &amp; Thuật toán</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Ghép khối lệnh trực quan và quan sát từng bước thuật toán Sắp xếp / Tìm kiếm.</p>
          </div>
          <div class="form-row">
            <button id="tc-blk-btn" class="btn btn-sm btn-tin">🧱 Lập trình khối lệnh</button>
            <button id="tc-alg-btn" class="btn btn-sm">⚙️ Mô phỏng thuật toán</button>
          </div>
        </div>
      </div>
      <div id="tc-mount"></div>
    `;
    const mount = el.querySelector("#tc-mount");
    window.Tin8Sims.renderSimulation(mount, "tsim-blocks", "guided");
    el.querySelector("#tc-blk-btn").onclick = () => window.Tin8Sims.renderSimulation(mount, "tsim-blocks", "guided");
    el.querySelector("#tc-alg-btn").onclick = () => window.Tin8Sims.renderSimulation(mount, "tsim-algorithm", "guided");
  }

  // 5. THỰC HÀNH ỨNG DỤNG HUB
  function renderPracticeHub() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🖥️ Phòng Thực hành Ứng dụng Tin học</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Thực hành ngay trên trình duyệt: Bảng tính, Soạn thảo văn bản và Luyện gõ phím.</p>
          </div>
          <div class="form-row">
            <button id="tp-ss-btn" class="btn btn-sm btn-tin">📊 Bảng tính</button>
            <button id="tp-ed-btn" class="btn btn-sm">📝 Soạn thảo</button>
            <button id="tp-ty-btn" class="btn btn-sm">⌨️ Gõ phím</button>
          </div>
        </div>
      </div>
      <div id="tp-mount"></div>
    `;
    const mount = el.querySelector("#tp-mount");
    window.Tin8Sims.renderSimulation(mount, "tsim-spreadsheet", "guided");
    el.querySelector("#tp-ss-btn").onclick = () => window.Tin8Sims.renderSimulation(mount, "tsim-spreadsheet", "guided");
    el.querySelector("#tp-ed-btn").onclick = () => window.Tin8Sims.renderSimulation(mount, "tsim-editor", "guided");
    el.querySelector("#tp-ty-btn").onclick = () => window.Tin8Sims.renderSimulation(mount, "tsim-typing", "guided");
  }

  // 6. NGÂN HÀNG BÀI TẬP (54 BÀI)
  function renderExercises() {
    const tc = window.Math8State.getTinContent();
    const state = window.Math8State.get();
    let list = tc.exercises.slice();

    if (texTopic !== "all") list = list.filter((e) => e.topicKey === texTopic);
    if (texLevel !== "all") list = list.filter((e) => e.level === texLevel);
    if (texMode === "weak") {
      list = list.filter((e) => {
        const h = state.tinExerciseHistory[e.id];
        return !h || !h.lastCorrect;
      });
    }

    if (texIdx >= list.length) texIdx = 0;
    const ex = list[texIdx];

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <h2 style="margin:0">✍️ Ngân hàng Bài tập Tin học 8 (${tc.exercises.length} bài)</h2>
          <button id="tex-personal" class="btn btn-sm ${texMode === "weak" ? "btn-warning" : ""}">🎯 Luyện tập cá nhân hóa (Câu hay sai / chưa làm)</button>
        </div>
        <div class="grid grid-3">
          <div>
            <label style="font-size:0.85rem;font-weight:600">Chủ đề</label>
            <select id="tex-topic">
              <option value="all">Tất cả chủ đề</option>
              ${Object.entries(TIN_TOPICS).map(([k, v]) => `<option value="${k}" ${texTopic === k ? "selected" : ""}>${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Mức độ</label>
            <select id="tex-level">
              <option value="all">Tất cả mức độ</option>
              ${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Thực hành và giải quyết vấn đề"].map((lv) => `<option value="${lv}" ${texLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Danh sách lọc (${list.length} bài)</label>
            <select id="tex-jump">
              ${list.map((item, idx) => {
                const h = state.tinExerciseHistory[item.id];
                const mark = h ? (h.lastCorrect ? "✅" : "❌") : "○";
                return `<option value="${idx}" ${idx === texIdx ? "selected" : ""}>${mark} Câu ${idx + 1}: ${item.type} (${item.level})</option>`;
              }).join("")}
            </select>
          </div>
        </div>
      </div>

      ${ex ? renderTexCard(ex, texIdx, list.length) : `<div class="card"><p>Không có bài tập nào khớp bộ lọc hiện tại.</p></div>`}
    `;

    el.querySelector("#tex-topic").onchange = (e) => { texTopic = e.target.value; texIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    el.querySelector("#tex-level").onchange = (e) => { texLevel = e.target.value; texIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    el.querySelector("#tex-personal").onclick = () => { texMode = texMode === "weak" ? "all" : "weak"; texIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    const jSel = el.querySelector("#tex-jump");
    if (jSel) jSel.onchange = (e) => { texIdx = Number(e.target.value); renderExercises(); window.Math8Utils.renderMath(el); };

    if (ex) bindTexEvents(ex, list);
  }

  function renderTexCard(ex, idx, total) {
    const hasOptions = Array.isArray(ex.options);
    return `
      <div class="card" id="active-tex-card">
        <div class="flex-between mb-1">
          <div class="form-row">
            <span class="badge badge-tin">${ex.chapter}</span>
            <span class="badge badge-warning">${ex.level}</span>
            <span class="badge">${ex.type}</span>
          </div>
          <span>Bài <strong>${idx + 1}</strong> / ${total}</span>
        </div>
        <h3 style="margin:0.6rem 0">${ex.question}</h3>
        ${hasOptions ? `
          <div class="option-list" id="tex-options">
            ${ex.options.map((op, i) => `
              <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
            `).join("")}
          </div>
        ` : `
          <div class="form-row mb-1">
            <input id="tex-text-input" class="input" style="max-width:340px" placeholder="Nhập đáp số hoặc câu trả lời..." />
            <button id="tex-submit-text" class="btn btn-tin">Kiểm tra</button>
          </div>
        `}
        <div id="tex-feedback" class="mt-1"></div>
        <div class="flex-between mt-2">
          <div class="form-row">
            <button id="tex-hint-btn" class="btn btn-sm">💡 Gợi ý từng bước</button>
            <button id="tex-sol-btn" class="btn btn-sm">📖 Xem lời giải chi tiết</button>
            <button id="tex-sim-btn" class="btn btn-sm">🔁 Làm lại bài tương tự</button>
          </div>
          <div class="form-row">
            <button id="tex-prev-btn" class="btn btn-sm" ${idx === 0 ? "disabled" : ""}>← Trước</button>
            <button id="tex-next-btn" class="btn btn-sm btn-tin" ${idx >= total - 1 ? "disabled" : ""}>Tiếp →</button>
          </div>
        </div>
        <div id="tex-extra" class="mt-1"></div>
      </div>
    `;
  }

  function bindTexEvents(ex, list) {
    const el = mainEl();
    const fb = el.querySelector("#tex-feedback");
    const extra = el.querySelector("#tex-extra");
    let hintStep = 0;

    function onResult(isCorrect) {
      window.Math8State.recordTinExercise(ex, isCorrect);
      if (isCorrect) {
        fb.innerHTML = `<div class="callout callout-success">🎉 <strong>Chính xác!</strong> Bạn đã làm đúng bài tập này.</div>`;
      } else {
        fb.innerHTML = `
          <div class="callout callout-danger">
            <strong>❌ Chưa chính xác.</strong> Hãy xem gợi ý 5 bước bên dưới:<br/>
            <ol style="margin:0.4rem 0 0;padding-left:1.25rem">${ex.hints.map((h) => `<li>${h}</li>`).join("")}</ol>
          </div>
        `;
      }
      window.Math8Utils.renderMath(fb);
    }

    if (Array.isArray(ex.options)) {
      const btns = el.querySelectorAll("#tex-options .option-btn");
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
      el.querySelector("#tex-submit-text").onclick = () => {
        const val = el.querySelector("#tex-text-input").value.trim().toLowerCase();
        const accepts = (ex.accepts || [ex.answerText]).map((s) => s.toLowerCase());
        onResult(accepts.includes(val));
      };
    }

    el.querySelector("#tex-hint-btn").onclick = () => {
      hintStep = Math.min(ex.hints.length, hintStep + 1);
      extra.innerHTML = `
        <div class="callout callout-warning">
          <strong>💡 Gợi ý (${hintStep}/${ex.hints.length}):</strong>
          <ol style="margin:0.3rem 0 0;padding-left:1.2rem">${ex.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol>
        </div>
      `;
    };
    el.querySelector("#tex-sol-btn").onclick = () => {
      extra.innerHTML = `<div class="callout callout-success"><strong>📖 Lời giải chi tiết:</strong><br/>${ex.solution}</div>`;
      window.Math8Utils.renderMath(extra);
    };
    el.querySelector("#tex-sim-btn").onclick = () => {
      const altIdx = list.findIndex((item, i) => i !== texIdx && item.topicKey === ex.topicKey);
      if (altIdx >= 0) {
        texIdx = altIdx;
        renderExercises();
        window.Math8Utils.renderMath(el);
      } else {
        window.Math8Utils.showToast("Hãy mở rộng bộ lọc để làm thêm bài tương tự!");
      }
    };
    el.querySelector("#tex-prev-btn").onclick = () => { if (texIdx > 0) { texIdx--; renderExercises(); window.Math8Utils.renderMath(el); } };
    el.querySelector("#tex-next-btn").onclick = () => { if (texIdx < list.length - 1) { texIdx++; renderExercises(); window.Math8Utils.renderMath(el); } };
  }

  // 7. KIỂM TRA & ÔN THI HẾT MÔN TIN HỌC
  function renderExams(opts = {}) {
    const tc = window.Math8State.getTinContent();
    const state = window.Math8State.get();

    if (opts.startExamId) {
      const found = [...tc.exams.coreExams, ...state.tinSavedExams].find((e) => e.id === opts.startExamId);
      if (found) startTinExam(found);
    }
    if (activeTinExam) {
      renderActiveTinExam();
      return;
    }

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.3rem">📝 Kiểm tra &amp; Ôn thi hết môn Tin học 8</h2>
        <p class="text-muted" style="margin:0">Đề mẫu 15 phút, 45 phút, Ôn chương, Ôn thi hết môn và công cụ tạo đề ngẫu nhiên theo mức độ.</p>
      </div>

      <div class="grid grid-2 mb-2">
        ${tc.exams.coreExams.map((ex) => `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge badge-tin">⏱️ ${ex.durationMin} phút</span>
              <span class="badge badge-warning">${ex.level}</span>
            </div>
            <h3 style="margin:0.25rem 0">${ex.title}</h3>
            <p class="text-muted" style="font-size:0.9rem">${ex.description}</p>
            <button class="btn btn-tin start-tin-exam" data-id="${ex.id}">🚀 Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">🛠️ Tạo đề kiểm tra Tin học tùy chỉnh</h3>
        <div class="grid grid-3 mb-1">
          <div>
            <label>Chủ đề / Chương</label>
            <select id="tce-topic">
              <option value="all">Tổng hợp tất cả</option>
              ${Object.entries(TIN_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Số câu hỏi</label>
            <select id="tce-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </div>
          <div>
            <label>Thời gian (phút)</label>
            <select id="tce-time"><option value="15">15 phút</option><option value="45" selected>45 phút</option><option value="60">60 phút</option></select>
          </div>
          <div>
            <label>Mức độ khó</label>
            <select id="tce-level">
              <option value="all">Hỗn hợp</option>
              <option value="easy">Dễ (Nhận biết &amp; Thông hiểu)</option>
              <option value="medium">Trung bình (Thông hiểu &amp; Vận dụng)</option>
              <option value="hard">Khó (Vận dụng cao &amp; Thực hành)</option>
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;padding-top:1.4rem">
            <input type="checkbox" id="tce-prac" checked style="width:auto" />
            <label for="tce-prac">Có câu thực hành &amp; thuật toán</label>
          </div>
        </div>
        <button id="tce-create" class="btn btn-tin">🎲 Tạo đề &amp; Làm bài ngay</button>
      </div>

      ${state.tinSavedExams.length ? `
        <div class="card">
          <h3 style="margin:0 0 0.5rem">💾 Đề đã lưu (${state.tinSavedExams.length})</h3>
          <div class="form-row">${state.tinSavedExams.map((se) => `<button class="btn btn-sm start-tsaved" data-id="${se.id}">📄 ${se.title}</button>`).join("")}</div>
        </div>
      ` : ""}
    `;

    el.querySelectorAll(".start-tin-exam").forEach((b) => {
      b.onclick = () => {
        const found = tc.exams.coreExams.find((e) => e.id === b.dataset.id);
        if (found) startTinExam(found);
      };
    });
    el.querySelectorAll(".start-tsaved").forEach((b) => {
      b.onclick = () => {
        const found = state.tinSavedExams.find((e) => e.id === b.dataset.id);
        if (found) startTinExam(found);
      };
    });
    el.querySelector("#tce-create").onclick = () => {
      const topic = el.querySelector("#tce-topic").value;
      const count = Number(el.querySelector("#tce-count").value);
      const time = Number(el.querySelector("#tce-time").value);
      const level = el.querySelector("#tce-level").value;
      const incPrac = el.querySelector("#tce-prac").checked;

      let pool = tc.exercises.slice();
      if (topic !== "all") pool = pool.filter((e) => e.topicKey === topic);
      if (level === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (level === "medium") pool = pool.filter((e) => e.level === "Thông hiểu" || e.level === "Vận dụng");
      else if (level === "hard") pool = pool.filter((e) => e.level === "Vận dụng cao" || e.level === "Thực hành và giải quyết vấn đề");
      if (!incPrac) pool = pool.filter((e) => e.level !== "Thực hành và giải quyết vấn đề");

      if (pool.length === 0) pool = tc.exercises.slice();
      window.StudySafety.shuffle(pool);
      const picked = pool.slice(0, Math.min(count, pool.length)).map((e, i) => ({
        id: "tcust-" + i,
        type: Array.isArray(e.options) ? "mcq" : "fill",
        topicKey: e.topicKey,
        points: Math.round((10 / Math.min(count, pool.length)) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || [e.answerText],
        solution: e.solution
      }));
      startTinExam({
        id: "tsaved-" + Date.now(),
        title: `Đề Tin học tùy chỉnh (${topic === "all" ? "Tổng hợp" : TIN_TOPICS[topic]}, ${picked.length} câu)`,
        durationMin: time,
        level: level === "all" ? "Hỗn hợp" : level,
        questions: picked
      });
    };
  }

  function startTinExam(exam) {
    clearInterval(activeTinTimer);
    activeTinExam = { exam, answers: {}, submitted: false, secondsLeft: exam.durationMin * 60 };
    activeTinTimer = setInterval(() => {
      if (!activeTinExam || activeTinExam.submitted) { clearInterval(activeTinTimer); return; }
      activeTinExam.secondsLeft--;
      const tEl = document.getElementById("texam-timer");
      if (tEl) tEl.textContent = formatTime(activeTinExam.secondsLeft);
      if (activeTinExam.secondsLeft <= 0) submitTinExam();
    }, 1000);
    renderActiveTinExam();
    window.Math8Utils.renderMath(mainEl());
  }

  function renderActiveTinExam() {
    const { exam, answers, submitted, secondsLeft } = activeTinExam;
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div><h2 style="margin:0">${exam.title}</h2><small class="text-muted">Số câu: ${exam.questions.length} • Mức độ: ${exam.level}</small></div>
          <div class="form-row">
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="texam-timer">${formatTime(secondsLeft)}</strong></span>
            <button id="tex-save-btn" class="btn btn-sm">💾 Lưu đề</button>
            <button id="tex-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card mb-2">
          <div class="flex-between mb-1">
            <strong>Câu ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge badge-tin">${TIN_TOPICS[q.topicKey] || q.topicKey}</span>
          </div>
          <p>${q.question}</p>
          ${q.type === "mcq" ? `
            <div class="option-list">
              ${q.options.map((op, i) => `
                <button class="option-btn texam-opt ${answers[q.id] === i ? "selected" : ""} ${submitted ? (i === q.answer ? "correct" : (answers[q.id] === i ? "wrong" : "")) : ""}" data-qid="${q.id}" data-i="${i}" ${submitted ? "disabled" : ""}>
                  <span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span>
                </button>
              `).join("")}
            </div>
          ` : q.type === "fill" ? `
            <input class="input texam-fill" data-qid="${q.id}" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp số..." ${submitted ? "disabled" : ""} />
          ` : `
            <textarea class="texam-essay" data-qid="${q.id}" placeholder="Trình bày thuật toán / lời giải tự luận..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ${q.rubric ? `<div class="callout mt-1"><strong>📋 Gợi ý chấm tự luận:</strong><ul style="margin:0.3rem 0 0;padding-left:1.2rem">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
          `}
          ${submitted ? `<div class="callout callout-success mt-1"><strong>Đáp án &amp; Giải thích:</strong> ${q.solution}</div>` : ""}
        </div>
      `).join("")}

      ${!submitted ? `<div class="card" style="text-align:center"><button id="texam-submit" class="btn btn-tin btn-lg">📩 Nộp bài &amp; Chấm điểm</button></div>` : `<div id="texam-summary"></div>`}
    `;

    el.querySelectorAll(".texam-opt").forEach((b) => {
      b.onclick = () => { activeTinExam.answers[b.dataset.qid] = Number(b.dataset.i); renderActiveTinExam(); window.Math8Utils.renderMath(el); };
    });
    el.querySelectorAll(".texam-fill, .texam-essay").forEach((inp) => {
      inp.oninput = () => { activeTinExam.answers[inp.dataset.qid] = inp.value; };
    });
    el.querySelector("#tex-save-btn").onclick = () => {
      window.Math8State.saveTinCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề Tin học vào danh sách cá nhân!");
    };
    el.querySelector("#tex-exit-btn").onclick = () => {
      clearInterval(activeTinTimer);
      activeTinExam = null;
      renderExams();
    };
    const subBtn = el.querySelector("#texam-submit");
    if (subBtn) subBtn.onclick = submitTinExam;
    if (submitted && activeTinExam.summary) renderTinExamSummary();
  }

  function submitTinExam() {
    clearInterval(activeTinTimer);
    activeTinExam.submitted = true;
    const { exam, answers } = activeTinExam;
    let score = 0, maxScore = 0;
    const breakdown = {};

    exam.questions.forEach((q) => {
      maxScore += q.points;
      if (!breakdown[q.topicKey]) breakdown[q.topicKey] = { earned: 0, total: 0 };
      breakdown[q.topicKey].total += q.points;

      let earned = 0;
      if (q.type === "mcq") {
        if (answers[q.id] === q.answer) earned = q.points;
      } else if (q.type === "fill") {
        const v = String(answers[q.id] || "").trim().toLowerCase();
        if ((q.accepts || []).map((s) => s.toLowerCase()).includes(v)) earned = q.points;
      } else if (q.type === "essay") {
        if (String(answers[q.id] || "").trim().length >= 25) earned = Math.round(q.points * 0.8 * 10) / 10;
      }
      score += earned;
      breakdown[q.topicKey].earned += earned;
    });

    score = Math.round(score * 10) / 10;
    maxScore = Math.round(maxScore * 10) / 10;
    window.Math8State.recordTinExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN") });
    activeTinExam.summary = { score, maxScore, breakdown };
    renderActiveTinExam();
    window.Math8Utils.renderMath(mainEl());
  }

  function renderTinExamSummary() {
    const box = document.getElementById("texam-summary");
    if (!box) return;
    const { score, maxScore, breakdown } = activeTinExam.summary;
    const weak = Object.entries(breakdown).filter(([, v]) => v.total > 0 && v.earned / v.total < 0.7).map(([k]) => TIN_TOPICS[k] || k);
    box.innerHTML = `
      <div class="card callout-success">
        <h2>📊 Kết quả bài làm: ${score} / ${maxScore} điểm (${Math.round((score / maxScore) * 100)}%)</h2>
        <ul>${Object.entries(breakdown).map(([k, v]) => `<li><strong>${TIN_TOPICS[k] || k}:</strong> ${Math.round(v.earned * 10) / 10} / ${v.total} điểm</li>`).join("")}</ul>
        <p><strong>🎯 Lộ trình ôn tập đề xuất:</strong> ${weak.length ? `Bạn nên ôn thêm phần: <strong>${weak.join(", ")}</strong>.` : "Tuyệt vời! Bạn đã nắm vững tất cả các chủ đề Tin học 8."}</p>
        <button id="texam-retake" class="btn btn-tin">🔄 Làm lại đề này</button>
      </div>
    `;
    box.querySelector("#texam-retake").onclick = () => startTinExam(activeTinExam.exam);
  }

  // 8. TIẾN ĐỘ TIN HỌC
  function renderProgress() {
    const tc = window.Math8State.getTinContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getTinStats();

    const topicStats = {};
    tc.exercises.forEach((ex) => {
      if (!topicStats[ex.topicKey]) topicStats[ex.topicKey] = { total: 0, ok: 0 };
      topicStats[ex.topicKey].total += 1;
      if (state.tinExerciseHistory[ex.id]?.lastCorrect) topicStats[ex.topicKey].ok += 1;
    });

    const badges = [
      { icon: "💻", name: "Khởi động số (1 bài)", ok: stats.doneLessons >= 1 },
      { icon: "🧱", name: "Nhà lập trình trẻ (15 bài tập)", ok: stats.correctEx >= 15 },
      { icon: "🛡️", name: "Công dân số an toàn (30 bài)", ok: stats.correctEx >= 30 },
      { icon: "🔥", name: "Chăm chỉ (3 ngày)", ok: stats.streak >= 3 }
    ];

    mainEl().innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.5rem">📊 Tiến độ Học tập Tin học 8</h2>
        <div class="form-row">${badges.map((b) => `<span class="badge ${b.ok ? "badge-success" : ""}" style="opacity:${b.ok ? 1 : 0.45};padding:0.45rem 0.75rem">${b.icon} ${b.name} ${b.ok ? "✓" : ""}</span>`).join("")}</div>
      </div>
      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">📈 Mức độ thành thạo từng chuyên đề</h3>
        <div class="grid grid-2">
          ${Object.entries(topicStats).map(([k, v]) => {
            const pct = v.total ? Math.round((v.ok / v.total) * 100) : 0;
            return `<div><div class="flex-between"><strong>${TIN_TOPICS[k] || k}</strong><span>${v.ok}/${v.total} (${pct}%)</span></div><div class="progress-track mt-1"><div class="progress-fill tin" style="width:${pct}%"></div></div></div>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 0.5rem">📝 Lịch sử kiểm tra Tin học</h3>
        ${state.tinExamHistory.length === 0 ? `<p class="text-muted">Chưa có bài kiểm tra nào.</p>` : `
          <div class="table-wrap"><table><thead><tr><th>Đề thi</th><th>Điểm</th><th>Ngày</th></tr></thead><tbody>
            ${state.tinExamHistory.map((e) => `<tr><td>${e.title}</td><td><strong>${e.score}/${e.maxScore}</strong></td><td>${e.date}</td></tr>`).join("")}
          </tbody></table></div>
        `}
      </div>
    `;
  }

  // 9. CÀI ĐẶT & CẤU HÌNH NỘI DUNG TIN HỌC
  function renderSettings() {
    const state = window.Math8State.get();
    const tc = window.Math8State.getTinContent();
    const el = mainEl();

    el.innerHTML = `
      <div class="grid grid-2 mb-2">
        <div class="card">
          <h3 style="margin:0 0 0.75rem">🎨 Giao diện &amp; Cỡ chữ</h3>
          <div class="form-row mb-1">
            <button id="tset-light" class="btn btn-sm ${state.settings.theme === "light" ? "btn-tin" : ""}">☀️ Sáng</button>
            <button id="tset-dark" class="btn btn-sm ${state.settings.theme === "dark" ? "btn-tin" : ""}">🌙 Tối</button>
          </div>
          <div class="form-row">
            ${[["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"], ["xl", "Rất lớn"]].map(([k, lb]) => `
              <button class="btn btn-sm tset-font ${state.settings.fontSize === k ? "btn-tin" : ""}" data-font="${k}">${lb}</button>
            `).join("")}
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 0.75rem">💾 Sao lưu &amp; Khôi phục (JSON)</h3>
          <div class="form-row">
            <button id="texp-json" class="btn btn-tin btn-sm">⬇️ Xuất dữ liệu JSON</button>
            <label class="btn btn-sm" style="cursor:pointer">⬆️ Nhập file JSON<input id="timp-json" type="file" accept=".json" hidden /></label>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0">⚙️ Cấu hình nội dung Tin học 8 (JSON)</h3>
            <small class="text-muted">Cập nhật hoặc thay thế chương, bài học, mục tiêu theo sách giáo khoa của bạn.</small>
          </div>
          <button id="tcfg-reset" class="btn btn-sm">↩️ Khôi phục mặc định</button>
        </div>
        <textarea id="tcfg-json" class="mono" style="min-height:240px;font-size:0.82rem">${window.Math8Utils.escapeHtml(JSON.stringify(tc.curriculum, null, 2))}</textarea>
        <button id="tcfg-save" class="btn btn-tin mt-1">💾 Lưu cấu hình Tin học</button>
      </div>
    `;

    el.querySelector("#tset-light").onclick = () => { window.Math8State.setTheme("light"); renderSettings(); };
    el.querySelector("#tset-dark").onclick = () => { window.Math8State.setTheme("dark"); renderSettings(); };
    el.querySelectorAll(".tset-font").forEach((b) => { b.onclick = () => { window.Math8State.setFontSize(b.dataset.font); renderSettings(); }; });
    el.querySelector("#texp-json").onclick = () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "studyai-lop8-tien-do.json"; a.click();
    };
    el.querySelector("#timp-json").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { window.Math8State.importJSON(r.result); window.Math8Utils.showToast("Đã nhập dữ liệu thành công!"); render("tin-home"); } catch (err) { window.Math8Utils.showToast("JSON lỗi: " + err.message); } };
      r.readAsText(f);
    };
    el.querySelector("#tcfg-save").onclick = () => {
      try {
        const parsed = JSON.parse(el.querySelector("#tcfg-json").value);
        if (!Array.isArray(parsed)) throw new Error("Phải là mảng các chương.");
        window.Math8State.setTinCustomContent({ curriculum: parsed });
        window.Math8Utils.showToast("Đã lưu cấu hình Tin học!");
      } catch (err) { window.Math8Utils.showToast("Lỗi JSON: " + err.message); }
    };
    el.querySelector("#tcfg-reset").onclick = () => { window.Math8State.setTinCustomContent(null); window.Math8Utils.showToast("Đã khôi phục mặc định."); renderSettings(); };
  }

  window.Tin8App = { render };
})();
