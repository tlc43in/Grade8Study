(function () {
  const LY_TOPICS = {
    "co-hoc": "Cơ học (Chuyển động, Vận tốc, Lực)",
    "ap-suat": "Áp suất & Lực đẩy Ác-si-mét",
    "cong-co-nang": "Công, Công suất & Cơ năng",
    "nhiet-hoc": "Nhiệt học & Thực hành",
    "dien-hoc": "Khối lượng riêng, Moment lực & Điện học"
  };

  let selectedLessonId = null;
  let selectedSimId = "lsim-motion";
  let lexTopic = "all";
  let lexLevel = "all";
  let lexMode = "all";
  let lexIdx = 0;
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
    if (opts.simId) selectedSimId = opts.simId;

    if (route === "ly-home") renderHome();
    else if (route === "ly-lessons") renderLessons();
    else if (route === "ly-simulations") renderSimulations();
    else if (route === "ly-lab") renderLabHub();
    else if (route === "ly-exercises") renderExercises();
    else if (route === "ly-exams") renderExams(opts);
    else if (route === "ly-progress") renderProgress();
    else if (route === "ly-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ VẬT LÝ 8
  function renderHome() {
    const lc = window.Math8State.getLyContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getLyStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = lc.curriculum[0]?.lessons[0];
    outer: for (const ch of lc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.lyCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    const el = mainEl();
    el.innerHTML = `
      <section class="hero-banner hero-ly">
        <h2>🧲 Vật Lý Lớp 8 – Học Tốt &amp; Thực Hành</h2>
        <p>Lộ trình trực quan: Kiến thức nền &amp; Công thức → Mô phỏng Cơ học, Áp suất, Nhiệt học → Thí nghiệm ảo → Luyện tập &amp; Ôn thi hết môn.</p>
        <div class="form-row">
          <button class="btn btn-lg" id="lq-continue" style="background:#fff;color:#3730a3">▶️ Học tiếp: ${nextLesson ? nextLesson.title.split(":")[0] : "Bài 1"}</button>
          <button class="btn" id="lq-ex" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">✍️ Luyện bài tập</button>
          <button class="btn" id="lq-lab" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">🧪 Làm thí nghiệm</button>
          <button class="btn" id="lq-15p" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⏱️ Kiểm tra 15 phút</button>
          <button class="btn" id="lq-final" style="background:#f59e0b;color:#111827;border-color:#f59e0b">🎓 Ôn thi hết môn</button>
        </div>
      </section>

      <section class="grid grid-4 mb-2">
        <div class="card stat-card">
          <span class="stat-label">📖 Bài đã học</span>
          <span class="stat-value" style="color:#4f46e5">${stats.doneLessons} / ${stats.totalLessons}</span>
          <div class="progress-track"><div class="progress-fill ly" style="width:${pct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">⭐ Điểm trung bình</span>
          <span class="stat-value" style="color:#4f46e5">${stats.avgScore} / 10</span>
          <span class="text-muted" style="font-size:0.82rem">Từ bài tập &amp; kiểm tra Lý</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">🔥 Chuỗi ngày học</span>
          <span class="stat-value" style="color:#dc2626">${stats.streak} ngày</span>
          <span class="text-muted" style="font-size:0.82rem">Khám phá Vật lý mỗi ngày!</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">✍️ Bài tập còn lại</span>
          <span class="stat-value" style="color:#4f46e5">${stats.remainingEx} / ${stats.totalEx}</span>
          <span class="text-muted" style="font-size:0.82rem">Đã hoàn thành: ${stats.correctEx} câu</span>
        </div>
      </section>

      <section class="card">
        <div class="flex-between mb-1">
          <h3 style="margin:0">🗺️ Lộ trình học Vật lý 8 theo tuần &amp; theo chương</h3>
          <span class="badge badge-ly">${pct}% hoàn thành</span>
        </div>
        <div class="grid grid-2">
          ${lc.curriculum.map((ch) => {
            const done = ch.lessons.filter((l) => state.lyCompletedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const chPct = total ? Math.round((done / total) * 100) : 0;
            return `
              <div class="card" style="padding:1rem;background:var(--surface-2)">
                <div class="flex-between mb-1">
                  <span class="badge badge-ly">${ch.week}</span>
                  <span class="badge ${done === total ? "badge-success" : ""}">${done}/${total} bài</span>
                </div>
                <h4 style="margin:0.25rem 0">${ch.title}</h4>
                <p class="text-muted" style="font-size:0.85rem;margin:0 0 0.75rem">${ch.description}</p>
                <div class="progress-track mb-1"><div class="progress-fill ly" style="width:${chPct}%"></div></div>
                <button class="btn btn-sm btn-ly ly-open-ch" data-lesson="${ch.lessons[0]?.id || ""}">Vào học →</button>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;

    el.querySelector("#lq-continue").onclick = () => window.StudyApp.navigate("ly-lessons", { lessonId: nextLesson?.id });
    el.querySelector("#lq-ex").onclick = () => window.StudyApp.navigate("ly-exercises");
    el.querySelector("#lq-lab").onclick = () => window.StudyApp.navigate("ly-lab");
    el.querySelector("#lq-15p").onclick = () => window.StudyApp.navigate("ly-exams", { startExamId: "ly-15p" });
    el.querySelector("#lq-final").onclick = () => window.StudyApp.navigate("ly-exams", { startExamId: "ly-final" });
    el.querySelectorAll(".ly-open-ch").forEach((b) => {
      b.onclick = () => window.StudyApp.navigate("ly-lessons", { lessonId: b.dataset.lesson });
    });
  }

  // 2. BÀI HỌC TRỰC QUAN
  function renderLessons() {
    const lc = window.Math8State.getLyContent();
    const state = window.Math8State.get();
    const allLessons = lc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.lyCompletedLessons.includes(lesson.id);

    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">📖 Mục lục Vật lý 8</h3>
          ${lc.curriculum.map((ch) => `
            <div style="margin-bottom:0.5rem">
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:0.4rem 0">${ch.title}</div>
              ${ch.lessons.map((ls) => {
                const done = state.lyCompletedLessons.includes(ls.id);
                return `
                  <button class="list-item-btn ${ls.id === lesson.id ? "active" : ""}" data-llesson="${ls.id}">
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
              <span class="badge badge-ly">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0">${lesson.title}</h2>
            </div>
            <div class="form-row">
              <button id="ltts-btn" class="btn btn-sm">🔊 Đọc bài</button>
              <button id="ltoggle-done" class="btn btn-sm ${isDone ? "btn-success" : "btn-ly"}">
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

          <h3>2. Sơ đồ minh họa hiện tượng</h3>
          <div class="svg-diagram-box">${lesson.svgDiagram}</div>

          <h3 class="mt-2">3. Công thức, Ký hiệu, Đơn vị đo &amp; Điều kiện áp dụng</h3>
          <div class="callout callout-success">
            <ul style="margin:0;padding-left:1.25rem">${lesson.formulas.map((f) => `<li>${f}</li>`).join("")}</ul>
          </div>

          <h3>4. Ví dụ thực tế trong đời sống</h3>
          <div class="callout callout-warning">${lesson.realLife}</div>

          <div class="callout callout-danger">🛡️ <strong>Lưu ý an toàn:</strong> ${lesson.safetyNote}</div>

          <div class="form-row mt-2">
            <button id="lbtn-simple" class="btn btn-sm">💡 Giải thích đơn giản hơn</button>
            <button id="lbtn-adv" class="btn btn-sm btn-ly">🔍 Phân tích nâng cao</button>
          </div>
          <div id="lextra-box" class="mt-1"></div>

          <div class="card mt-2" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">⚡ Kiểm tra nhanh sau bài học</h4>
            <p style="margin:0 0 0.5rem">${lesson.quickCheck.question}</p>
            <div class="option-list" id="lqc-options">
              ${lesson.quickCheck.options.map((op, i) => `
                <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
              `).join("")}
            </div>
            <div id="lqc-fb"></div>
          </div>
        </article>
      </div>
    `;

    el.querySelectorAll("[data-llesson]").forEach((b) => {
      b.onclick = () => { selectedLessonId = b.dataset.llesson; renderLessons(); window.Math8Utils.renderMath(el); };
    });
    el.querySelector("#ltoggle-done").onclick = () => {
      window.Math8State.toggleLyLessonComplete(lesson.id);
      renderLessons();
      window.Math8Utils.renderMath(el);
    };
    el.querySelector("#ltts-btn").onclick = () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.join(". ")}. Lưu ý an toàn: ${lesson.safetyNote}`;
      window.Math8Utils.speakVietnamese(text);
    };

    const extraBox = el.querySelector("#lextra-box");
    el.querySelector("#lbtn-simple").onclick = () => {
      extraBox.innerHTML = `<div class="callout"><strong>💡 Giải thích đơn giản hơn:</strong><br/>${lesson.simpleExplain}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };
    el.querySelector("#lbtn-adv").onclick = () => {
      extraBox.innerHTML = `<div class="callout callout-success"><strong>🔍 Phân tích chuyên sâu:</strong><br/>${lesson.advancedAnalysis}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };

    const qcBtns = el.querySelectorAll("#lqc-options .option-btn");
    const qcFb = el.querySelector("#lqc-fb");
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

  // 3. MÔ PHỎNG TRỰC QUAN
  function renderSimulations() {
    const sims = window.Ly8Sims.list;
    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">🧲 Mô phỏng Vật lý (${sims.length})</h3>
          ${sims.map((s) => `
            <button class="list-item-btn ${s.id === selectedSimId ? "active" : ""}" data-lsim="${s.id}">
              <strong>${s.icon} ${s.title}</strong>
            </button>
          `).join("")}
        </aside>
        <section id="lsim-container"></section>
      </div>
    `;
    window.Ly8Sims.renderSimulation(el.querySelector("#lsim-container"), selectedSimId, "guided");
    el.querySelectorAll("[data-lsim]").forEach((b) => {
      b.onclick = () => { selectedSimId = b.dataset.lsim; renderSimulations(); };
    });
  }

  // 4. PHÒNG THÍ NGHIỆM ẢO HUB
  function renderLabHub() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🧪 Phòng Thí nghiệm Ảo &amp; Thực hành Đo đạc</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Đo lực, đo nhiệt độ, đo vận tốc nhiều lần tính sai số và thí nghiệm Áp suất, Ác-si-mét, Nhiệt học.</p>
          </div>
          <div class="form-row">
            <button id="ll-lab-btn" class="btn btn-sm btn-ly">📏 Đo đạc &amp; Sai số</button>
            <button id="ll-arch-btn" class="btn btn-sm">⛵ Ác-si-mét &amp; Sự nổi</button>
            <button id="ll-pres-btn" class="btn btn-sm">💧 Áp suất chất lỏng</button>
            <button id="ll-mol-btn" class="btn btn-sm">🔬 Chuyển động phân tử</button>
          </div>
        </div>
      </div>
      <div id="ll-mount"></div>
    `;
    const mount = el.querySelector("#ll-mount");
    window.Ly8Sims.renderSimulation(mount, "lsim-lab", "guided");
    el.querySelector("#ll-lab-btn").onclick = () => window.Ly8Sims.renderSimulation(mount, "lsim-lab", "guided");
    el.querySelector("#ll-arch-btn").onclick = () => window.Ly8Sims.renderSimulation(mount, "lsim-archimedes", "guided");
    el.querySelector("#ll-pres-btn").onclick = () => window.Ly8Sims.renderSimulation(mount, "lsim-pressure", "guided");
    el.querySelector("#ll-mol-btn").onclick = () => window.Ly8Sims.renderSimulation(mount, "lsim-molecules", "guided");
  }

  // 5. BÀI TẬP & LUYỆN TẬP (62 BÀI)
  function renderExercises() {
    const lc = window.Math8State.getLyContent();
    const state = window.Math8State.get();
    let list = lc.exercises.slice();

    if (lexTopic !== "all") list = list.filter((e) => e.topicKey === lexTopic);
    if (lexLevel !== "all") list = list.filter((e) => e.level === lexLevel);
    if (lexMode === "weak") {
      list = list.filter((e) => {
        const h = state.lyExerciseHistory[e.id];
        return !h || !h.lastCorrect;
      });
    }

    if (lexIdx >= list.length) lexIdx = 0;
    const ex = list[lexIdx];

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <h2 style="margin:0">✍️ Ngân hàng Bài tập Vật lý 8 (${lc.exercises.length} bài)</h2>
          <button id="lex-personal" class="btn btn-sm ${lexMode === "weak" ? "btn-warning" : ""}">🎯 Luyện tập cá nhân hóa (Câu hay sai / chưa làm)</button>
        </div>
        <div class="grid grid-3">
          <div>
            <label style="font-size:0.85rem;font-weight:600">Chủ đề</label>
            <select id="lex-topic">
              <option value="all">Tất cả chủ đề</option>
              ${Object.entries(LY_TOPICS).map(([k, v]) => `<option value="${k}" ${lexTopic === k ? "selected" : ""}>${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Mức độ</label>
            <select id="lex-level">
              <option value="all">Tất cả mức độ</option>
              ${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Tính toán vật lý"].map((lv) => `<option value="${lv}" ${lexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Danh sách lọc (${list.length} bài)</label>
            <select id="lex-jump">
              ${list.map((item, idx) => {
                const h = state.lyExerciseHistory[item.id];
                const mark = h ? (h.lastCorrect ? "✅" : "❌") : "○";
                return `<option value="${idx}" ${idx === lexIdx ? "selected" : ""}>${mark} Câu ${idx + 1}: ${item.type} (${item.level})</option>`;
              }).join("")}
            </select>
          </div>
        </div>
      </div>

      ${ex ? renderLexCard(ex, lexIdx, list.length) : `<div class="card"><p>Không có bài tập nào khớp bộ lọc hiện tại.</p></div>`}
    `;

    el.querySelector("#lex-topic").onchange = (e) => { lexTopic = e.target.value; lexIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    el.querySelector("#lex-level").onchange = (e) => { lexLevel = e.target.value; lexIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    el.querySelector("#lex-personal").onclick = () => { lexMode = lexMode === "weak" ? "all" : "weak"; lexIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    const jSel = el.querySelector("#lex-jump");
    if (jSel) jSel.onchange = (e) => { lexIdx = Number(e.target.value); renderExercises(); window.Math8Utils.renderMath(el); };

    if (ex) bindLexEvents(ex, list);
  }

  function renderLexCard(ex, idx, total) {
    const hasOptions = Array.isArray(ex.options);
    return `
      <div class="card" id="active-lex-card">
        <div class="flex-between mb-1">
          <div class="form-row">
            <span class="badge badge-ly">${ex.chapter}</span>
            <span class="badge badge-warning">${ex.level}</span>
            <span class="badge">${ex.type}</span>
          </div>
          <span>Bài <strong>${idx + 1}</strong> / ${total}</span>
        </div>
        <h3 style="margin:0.6rem 0">${ex.question}</h3>
        ${hasOptions ? `
          <div class="option-list" id="lex-options">
            ${ex.options.map((op, i) => `
              <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
            `).join("")}
          </div>
        ` : `
          <div class="form-row mb-1">
            <input id="lex-text-input" class="input" style="max-width:340px" placeholder="Nhập đáp số (kèm hoặc không kèm đơn vị)..." />
            <button id="lex-submit-text" class="btn btn-ly">Kiểm tra</button>
          </div>
        `}
        <div id="lex-feedback" class="mt-1"></div>
        <div class="flex-between mt-2">
          <div class="form-row">
            <button id="lex-hint-btn" class="btn btn-sm">💡 Gợi ý từng bước</button>
            <button id="lex-sol-btn" class="btn btn-sm">📖 Xem lời giải chi tiết</button>
            <button id="lex-sim-btn" class="btn btn-sm">🔁 Làm lại bài tương tự</button>
          </div>
          <div class="form-row">
            <button id="lex-prev-btn" class="btn btn-sm" ${idx === 0 ? "disabled" : ""}>← Trước</button>
            <button id="lex-next-btn" class="btn btn-sm btn-ly" ${idx >= total - 1 ? "disabled" : ""}>Tiếp →</button>
          </div>
        </div>
        <div id="lex-extra" class="mt-1"></div>
      </div>
    `;
  }

  function bindLexEvents(ex, list) {
    const el = mainEl();
    const fb = el.querySelector("#lex-feedback");
    const extra = el.querySelector("#lex-extra");
    let hintStep = 0;

    function onResult(isCorrect) {
      window.Math8State.recordLyExercise(ex, isCorrect);
      if (isCorrect) {
        fb.innerHTML = `<div class="callout callout-success">🎉 <strong>Chính xác!</strong> Bạn đã làm đúng bài tập Vật lý này.</div>`;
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
      const btns = el.querySelectorAll("#lex-options .option-btn");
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
      el.querySelector("#lex-submit-text").onclick = () => {
        const val = el.querySelector("#lex-text-input").value.trim().toLowerCase().replace(/\s+/g, "");
        const accepts = (ex.accepts || [ex.answerText]).map((s) => s.toLowerCase().replace(/\s+/g, ""));
        onResult(accepts.includes(val));
      };
    }

    el.querySelector("#lex-hint-btn").onclick = () => {
      hintStep = Math.min(ex.hints.length, hintStep + 1);
      extra.innerHTML = `
        <div class="callout callout-warning">
          <strong>💡 Gợi ý (${hintStep}/${ex.hints.length}):</strong>
          <ol style="margin:0.3rem 0 0;padding-left:1.2rem">${ex.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol>
        </div>
      `;
      window.Math8Utils.renderMath(extra);
    };
    el.querySelector("#lex-sol-btn").onclick = () => {
      extra.innerHTML = `<div class="callout callout-success"><strong>📖 Lời giải chi tiết:</strong><br/>${ex.solution}</div>`;
      window.Math8Utils.renderMath(extra);
    };
    el.querySelector("#lex-sim-btn").onclick = () => {
      const altIdx = list.findIndex((item, i) => i !== lexIdx && item.topicKey === ex.topicKey);
      if (altIdx >= 0) { lexIdx = altIdx; renderExercises(); window.Math8Utils.renderMath(el); }
      else { window.Math8Utils.showToast("Hãy mở rộng bộ lọc để làm thêm bài tương tự!"); }
    };
    el.querySelector("#lex-prev-btn").onclick = () => { if (lexIdx > 0) { lexIdx--; renderExercises(); window.Math8Utils.renderMath(el); } };
    el.querySelector("#lex-next-btn").onclick = () => { if (lexIdx < list.length - 1) { lexIdx++; renderExercises(); window.Math8Utils.renderMath(el); } };
  }

  // 6. KIỂM TRA & ÔN THI HẾT MÔN VẬT LÝ
  function renderExams(opts = {}) {
    const lc = window.Math8State.getLyContent();
    const state = window.Math8State.get();

    if (opts.startExamId) {
      const found = [...lc.exams.coreExams, ...state.lySavedExams].find((e) => e.id === opts.startExamId);
      if (found) startExam(found);
    }
    if (activeExam) {
      renderActiveExam();
      return;
    }

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.3rem">📝 Kiểm tra &amp; Ôn thi hết môn Vật lý 8</h2>
        <p class="text-muted" style="margin:0">Đề mẫu 15 phút, 45 phút, Ôn chương, Ôn thi hết môn 60 phút và công cụ tạo đề ngẫu nhiên.</p>
      </div>

      <div class="grid grid-2 mb-2">
        ${lc.exams.coreExams.map((ex) => `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge badge-ly">⏱️ ${ex.durationMin} phút</span>
              <span class="badge badge-warning">${ex.level}</span>
            </div>
            <h3 style="margin:0.25rem 0">${ex.title}</h3>
            <p class="text-muted" style="font-size:0.9rem">${ex.description}</p>
            <button class="btn btn-ly start-ly-exam" data-id="${ex.id}">🚀 Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">🛠️ Tạo đề kiểm tra Vật lý tùy chỉnh</h3>
        <div class="grid grid-3 mb-1">
          <div>
            <label>Chủ đề / Chương</label>
            <select id="lce-topic">
              <option value="all">Tổng hợp tất cả</option>
              ${Object.entries(LY_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Số câu hỏi</label>
            <select id="lce-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </div>
          <div>
            <label>Thời gian (phút)</label>
            <select id="lce-time"><option value="15">15 phút</option><option value="45" selected>45 phút</option><option value="60">60 phút</option></select>
          </div>
          <div>
            <label>Mức độ khó</label>
            <select id="lce-level">
              <option value="all">Hỗn hợp</option>
              <option value="easy">Dễ (Nhận biết &amp; Thông hiểu)</option>
              <option value="medium">Trung bình (Thông hiểu &amp; Vận dụng)</option>
              <option value="hard">Khó (Vận dụng cao &amp; Tính toán)</option>
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;padding-top:1.4rem">
            <input type="checkbox" id="lce-calc" checked style="width:auto" />
            <label for="lce-calc">Có bài tính toán vật lý</label>
          </div>
        </div>
        <button id="lce-create" class="btn btn-ly">🎲 Tạo đề &amp; Làm bài ngay</button>
      </div>

      ${state.lySavedExams.length ? `
        <div class="card">
          <h3 style="margin:0 0 0.5rem">💾 Đề đã lưu (${state.lySavedExams.length})</h3>
          <div class="form-row">${state.lySavedExams.map((se) => `<button class="btn btn-sm start-lsaved" data-id="${se.id}">📄 ${se.title}</button>`).join("")}</div>
        </div>
      ` : ""}
    `;

    el.querySelectorAll(".start-ly-exam").forEach((b) => {
      b.onclick = () => {
        const found = lc.exams.coreExams.find((e) => e.id === b.dataset.id);
        if (found) startExam(found);
      };
    });
    el.querySelectorAll(".start-lsaved").forEach((b) => {
      b.onclick = () => {
        const found = state.lySavedExams.find((e) => e.id === b.dataset.id);
        if (found) startExam(found);
      };
    });
    el.querySelector("#lce-create").onclick = () => {
      const topic = el.querySelector("#lce-topic").value;
      const count = Number(el.querySelector("#lce-count").value);
      const time = Number(el.querySelector("#lce-time").value);
      const level = el.querySelector("#lce-level").value;
      const incCalc = el.querySelector("#lce-calc").checked;

      let pool = lc.exercises.slice();
      if (topic !== "all") pool = pool.filter((e) => e.topicKey === topic);
      if (level === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (level === "medium") pool = pool.filter((e) => e.level === "Thông hiểu" || e.level === "Vận dụng");
      else if (level === "hard") pool = pool.filter((e) => e.level === "Vận dụng cao" || e.level === "Tính toán vật lý");
      if (!incCalc) pool = pool.filter((e) => e.level !== "Tính toán vật lý" && e.type !== "Tính toán vật lý");

      if (pool.length === 0) pool = lc.exercises.slice();
      window.StudySafety.shuffle(pool);
      const picked = pool.slice(0, Math.min(count, pool.length)).map((e, i) => ({
        id: "lcust-" + i,
        type: Array.isArray(e.options) ? "mcq" : "fill",
        topicKey: e.topicKey,
        points: Math.round((10 / Math.min(count, pool.length)) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || [e.answerText],
        solution: e.solution
      }));
      startExam({
        id: "lsaved-" + Date.now(),
        title: `Đề Vật lý tùy chỉnh (${topic === "all" ? "Tổng hợp" : LY_TOPICS[topic]}, ${picked.length} câu)`,
        durationMin: time,
        level: level === "all" ? "Hỗn hợp" : level,
        questions: picked
      });
    };
  }

  function startExam(exam) {
    clearInterval(activeTimer);
    activeExam = { exam, answers: {}, submitted: false, secondsLeft: exam.durationMin * 60 };
    activeTimer = setInterval(() => {
      if (!activeExam || activeExam.submitted) { clearInterval(activeTimer); return; }
      activeExam.secondsLeft--;
      const tEl = document.getElementById("lexam-timer");
      if (tEl) tEl.textContent = formatTime(activeExam.secondsLeft);
      if (activeExam.secondsLeft <= 0) submitExam();
    }, 1000);
    renderActiveExam();
    window.Math8Utils.renderMath(mainEl());
  }

  function renderActiveExam() {
    const { exam, answers, submitted, secondsLeft } = activeExam;
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div><h2 style="margin:0">${exam.title}</h2><small class="text-muted">Số câu: ${exam.questions.length} • Mức độ: ${exam.level}</small></div>
          <div class="form-row">
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="lexam-timer">${formatTime(secondsLeft)}</strong></span>
            <button id="lex-save-btn" class="btn btn-sm">💾 Lưu đề</button>
            <button id="lex-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card mb-2">
          <div class="flex-between mb-1">
            <strong>Câu ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge badge-ly">${LY_TOPICS[q.topicKey] || q.topicKey}</span>
          </div>
          <p>${q.question}</p>
          ${q.type === "mcq" ? `
            <div class="option-list">
              ${q.options.map((op, i) => `
                <button class="option-btn lexam-opt ${answers[q.id] === i ? "selected" : ""} ${submitted ? (i === q.answer ? "correct" : (answers[q.id] === i ? "wrong" : "")) : ""}" data-qid="${q.id}" data-i="${i}" ${submitted ? "disabled" : ""}>
                  <span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span>
                </button>
              `).join("")}
            </div>
          ` : q.type === "fill" ? `
            <input class="input lexam-fill" data-qid="${q.id}" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp số..." ${submitted ? "disabled" : ""} />
          ` : `
            <textarea class="lexam-essay" data-qid="${q.id}" placeholder="Trình bày tóm tắt, công thức và lời giải..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ${q.rubric ? `<div class="callout mt-1"><strong>📋 Gợi ý chấm tự luận:</strong><ul style="margin:0.3rem 0 0;padding-left:1.2rem">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
          `}
          ${submitted ? `<div class="callout callout-success mt-1"><strong>Đáp án &amp; Lời giải:</strong> ${q.solution}</div>` : ""}
        </div>
      `).join("")}

      ${!submitted ? `<div class="card" style="text-align:center"><button id="lexam-submit" class="btn btn-ly btn-lg">📩 Nộp bài &amp; Chấm điểm</button></div>` : `<div id="lexam-summary"></div>`}
    `;

    el.querySelectorAll(".lexam-opt").forEach((b) => {
      b.onclick = () => { activeExam.answers[b.dataset.qid] = Number(b.dataset.i); renderActiveExam(); window.Math8Utils.renderMath(el); };
    });
    el.querySelectorAll(".lexam-fill, .lexam-essay").forEach((inp) => {
      inp.oninput = () => { activeExam.answers[inp.dataset.qid] = inp.value; };
    });
    el.querySelector("#lex-save-btn").onclick = () => {
      window.Math8State.saveLyCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề Vật lý vào danh sách cá nhân!");
    };
    el.querySelector("#lex-exit-btn").onclick = () => {
      clearInterval(activeTimer);
      activeExam = null;
      renderExams();
    };
    const subBtn = el.querySelector("#lexam-submit");
    if (subBtn) subBtn.onclick = submitExam;
    if (submitted && activeExam.summary) renderExamSummary();
  }

  function submitExam() {
    clearInterval(activeTimer);
    activeExam.submitted = true;
    const { exam, answers } = activeExam;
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
        const v = String(answers[q.id] || "").trim().toLowerCase().replace(/\s+/g, "");
        if ((q.accepts || []).map((s) => s.toLowerCase().replace(/\s+/g, "")).includes(v)) earned = q.points;
      } else if (q.type === "essay") {
        if (String(answers[q.id] || "").trim().length >= 25) earned = Math.round(q.points * 0.8 * 10) / 10;
      }
      score += earned;
      breakdown[q.topicKey].earned += earned;
    });

    score = Math.round(score * 10) / 10;
    maxScore = Math.round(maxScore * 10) / 10;
    window.Math8State.recordLyExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN") });
    activeExam.summary = { score, maxScore, breakdown };
    renderActiveExam();
    window.Math8Utils.renderMath(mainEl());
  }

  function renderExamSummary() {
    const box = document.getElementById("lexam-summary");
    if (!box) return;
    const { score, maxScore, breakdown } = activeExam.summary;
    const weak = Object.entries(breakdown).filter(([, v]) => v.total > 0 && v.earned / v.total < 0.7).map(([k]) => LY_TOPICS[k] || k);
    box.innerHTML = `
      <div class="card callout-success">
        <h2>📊 Kết quả bài làm: ${score} / ${maxScore} điểm (${Math.round((score / maxScore) * 100)}%)</h2>
        <ul>${Object.entries(breakdown).map(([k, v]) => `<li><strong>${LY_TOPICS[k] || k}:</strong> ${Math.round(v.earned * 10) / 10} / ${v.total} điểm</li>`).join("")}</ul>
        <p><strong>🎯 Lộ trình ôn tập đề xuất:</strong> ${weak.length ? `Bạn nên ôn thêm phần: <strong>${weak.join(", ")}</strong>.` : "Tuyệt vời! Bạn đã nắm vững tất cả các chuyên đề Vật lý 8."}</p>
        <button id="lexam-retake" class="btn btn-ly">🔄 Làm lại đề này</button>
      </div>
    `;
    box.querySelector("#lexam-retake").onclick = () => startExam(activeExam.exam);
  }

  // 7. TIẾN ĐỘ VẬT LÝ
  function renderProgress() {
    const lc = window.Math8State.getLyContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getLyStats();

    const topicStats = {};
    lc.exercises.forEach((ex) => {
      if (!topicStats[ex.topicKey]) topicStats[ex.topicKey] = { total: 0, ok: 0 };
      topicStats[ex.topicKey].total += 1;
      if (state.lyExerciseHistory[ex.id]?.lastCorrect) topicStats[ex.topicKey].ok += 1;
    });

    const badges = [
      { icon: "🧲", name: "Khám phá Cơ học (1 bài)", ok: stats.doneLessons >= 1 },
      { icon: "⚡", name: "Nhà Vật lý trẻ (15 bài tập)", ok: stats.correctEx >= 15 },
      { icon: "🌡️", name: "Bậc thầy Nhiệt học (30 bài)", ok: stats.correctEx >= 30 },
      { icon: "🔥", name: "Chăm chỉ (3 ngày)", ok: stats.streak >= 3 }
    ];

    mainEl().innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.5rem">📊 Tiến độ Học tập Vật lý 8</h2>
        <div class="form-row">${badges.map((b) => `<span class="badge ${b.ok ? "badge-success" : ""}" style="opacity:${b.ok ? 1 : 0.45};padding:0.45rem 0.75rem">${b.icon} ${b.name} ${b.ok ? "✓" : ""}</span>`).join("")}</div>
      </div>
      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">📈 Mức độ thành thạo từng chuyên đề</h3>
        <div class="grid grid-2">
          ${Object.entries(topicStats).map(([k, v]) => {
            const pct = v.total ? Math.round((v.ok / v.total) * 100) : 0;
            return `<div><div class="flex-between"><strong>${LY_TOPICS[k] || k}</strong><span>${v.ok}/${v.total} (${pct}%)</span></div><div class="progress-track mt-1"><div class="progress-fill ly" style="width:${pct}%"></div></div></div>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 0.5rem">📝 Lịch sử kiểm tra Vật lý</h3>
        ${state.lyExamHistory.length === 0 ? `<p class="text-muted">Chưa có bài kiểm tra nào.</p>` : `
          <div class="table-wrap"><table><thead><tr><th>Đề thi</th><th>Điểm</th><th>Ngày</th></tr></thead><tbody>
            ${state.lyExamHistory.map((e) => `<tr><td>${e.title}</td><td><strong>${e.score}/${e.maxScore}</strong></td><td>${e.date}</td></tr>`).join("")}
          </tbody></table></div>
        `}
      </div>
    `;
  }

  // 8. CÀI ĐẶT & CẤU HÌNH NỘI DUNG VẬT LÝ
  function renderSettings() {
    const state = window.Math8State.get();
    const lc = window.Math8State.getLyContent();
    const el = mainEl();

    el.innerHTML = `
      <div class="grid grid-2 mb-2">
        <div class="card">
          <h3 style="margin:0 0 0.75rem">🎨 Giao diện &amp; Cỡ chữ</h3>
          <div class="form-row mb-1">
            <button id="lset-light" class="btn btn-sm ${state.settings.theme === "light" ? "btn-ly" : ""}">☀️ Sáng</button>
            <button id="lset-dark" class="btn btn-sm ${state.settings.theme === "dark" ? "btn-ly" : ""}">🌙 Tối</button>
          </div>
          <div class="form-row">
            ${[["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"], ["xl", "Rất lớn"]].map(([k, lb]) => `
              <button class="btn btn-sm lset-font ${state.settings.fontSize === k ? "btn-ly" : ""}" data-font="${k}">${lb}</button>
            `).join("")}
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 0.75rem">💾 Sao lưu &amp; Khôi phục (JSON)</h3>
          <div class="form-row">
            <button id="lexp-json" class="btn btn-ly btn-sm">⬇️ Xuất dữ liệu JSON</button>
            <label class="btn btn-sm" style="cursor:pointer">⬆️ Nhập file JSON<input id="limp-json" type="file" accept=".json" hidden /></label>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0">⚙️ Cấu hình nội dung Vật lý 8 (JSON)</h3>
            <small class="text-muted">Cập nhật hoặc thay thế chương, bài học, mục tiêu theo bộ sách giáo khoa của bạn.</small>
          </div>
          <button id="lcfg-reset" class="btn btn-sm">↩️ Khôi phục mặc định</button>
        </div>
        <textarea id="lcfg-json" class="mono" style="min-height:240px;font-size:0.82rem">${window.Math8Utils.escapeHtml(JSON.stringify(lc.curriculum, null, 2))}</textarea>
        <button id="lcfg-save" class="btn btn-ly mt-1">💾 Lưu cấu hình Vật lý</button>
      </div>
    `;

    el.querySelector("#lset-light").onclick = () => { window.Math8State.setTheme("light"); renderSettings(); };
    el.querySelector("#lset-dark").onclick = () => { window.Math8State.setTheme("dark"); renderSettings(); };
    el.querySelectorAll(".lset-font").forEach((b) => { b.onclick = () => { window.Math8State.setFontSize(b.dataset.font); renderSettings(); }; });
    el.querySelector("#lexp-json").onclick = () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "studyai-lop8-tien-do.json"; a.click();
    };
    el.querySelector("#limp-json").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { window.Math8State.importJSON(r.result); window.Math8Utils.showToast("Đã nhập dữ liệu thành công!"); render("ly-home"); } catch (err) { window.Math8Utils.showToast("JSON lỗi: " + err.message); } };
      r.readAsText(f);
    };
    el.querySelector("#lcfg-save").onclick = () => {
      try {
        const parsed = JSON.parse(el.querySelector("#lcfg-json").value);
        if (!Array.isArray(parsed)) throw new Error("Phải là mảng các chương.");
        window.Math8State.setLyCustomContent({ curriculum: parsed });
        window.Math8Utils.showToast("Đã lưu cấu hình Vật lý!");
      } catch (err) { window.Math8Utils.showToast("Lỗi JSON: " + err.message); }
    };
    el.querySelector("#lcfg-reset").onclick = () => { window.Math8State.setLyCustomContent(null); window.Math8Utils.showToast("Đã khôi phục mặc định."); renderSettings(); };
  }

  window.Ly8App = { render };
})();
