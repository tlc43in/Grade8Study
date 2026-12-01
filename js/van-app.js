(function () {
  const VAN_TOPICS = {
    "doc-hieu": "Đọc hiểu văn bản",
    "tieng-viet": "Kiến thức Tiếng Việt",
    "viet": "Thực hành Viết",
    "noi-nghe": "Nói và Nghe",
    "cam-thu": "Cảm thụ & Phân tích văn học"
  };

  let selectedVanLessonId = null;
  let selectedVanSimId = "vsim-mindmap";
  let vexTopic = "all";
  let vexLevel = "all";
  let vexMode = "all";
  let vexIdx = 0;
  let activeVanExam = null;
  let activeVanTimer = null;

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
    if (opts.lessonId) selectedVanLessonId = opts.lessonId;
    if (opts.simId) selectedVanSimId = opts.simId;

    if (route === "van-home") renderHome();
    else if (route === "van-reading") renderReading();
    else if (route === "van-vietnamese") renderExercisesView("all");
    else if (route === "van-simulations") renderSimulations();
    else if (route === "van-writing") renderWritingHub();
    else if (route === "van-speaking") renderSpeakingHub();
    else if (route === "van-exams") renderExams(opts);
    else if (route === "van-progress") renderProgress();
    else if (route === "van-settings") renderSettings();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. TRANG CHỦ NGỮ VĂN 8
  function renderHome() {
    const vc = window.Math8State.getVanContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getVanStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    let nextLesson = vc.curriculum[0]?.lessons[0];
    outer: for (const ch of vc.curriculum) {
      for (const ls of ch.lessons) {
        if (!state.vanCompletedLessons.includes(ls.id)) {
          nextLesson = ls;
          break outer;
        }
      }
    }

    const el = mainEl();
    el.innerHTML = `
      <section class="hero-banner hero-van">
        <h2>📖 Ngữ Văn Lớp 8 – Học Tốt &amp; Thực Hành</h2>
        <p>Lộ trình chuẩn: Đọc hiểu trực quan → Tiếng Việt → Mô phỏng &amp; Sân khấu hóa → Phòng luyện viết → Nói &amp; Nghe → Ôn thi hết môn.</p>
        <div class="form-row">
          <button class="btn btn-lg" id="vq-continue" style="background:#fff;color:#0f766e">▶️ Học tiếp: ${nextLesson ? nextLesson.title.split(":")[0] : "Bài 1"}</button>
          <button class="btn" id="vq-read" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">✍️ Luyện đọc hiểu</button>
          <button class="btn" id="vq-write" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">🖋️ Luyện viết</button>
          <button class="btn" id="vq-15p" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35)">⏱️ Kiểm tra 15 phút</button>
          <button class="btn" id="vq-final" style="background:#f59e0b;color:#111827;border-color:#f59e0b">🎓 Ôn thi hết môn</button>
        </div>
      </section>

      <section class="grid grid-4 mb-2">
        <div class="card stat-card">
          <span class="stat-label">📖 Bài đã học</span>
          <span class="stat-value" style="color:#0f766e">${stats.doneLessons} / ${stats.totalLessons}</span>
          <div class="progress-track"><div class="progress-fill van" style="width:${pct}%"></div></div>
        </div>
        <div class="card stat-card">
          <span class="stat-label">⭐ Điểm trung bình</span>
          <span class="stat-value" style="color:#0f766e">${stats.avgScore} / 10</span>
          <span class="text-muted" style="font-size:0.82rem">Từ bài tập &amp; kiểm tra Văn</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">🔥 Chuỗi ngày học</span>
          <span class="stat-value" style="color:#d97706">${stats.streak} ngày</span>
          <span class="text-muted" style="font-size:0.82rem">Duy trì thói quen đọc viết!</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">✍️ Bài tập còn lại</span>
          <span class="stat-value" style="color:#0f766e">${stats.remainingEx} / ${stats.totalEx}</span>
          <span class="text-muted" style="font-size:0.82rem">Đã hoàn thành: ${stats.correctEx} câu</span>
        </div>
      </section>

      <section class="card">
        <div class="flex-between mb-1">
          <h3 style="margin:0">🗺️ Lộ trình học Ngữ văn 8 theo tuần &amp; theo chương</h3>
          <span class="badge badge-van">${pct}% hoàn thành</span>
        </div>
        <div class="grid grid-3">
          ${vc.curriculum.map((ch) => {
            const done = ch.lessons.filter((l) => state.vanCompletedLessons.includes(l.id)).length;
            const total = ch.lessons.length;
            const chPct = total ? Math.round((done / total) * 100) : 0;
            return `
              <div class="card" style="padding:1rem;background:var(--surface-2)">
                <div class="flex-between mb-1">
                  <span class="badge badge-van">${ch.week}</span>
                  <span class="badge ${done === total ? "badge-success" : ""}">${done}/${total} bài</span>
                </div>
                <h4 style="margin:0.25rem 0">${ch.title}</h4>
                <p class="text-muted" style="font-size:0.85rem;margin:0 0 0.75rem">${ch.description}</p>
                <div class="progress-track mb-1"><div class="progress-fill van" style="width:${chPct}%"></div></div>
                <button class="btn btn-sm btn-van van-open-ch" data-lesson="${ch.lessons[0]?.id || ""}">Vào học →</button>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;

    el.querySelector("#vq-continue").onclick = () => window.StudyApp.navigate("van-reading", { lessonId: nextLesson?.id });
    el.querySelector("#vq-read").onclick = () => { vexTopic = "doc-hieu"; window.StudyApp.navigate("van-vietnamese"); };
    el.querySelector("#vq-write").onclick = () => window.StudyApp.navigate("van-writing");
    el.querySelector("#vq-15p").onclick = () => window.StudyApp.navigate("van-exams", { startExamId: "van-15p" });
    el.querySelector("#vq-final").onclick = () => window.StudyApp.navigate("van-exams", { startExamId: "van-final" });
    el.querySelectorAll(".van-open-ch").forEach((b) => {
      b.onclick = () => window.StudyApp.navigate("van-reading", { lessonId: b.dataset.lesson });
    });
  }

  // 2. ĐỌC HIỂU TRỰC QUAN
  function renderReading() {
    const vc = window.Math8State.getVanContent();
    const state = window.Math8State.get();
    const allLessons = vc.curriculum.flatMap((ch) => ch.lessons.map((l) => ({ ...l, chapterTitle: ch.title, week: ch.week })));
    if (!selectedVanLessonId || !allLessons.some((l) => l.id === selectedVanLessonId)) {
      selectedVanLessonId = allLessons[0]?.id;
    }
    const lesson = allLessons.find((l) => l.id === selectedVanLessonId);
    const isDone = state.vanCompletedLessons.includes(lesson.id);

    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">📖 Mục lục Văn bản &amp; Bài học</h3>
          ${vc.curriculum.map((ch) => `
            <div style="margin-bottom:0.5rem">
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:0.4rem 0">${ch.title}</div>
              ${ch.lessons.map((ls) => {
                const done = state.vanCompletedLessons.includes(ls.id);
                return `
                  <button class="list-item-btn ${ls.id === lesson.id ? "active" : ""}" data-vlesson="${ls.id}">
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
              <span class="badge badge-van">${lesson.week} • ${lesson.chapterTitle}</span>
              <h2 style="margin:0.35rem 0 0">${lesson.title}</h2>
            </div>
            <div class="form-row">
              <button id="vtts-btn" class="btn btn-sm">🔊 Đọc bài</button>
              <button id="vtoggle-done" class="btn btn-sm ${isDone ? "btn-success" : "btn-van"}">
                ${isDone ? "✅ Đã hoàn thành" : "☑️ Đánh dấu hoàn thành"}
              </button>
            </div>
          </div>

          <div class="callout">
            <strong>🎯 Mục tiêu bài học:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.25rem">${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
          </div>

          <h3>1. Tác giả, Tác phẩm &amp; Hoàn cảnh sáng tác</h3>
          <div class="quote-box" style="font-style:normal">${lesson.authorWork}</div>

          <h3>2. Kiến thức trọng tâm</h3>
          <ul>${lesson.coreKnowledge.map((k) => `<li>${k}</li>`).join("")}</ul>

          <h3>3. Bố cục &amp; Mạch cảm xúc / Cốt truyện</h3>
          <div class="callout callout-success">
            <ul style="margin:0;padding-left:1.2rem">${lesson.structure.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>

          <h3>4. Phân tích Nhân vật, Hình ảnh, Ngôn ngữ &amp; Biện pháp tu từ</h3>
          <p>${lesson.analysis}</p>

          <h3>5. Chủ đề, Thông điệp &amp; Giá trị nghệ thuật</h3>
          <div class="callout">${lesson.themeMessage}</div>

          <h3>6. Vận dụng vào đời sống</h3>
          <div class="callout callout-warning">${lesson.lifeConnection}</div>

          <div class="form-row mt-2">
            <button id="vbtn-simple" class="btn btn-sm">💡 Giải thích đơn giản hơn</button>
            <button id="vbtn-adv" class="btn btn-sm btn-van">🔍 Phân tích nâng cao</button>
          </div>
          <div id="vextra-box" class="mt-1"></div>

          <div class="card mt-2" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.4rem">⚡ Kiểm tra nhanh sau bài học</h4>
            <p style="margin:0 0 0.5rem">${lesson.quickCheck.question}</p>
            <div class="option-list" id="vqc-options">
              ${lesson.quickCheck.options.map((op, i) => `
                <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
              `).join("")}
            </div>
            <div id="vqc-fb"></div>
          </div>
        </article>
      </div>
    `;

    el.querySelectorAll("[data-vlesson]").forEach((b) => {
      b.onclick = () => { selectedVanLessonId = b.dataset.vlesson; renderReading(); };
    });
    el.querySelector("#vtoggle-done").onclick = () => {
      window.Math8State.toggleVanLessonComplete(lesson.id);
      renderReading();
    };
    el.querySelector("#vtts-btn").onclick = () => {
      const text = `${lesson.title}. Mục tiêu: ${lesson.objectives.join(". ")}. Kiến thức trọng tâm: ${lesson.coreKnowledge.join(". ")}. Chủ đề: ${lesson.themeMessage}`;
      window.Math8Utils.speakVietnamese(text);
    };

    const extraBox = el.querySelector("#vextra-box");
    el.querySelector("#vbtn-simple").onclick = () => {
      extraBox.innerHTML = `<div class="callout"><strong>💡 Giải thích đơn giản hơn:</strong><br/>${lesson.simpleExplain}</div>`;
    };
    el.querySelector("#vbtn-adv").onclick = () => {
      extraBox.innerHTML = `<div class="callout callout-success"><strong>🔍 Phân tích chuyên sâu:</strong><br/>${lesson.advancedAnalysis}</div>`;
    };

    const qcBtns = el.querySelectorAll("#vqc-options .option-btn");
    const qcFb = el.querySelector("#vqc-fb");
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

  // 3. MÔ PHỎNG TRỰC QUAN NGỮ VĂN
  function renderSimulations() {
    const sims = window.Van8Sims.list;
    const el = mainEl();
    el.innerHTML = `
      <div class="split-layout">
        <aside class="card sidebar-list">
          <h3 style="margin:0 0 0.5rem">🎭 Mô phỏng Ngữ văn (${sims.length})</h3>
          ${sims.map((s) => `
            <button class="list-item-btn ${s.id === selectedVanSimId ? "active" : ""}" data-vsim="${s.id}">
              <strong>${s.icon} ${s.title}</strong>
            </button>
          `).join("")}
        </aside>
        <section id="vsim-container"></section>
      </div>
    `;
    window.Van8Sims.renderSimulation(el.querySelector("#vsim-container"), selectedVanSimId, "guided");
    el.querySelectorAll("[data-vsim]").forEach((b) => {
      b.onclick = () => { selectedVanSimId = b.dataset.vsim; renderSimulations(); };
    });
  }

  // 4. BÀI TẬP & KIẾN THỨC TIẾNG VIỆT (62 BÀI)
  function renderExercisesView(presetTopic) {
    if (presetTopic && presetTopic !== "keep") vexTopic = presetTopic;
    const vc = window.Math8State.getVanContent();
    const state = window.Math8State.get();
    let list = vc.exercises.slice();

    if (vexTopic !== "all") list = list.filter((e) => e.topicKey === vexTopic);
    if (vexLevel !== "all") list = list.filter((e) => e.level === vexLevel);
    if (vexMode === "weak") {
      list = list.filter((e) => {
        const h = state.vanExerciseHistory[e.id];
        return !h || !h.lastCorrect;
      });
    }

    if (vexIdx >= list.length) vexIdx = 0;
    const ex = list[vexIdx];

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <h2 style="margin:0">✍️ Luyện tập Đọc hiểu, Tiếng Việt &amp; Làm văn (${vc.exercises.length} bài)</h2>
          <button id="vex-personal" class="btn btn-sm ${vexMode === "weak" ? "btn-warning" : ""}">🎯 Luyện tập cá nhân hóa (Câu hay sai / chưa làm)</button>
        </div>
        <div class="grid grid-3">
          <div>
            <label style="font-size:0.85rem;font-weight:600">Chủ đề</label>
            <select id="vex-topic">
              <option value="all">Tất cả chủ đề</option>
              ${Object.entries(VAN_TOPICS).map(([k, v]) => `<option value="${k}" ${vexTopic === k ? "selected" : ""}>${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Mức độ</label>
            <select id="vex-level">
              <option value="all">Tất cả mức độ</option>
              ${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao", "Cảm thụ và phân tích văn học"].map((lv) => `<option value="${lv}" ${vexLevel === lv ? "selected" : ""}>${lv}</option>`).join("")}
            </select>
          </div>
          <div>
            <label style="font-size:0.85rem;font-weight:600">Danh sách lọc (${list.length} bài)</label>
            <select id="vex-jump">
              ${list.map((item, idx) => {
                const h = state.vanExerciseHistory[item.id];
                const mark = h ? (h.lastCorrect ? "✅" : "❌") : "○";
                return `<option value="${idx}" ${idx === vexIdx ? "selected" : ""}>${mark} Câu ${idx + 1}: ${item.type} (${item.level})</option>`;
              }).join("")}
            </select>
          </div>
        </div>
      </div>

      ${ex ? renderVexCard(ex, vexIdx, list.length) : `<div class="card"><p>Không có bài tập nào khớp bộ lọc hiện tại.</p></div>`}
    `;

    el.querySelector("#vex-topic").onchange = (e) => { vexTopic = e.target.value; vexIdx = 0; renderExercisesView("keep"); };
    el.querySelector("#vex-level").onchange = (e) => { vexLevel = e.target.value; vexIdx = 0; renderExercisesView("keep"); };
    el.querySelector("#vex-personal").onclick = () => { vexMode = vexMode === "weak" ? "all" : "weak"; vexIdx = 0; renderExercisesView("keep"); };
    const jSel = el.querySelector("#vex-jump");
    if (jSel) jSel.onchange = (e) => { vexIdx = Number(e.target.value); renderExercisesView("keep"); };

    if (ex) bindVexEvents(ex, list);
  }

  function renderVexCard(ex, idx, total) {
    const hasOptions = Array.isArray(ex.options);
    return `
      <div class="card" id="active-vex-card">
        <div class="flex-between mb-1">
          <div class="form-row">
            <span class="badge badge-van">${ex.chapter}</span>
            <span class="badge badge-warning">${ex.level}</span>
            <span class="badge">${ex.type}</span>
          </div>
          <span>Bài <strong>${idx + 1}</strong> / ${total}</span>
        </div>
        <h3 style="margin:0.6rem 0">${ex.question}</h3>
        ${hasOptions ? `
          <div class="option-list" id="vex-options">
            ${ex.options.map((op, i) => `
              <button class="option-btn" data-i="${i}"><span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span></button>
            `).join("")}
          </div>
        ` : ex.typeWriteCheck ? `
          <textarea id="vex-text-input" placeholder="Viết đoạn văn của em tại đây..."></textarea>
          <button id="vex-submit-text" class="btn btn-van mt-1">Kiểm tra ý chính &amp; Xem gợi ý</button>
        ` : `
          <div class="form-row mb-1">
            <input id="vex-text-input" class="input" style="max-width:340px" placeholder="Nhập câu trả lời của bạn..." />
            <button id="vex-submit-text" class="btn btn-van">Kiểm tra</button>
          </div>
        `}
        <div id="vex-feedback" class="mt-1"></div>
        <div class="flex-between mt-2">
          <div class="form-row">
            <button id="vex-hint-btn" class="btn btn-sm">💡 Gợi ý từng bước</button>
            <button id="vex-sol-btn" class="btn btn-sm">📖 Xem lời giải chi tiết</button>
            <button id="vex-sim-btn" class="btn btn-sm">🔁 Làm lại bài tương tự</button>
          </div>
          <div class="form-row">
            <button id="vex-prev-btn" class="btn btn-sm" ${idx === 0 ? "disabled" : ""}>← Trước</button>
            <button id="vex-next-btn" class="btn btn-sm btn-van" ${idx >= total - 1 ? "disabled" : ""}>Tiếp →</button>
          </div>
        </div>
        <div id="vex-extra" class="mt-1"></div>
      </div>
    `;
  }

  function bindVexEvents(ex, list) {
    const el = mainEl();
    const fb = el.querySelector("#vex-feedback");
    const extra = el.querySelector("#vex-extra");
    let hintStep = 0;

    function onResult(isCorrect) {
      window.Math8State.recordVanExercise(ex, isCorrect);
      if (isCorrect) {
        fb.innerHTML = `<div class="callout callout-success">🎉 <strong>Chính xác / Đạt yêu cầu!</strong> Bạn đã nắm vững ý chính của bài này.</div>`;
      } else {
        fb.innerHTML = `
          <div class="callout callout-danger">
            <strong>❌ Chưa chính xác.</strong> Hãy làm theo 5 bước gợi ý:<br/>
            <ol style="margin:0.4rem 0 0;padding-left:1.25rem">
              ${ex.hints.map((h) => `<li>${h}</li>`).join("")}
            </ol>
          </div>
        `;
      }
    }

    if (Array.isArray(ex.options)) {
      const btns = el.querySelectorAll("#vex-options .option-btn");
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
      el.querySelector("#vex-submit-text").onclick = () => {
        const val = el.querySelector("#vex-text-input").value.trim().toLowerCase();
        const accepts = (ex.accepts || [ex.answerText]).map((s) => s.toLowerCase());
        const ok = ex.typeWriteCheck ? (val.length >= 30 && accepts.some((a) => val.includes(a))) : accepts.includes(val);
        onResult(ok);
      };
    }

    el.querySelector("#vex-hint-btn").onclick = () => {
      hintStep = Math.min(ex.hints.length, hintStep + 1);
      extra.innerHTML = `
        <div class="callout callout-warning">
          <strong>💡 Gợi ý (${hintStep}/${ex.hints.length}):</strong>
          <ol style="margin:0.3rem 0 0;padding-left:1.2rem">${ex.hints.slice(0, hintStep).map((h) => `<li>${h}</li>`).join("")}</ol>
        </div>
      `;
    };
    el.querySelector("#vex-sol-btn").onclick = () => {
      extra.innerHTML = `<div class="callout callout-success"><strong>📖 Lời giải / Tham khảo chi tiết:</strong><br/>${ex.solution}</div>`;
    };
    el.querySelector("#vex-sim-btn").onclick = () => {
      const altIdx = list.findIndex((item, i) => i !== vexIdx && item.topicKey === ex.topicKey);
      if (altIdx >= 0) {
        vexIdx = altIdx;
        renderExercisesView("keep");
      } else {
        window.Math8Utils.showToast("Hãy mở rộng bộ lọc để làm thêm bài tương tự!");
      }
    };
    el.querySelector("#vex-prev-btn").onclick = () => { if (vexIdx > 0) { vexIdx--; renderExercisesView("keep"); } };
    el.querySelector("#vex-next-btn").onclick = () => { if (vexIdx < list.length - 1) { vexIdx++; renderExercisesView("keep"); } };
  }

  // 5. LUYỆN VIẾT HUB (Phòng luyện viết + Bài tập viết)
  function renderWritingHub() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🖋️ Thực hành Viết &amp; Phòng Luyện viết Tương tác</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Xây dựng dàn ý bằng thẻ ý, viết đoạn văn và nhận phân tích tự động.</p>
          </div>
          <button id="vw-go-ex" class="btn btn-sm">✍️ Mở ngân hàng bài tập Viết</button>
        </div>
      </div>
      <div id="vw-room-mount"></div>
    `;
    window.Van8Sims.renderSimulation(el.querySelector("#vw-room-mount"), "vsim-writing", "guided");
    el.querySelector("#vw-go-ex").onclick = () => { vexTopic = "viet"; vexIdx = 0; window.StudyApp.navigate("van-vietnamese"); };
  }

  // 6. NÓI VÀ NGHE HUB
  function renderSpeakingHub() {
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <h2 style="margin:0">🗣️ Thực hành Nói &amp; Nghe – Giao tiếp &amp; Sân khấu hóa</h2>
            <p class="text-muted" style="margin:0.2rem 0 0">Luyện xử lý tình huống thảo luận, phản biện lịch sự và sân khấu hóa tác phẩm.</p>
          </div>
          <div class="form-row">
            <button id="vs-dlg-btn" class="btn btn-sm btn-van">🗣️ Tình huống hội thoại</button>
            <button id="vs-tht-btn" class="btn btn-sm">🎬 Sân khấu hóa tác phẩm</button>
          </div>
        </div>
      </div>
      <div id="vs-mount"></div>
    `;
    const mount = el.querySelector("#vs-mount");
    window.Van8Sims.renderSimulation(mount, "vsim-dialogue", "guided");
    el.querySelector("#vs-dlg-btn").onclick = () => window.Van8Sims.renderSimulation(mount, "vsim-dialogue", "guided");
    el.querySelector("#vs-tht-btn").onclick = () => window.Van8Sims.renderSimulation(mount, "vsim-theater", "guided");
  }

  // 7. KIỂM TRA & ÔN THI HẾT MÔN NGỮ VĂN
  function renderExams(opts = {}) {
    const vc = window.Math8State.getVanContent();
    const state = window.Math8State.get();

    if (opts.startExamId) {
      const found = [...vc.exams.coreExams, ...state.vanSavedExams].find((e) => e.id === opts.startExamId);
      if (found) startVanExam(found);
    }
    if (activeVanExam) {
      renderActiveVanExam();
      return;
    }

    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.3rem">📝 Kiểm tra &amp; Ôn thi hết môn Ngữ văn 8</h2>
        <p class="text-muted" style="margin:0">Gồm đề mẫu 15 phút, 45 phút, Ôn chương, Ôn thi hết môn 90 phút và công cụ tạo đề tùy chỉnh.</p>
      </div>

      <div class="grid grid-2 mb-2">
        ${vc.exams.coreExams.map((ex) => `
          <div class="card">
            <div class="flex-between mb-1">
              <span class="badge badge-van">⏱️ ${ex.durationMin} phút</span>
              <span class="badge badge-warning">${ex.level}</span>
            </div>
            <h3 style="margin:0.25rem 0">${ex.title}</h3>
            <p class="text-muted" style="font-size:0.9rem">${ex.description}</p>
            <button class="btn btn-van start-van-exam" data-id="${ex.id}">🚀 Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">🛠️ Tạo đề kiểm tra Ngữ văn tùy chỉnh</h3>
        <div class="grid grid-3 mb-1">
          <div>
            <label>Chủ đề / Chương</label>
            <select id="vce-topic">
              <option value="all">Tổng hợp tất cả</option>
              ${Object.entries(VAN_TOPICS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Số câu hỏi</label>
            <select id="vce-count"><option value="5">5 câu</option><option value="8" selected>8 câu</option><option value="12">12 câu</option></select>
          </div>
          <div>
            <label>Thời gian (phút)</label>
            <select id="vce-time"><option value="15">15 phút</option><option value="45" selected>45 phút</option><option value="90">90 phút</option></select>
          </div>
          <div>
            <label>Mức độ khó</label>
            <select id="vce-level">
              <option value="all">Hỗn hợp</option>
              <option value="easy">Dễ (Nhận biết &amp; Thông hiểu)</option>
              <option value="medium">Trung bình (Thông hiểu &amp; Vận dụng)</option>
              <option value="hard">Khó (Vận dụng cao &amp; Cảm thụ)</option>
            </select>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;padding-top:1.4rem">
            <input type="checkbox" id="vce-essay" checked style="width:auto" />
            <label for="vce-essay">Có phần viết đoạn văn / dàn ý</label>
          </div>
        </div>
        <button id="vce-create" class="btn btn-van">🎲 Tạo đề &amp; Làm bài ngay</button>
      </div>

      ${state.vanSavedExams.length ? `
        <div class="card">
          <h3 style="margin:0 0 0.5rem">💾 Đề đã lưu (${state.vanSavedExams.length})</h3>
          <div class="form-row">${state.vanSavedExams.map((se) => `<button class="btn btn-sm start-vsaved" data-id="${se.id}">📄 ${se.title}</button>`).join("")}</div>
        </div>
      ` : ""}
    `;

    el.querySelectorAll(".start-van-exam").forEach((b) => {
      b.onclick = () => {
        const found = vc.exams.coreExams.find((e) => e.id === b.dataset.id);
        if (found) startVanExam(found);
      };
    });
    el.querySelectorAll(".start-vsaved").forEach((b) => {
      b.onclick = () => {
        const found = state.vanSavedExams.find((e) => e.id === b.dataset.id);
        if (found) startVanExam(found);
      };
    });
    el.querySelector("#vce-create").onclick = () => {
      const topic = el.querySelector("#vce-topic").value;
      const count = Number(el.querySelector("#vce-count").value);
      const time = Number(el.querySelector("#vce-time").value);
      const level = el.querySelector("#vce-level").value;
      const incEssay = el.querySelector("#vce-essay").checked;

      let pool = vc.exercises.slice();
      if (topic !== "all") pool = pool.filter((e) => e.topicKey === topic);
      if (level === "easy") pool = pool.filter((e) => e.level === "Nhận biết" || e.level === "Thông hiểu");
      else if (level === "medium") pool = pool.filter((e) => e.level === "Thông hiểu" || e.level === "Vận dụng");
      else if (level === "hard") pool = pool.filter((e) => e.level === "Vận dụng cao" || e.level === "Cảm thụ và phân tích văn học");
      if (!incEssay) pool = pool.filter((e) => !e.typeWriteCheck && e.type !== "Viết đoạn văn ngắn");

      if (pool.length === 0) pool = vc.exercises.slice();
      window.StudySafety.shuffle(pool);
      const picked = pool.slice(0, Math.min(count, pool.length)).map((e, i) => ({
        id: "vcust-" + i,
        type: Array.isArray(e.options) ? "mcq" : (e.typeWriteCheck ? "essay" : "fill"),
        topicKey: e.topicKey,
        points: Math.round((10 / Math.min(count, pool.length)) * 10) / 10,
        question: e.question,
        options: e.options,
        answer: e.answer,
        accepts: e.accepts || [e.answerText],
        solution: e.solution
      }));
      startVanExam({
        id: "vsaved-" + Date.now(),
        title: `Đề Ngữ văn tùy chỉnh (${topic === "all" ? "Tổng hợp" : VAN_TOPICS[topic]}, ${picked.length} câu)`,
        durationMin: time,
        level: level === "all" ? "Hỗn hợp" : level,
        questions: picked
      });
    };
  }

  function startVanExam(exam) {
    clearInterval(activeVanTimer);
    activeVanExam = { exam, answers: {}, submitted: false, secondsLeft: exam.durationMin * 60 };
    activeVanTimer = setInterval(() => {
      if (!activeVanExam || activeVanExam.submitted) { clearInterval(activeVanTimer); return; }
      activeVanExam.secondsLeft--;
      const tEl = document.getElementById("vexam-timer");
      if (tEl) tEl.textContent = formatTime(activeVanExam.secondsLeft);
      if (activeVanExam.secondsLeft <= 0) submitVanExam();
    }, 1000);
    renderActiveVanExam();
  }

  function renderActiveVanExam() {
    const { exam, answers, submitted, secondsLeft } = activeVanExam;
    const el = mainEl();
    el.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div><h2 style="margin:0">${exam.title}</h2><small class="text-muted">Số câu: ${exam.questions.length} • Mức độ: ${exam.level}</small></div>
          <div class="form-row">
            <span class="badge badge-danger" style="font-size:1rem">⏱️ <strong id="vexam-timer">${formatTime(secondsLeft)}</strong></span>
            <button id="vex-save-btn" class="btn btn-sm">💾 Lưu đề</button>
            <button id="vex-exit-btn" class="btn btn-sm">← Thoát</button>
          </div>
        </div>
      </div>

      ${exam.questions.map((q, idx) => `
        <div class="card mb-2">
          <div class="flex-between mb-1">
            <strong>Câu ${idx + 1} (${q.points} điểm)</strong>
            <span class="badge badge-van">${VAN_TOPICS[q.topicKey] || q.topicKey}</span>
          </div>
          <p>${q.question}</p>
          ${q.type === "mcq" ? `
            <div class="option-list">
              ${q.options.map((op, i) => `
                <button class="option-btn vexam-opt ${answers[q.id] === i ? "selected" : ""} ${submitted ? (i === q.answer ? "correct" : (answers[q.id] === i ? "wrong" : "")) : ""}" data-qid="${q.id}" data-i="${i}" ${submitted ? "disabled" : ""}>
                  <span>${String.fromCharCode(65 + i)}.</span> <span>${op}</span>
                </button>
              `).join("")}
            </div>
          ` : q.type === "fill" ? `
            <input class="input vexam-fill" data-qid="${q.id}" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" placeholder="Nhập câu trả lời..." ${submitted ? "disabled" : ""} />
          ` : `
            <textarea class="vexam-essay" data-qid="${q.id}" placeholder="Viết đoạn văn / dàn ý của em..." ${submitted ? "disabled" : ""}>${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>
            ${q.rubric ? `<div class="callout mt-1"><strong>📋 Gợi ý chấm tự luận:</strong><ul style="margin:0.3rem 0 0;padding-left:1.2rem">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul></div>` : ""}
          `}
          ${submitted ? `<div class="callout callout-success mt-1"><strong>Đáp án &amp; Gợi ý:</strong> ${q.solution}</div>` : ""}
        </div>
      `).join("")}

      ${!submitted ? `<div class="card" style="text-align:center"><button id="vexam-submit" class="btn btn-van btn-lg">📩 Nộp bài &amp; Chấm điểm</button></div>` : `<div id="vexam-summary"></div>`}
    `;

    el.querySelectorAll(".vexam-opt").forEach((b) => {
      b.onclick = () => { activeVanExam.answers[b.dataset.qid] = Number(b.dataset.i); renderActiveVanExam(); };
    });
    el.querySelectorAll(".vexam-fill, .vexam-essay").forEach((inp) => {
      inp.oninput = () => { activeVanExam.answers[inp.dataset.qid] = inp.value; };
    });
    el.querySelector("#vex-save-btn").onclick = () => {
      window.Math8State.saveVanCustomExam(exam);
      window.Math8Utils.showToast("Đã lưu đề Ngữ văn vào danh sách cá nhân!");
    };
    el.querySelector("#vex-exit-btn").onclick = () => {
      clearInterval(activeVanTimer);
      activeVanExam = null;
      renderExams();
    };
    const subBtn = el.querySelector("#vexam-submit");
    if (subBtn) subBtn.onclick = submitVanExam;
    if (submitted && activeVanExam.summary) renderVanExamSummary();
  }

  function submitVanExam() {
    clearInterval(activeVanTimer);
    activeVanExam.submitted = true;
    const { exam, answers } = activeVanExam;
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
        if (String(answers[q.id] || "").trim().length >= 30) earned = Math.round(q.points * 0.8 * 10) / 10;
      }
      score += earned;
      breakdown[q.topicKey].earned += earned;
    });

    score = Math.round(score * 10) / 10;
    maxScore = Math.round(maxScore * 10) / 10;
    window.Math8State.recordVanExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN") });
    activeVanExam.summary = { score, maxScore, breakdown };
    renderActiveVanExam();
  }

  function renderVanExamSummary() {
    const box = document.getElementById("vexam-summary");
    if (!box) return;
    const { score, maxScore, breakdown } = activeVanExam.summary;
    const weak = Object.entries(breakdown).filter(([, v]) => v.total > 0 && v.earned / v.total < 0.7).map(([k]) => VAN_TOPICS[k] || k);
    box.innerHTML = `
      <div class="card callout-success">
        <h2>📊 Kết quả bài làm: ${score} / ${maxScore} điểm (${Math.round((score / maxScore) * 100)}%)</h2>
        <ul>${Object.entries(breakdown).map(([k, v]) => `<li><strong>${VAN_TOPICS[k] || k}:</strong> ${Math.round(v.earned * 10) / 10} / ${v.total} điểm</li>`).join("")}</ul>
        <p><strong>🎯 Lộ trình ôn tập đề xuất:</strong> ${weak.length ? `Bạn nên ôn thêm phần: <strong>${weak.join(", ")}</strong>.` : "Tuyệt vời! Bạn đã làm chủ rất tốt các kỹ năng Ngữ văn 8."}</p>
        <button id="vexam-retake" class="btn btn-van">🔄 Làm lại đề này</button>
      </div>
    `;
    box.querySelector("#vexam-retake").onclick = () => startVanExam(activeVanExam.exam);
  }

  // 8. TIẾN ĐỘ NGỮ VĂN
  function renderProgress() {
    const vc = window.Math8State.getVanContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getVanStats();

    const topicStats = {};
    vc.exercises.forEach((ex) => {
      if (!topicStats[ex.topicKey]) topicStats[ex.topicKey] = { total: 0, ok: 0 };
      topicStats[ex.topicKey].total += 1;
      if (state.vanExerciseHistory[ex.id]?.lastCorrect) topicStats[ex.topicKey].ok += 1;
    });

    const badges = [
      { icon: "📖", name: "Yêu đọc sách (1 bài)", ok: stats.doneLessons >= 1 },
      { icon: "🖋️", name: "Cây bút trẻ (15 bài tập)", ok: stats.correctEx >= 15 },
      { icon: "🎭", name: "Cảm thụ sâu (30 bài tập)", ok: stats.correctEx >= 30 },
      { icon: "🔥", name: "Chăm chỉ (3 ngày)", ok: stats.streak >= 3 }
    ];

    mainEl().innerHTML = `
      <div class="card mb-2">
        <h2 style="margin:0 0 0.5rem">📊 Tiến độ Học tập Ngữ văn 8</h2>
        <div class="form-row">${badges.map((b) => `<span class="badge ${b.ok ? "badge-success" : ""}" style="opacity:${b.ok ? 1 : 0.45};padding:0.45rem 0.75rem">${b.icon} ${b.name} ${b.ok ? "✓" : ""}</span>`).join("")}</div>
      </div>
      <div class="card mb-2">
        <h3 style="margin:0 0 0.75rem">📈 Mức độ thành thạo từng kỹ năng</h3>
        <div class="grid grid-2">
          ${Object.entries(topicStats).map(([k, v]) => {
            const pct = v.total ? Math.round((v.ok / v.total) * 100) : 0;
            return `<div><div class="flex-between"><strong>${VAN_TOPICS[k] || k}</strong><span>${v.ok}/${v.total} (${pct}%)</span></div><div class="progress-track mt-1"><div class="progress-fill van" style="width:${pct}%"></div></div></div>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h3 style="margin:0 0 0.5rem">📝 Lịch sử kiểm tra Ngữ văn</h3>
        ${state.vanExamHistory.length === 0 ? `<p class="text-muted">Chưa có bài kiểm tra nào.</p>` : `
          <div class="table-wrap"><table><thead><tr><th>Đề thi</th><th>Điểm</th><th>Ngày</th></tr></thead><tbody>
            ${state.vanExamHistory.map((e) => `<tr><td>${e.title}</td><td><strong>${e.score}/${e.maxScore}</strong></td><td>${e.date}</td></tr>`).join("")}
          </tbody></table></div>
        `}
      </div>
    `;
  }

  // 9. CÀI ĐẶT & CẤU HÌNH NỘI DUNG NGỮ VĂN
  function renderSettings() {
    const state = window.Math8State.get();
    const vc = window.Math8State.getVanContent();
    const el = mainEl();

    el.innerHTML = `
      <div class="grid grid-2 mb-2">
        <div class="card">
          <h3 style="margin:0 0 0.75rem">🎨 Giao diện &amp; Cỡ chữ</h3>
          <div class="form-row mb-1">
            <button id="vset-light" class="btn btn-sm ${state.settings.theme === "light" ? "btn-van" : ""}">☀️ Sáng</button>
            <button id="vset-dark" class="btn btn-sm ${state.settings.theme === "dark" ? "btn-van" : ""}">🌙 Tối</button>
          </div>
          <div class="form-row">
            ${[["sm", "Nhỏ"], ["md", "Vừa"], ["lg", "Lớn"], ["xl", "Rất lớn"]].map(([k, lb]) => `
              <button class="btn btn-sm vset-font ${state.settings.fontSize === k ? "btn-van" : ""}" data-font="${k}">${lb}</button>
            `).join("")}
          </div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 0.75rem">💾 Sao lưu &amp; Khôi phục (JSON)</h3>
          <div class="form-row">
            <button id="vexp-json" class="btn btn-van btn-sm">⬇️ Xuất dữ liệu JSON</button>
            <label class="btn btn-sm" style="cursor:pointer">⬆️ Nhập file JSON<input id="vimp-json" type="file" accept=".json" hidden /></label>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0">⚙️ Cấu hình nội dung Ngữ văn 8 (JSON)</h3>
            <small class="text-muted">Cập nhật/thay thế chương, bài học, văn bản, mục tiêu theo bộ sách giáo khoa của bạn.</small>
          </div>
          <button id="vcfg-reset" class="btn btn-sm">↩️ Khôi phục mặc định</button>
        </div>
        <textarea id="vcfg-json" class="mono" style="min-height:240px;font-size:0.82rem">${window.Math8Utils.escapeHtml(JSON.stringify(vc.curriculum, null, 2))}</textarea>
        <button id="vcfg-save" class="btn btn-van mt-1">💾 Lưu cấu hình Ngữ văn</button>
      </div>
    `;

    el.querySelector("#vset-light").onclick = () => { window.Math8State.setTheme("light"); renderSettings(); };
    el.querySelector("#vset-dark").onclick = () => { window.Math8State.setTheme("dark"); renderSettings(); };
    el.querySelectorAll(".vset-font").forEach((b) => { b.onclick = () => { window.Math8State.setFontSize(b.dataset.font); renderSettings(); }; });
    el.querySelector("#vexp-json").onclick = () => {
      const blob = new Blob([window.Math8State.exportJSON()], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "studyai-lop8-tien-do.json"; a.click();
    };
    el.querySelector("#vimp-json").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { window.Math8State.importJSON(r.result); window.Math8Utils.showToast("Đã nhập dữ liệu thành công!"); render("van-home"); } catch (err) { window.Math8Utils.showToast("JSON lỗi: " + err.message); } };
      r.readAsText(f);
    };
    el.querySelector("#vcfg-save").onclick = () => {
      try {
        const parsed = JSON.parse(el.querySelector("#vcfg-json").value);
        if (!Array.isArray(parsed)) throw new Error("Phải là mảng các chương.");
        window.Math8State.setVanCustomContent({ curriculum: parsed });
        window.Math8Utils.showToast("Đã lưu cấu hình Ngữ văn!");
      } catch (err) { window.Math8Utils.showToast("Lỗi JSON: " + err.message); }
    };
    el.querySelector("#vcfg-reset").onclick = () => { window.Math8State.setVanCustomContent(null); window.Math8Utils.showToast("Đã khôi phục mặc định."); renderSettings(); };
  }

  window.Van8App = { render };
})();
