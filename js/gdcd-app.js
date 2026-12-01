(function () {
  const GDCD_TOPICS = {
    "dao-duc": "Đạo đức & Truyền thống",
    "phap-luat": "Pháp luật & Quyền công dân",
    "ky-nang-song": "Kỹ năng sống & An toàn"
  };

  let selectedLessonId = null;
  let selectedSimId = "gsim-tree";
  let gexTopic = "all";
  let gexLevel = "all";
  let gexMode = "all";
  let gexIdx = 0;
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

    if (route === "gdcd-home") renderHome();
    else if (route === "gdcd-lessons") renderLessons();
    else if (route === "gdcd-situations") renderSituations();
    else if (route === "gdcd-lifeskills") renderLifeSkills();
    else if (route === "gdcd-exercises") renderExercises();
    else if (route === "gdcd-exams") renderExams(opts);
    else if (route === "gdcd-progress") renderProgress();
    else if (route === "gdcd-settings") renderSettings();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ GDCD 8
  function renderHome() {
    const gc = window.Math8State.getGdcdContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getGdcdStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = gc.curriculum[0]?.lessons[0];
    outer: for (const ch of gc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.gdcdCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    const el = mainEl();
    el.innerHTML = `
      <section class="hero-banner hero-gdcd">
        <h2>⚖️ Giáo Dục Công Dân Lớp 8 – Học Tốt &amp; Thực Hành</h2>
        <p>Lộ trình thực tế: Kiến thức nền → Câu chuyện &amp; Tình huống → Phân tích ra quyết định → Kỹ năng sống → Ôn thi hết môn.</p>
        <div class="form-row">
          <button class="btn btn-lg" id="gq-continue" style="background:#fff;color:#b45309">▶️ Học tiếp: ${nextLesson ? nextLesson.title.split(":")[0] : "Bài 1"}</button>
          <button class="btn" id="gq-sit" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">🌳 Luyện tình huống</button>
          <button class="btn" id="gq-story" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">📖 Xem câu chuyện</button>
          <button class="btn" id="gq-15p" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⏱️ Kiểm tra 15 phút</button>
          <button class="btn" id="gq-final" style="background:#fef08a;color:#7c2d12;border-color:#fef08a">🎓 Ôn thi hết môn</button>
        </div>
      </section>

      <section class="grid grid-4 mb-2">
        <div class="card stat-card">
          <span class="stat-label">📖 Bài đã học</span>
          <span class="stat-value" style="color:#d97706">${stats.doneLessons} / ${stats.totalLessons}</span>
          <div class="progress-track"><div class="progress-fill gdcd" style="width:${pct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">⭐ Điểm trung bình</span>
          <span class="stat-value" style="color:#d97706">${stats.avgScore} / 10</span>
          <span class="text-muted" style="font-size:0.82rem">Từ bài tập &amp; kiểm tra GDCD</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">🔥 Chuỗi ngày học</span>
          <span class="stat-value" style="color:#dc2626">${stats.streak} ngày</span>
          <span class="text-muted" style="font-size:0.82rem">Sống đẹp &amp; chuẩn mực mỗi ngày!</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">✍️ Bài tập còn lại</span>
          <span class="stat-value" style="color:#d97706">${stats.remainingEx} / ${stats.totalEx}</span>
          <span class="text-muted" style="font-size:0.82rem">Đã hoàn thành: ${stats.correctEx} câu</span>
        </div>
      </section>

      <section class="card">
        <div class="flex-between mb-1">
          <h3 style="margin:0">🗺️ Lộ trình học GDCD 8 theo tuần &amp; theo chương</h3>
          <span class="badge badge-gdcd">${pct}% hoàn thành</span>
        </div>
        <div class="grid grid-2">
          ${gc.curriculum.map((ch) => {
            const done = ch.lessons.filter((l) => state.gdcdCompletedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const chPct = total ? Math.round((done / total) * 100) : 0;
            return `
              <div class="card" style="padding:1rem;background:var(--surface-2)">
                <div class="flex-between mb-1">
                  <span class="badge badge-gdcd">${ch.week}</span>
                  <span class="badge ${done === total ? "badge-success" : ""}">${done}/${total} bài</span>
                </div>
                <h4 style="margin:0.25rem 0">${ch.title}</h4>
                <p class="text-muted" style="font-size:0.85rem;margin:0 0 0.75rem">${ch.description}</p>
                <div class="progress-track mb-1"><div class="progress-fill gdcd" style="width:${chPct}%"></div></div>
                <button class="btn btn-sm btn-gdcd gdcd-open-ch" data-lesson="${ch.lessons[0]?.id || ""}">Vào học →</button>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;

    el.querySelector("#gq-continue").onclick = () => window.StudyApp.navigate("gdcd-lessons", { lessonId: nextLesson?.id });
    el.querySelector("#gq-sit").onclick = () => window.StudyApp.navigate("gdcd-situations");
    el.querySelector("#gq-story").onclick = () => window.StudyApp.navigate("gdcd-lessons", { lessonId: nextLesson?.id });
    el.querySelector("#gq-15p").onclick = () => window.StudyApp.navigate("gdcd-exams", { startExamId: "gdcd-15p" });
    el.querySelector("#gq-final").onclick = () => window.StudyApp.navigate("gdcd-exams", { startExamId: "gdcd-final" });
    el.querySelectorAll(".gdcd-open-ch").forEach((b) => {
      b.onclick = () => window.StudyApp.navigate("gdcd-lessons", { lessonId: b.dataset.lesson });
    });
  }

  // 2. BÀI HỌC TRỰC QUAN
  function renderLessons() {
    const gc = window.Math8State.getGdcdContent();
    const state = window.Math8State.get();
    const allLessons = gc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.gdcdCompletedLessons.includes(lesson.id);

    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">📖 Mục lục Bài học GDCD 8</h3>
          ${gc.curriculum.map((ch) => `
            <div style="margin-bottom:0.5rem">
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:0.4rem 0">${ch.title}</div>
              ${ch.lessons.map((ls) => {
                const done = state.gdcdCompletedLessons.includes(ls.id);
                return `
                  <button class="list-item-btn ${ls.id === lesson.id ? "active" : ""}" data-glesson="${ls.id}">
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
              <span class="badge badge-gdcd">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0">${lesson.title}</h2>
            </div>
            <div class="form-row">
              <button id="gtts-btn" class="btn btn-sm">🔊 Đọc bài</button>
              <button id="gtoggle-done" class="btn btn-sm ${isDone ? "btn-success" : "btn-gdcd"}">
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

          <h3>2. Biểu hiện &amp; Ý nghĩa của phẩm chất / chuẩn mực</h3>
          <div class="callout callout-success">${lesson.conceptManifestMeaning}</div>

          <h3>3. Câu chuyện &amp; Tình huống thực tế</h3>
          <div class="quote-box" style="font-style:normal;border-left-color:#d97706">📖 ${lesson.storyExample}</div>

          <h3>4. Liên hệ Gia đình, Nhà trường &amp; Cộng đồng</h3>
          <p>${lesson.connections}</p>

          <div class="callout callout-warning">💛 <strong>An toàn tâm lí &amp; Hỗ trợ:</strong> ${lesson.safetyNote}</div>

          <div class="form-row mt-2">
            <button id="gbtn-simple" class="btn btn-sm">💡 Giải thích đơn giản hơn</button>
            <button id="gbtn-adv" class="btn btn-sm btn-gdcd">🔍 Phân tích nâng cao</button>
          </div>
          <div id="gextra-box" class="mt-1"></div>

          <div class="card mt-2" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">⚡ Kiểm tra nhanh sau bài học</h4>
            <p style="margin:0 0 0.5rem">${lesson.quickCheck.question}</p>
            <div class="option-list" id="gqc-options">
              ${lesson.quickCheck.options.map((op, i) => `
                <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
              `).join("")}
            </div>
            <div id="gqc-fb"></div>
          </div>
        </article>
      </div>
    `;

    el.querySelectorAll("[data-glesson]").forEach((b) => {
      b.onclick = () => { selectedLessonId = b.dataset.glesson; renderLessons(); };
    });
    el.querySelector("#gtoggle-done").onclick = () => {
      window.Math8State.toggleGdcdLessonComplete(lesson.id);
      renderLessons();
    };
    el.querySelector("#gtts-btn").onclick = () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.join(". ")}. Câu chuyện: ${lesson.storyExample}`;
      window.Math8Utils.speakVietnamese(text);
    };

    const extraBox = el.querySelector("#gextra-box");
    el.querySelector("#gbtn-simple").onclick = () => {
      extraBox.innerHTML = `<div class="callout"><strong>💡 Giải thích đơn giản hơn:</strong><br/>${lesson.simpleExplain}</div>`;
    };
    el.querySelector("#gbtn-adv").onclick = () => {
      extraBox.innerHTML = `<div class="callout callout-success"><strong>🔍 Phân tích chuyên sâu:</strong><br/>${lesson.advancedAnalysis}</div>`;
    };

    const qcBtns = el.querySelectorAll("#gqc-options .option-btn");
    const qcFb = el.querySelector("#gqc-fb");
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

  // 3. TÌNH HUỐNG & MÔ PHỎNG TRỰC QUAN
  function renderSituations() {
    const sims = window.Gdcd8Sims.list;
    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">🌳 Mô phỏng GDCD (${sims.length})</h3>
          ${sims.map((s) => `
            <button class="list-item-btn ${s.id === selectedSimId ? "active" : ""}" data-gsim="${s.id}">
              <strong>${s.icon} ${s.title}</strong>
            </button>
          `).join("")}
        </aside>
        <section id="gsim-container"></section>
      </div>
    `;
    window.Gdcd8Sims.renderSimulation(el.querySelector("#gsim-container"), selectedSimId, "guided");
    el.querySelectorAll("[data-gsim]").forEach((b) => {
      b.onclick = () => { selectedSimId = b.dataset.gsim; renderSituations(); };
    });
  }

  // 4. KỸ NĂNG SỐNG HUB
  function renderLifeSkills() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🤝 Thực hành Kỹ năng sống &amp; An toàn tâm lí</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Xử lí tình huống nhạy cảm, giao tiếp hòa bình và khám phá Ngôi nhà Quyền &amp; Nghĩa vụ.</p>
          </div>
          <div class="form-row">
            <button id="gk-room-btn" class="btn btn-sm btn-gdcd">🛡️ Phòng xử lí tình huống</button>
            <button id="gk-dlg-btn" class="btn btn-sm">💬 Mô phỏng hội thoại</button>
            <button id="gk-house-btn" class="btn btn-sm">🏠 Ngôi nhà Quyền &amp; Nghĩa vụ</button>
          </div>
        </div>
      </div>
      <div id="gk-mount"></div>
    `;
    const mount = el.querySelector("#gk-mount");
    window.Gdcd8Sims.renderSimulation(mount, "gsim-room", "guided");
    el.querySelector("#gk-room-btn").onclick = () => window.Gdcd8Sims.renderSimulation(mount, "gsim-room", "guided");
    el.querySelector("#gk-dlg-btn").onclick = () => window.Gdcd8Sims.renderSimulation(mount, "gsim-dialogue", "guided");
    el.querySelector("#gk-house-btn").onclick = () => window.Gdcd8Sims.renderSimulation(mount, "gsim-house", "guided");
  }

  // 5. BÀI TẬP & LUYỆN TẬP (54 BÀI)
  function renderExercises() {
    const gc = window.Math8State.getGdcdContent();
    const state = window.Math8State.get();
    let list = gc.exercises.slice();

    if (gexTopic !== "all") list = list.filter((e) => e.topicKey === gexTopic);
    if (gexLevel !== "all") list = list.filter((e) => e.level === gexLevel);
    if (gexMode === "weak") {
      list = list.filter((e) => {
        const h = state.gdcdExerciseHistory[e.id];
        return !h || !h.lastCorrect;
      });
    }

    if (gexIdx >= list.length) gexIdx = 0;
    const ex = list[gexIdx];

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <h2 style="margin:0">✍️ Ngân hàng Bài tập GDCD 8 (${gc.exercises.length} bài)</h2>
          <button id="gex-personal" class="btn btn-sm ${gexMode === "weak" ? "btn-warning" : ""}">🎯 Luyện tập cá nhân hóa (Câu hay sai / chưa làm)</button>
        </div>
        <div class="grid grid-3">
          <div>
            <label style="font-size:0.85rem;font-weight:600">Chủ đề</label>
            <select id="gex-topic">
              <option value="all">Tất cả chủ đề</option>
              ${Object.entries(GDCD_TOPICS).map(([k, v]) => `<option value="${k}" ${gexTopic === k ? "selected" : ""}>${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Mức độ</label>
            <select id="gex-level">
              <option value="all">Tất cả mức độ</option>
              ${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Phân tích tình huống và ra quyết định"].map((lv) => `<option value="${lv}" ${gexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Danh sách lọc (${list.length} bài)</label>
            <select id="gex-jump">
              ${list.map((item, idx) => {
                const h = state.gdcdExerciseHistory[item.id];
                const mark = h ? (h.lastCorrect ? "✅" : "❌") : "○";
                return `<option value="${idx}" ${idx === gexIdx ? "selected" : ""}>${mark} Câu ${idx + 1}: ${item.type} (${item.level})</option>`;
              }).join("")}
            </select>
          </div>
        </div>
      </div>

      ${ex ? renderGexCard(ex, gexIdx, list.length) : `<div class="card"><p>Không có bài tập nào khớp bộ lọc hiện tại.</p></div>`}
    `;

    el.querySelector("#gex-topic").onchange = (e) => { gexTopic = e.target.value; gexIdx = 0; renderExercises(); };
    el.querySelector("#gex-level").onchange = (e) => { gexLevel = e.target.value; gexIdx = 0; renderExercises(); };
    el.querySelector("#gex-personal").onclick = () => { gexMode = gexMode === "weak" ? "all" : "weak"; gexIdx = 0; renderExercises(); };
    const jSel = el.querySelector("#gex-jump");
    if (jSel) jSel.onchange = (e) => { gexIdx = Number(e.target.value); renderExercises(); };

    if (ex) bindGexEvents(ex, list);
  }

  function renderGexCard(ex, idx, total) {
    const hasOptions = Array.isArray(ex.options);
    return `
      <div class="card" id="active-gex-card">
        <div class="flex-between mb-1">
          <div class="form-row">
            <span class="badge badge-gdcd">${ex.chapter}</span>
            <span class="badge badge-warning">${ex.level}</span>
            <span class="badge">${ex.type}</span>
          </div>
          <span>Bài <strong>${idx + 1}</strong> / ${total}</span>
        </div>
        <h3 style="margin:0.6rem 0">${ex.question}</h3>
        ${hasOptions ? `
          <div class="option-list" id="gex-options">
            ${ex.options.map((op, i) => `
              <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
            `).join("")}
          </div>
        ` : ex.typeWriteCheck ? `
          <textarea id="gex-text-input" placeholder="Viết đoạn văn suy nghĩ / bài học của em tại đây..."></textarea>
          <button id="gex-submit-text" class="btn btn-gdcd mt-1">Kiểm tra ý chính &amp; Xem gợi ý</button>
        ` : `
          <div class="form-row mb-1">
            <input id="gex-text-input" class="input" style="max-width:340px" placeholder="Nhập câu trả lời..." />
            <button id="gex-submit-text" class="btn btn-gdcd">Kiểm tra</button>
          </div>
        `}
        <div id="gex-feedback" class="mt-1"></div>
        <div class="flex-between mt-2">
          <div class="form-row">
            <button id="gex-hint-btn" class="btn btn-sm">💡 Gợi ý từng bước</button>
            <button id="gex-sol-btn" class="btn btn-sm">📖 Xem lời giải chi tiết</button>
            <button id="gex-sim-btn" class="btn btn-sm">🔁 Làm lại bài tương tự</button>
          </div>
          <div class="form-row">
            <button id="gex-prev-btn" class="btn btn-sm" ${idx === 0 ? "disabled" : ""}>← Trước</button>
            <button id="gex-next-btn" class="btn btn-sm btn-gdcd" ${idx >= total - 1 ? "disabled" : ""}>Tiếp →</button>
          </div>
        </div>
        <div id="gex-extra" class="mt-1"></div>
      </div>
    `;
  }

  function bindGexEvents(ex, list) {
    const el = mainEl();
    const fb = el.querySelector("#gex-feedback");
    const extra = el.querySelector("#gex-extra");
    let hintStep = 0;

    function onResult(isCorrect) {
      window.Math8State.recordGdcdExercise(ex, isCorrect);
      if (isCorrect) {
        fb.innerHTML = `<div class="callout callout-success">🎉 <strong>Chính xác / Chuẩn mực!</strong> Bạn đã xử lí đúng bài này.</div>`;
      } else {
        fb.innerHTML = `
          <div class="callout callout-danger">
            <strong>❌ Chưa phù hợp.</strong> Hãy phân tích theo 5 bước gợi ý:<br/>
            <ol style="margin:0.4rem 0 0;padding-left:1.25rem">${ex.hints.map((h) => `<li>${h}</li>`).join("")}</ol>
          </div>
        `;
      }
    }

    if (Array.isArray(ex.options)) {
      const btns = el.querySelectorAll("#gex-options .option-btn");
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
      el.querySelector("#gex-submit-text").onclick = () => {
        const val = el.querySelector("#gex-text-input").value.trim().toLowerCase();
        const accepts = (ex.accepts || [ex.answerText]).map((s) => s.toLowerCase());
        const ok = ex.typeWriteCheck ? (val.length >= 30 && accepts.some((a) => val.includes(a))) : accepts.includes(val);
        onResult(ok);
      };
    }

    el.querySelector("#gex-hint-btn").onclick = () => {
      hintStep = Math.min(ex.hints.length, hintStep + 1);
      extra.innerHTML = `
        <div class="callout callout-warning">
          <strong>💡 Gợi ý (${hintStep}/${ex.hints.length}):</strong>
          <ol style="margin:0.3rem 0 0;padding-left:1.2rem">${ex.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol>
        </div>
      `;
    };
    el.querySelector("#gex-sol-btn").onclick = () => {
      extra.innerHTML = `<div class="callout callout-success"><strong>📖 Lời giải chi tiết:</strong><br/>${ex.solution}</div>`;
    };
    el.querySelector("#gex-sim-btn").onclick = () => {
      const altIdx = list.findIndex((item, i) => i !== gexIdx && item.topicKey === ex.topicKey);
      if (altIdx >= 0) { gexIdx = altIdx; renderExercises(); }
      else { window.Math8Utils.showToast("Hãy mở rộng bộ lọc để làm thêm bài tương tự!"); }
    };
    el.querySelector("#gex-prev-btn").onclick = () => { if (gexIdx > 0) { gexIdx--; renderExercises(); } };
    el.querySelector("#gex-next-btn").onclick = () => { if (gexIdx < list.length - 1) { gexIdx++; renderExercises(); } };
  }

  // 6. KIỂM TRA & ÔN THI HẾT MÔN GDCD
  function renderExams(opts = {}) {
    const gc = window.Math8State.getGdcdContent();
    const state = window.Math8State.get();

    if (opts.startExamId) {
      const found = [...gc.exams.coreExams, ...state.gdcdSavedExams].find((e) => e.id === opts.startExamId);
      if (found) startExam(found);
    }
    if (activeExam) {
      renderActiveExam();
      return;
    }

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.3rem">📝 Kiểm tra &amp; Ôn thi hết môn GDCD 8</h2>
        <p class="text-muted" style="margin:0">Đề mẫu 15 phút, 45 phút, Ôn chương, Ôn thi hết môn và công cụ tạo đề ngẫu nhiên.</p>
      </div>

      <div class="grid grid-2 mb-2">
        ${gc.exams.coreExams.map((ex) => `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge badge-gdcd">⏱️ ${ex.durationMin} phút</span>
              <span class="badge badge-warning">${ex.level}</span>
            </div>
            <h3 style="margin:0.25rem 0">${ex.title}</h3>
            <p class="text-muted" style="font-size:0.9rem">${ex.description}</p>
            <button class="btn btn-gdcd start-gdcd-exam" data-id="${ex.id}">🚀 Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">🛠️ Tạo đề kiểm tra GDCD tùy chỉnh</h3>
        <div class="grid grid-3 mb-1">
          <div>
            <label>Chủ đề / Chương</label>
            <select id="gce-topic">
              <option value="all">Tổng hợp tất cả</option>
              ${Object.entries(GDCD_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Số câu hỏi</label>
            <select id="gce-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </div>
          <div>
            <label>Thời gian (phút)</label>
            <select id="gce-time"><option value="15">15 phút</option><option value="45" selected>45 phút</option></select>
          </div>
          <div>
            <label>Mức độ khó</label>
            <select id="gce-level">
              <option value="all">Hỗn hợp</option>
              <option value="easy">Dễ (Nhận biết &amp; Thông hiểu)</option>
              <option value="medium">Trung bình (Thông hiểu &amp; Vận dụng)</option>
              <option value="hard">Khó (Vận dụng cao &amp; Tình huống)</option>
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;padding-top:1.4rem">
            <input type="checkbox" id="gce-sit" checked style="width:auto" />
            <label for="gce-sit">Có câu xử lí tình huống / tự luận</label>
          </div>
        </div>
        <button id="gce-create" class="btn btn-gdcd">🎲 Tạo đề &amp; Làm bài ngay</button>
      </div>

      ${state.gdcdSavedExams.length ? `
        <div class="card">
          <h3 style="margin:0 0 0.5rem">💾 Đề đã lưu (${state.gdcdSavedExams.length})</h3>
          <div class="form-row">${state.gdcdSavedExams.map((se) => `<button class="btn btn-sm start-gsaved" data-id="${se.id}">📄 ${se.title}</button>`).join("")}</div>
        </div>
      ` : ""}
    `;

    el.querySelectorAll(".start-gdcd-exam").forEach((b) => {
      b.onclick = () => {
        const found = gc.exams.coreExams.find((e) => e.id === b.dataset.id);
        if (found) startExam(found);
      };
    });
    el.querySelectorAll(".start-gsaved").forEach((b) => {
      b.onclick = () => {
        const found = state.gdcdSavedExams.find((e) => e.id === b.dataset.id);
        if (found) startExam(found);
      };
    });
    el.querySelector("#gce-create").onclick = () => {
      const topic = el.querySelector("#gce-topic").value;
      const count = Number(el.querySelector("#gce-count").value);
      const time = Number(el.querySelector("#gce-time").value);
      const level = el.querySelector("#gce-level").value;
      const incSit = el.querySelector("#gce-sit").checked;

      let pool = gc.exercises.slice();
      if (topic !== "all") pool = pool.filter((e) => e.topicKey === topic);
      if (level === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (level === "medium") pool = pool.filter((e) => e.level === "Thông hiểu" || e.level === "Vận dụng");
      else if (level === "hard") pool = pool.filter((e) => e.level === "Vận dụng cao" || e.level === "Phân tích tình huống và ra quyết định");
      if (!incSit) pool = pool.filter((e) => !e.typeWriteCheck && e.type !== "Xử lí tình huống");

      if (pool.length === 0) pool = gc.exercises.slice();
      window.StudySafety.shuffle(pool);
      const picked = pool.slice(0, Math.min(count, pool.length)).map((e, i) => ({
        id: "gcust-" + i,
        type: Array.isArray(e.options) ? "mcq" : (e.typeWriteCheck ? "essay" : "fill"),
        topicKey: e.topicKey,
        points: Math.round((10 / Math.min(count, pool.length)) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || [e.answerText],
        solution: e.solution
      }));
      startExam({
        id: "gsaved-" + Date.now(),
        title: `Đề GDCD tùy chỉnh (${topic === "all" ? "Tổng hợp" : GDCD_TOPICS[topic]}, ${picked.length} câu)`,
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
      const tEl = document.getElementById("gexam-timer");
      if (tEl) tEl.textContent = formatTime(activeExam.secondsLeft);
      if (activeExam.secondsLeft <= 0) submitExam();
    }, 1000);
    renderActiveExam();
  }

  function renderActiveExam() {
    const { exam, answers, submitted, secondsLeft } = activeExam;
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div><h2 style="margin:0">${exam.title}</h2><small class="text-muted">Số câu: ${exam.questions.length} • Mức độ: ${exam.level}</small></div>
          <div class="form-row">
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="gexam-timer">${formatTime(secondsLeft)}</strong></span>
            <button id="gex-save-btn" class="btn btn-sm">💾 Lưu đề</button>
            <button id="gex-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card mb-2">
          <div class="flex-between mb-1">
            <strong>Câu ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge badge-gdcd">${GDCD_TOPICS[q.topicKey] || q.topicKey}</span>
          </div>
          <p>${q.question}</p>
          ${q.type === "mcq" ? `
            <div class="option-list">
              ${q.options.map((op, i) => `
                <button class="option-btn gexam-opt ${answers[q.id] === i ? "selected" : ""} ${submitted ? (i === q.answer ? "correct" : (answers[q.id] === i ? "wrong" : "")) : ""}" data-qid="${q.id}" data-i="${i}" ${submitted ? "disabled" : ""}>
                  <span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span>
                </button>
              `).join("")}
            </div>
          ` : q.type === "fill" ? `
            <input class="input gexam-fill" data-qid="${q.id}" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập câu trả lời..." ${submitted ? "disabled" : ""} />
          ` : `
            <textarea class="gexam-essay" data-qid="${q.id}" placeholder="Trình bày cách xử lí tình huống / tự luận..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ${q.rubric ? `<div class="callout mt-1"><strong>📋 Gợi ý chấm tự luận:</strong><ul style="margin:0.3rem 0 0;padding-left:1.2rem">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
          `}
          ${submitted ? `<div class="callout callout-success mt-1"><strong>Đáp án &amp; Giải thích:</strong> ${q.solution}</div>` : ""}
        </div>
      `).join("")}

      ${!submitted ? `<div class="card" style="text-align:center"><button id="gexam-submit" class="btn btn-gdcd btn-lg">📩 Nộp bài &amp; Chấm điểm</button></div>` : `<div id="gexam-summary"></div>`}
    `;

    el.querySelectorAll(".gexam-opt").forEach((b) => {
      b.onclick = () => { activeExam.answers[b.dataset.qid] = Number(b.dataset.i); renderActiveExam(); };
    });
    el.querySelectorAll(".gexam-fill, .gexam-essay").forEach((inp) => {
      inp.oninput = () => { activeExam.answers[inp.dataset.qid] = inp.value; };
    });
    el.querySelector("#gex-save-btn").onclick = () => {
      window.Math8State.saveGdcdCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề GDCD vào danh sách cá nhân!");
    };
    el.querySelector("#gex-exit-btn").onclick = () => {
      clearInterval(activeTimer);
      activeExam = null;
      renderExams();
    };
    const subBtn = el.querySelector("#gexam-submit");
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
    window.Math8State.recordGdcdExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN") });
    activeExam.summary = { score, maxScore, breakdown };
    renderActiveExam();
  }

  function renderExamSummary() {
    const box = document.getElementById("gexam-summary");
    if (!box) return;
    const { score, maxScore, breakdown } = activeExam.summary;
    const weak = Object.entries(breakdown).filter(([, v]) => v.total > 0 && v.earned / v.total < 0.7).map(([k]) => GDCD_TOPICS[k] || k);
    box.innerHTML = `
      <div class="card callout-success">
        <h2>📊 Kết quả bài làm: ${score} / ${maxScore} điểm (${Math.round((score / maxScore) * 100)}%)</h2>
        <ul>${Object.entries(breakdown).map(([k, v]) => `<li><strong>${GDCD_TOPICS[k] || k}:</strong> ${Math.round(v.earned * 10) / 10} / ${v.total} điểm</li>`).join("")}</ul>
        <p><strong>🎯 Lộ trình ôn tập đề xuất:</strong> ${weak.length ? `Bạn nên ôn thêm phần: <strong>${weak.join(", ")}</strong>.` : "Tuyệt vời! Bạn đã nắm vững cả Đạo đức, Pháp luật và Kỹ năng sống."}</p>
        <button id="gexam-retake" class="btn btn-gdcd">🔄 Làm lại đề này</button>
      </div>
    `;
    box.querySelector("#gexam-retake").onclick = () => startExam(activeExam.exam);
  }

  // 7. TIẾN ĐỘ GDCD
  function renderProgress() {
    const gc = window.Math8State.getGdcdContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getGdcdStats();

    const topicStats = {};
    gc.exercises.forEach((ex) => {
      if (!topicStats[ex.topicKey]) topicStats[ex.topicKey] = { total: 0, ok: 0 };
      topicStats[ex.topicKey].total += 1;
      if (state.gdcdExerciseHistory[ex.id]?.lastCorrect) topicStats[ex.topicKey].ok += 1;
    });

    const badges = [
      { icon: "⚖️", name: "Công dân gương mẫu (1 bài)", ok: stats.doneLessons >= 1 },
      { icon: "🌳", name: "Xử lí tinh tế (15 bài tập)", ok: stats.correctEx >= 15 },
      { icon: "🛡️", name: "Kỹ năng vững vàng (30 bài)", ok: stats.correctEx >= 30 },
      { icon: "🔥", name: "Chăm chỉ (3 ngày)", ok: stats.streak >= 3 }
    ];

    mainEl().innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.5rem">📊 Tiến độ Học tập GDCD 8</h2>
        <div class="form-row">${badges.map((b) => `<span class="badge ${b.ok ? "badge-success" : ""}" style="opacity:${b.ok ? 1 : 0.45};padding:0.45rem 0.75rem">${b.icon} ${b.name} ${b.ok ? "✓" : ""}</span>`).join("")}</div>
      </div>
      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">📈 Mức độ thành thạo từng lĩnh vực</h3>
        <div class="grid grid-3">
          ${Object.entries(topicStats).map(([k, v]) => {
            const pct = v.total ? Math.round((v.ok / v.total) * 100) : 0;
            return `<div><div class="flex-between"><strong>${GDCD_TOPICS[k] || k}</strong><span>${v.ok}/${v.total} (${pct}%)</span></div><div class="progress-track mt-1"><div class="progress-fill gdcd" style="width:${pct}%"></div></div></div>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 0.5rem">📝 Lịch sử kiểm tra GDCD</h3>
        ${state.gdcdExamHistory.length === 0 ? `<p class="text-muted">Chưa có bài kiểm tra nào.</p>` : `
          <div class="table-wrap"><table><thead><tr><th>Đề thi</th><th>Điểm</th><th>Ngày</th></tr></thead><tbody>
            ${state.gdcdExamHistory.map((e) => `<tr><td>${e.title}</td><td><strong>${e.score}/${e.maxScore}</strong></td><td>${e.date}</td></tr>`).join("")}
          </tbody></table></div>
        `}
      </div>
    `;
  }

  // 8. CÀI ĐẶT & CẤU HÌNH NỘI DUNG GDCD
  function renderSettings() {
    const state = window.Math8State.get();
    const gc = window.Math8State.getGdcdContent();
    const el = mainEl();

    el.innerHTML = `
      <div class="grid grid-2 mb-2">
        <div class="card">
          <h3 style="margin:0 0 0.75rem">🎨 Giao diện &amp; Cỡ chữ</h3>
          <div class="form-row mb-1">
            <button id="gset-light" class="btn btn-sm ${state.settings.theme === "light" ? "btn-gdcd" : ""}">☀️ Sáng</button>
            <button id="gset-dark" class="btn btn-sm ${state.settings.theme === "dark" ? "btn-gdcd" : ""}">🌙 Tối</button>
          </div>
          <div class="form-row">
            ${[["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"], ["xl", "Rất lớn"]].map(([k, lb]) => `
              <button class="btn btn-sm gset-font ${state.settings.fontSize === k ? "btn-gdcd" : ""}" data-font="${k}">${lb}</button>
            `).join("")}
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 0.75rem">💾 Sao lưu &amp; Khôi phục (JSON)</h3>
          <div class="form-row">
            <button id="gexp-json" class="btn btn-gdcd btn-sm">⬇️ Xuất dữ liệu JSON</button>
            <label class="btn btn-sm" style="cursor:pointer">⬆️ Nhập file JSON<input id="gimp-json" type="file" accept=".json" hidden /></label>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0">⚙️ Cấu hình nội dung GDCD 8 (JSON)</h3>
            <small class="text-muted">Cập nhật hoặc thay thế chương, bài học, mục tiêu theo bộ sách giáo khoa của bạn.</small>
          </div>
          <button id="gcfg-reset" class="btn btn-sm">↩️ Khôi phục mặc định</button>
        </div>
        <textarea id="gcfg-json" class="mono" style="min-height:240px;font-size:0.82rem">${window.Math8Utils.escapeHtml(JSON.stringify(gc.curriculum, null, 2))}</textarea>
        <button id="gcfg-save" class="btn btn-gdcd mt-1">💾 Lưu cấu hình GDCD</button>
      </div>
    `;

    el.querySelector("#gset-light").onclick = () => { window.Math8State.setTheme("light"); renderSettings(); };
    el.querySelector("#gset-dark").onclick = () => { window.Math8State.setTheme("dark"); renderSettings(); };
    el.querySelectorAll(".gset-font").forEach((b) => { b.onclick = () => { window.Math8State.setFontSize(b.dataset.font); renderSettings(); }; });
    el.querySelector("#gexp-json").onclick = () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "studyai-lop8-tien-do.json"; a.click();
    };
    el.querySelector("#gimp-json").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { window.Math8State.importJSON(r.result); window.Math8Utils.showToast("Đã nhập dữ liệu thành công!"); render("gdcd-home"); } catch (err) { window.Math8Utils.showToast("JSON lỗi: " + err.message); } };
      r.readAsText(f);
    };
    el.querySelector("#gcfg-save").onclick = () => {
      try {
        const parsed = JSON.parse(el.querySelector("#gcfg-json").value);
        if (!Array.isArray(parsed)) throw new Error("Phải là mảng các chương.");
        window.Math8State.setGdcdCustomContent({ curriculum: parsed });
        window.Math8Utils.showToast("Đã lưu cấu hình GDCD!");
      } catch (err) { window.Math8Utils.showToast("Lỗi JSON: " + err.message); }
    };
    el.querySelector("#gcfg-reset").onclick = () => { window.Math8State.setGdcdCustomContent(null); window.Math8Utils.showToast("Đã khôi phục mặc định."); renderSettings(); };
  }

  window.Gdcd8App = { render };
})();
