(function () {
  const HOA_TOPICS = {
    "nguyen-tu": "Nguyên tử, CTHH & Hóa trị",
    "phan-ung": "Phản ứng & PTHH",
    "mol": "Mol & Tính toán Hóa học",
    "dung-dich": "Dung dịch & Nồng độ",
    "hop-chat": "Oxit, Axit, Bazơ, Muối & pH"
  };

  let selectedLessonId = null;
  let selectedSimId = "hsim-atom";
  let hexTopic = "all";
  let hexLevel = "all";
  let hexMode = "all";
  let hexIdx = 0;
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

    if (route === "hoa-home") renderHome();
    else if (route === "hoa-lessons") renderLessons();
    else if (route === "hoa-simulations") renderSimulations();
    else if (route === "hoa-exercises") renderExercises();
    else if (route === "hoa-lab") renderLabHub();
    else if (route === "hoa-exams") renderExams(opts);
    else if (route === "hoa-progress") renderProgress();
    else if (route === "hoa-settings") renderSettings();

    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ HÓA HỌC 8
  function renderHome() {
    const hc = window.Math8State.getHoaContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getHoaStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = hc.curriculum[0]?.lessons[0];
    outer: for (const ch of hc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.hoaCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    const el = mainEl();
    el.innerHTML = `
      <section class="hero-banner hero-hoa">
        <h2>⚗️ Hóa Học Lớp 8 – Học Tốt &amp; Thực Hành</h2>
        <p>Lộ trình trực quan: Lý thuyết &amp; Mô hình nguyên tử → Cân bằng PTHH → Thí nghiệm mô phỏng an toàn → Tính theo Mol &amp; Dung dịch → Ôn thi hết môn.</p>
        <div class="form-row">
          <button class="btn btn-lg" id="hq-continue" style="background:#fff;color:#047857">▶️ Học tiếp: ${nextLesson ? nextLesson.title.split(":")[0] : "Bài 1"}</button>
          <button class="btn" id="hq-ex" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">✍️ Luyện bài tập</button>
          <button class="btn" id="hq-lab" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">🧪 Làm thí nghiệm</button>
          <button class="btn" id="hq-15p" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⏱️ Kiểm tra 15 phút</button>
          <button class="btn" id="hq-final" style="background:#f59e0b;color:#111827;border-color:#f59e0b">🎓 Ôn thi hết môn</button>
        </div>
      </section>

      <section class="grid grid-4 mb-2">
        <div class="card stat-card">
          <span class="stat-label">📖 Bài đã học</span>
          <span class="stat-value" style="color:#059669">${stats.doneLessons} / ${stats.totalLessons}</span>
          <div class="progress-track"><div class="progress-fill hoa" style="width:${pct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">⭐ Điểm trung bình</span>
          <span class="stat-value" style="color:#059669">${stats.avgScore} / 10</span>
          <span class="text-muted" style="font-size:0.82rem">Từ bài tập &amp; kiểm tra Hóa</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">🔥 Chuỗi ngày học</span>
          <span class="stat-value" style="color:#d97706">${stats.streak} ngày</span>
          <span class="text-muted" style="font-size:0.82rem">Khám phá Hóa học mỗi ngày!</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">✍️ Bài tập còn lại</span>
          <span class="stat-value" style="color:#059669">${stats.remainingEx} / ${stats.totalEx}</span>
          <span class="text-muted" style="font-size:0.82rem">Đã hoàn thành: ${stats.correctEx} câu</span>
        </div>
      </section>

      <section class="card">
        <div class="flex-between mb-1">
          <h3 style="margin:0">🗺️ Lộ trình học Hóa học 8 theo tuần &amp; theo chương</h3>
          <span class="badge badge-hoa">${pct}% hoàn thành</span>
        </div>
        <div class="grid grid-3">
          ${hc.curriculum.map((ch) => {
            const done = ch.lessons.filter((l) => state.hoaCompletedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const chPct = total ? Math.round((done / total) * 100) : 0;
            return `
              <div class="card" style="padding:1rem;background:var(--surface-2)">
                <div class="flex-between mb-1">
                  <span class="badge badge-hoa">${ch.week}</span>
                  <span class="badge ${done === total ? "badge-success" : ""}">${done}/${total} bài</span>
                </div>
                <h4 style="margin:0.25rem 0">${ch.title}</h4>
                <p class="text-muted" style="font-size:0.85rem;margin:0 0 0.75rem">${ch.description}</p>
                <div class="progress-track mb-1"><div class="progress-fill hoa" style="width:${chPct}%"></div></div>
                <button class="btn btn-sm btn-hoa hoa-open-ch" data-lesson="${ch.lessons[0]?.id || ""}">Vào học →</button>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;

    el.querySelector("#hq-continue").onclick = () => window.StudyApp.navigate("hoa-lessons", { lessonId: nextLesson?.id });
    el.querySelector("#hq-ex").onclick = () => window.StudyApp.navigate("hoa-exercises");
    el.querySelector("#hq-lab").onclick = () => window.StudyApp.navigate("hoa-lab");
    el.querySelector("#hq-15p").onclick = () => window.StudyApp.navigate("hoa-exams", { startExamId: "hoa-15p" });
    el.querySelector("#hq-final").onclick = () => window.StudyApp.navigate("hoa-exams", { startExamId: "hoa-final" });
    el.querySelectorAll(".hoa-open-ch").forEach((b) => {
      b.onclick = () => window.StudyApp.navigate("hoa-lessons", { lessonId: b.dataset.lesson });
    });
  }

  // 2. LÝ THUYẾT TRỰC QUAN
  function renderLessons() {
    const hc = window.Math8State.getHoaContent();
    const state = window.Math8State.get();
    const allLessons = hc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedLessonId || !allLessons.some((l) => l.id === selectedLessonId)) {
      selectedLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedLessonId);
    const isDone = state.hoaCompletedLessons.includes(lesson.id);

    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">📖 Mục lục Hóa học 8</h3>
          ${hc.curriculum.map((ch) => `
            <div style="margin-bottom:0.5rem">
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:0.4rem 0">${ch.title}</div>
              ${ch.lessons.map((ls) => {
                const done = state.hoaCompletedLessons.includes(ls.id);
                return `
                  <button class="list-item-btn ${ls.id === lesson.id ? "active" : ""}" data-hlesson="${ls.id}">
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
              <span class="badge badge-hoa">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0">${lesson.title}</h2>
            </div>
            <div class="form-row">
              <button id="htts-btn" class="btn btn-sm">🔊 Đọc bài</button>
              <button id="htoggle-done" class="btn btn-sm ${isDone ? "btn-success" : "btn-hoa"}">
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

          <h3>2. Sơ đồ / Mô hình minh họa</h3>
          <div class="svg-diagram-box">${lesson.svgDiagram}</div>

          <h3 class="mt-2">3. Công thức, Ký hiệu &amp; Điều kiện phản ứng</h3>
          <div class="callout callout-success">
            <ul style="margin:0;padding-left:1.25rem">${lesson.formulas.map((f) => `<li>${f}</li>`).join("")}</ul>
          </div>

          <h3>4. Ví dụ thực tế trong đời sống</h3>
          <div class="callout callout-warning">${lesson.realLife}</div>

          <div class="callout callout-danger">🛡️ <strong>Lưu ý an toàn:</strong> ${lesson.safetyNote}</div>

          <div class="form-row mt-2">
            <button id="hbtn-simple" class="btn btn-sm">💡 Giải thích đơn giản hơn</button>
            <button id="hbtn-adv" class="btn btn-sm btn-hoa">🔍 Phân tích nâng cao</button>
          </div>
          <div id="hextra-box" class="mt-1"></div>

          <div class="card mt-2" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">⚡ Kiểm tra nhanh sau bài học</h4>
            <p style="margin:0 0 0.5rem">${lesson.quickCheck.question}</p>
            <div class="option-list" id="hqc-options">
              ${lesson.quickCheck.options.map((op, i) => `
                <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
              `).join("")}
            </div>
            <div id="hqc-fb"></div>
          </div>
        </article>
      </div>
    `;

    el.querySelectorAll("[data-hlesson]").forEach((b) => {
      b.onclick = () => { selectedLessonId = b.dataset.hlesson; renderLessons(); window.Math8Utils.renderMath(el); };
    });
    el.querySelector("#htoggle-done").onclick = () => {
      window.Math8State.toggleHoaLessonComplete(lesson.id);
      renderLessons();
      window.Math8Utils.renderMath(el);
    };
    el.querySelector("#htts-btn").onclick = () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.join(". ")}. Lưu ý an toàn: ${lesson.safetyNote}`;
      window.Math8Utils.speakVietnamese(text);
    };

    const extraBox = el.querySelector("#hextra-box");
    el.querySelector("#hbtn-simple").onclick = () => {
      extraBox.innerHTML = `<div class="callout"><strong>💡 Giải thích đơn giản hơn:</strong><br/>${lesson.simpleExplain}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };
    el.querySelector("#hbtn-adv").onclick = () => {
      extraBox.innerHTML = `<div class="callout callout-success"><strong>🔍 Phân tích chuyên sâu:</strong><br/>${lesson.advancedAnalysis}</div>`;
      window.Math8Utils.renderMath(extraBox);
    };

    const qcBtns = el.querySelectorAll("#hqc-options .option-btn");
    const qcFb = el.querySelector("#hqc-fb");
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
    const sims = window.Hoa8Sims.list;
    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">⚛️ Mô phỏng Hóa học (${sims.length})</h3>
          ${sims.map((s) => `
            <button class="list-item-btn ${s.id === selectedSimId ? "active" : ""}" data-hsim="${s.id}">
              <strong>${s.icon} ${s.title}</strong>
            </button>
          `).join("")}
        </aside>
        <section id="hsim-container"></section>
      </div>
    `;
    window.Hoa8Sims.renderSimulation(el.querySelector("#hsim-container"), selectedSimId, "guided");
    el.querySelectorAll("[data-hsim]").forEach((b) => {
      b.onclick = () => { selectedSimId = b.dataset.hsim; renderSimulations(); };
    });
  }

  // 4. PHÒNG THÍ NGHIỆM ẢO HUB
  function renderLabHub() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🧪 Phòng Thí nghiệm Ảo &amp; Thực hành Hóa học</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Thực hành trộn hóa chất an toàn, quan sát phản ứng bọt khí/kết tủa và kiểm tra thang pH.</p>
          </div>
          <div class="form-row">
            <button id="hl-lab-btn" class="btn btn-sm btn-hoa">🧪 Phòng PTN Ảo</button>
            <button id="hl-rxn-btn" class="btn btn-sm">🫧 Phản ứng trực quan</button>
            <button id="hl-ph-btn" class="btn btn-sm">🎨 Thang pH &amp; Quỳ tím</button>
            <button id="hl-sol-btn" class="btn btn-sm">🥤 Dung dịch &amp; Nồng độ</button>
          </div>
        </div>
      </div>
      <div id="hl-mount"></div>
    `;
    const mount = el.querySelector("#hl-mount");
    window.Hoa8Sims.renderSimulation(mount, "hsim-lab", "guided");
    el.querySelector("#hl-lab-btn").onclick = () => window.Hoa8Sims.renderSimulation(mount, "hsim-lab", "guided");
    el.querySelector("#hl-rxn-btn").onclick = () => window.Hoa8Sims.renderSimulation(mount, "hsim-reaction", "guided");
    el.querySelector("#hl-ph-btn").onclick = () => window.Hoa8Sims.renderSimulation(mount, "hsim-ph", "guided");
    el.querySelector("#hl-sol-btn").onclick = () => window.Hoa8Sims.renderSimulation(mount, "hsim-solution", "guided");
  }

  // 5. BÀI TẬP & LUYỆN TẬP (62 BÀI)
  function renderExercises() {
    const hc = window.Math8State.getHoaContent();
    const state = window.Math8State.get();
    let list = hc.exercises.slice();

    if (hexTopic !== "all") list = list.filter((e) => e.topicKey === hexTopic);
    if (hexLevel !== "all") list = list.filter((e) => e.level === hexLevel);
    if (hexMode === "weak") {
      list = list.filter((e) => {
        const h = state.hoaExerciseHistory[e.id];
        return !h || !h.lastCorrect;
      });
    }

    if (hexIdx >= list.length) hexIdx = 0;
    const ex = list[hexIdx];

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <h2 style="margin:0">✍️ Ngân hàng Bài tập Hóa học 8 (${hc.exercises.length} bài)</h2>
          <button id="hex-personal" class="btn btn-sm ${hexMode === "weak" ? "btn-warning" : ""}">🎯 Luyện tập cá nhân hóa (Câu hay sai / chưa làm)</button>
        </div>
        <div class="grid grid-3">
          <div>
            <label style="font-size:0.85rem;font-weight:600">Chủ đề</label>
            <select id="hex-topic">
              <option value="all">Tất cả chủ đề</option>
              ${Object.entries(HOA_TOPICS).map(([k, v]) => `<option value="${k}" ${hexTopic === k ? "selected" : ""}>${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Mức độ</label>
            <select id="hex-level">
              <option value="all">Tất cả mức độ</option>
              ${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Tính toán hóa học"].map((lv) => `<option value="${lv}" ${hexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Danh sách lọc (${list.length} bài)</label>
            <select id="hex-jump">
              ${list.map((item, idx) => {
                const h = state.hoaExerciseHistory[item.id];
                const mark = h ? (h.lastCorrect ? "✅" : "❌") : "○";
                return `<option value="${idx}" ${idx === hexIdx ? "selected" : ""}>${mark} Câu ${idx + 1}: ${item.type} (${item.level})</option>`;
              }).join("")}
            </select>
          </div>
        </div>
      </div>

      ${ex ? renderHexCard(ex, hexIdx, list.length) : `<div class="card"><p>Không có bài tập nào khớp bộ lọc hiện tại.</p></div>`}
    `;

    el.querySelector("#hex-topic").onchange = (e) => { hexTopic = e.target.value; hexIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    el.querySelector("#hex-level").onchange = (e) => { hexLevel = e.target.value; hexIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    el.querySelector("#hex-personal").onclick = () => { hexMode = hexMode === "weak" ? "all" : "weak"; hexIdx = 0; renderExercises(); window.Math8Utils.renderMath(el); };
    const jSel = el.querySelector("#hex-jump");
    if (jSel) jSel.onchange = (e) => { hexIdx = Number(e.target.value); renderExercises(); window.Math8Utils.renderMath(el); };

    if (ex) bindHexEvents(ex, list);
  }

  function renderHexCard(ex, idx, total) {
    const hasOptions = Array.isArray(ex.options);
    return `
      <div class="card" id="active-hex-card">
        <div class="flex-between mb-1">
          <div class="form-row">
            <span class="badge badge-hoa">${ex.chapter}</span>
            <span class="badge badge-warning">${ex.level}</span>
            <span class="badge">${ex.type}</span>
          </div>
          <span>Bài <strong>${idx + 1}</strong> / ${total}</span>
        </div>
        <h3 style="margin:0.6rem 0">${ex.question}</h3>
        ${hasOptions ? `
          <div class="option-list" id="hex-options">
            ${ex.options.map((op, i) => `
              <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
            `).join("")}
          </div>
        ` : `
          <div class="form-row mb-1">
            <input id="hex-text-input" class="input" style="max-width:340px" placeholder="Nhập đáp số (kèm hoặc không kèm đơn vị)..." />
            <button id="hex-submit-text" class="btn btn-hoa">Kiểm tra</button>
          </div>
        `}
        <div id="hex-feedback" class="mt-1"></div>
        <div class="flex-between mt-2">
          <div class="form-row">
            <button id="hex-hint-btn" class="btn btn-sm">💡 Gợi ý từng bước</button>
            <button id="hex-sol-btn" class="btn btn-sm">📖 Xem lời giải chi tiết</button>
            <button id="hex-sim-btn" class="btn btn-sm">🔁 Làm lại bài tương tự</button>
          </div>
          <div class="form-row">
            <button id="hex-prev-btn" class="btn btn-sm" ${idx === 0 ? "disabled" : ""}>← Trước</button>
            <button id="hex-next-btn" class="btn btn-sm btn-hoa" ${idx >= total - 1 ? "disabled" : ""}>Tiếp →</button>
          </div>
        </div>
        <div id="hex-extra" class="mt-1"></div>
      </div>
    `;
  }

  function bindHexEvents(ex, list) {
    const el = mainEl();
    const fb = el.querySelector("#hex-feedback");
    const extra = el.querySelector("#hex-extra");
    let hintStep = 0;

    function onResult(isCorrect) {
      window.Math8State.recordHoaExercise(ex, isCorrect);
      if (isCorrect) {
        fb.innerHTML = `<div class="callout callout-success">🎉 <strong>Chính xác!</strong> Bạn đã làm đúng bài tập Hóa học này.</div>`;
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
      const btns = el.querySelectorAll("#hex-options .option-btn");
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
      el.querySelector("#hex-submit-text").onclick = () => {
        const val = el.querySelector("#hex-text-input").value.trim().toLowerCase().replace(/\s+/g, "");
        const accepts = (ex.accepts || [ex.answerText]).map((s) => s.toLowerCase().replace(/\s+/g, ""));
        onResult(accepts.includes(val));
      };
    }

    el.querySelector("#hex-hint-btn").onclick = () => {
      hintStep = Math.min(ex.hints.length, hintStep + 1);
      extra.innerHTML = `
        <div class="callout callout-warning">
          <strong>💡 Gợi ý (${hintStep}/${ex.hints.length}):</strong>
          <ol style="margin:0.3rem 0 0;padding-left:1.2rem">${ex.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol>
        </div>
      `;
      window.Math8Utils.renderMath(extra);
    };
    el.querySelector("#hex-sol-btn").onclick = () => {
      extra.innerHTML = `<div class="callout callout-success"><strong>📖 Lời giải chi tiết:</strong><br/>${ex.solution}</div>`;
      window.Math8Utils.renderMath(extra);
    };
    el.querySelector("#hex-sim-btn").onclick = () => {
      const altIdx = list.findIndex((item, i) => i !== hexIdx && item.topicKey === ex.topicKey);
      if (altIdx >= 0) { hexIdx = altIdx; renderExercises(); window.Math8Utils.renderMath(el); }
      else { window.Math8Utils.showToast("Hãy mở rộng bộ lọc để làm thêm bài tương tự!"); }
    };
    el.querySelector("#hex-prev-btn").onclick = () => { if (hexIdx > 0) { hexIdx--; renderExercises(); window.Math8Utils.renderMath(el); } };
    el.querySelector("#hex-next-btn").onclick = () => { if (hexIdx < list.length - 1) { hexIdx++; renderExercises(); window.Math8Utils.renderMath(el); } };
  }

  // 6. KIỂM TRA & ÔN THI HẾT MÔN HÓA HỌC
  function renderExams(opts = {}) {
    const hc = window.Math8State.getHoaContent();
    const state = window.Math8State.get();

    if (opts.startExamId) {
      const found = [...hc.exams.coreExams, ...state.hoaSavedExams].find((e) => e.id === opts.startExamId);
      if (found) startExam(found);
    }
    if (activeExam) {
      renderActiveExam();
      return;
    }

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.3rem">📝 Kiểm tra &amp; Ôn thi hết môn Hóa học 8</h2>
        <p class="text-muted" style="margin:0">Đề mẫu 15 phút, 45 phút, Ôn chương, Ôn thi hết môn 60 phút và công cụ tạo đề ngẫu nhiên.</p>
      </div>

      <div class="grid grid-2 mb-2">
        ${hc.exams.coreExams.map((ex) => `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge badge-hoa">⏱️ ${ex.durationMin} phút</span>
              <span class="badge badge-warning">${ex.level}</span>
            </div>
            <h3 style="margin:0.25rem 0">${ex.title}</h3>
            <p class="text-muted" style="font-size:0.9rem">${ex.description}</p>
            <button class="btn btn-hoa start-hoa-exam" data-id="${ex.id}">🚀 Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">🛠️ Tạo đề kiểm tra Hóa học tùy chỉnh</h3>
        <div class="grid grid-3 mb-1">
          <div>
            <label>Chủ đề / Chương</label>
            <select id="hce-topic">
              <option value="all">Tổng hợp tất cả</option>
              ${Object.entries(HOA_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Số câu hỏi</label>
            <select id="hce-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </div>
          <div>
            <label>Thời gian (phút)</label>
            <select id="hce-time"><option value="15">15 phút</option><option value="45" selected>45 phút</option><option value="60">60 phút</option></select>
          </div>
          <div>
            <label>Mức độ khó</label>
            <select id="hce-level">
              <option value="all">Hỗn hợp</option>
              <option value="easy">Dễ (Nhận biết &amp; Thông hiểu)</option>
              <option value="medium">Trung bình (Thông hiểu &amp; Vận dụng)</option>
              <option value="hard">Khó (Vận dụng cao &amp; Tính toán)</option>
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;padding-top:1.4rem">
            <input type="checkbox" id="hce-calc" checked style="width:auto" />
            <label for="hce-calc">Có bài tính toán hóa học</label>
          </div>
        </div>
        <button id="hce-create" class="btn btn-hoa">🎲 Tạo đề &amp; Làm bài ngay</button>
      </div>

      ${state.hoaSavedExams.length ? `
        <div class="card">
          <h3 style="margin:0 0 0.5rem">💾 Đề đã lưu (${state.hoaSavedExams.length})</h3>
          <div class="form-row">${state.hoaSavedExams.map((se) => `<button class="btn btn-sm start-hsaved" data-id="${se.id}">📄 ${se.title}</button>`).join("")}</div>
        </div>
      ` : ""}
    `;

    el.querySelectorAll(".start-hoa-exam").forEach((b) => {
      b.onclick = () => {
        const found = hc.exams.coreExams.find((e) => e.id === b.dataset.id);
        if (found) startExam(found);
      };
    });
    el.querySelectorAll(".start-hsaved").forEach((b) => {
      b.onclick = () => {
        const found = state.hoaSavedExams.find((e) => e.id === b.dataset.id);
        if (found) startExam(found);
      };
    });
    el.querySelector("#hce-create").onclick = () => {
      const topic = el.querySelector("#hce-topic").value;
      const count = Number(el.querySelector("#hce-count").value);
      const time = Number(el.querySelector("#hce-time").value);
      const level = el.querySelector("#hce-level").value;
      const incCalc = el.querySelector("#hce-calc").checked;

      let pool = hc.exercises.slice();
      if (topic !== "all") pool = pool.filter((e) => e.topicKey === topic);
      if (level === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (level === "medium") pool = pool.filter((e) => e.level === "Thông hiểu" || e.level === "Vận dụng");
      else if (level === "hard") pool = pool.filter((e) => e.level === "Vận dụng cao" || e.level === "Tính toán hóa học");
      if (!incCalc) pool = pool.filter((e) => e.level !== "Tính toán hóa học" && e.type !== "Tính toán hóa học" && e.type !== "Bài toán nồng độ");

      if (pool.length === 0) pool = hc.exercises.slice();
      window.StudySafety.shuffle(pool);
      const picked = pool.slice(0, Math.min(count, pool.length)).map((e, i) => ({
        id: "hcust-" + i,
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
        id: "hsaved-" + Date.now(),
        title: `Đề Hóa học tùy chỉnh (${topic === "all" ? "Tổng hợp" : HOA_TOPICS[topic]}, ${picked.length} câu)`,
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
      const tEl = document.getElementById("hexam-timer");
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
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="hexam-timer">${formatTime(secondsLeft)}</strong></span>
            <button id="hex-save-btn" class="btn btn-sm">💾 Lưu đề</button>
            <button id="hex-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card mb-2">
          <div class="flex-between mb-1">
            <strong>Câu ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge badge-hoa">${HOA_TOPICS[q.topicKey] || q.topicKey}</span>
          </div>
          <p>${q.question}</p>
          ${q.type === "mcq" ? `
            <div class="option-list">
              ${q.options.map((op, i) => `
                <button class="option-btn hexam-opt ${answers[q.id] === i ? "selected" : ""} ${submitted ? (i === q.answer ? "correct" : (answers[q.id] === i ? "wrong" : "")) : ""}" data-qid="${q.id}" data-i="${i}" ${submitted ? "disabled" : ""}>
                  <span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span>
                </button>
              `).join("")}
            </div>
          ` : q.type === "fill" ? `
            <input class="input hexam-fill" data-qid="${q.id}" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập đáp số..." ${submitted ? "disabled" : ""} />
          ` : `
            <textarea class="hexam-essay" data-qid="${q.id}" placeholder="Trình bày lời giải tính toán / phương trình hóa học..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ${q.rubric ? `<div class="callout mt-1"><strong>📋 Gợi ý chấm tự luận:</strong><ul style="margin:0.3rem 0 0;padding-left:1.2rem">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
          `}
          ${submitted ? `<div class="callout callout-success mt-1"><strong>Đáp án &amp; Lời giải:</strong> ${q.solution}</div>` : ""}
        </div>
      `).join("")}

      ${!submitted ? `<div class="card" style="text-align:center"><button id="hexam-submit" class="btn btn-hoa btn-lg">📩 Nộp bài &amp; Chấm điểm</button></div>` : `<div id="hexam-summary"></div>`}
    `;

    el.querySelectorAll(".hexam-opt").forEach((b) => {
      b.onclick = () => { activeExam.answers[b.dataset.qid] = Number(b.dataset.i); renderActiveExam(); window.Math8Utils.renderMath(el); };
    });
    el.querySelectorAll(".hexam-fill, .hexam-essay").forEach((inp) => {
      inp.oninput = () => { activeExam.answers[inp.dataset.qid] = inp.value; };
    });
    el.querySelector("#hex-save-btn").onclick = () => {
      window.Math8State.saveHoaCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề Hóa học vào danh sách cá nhân!");
    };
    el.querySelector("#hex-exit-btn").onclick = () => {
      clearInterval(activeTimer);
      activeExam = null;
      renderExams();
    };
    const subBtn = el.querySelector("#hexam-submit");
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
    window.Math8State.recordHoaExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN") });
    activeExam.summary = { score, maxScore, breakdown };
    renderActiveExam();
    window.Math8Utils.renderMath(mainEl());
  }

  function renderExamSummary() {
    const box = document.getElementById("hexam-summary");
    if (!box) return;
    const { score, maxScore, breakdown } = activeExam.summary;
    const weak = Object.entries(breakdown).filter(([, v]) => v.total > 0 && v.earned / v.total < 0.7).map(([k]) => HOA_TOPICS[k] || k);
    box.innerHTML = `
      <div class="card callout-success">
        <h2>📊 Kết quả bài làm: ${score} / ${maxScore} điểm (${Math.round((score / maxScore) * 100)}%)</h2>
        <ul>${Object.entries(breakdown).map(([k, v]) => `<li><strong>${HOA_TOPICS[k] || k}:</strong> ${Math.round(v.earned * 10) / 10} / ${v.total} điểm</li>`).join("")}</ul>
        <p><strong>🎯 Lộ trình ôn tập đề xuất:</strong> ${weak.length ? `Bạn nên ôn thêm phần: <strong>${weak.join(", ")}</strong>.` : "Tuyệt vời! Bạn đã nắm vững tất cả các chuyên đề Hóa học 8."}</p>
        <button id="hexam-retake" class="btn btn-hoa">🔄 Làm lại đề này</button>
      </div>
    `;
    box.querySelector("#hexam-retake").onclick = () => startExam(activeExam.exam);
  }

  // 7. TIẾN ĐỘ HÓA HỌC
  function renderProgress() {
    const hc = window.Math8State.getHoaContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getHoaStats();

    const topicStats = {};
    hc.exercises.forEach((ex) => {
      if (!topicStats[ex.topicKey]) topicStats[ex.topicKey] = { total: 0, ok: 0 };
      topicStats[ex.topicKey].total += 1;
      if (state.hoaExerciseHistory[ex.id]?.lastCorrect) topicStats[ex.topicKey].ok += 1;
    });

    const badges = [
      { icon: "⚛️", name: "Khám phá nguyên tử (1 bài)", ok: stats.doneLessons >= 1 },
      { icon: "⚗️", name: "Nhà giả kim trẻ (15 bài tập)", ok: stats.correctEx >= 15 },
      { icon: "🧪", name: "Bậc thầy phản ứng (30 bài)", ok: stats.correctEx >= 30 },
      { icon: "🔥", name: "Chăm chỉ (3 ngày)", ok: stats.streak >= 3 }
    ];

    mainEl().innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.5rem">📊 Tiến độ Học tập Hóa học 8</h2>
        <div class="form-row">${badges.map((b) => `<span class="badge ${b.ok ? "badge-success" : ""}" style="opacity:${b.ok ? 1 : 0.45};padding:0.45rem 0.75rem">${b.icon} ${b.name} ${b.ok ? "✓" : ""}</span>`).join("")}</div>
      </div>
      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">📈 Mức độ thành thạo từng chuyên đề</h3>
        <div class="grid grid-2">
          ${Object.entries(topicStats).map(([k, v]) => {
            const pct = v.total ? Math.round((v.ok / v.total) * 100) : 0;
            return `<div><div class="flex-between"><strong>${HOA_TOPICS[k] || k}</strong><span>${v.ok}/${v.total} (${pct}%)</span></div><div class="progress-track mt-1"><div class="progress-fill hoa" style="width:${pct}%"></div></div></div>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 0.5rem">📝 Lịch sử kiểm tra Hóa học</h3>
        ${state.hoaExamHistory.length === 0 ? `<p class="text-muted">Chưa có bài kiểm tra nào.</p>` : `
          <div class="table-wrap"><table><thead><tr><th>Đề thi</th><th>Điểm</th><th>Ngày</th></tr></thead><tbody>
            ${state.hoaExamHistory.map((e) => `<tr><td>${e.title}</td><td><strong>${e.score}/${e.maxScore}</strong></td><td>${e.date}</td></tr>`).join("")}
          </tbody></table></div>
        `}
      </div>
    `;
  }

  // 8. CÀI ĐẶT & CẤU HÌNH NỘI DUNG HÓA HỌC
  function renderSettings() {
    const state = window.Math8State.get();
    const hc = window.Math8State.getHoaContent();
    const el = mainEl();

    el.innerHTML = `
      <div class="grid grid-2 mb-2">
        <div class="card">
          <h3 style="margin:0 0 0.75rem">🎨 Giao diện &amp; Cỡ chữ</h3>
          <div class="form-row mb-1">
            <button id="hset-light" class="btn btn-sm ${state.settings.theme === "light" ? "btn-hoa" : ""}">☀️ Sáng</button>
            <button id="hset-dark" class="btn btn-sm ${state.settings.theme === "dark" ? "btn-hoa" : ""}">🌙 Tối</button>
          </div>
          <div class="form-row">
            ${[["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"], ["xl", "Rất lớn"]].map(([k, lb]) => `
              <button class="btn btn-sm hset-font ${state.settings.fontSize === k ? "btn-hoa" : ""}" data-font="${k}">${lb}</button>
            `).join("")}
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 0.75rem">💾 Sao lưu &amp; Khôi phục (JSON)</h3>
          <div class="form-row">
            <button id="hexp-json" class="btn btn-hoa btn-sm">⬇️ Xuất dữ liệu JSON</button>
            <label class="btn btn-sm" style="cursor:pointer">⬆️ Nhập file JSON<input id="himp-json" type="file" accept=".json" hidden /></label>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0">⚙️ Cấu hình nội dung Hóa học 8 (JSON)</h3>
            <small class="text-muted">Cập nhật hoặc thay thế chương, bài học, mục tiêu theo bộ sách giáo khoa của bạn.</small>
          </div>
          <button id="hcfg-reset" class="btn btn-sm">↩️ Khôi phục mặc định</button>
        </div>
        <textarea id="hcfg-json" class="mono" style="min-height:240px;font-size:0.82rem">${window.Math8Utils.escapeHtml(JSON.stringify(hc.curriculum, null, 2))}</textarea>
        <button id="hcfg-save" class="btn btn-hoa mt-1">💾 Lưu cấu hình Hóa học</button>
      </div>
    `;

    el.querySelector("#hset-light").onclick = () => { window.Math8State.setTheme("light"); renderSettings(); };
    el.querySelector("#hset-dark").onclick = () => { window.Math8State.setTheme("dark"); renderSettings(); };
    el.querySelectorAll(".hset-font").forEach((b) => { b.onclick = () => { window.Math8State.setFontSize(b.dataset.font); renderSettings(); }; });
    el.querySelector("#hexp-json").onclick = () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "studyai-lop8-tien-do.json"; a.click();
    };
    el.querySelector("#himp-json").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { window.Math8State.importJSON(r.result); window.Math8Utils.showToast("Đã nhập dữ liệu thành công!"); render("hoa-home"); } catch (err) { window.Math8Utils.showToast("JSON lỗi: " + err.message); } };
      r.readAsText(f);
    };
    el.querySelector("#hcfg-save").onclick = () => {
      try {
        const parsed = JSON.parse(el.querySelector("#hcfg-json").value);
        if (!Array.isArray(parsed)) throw new Error("Phải là mảng các chương.");
        window.Math8State.setHoaCustomContent({ curriculum: parsed });
        window.Math8Utils.showToast("Đã lưu cấu hình Hóa học!");
      } catch (err) { window.Math8Utils.showToast("Lỗi JSON: " + err.message); }
    };
    el.querySelector("#hcfg-reset").onclick = () => { window.Math8State.setHoaCustomContent(null); window.Math8Utils.showToast("Đã khôi phục mặc định."); renderSettings(); };
  }

  window.Hoa8App = { render };
})();
