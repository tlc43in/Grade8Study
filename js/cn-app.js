(function () {
  const CN_TOPICS = {
    "ve-ki-thuat": "Vẽ kĩ thuật",
    "co-khi": "Cơ khí & Truyền động",
    "ki-thuat-dien": "Kĩ thuật điện & Cảm biến",
    "thiet-ke-ki-thuat": "Thiết kế kĩ thuật"
  };

  let selectedLessonId = null;
  let selectedSimKey = "projection";
  let cexTopic = "all";
  let cexLevel = "all";
  let cexIdx = 0;
  let activeExam = null;
  let activeTimer = null;

  function mainEl() { return document.getElementById("main-content"); }
  function formatTime(sec) { return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; }

  function render(route, opts = {}) {
    window.Math8Utils.stopSpeaking();
    if (opts.lessonId) selectedLessonId = opts.lessonId;
    if (route === "cn-home") renderHome();
    else if (route === "cn-lessons") renderLessons();
    else if (route === "cn-sims") renderSims();
    else if (route === "cn-exercises") renderExercises();
    else if (route === "cn-exams") renderExams(opts);
    else if (route === "cn-progress") renderProgress();
    else if (route === "cn-settings") renderSettings();
    window.Math8Utils.renderMath(mainEl());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHome() {
    const cc = window.Math8State.getCnContent();
    const state = window.Math8State.get();
    const stats = window.Math8State.getCnStats();
    const pct = stats.totalLessons ? Math.round((stats.doneLessons / stats.totalLessons) * 100) : 0;

    mainEl().innerHTML = `
      <section class="hero-banner hero-cn">
        <div>
          <span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;">🛠️ CÔNG NGHỆ 8 • KẾT NỐI TRI THỨC (2026–2027)</span>
          <h2>Công Nghệ Lớp 8 – Học Tốt &amp; Thực Hành</h2>
          <p>Nắm vững Vẽ kĩ thuật, Cơ khí – Truyền động, An toàn &amp; Mạch điện điều khiển và Quy trình Thiết kế kĩ thuật.</p>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.85rem;">
            <button class="btn btn-primary" data-go="cn-lessons">▶ Học tiếp</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="cn-sims">⚙️ Mô phỏng kĩ thuật</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="cn-exercises">✍️ Luyện bài tập</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="cn-exams" data-exam="cn-15p">⏱️ Kiểm tra 15 phút</button>
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.4);" data-go="cn-exams" data-exam="cn-final">🎓 Ôn thi hết môn</button>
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
        <div class="flex-between"><strong>Tiến độ Công nghệ 8 (KNTT)</strong><span class="badge badge-cn">${pct}%</span></div>
        <div class="progress-track" style="margin-top:0.5rem;"><div class="progress-fill cn" style="width:${pct}%"></div></div>
      </div>

      <div class="grid grid-2" style="margin-top:1rem;">
        ${cc.curriculum.map((ch) => `
          <div class="card">
            <div class="flex-between"><span class="badge badge-cn">${ch.week}</span><span class="text-muted">${ch.lessons.length} bài</span></div>
            <h4 style="margin:0.45rem 0 0.25rem;">${ch.title}</h4>
            <p class="text-muted" style="font-size:0.9rem;">${ch.description}</p>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              ${ch.lessons.map((l) => `<button class="btn btn-xs ${state.cnCompletedLessons.includes(l.id) ? "btn-cn" : "btn-outline"}" data-go="cn-lessons" data-lesson="${l.id}">${l.title.split(":")[0]}</button>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `;
    mainEl().querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => window.StudyApp.navigate(b.dataset.go, { lessonId: b.dataset.lesson || undefined, examId: b.dataset.exam || undefined })));
  }

  function renderLessons() {
    const cc = window.Math8State.getCnContent();
    const state = window.Math8State.get();
    const all = cc.curriculum.flatMap((c) => c.lessons.map((l) => ({ ...l, chTitle: c.title, week: c.week })));
    if (!selectedLessonId || !all.some((l) => l.id === selectedLessonId)) selectedLessonId = all[0]?.id;
    const ls = all.find((l) => l.id === selectedLessonId);
    const done = state.cnCompletedLessons.includes(ls.id);

    mainEl().innerHTML = `
      <div class="grid-sidebar" style="display:grid;grid-template-columns:260px 1fr;gap:1rem;align-items:start;">
        <aside class="card" style="padding:0.75rem;">
          <h4 style="margin-top:0;">📖 Bài học Công nghệ 8</h4>
          ${all.map((l) => `<button class="btn btn-sm ${l.id === ls.id ? "btn-cn" : "btn-outline"} cn-lp" data-id="${l.id}" style="width:100%;justify-content:flex-start;text-align:left;margin-bottom:0.25rem;">${state.cnCompletedLessons.includes(l.id) ? "✅ " : ""}${l.title}</button>`).join("")}
        </aside>
        <article class="card">
          <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
            <div><span class="badge badge-cn">${ls.week} • ${ls.chTitle}</span><h2 style="margin:0.35rem 0 0;">${ls.title}</h2></div>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-sm btn-outline" id="cn-spk">🔊 Đọc bài</button>
              <button class="btn btn-sm ${done ? "btn-cn" : "btn-outline"}" id="cn-dn">${done ? "✓ Đã học" : "Đánh dấu đã học"}</button>
            </div>
          </div>
          <div class="callout info" style="margin-top:0.8rem;"><strong>🎯 Mục tiêu:</strong><ul>${ls.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></div>
          <h4>📌 Kiến thức trọng tâm</h4>
          <ul>${ls.coreKnowledge.map((k) => `<li>${k}</li>`).join("")}</ul>
          <div class="card" style="text-align:center;background:var(--surface-2);margin:0.75rem 0;">${ls.svgDiagram}</div>
          <div class="callout ok"><strong>🛠️ Liên hệ thực tế:</strong> ${ls.realLife}</div>
          <div style="display:flex;gap:0.45rem;margin-top:0.75rem;flex-wrap:wrap;">
            <button class="btn btn-sm btn-outline" id="cn-simp">💡 Giải thích đơn giản</button>
            <button class="btn btn-sm btn-outline" id="cn-adv">🔬 Phân tích nâng cao</button>
          </div>
          <div id="cn-ex-box" style="margin-top:0.55rem;"></div>
          <div class="card" style="margin-top:0.85rem;background:var(--surface-2);">
            <strong>⚡ Kiểm tra nhanh:</strong>
            <p>${ls.quickCheck.question}</p>
            <div class="grid grid-2">${ls.quickCheck.options.map((o, i) => `<button class="btn btn-sm btn-outline cn-qc" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}</div>
            <div id="cn-qcfb" style="margin-top:0.5rem;"></div>
          </div>
        </article>
      </div>
    `;
    mainEl().querySelectorAll(".cn-lp").forEach((b) => b.addEventListener("click", () => { selectedLessonId = b.dataset.id; renderLessons(); window.Math8Utils.renderMath(mainEl()); }));
    mainEl().querySelector("#cn-dn").addEventListener("click", () => { window.Math8State.toggleCnLessonComplete(ls.id); renderLessons(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#cn-spk").addEventListener("click", () => window.Math8Utils.speakVietnamese(`${ls.title}. ${ls.coreKnowledge.join(". ")}`));
    mainEl().querySelector("#cn-simp").addEventListener("click", () => { mainEl().querySelector("#cn-ex-box").innerHTML = `<div class="callout info">${ls.simpleExplain}</div>`; });
    mainEl().querySelector("#cn-adv").addEventListener("click", () => { mainEl().querySelector("#cn-ex-box").innerHTML = `<div class="callout ok">${ls.advancedAnalysis}</div>`; });
    mainEl().querySelectorAll(".cn-qc").forEach((b) => b.addEventListener("click", () => {
      const ok = Number(b.dataset.i) === ls.quickCheck.answerIndex;
      mainEl().querySelector("#cn-qcfb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}"><strong>${ok ? "Chính xác!" : "Chưa đúng."}</strong> ${ls.quickCheck.explain}</div>`;
      window.Math8Utils.renderMath(mainEl().querySelector("#cn-qcfb"));
    }));
  }

  function renderSims() {
    const tabs = [["projection", "📐 Hình chiếu"], ["gear", "⚙️ Truyền động"], ["circuit", "💡 Cảm biến điện"], ["design", "📝 Quy trình TK"]];
    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">⚙️ Mô phỏng Công nghệ 8</h3>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            ${tabs.map(([k, l]) => `<button class="btn btn-xs ${selectedSimKey === k ? "btn-cn" : "btn-outline"} cn-st" data-k="${k}">${l}</button>`).join("")}
          </div>
        </div>
      </div>
      <div id="cn-sim-mount"></div>
    `;
    window.Cn8Sims.render(selectedSimKey, mainEl().querySelector("#cn-sim-mount"));
    mainEl().querySelectorAll(".cn-st").forEach((b) => b.addEventListener("click", () => { selectedSimKey = b.dataset.k; renderSims(); }));
  }

  function renderExercises() {
    const cc = window.Math8State.getCnContent();
    const list = cc.exercises.filter((e) => (cexTopic === "all" || e.topicKey === cexTopic) && (cexLevel === "all" || e.level === cexLevel));
    if (cexIdx >= list.length) cexIdx = 0;
    const ex = list[cexIdx];

    mainEl().innerHTML = `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="flex-between" style="flex-wrap:wrap;gap:0.5rem;">
          <h3 style="margin:0;">✍️ Ngân hàng 60 bài tập Công nghệ 8 (${list.length} bài)</h3>
          <div style="display:flex;gap:0.4rem;">
            <select id="cex-tp"><option value="all">Tất cả chương</option>${Object.entries(CN_TOPICS).map(([k, v]) => `<option value="${k}" ${cexTopic === k ? "selected" : ""}>${v}</option>`).join("")}</select>
            <select id="cex-lv"><option value="all">Tất cả mức độ</option>${["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"].map((l) => `<option value="${l}" ${cexLevel === l ? "selected" : ""}>${l}</option>`).join("")}</select>
          </div>
        </div>
      </div>
      ${ex ? `
        <div class="card">
          <div class="flex-between"><span class="badge badge-cn">${CN_TOPICS[ex.topicKey]} • ${ex.level}</span><span class="text-muted">${cexIdx + 1}/${list.length}</span></div>
          <p style="font-weight:600;margin:0.75rem 0;">${ex.question}</p>
          ${ex.options ? `<div class="grid grid-2">${ex.options.map((o, i) => `<button class="btn btn-outline cex-o" data-i="${i}" style="text-align:left;justify-content:flex-start;">${o}</button>`).join("")}</div>` : `<div style="display:flex;gap:0.4rem;"><input id="cex-in" type="text" placeholder="Nhập đáp án..." style="flex:1;" /><button class="btn btn-cn" id="cex-chk">Kiểm tra</button></div>`}
          <div id="cex-fb" style="margin-top:0.75rem;"></div>
          <div class="flex-between" style="margin-top:0.75rem;">
            <div><button class="btn btn-sm btn-outline" id="cex-h">💡 Gợi ý</button> <button class="btn btn-sm btn-outline" id="cex-s">📖 Lời giải</button></div>
            <div><button class="btn btn-sm btn-outline" id="cex-p">◀ Trước</button> <button class="btn btn-sm btn-cn" id="cex-n">Tiếp ▶</button></div>
          </div>
          <div id="cex-ex" style="margin-top:0.55rem;"></div>
        </div>
      ` : ""}
    `;
    mainEl().querySelector("#cex-tp").addEventListener("change", (e) => { cexTopic = e.target.value; cexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#cex-lv").addEventListener("change", (e) => { cexLevel = e.target.value; cexIdx = 0; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    if (!ex) return;
    const rec = (ok) => {
      window.Math8State.recordCnExercise(ex, ok);
      mainEl().querySelector("#cex-fb").innerHTML = `<div class="callout ${ok ? "ok" : "warn"}">${ok ? "<strong>Chính xác!</strong> " + ex.solution : "<strong>Chưa đúng.</strong> " + ex.hints[0]}</div>`;
      window.Math8Utils.renderMath(mainEl().querySelector("#cex-fb"));
    };
    mainEl().querySelectorAll(".cex-o").forEach((b) => b.addEventListener("click", () => rec(Number(b.dataset.i) === ex.answer)));
    const chk = mainEl().querySelector("#cex-chk");
    if (chk) chk.addEventListener("click", () => rec((ex.accepts || []).some((a) => a.toLowerCase() === mainEl().querySelector("#cex-in").value.trim().toLowerCase())));
    mainEl().querySelector("#cex-h").addEventListener("click", () => { mainEl().querySelector("#cex-ex").innerHTML = `<div class="callout info"><ol style="margin:0 0 0 1.1rem;">${ex.hints.map((h) => `<li>${h}</li>`).join("")}</ol></div>`; });
    mainEl().querySelector("#cex-s").addEventListener("click", () => { mainEl().querySelector("#cex-ex").innerHTML = `<div class="callout ok">${ex.solution}</div>`; window.Math8Utils.renderMath(mainEl().querySelector("#cex-ex")); });
    mainEl().querySelector("#cex-p").addEventListener("click", () => { cexIdx = (cexIdx - 1 + list.length) % list.length; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
    mainEl().querySelector("#cex-n").addEventListener("click", () => { cexIdx = (cexIdx + 1) % list.length; renderExercises(); window.Math8Utils.renderMath(mainEl()); });
  }

  function renderExams(opts = {}) {
    const cc = window.Math8State.getCnContent();
    const exams = cc.exams.coreExams || [];
    if (opts.examId) {
      const f = exams.find((x) => x.id === opts.examId);
      if (f) startExam(f);
    }
    if (activeExam) { renderActiveExam(); return; }
    mainEl().innerHTML = `
      <div class="grid grid-2">
        ${exams.map((ex) => `
          <div class="card">
            <div class="flex-between"><span class="badge badge-cn">${ex.mode.toUpperCase()}</span><span class="text-muted">⏱️ ${ex.durationMin} phút</span></div>
            <h4 style="margin:0.45rem 0 0.25rem;">${ex.title}</h4>
            <p class="text-muted">${ex.description}</p>
            <button class="btn btn-cn btn-sm cn-se" data-id="${ex.id}">Bắt đầu làm bài</button>
          </div>
        `).join("")}
      </div>
    `;
    mainEl().querySelectorAll(".cn-se").forEach((b) => b.addEventListener("click", () => {
      const f = exams.find((x) => x.id === b.dataset.id);
      if (f) { startExam(f); renderActiveExam(); }
    }));
  }

  function startExam(exam) {
    clearInterval(activeTimer);
    activeExam = { exam, answers: {}, sec: exam.durationMin * 60 };
    activeTimer = setInterval(() => {
      if (!activeExam) { clearInterval(activeTimer); return; }
      activeExam.sec--;
      const t = document.getElementById("cn-et");
      if (t) t.textContent = formatTime(Math.max(0, activeExam.sec));
      if (activeExam.sec <= 0) gradeExam();
    }, 1000);
  }

  function renderActiveExam() {
    const { exam, answers, sec } = activeExam;
    mainEl().innerHTML = `
      <div class="card"><div class="flex-between"><strong>${exam.title}</strong><span class="badge badge-cn">⏱️ <strong id="cn-et">${formatTime(sec)}</strong></span></div></div>
      <div style="display:grid;gap:0.75rem;margin-top:0.75rem;">
        ${exam.questions.map((q, i) => `
          <div class="card">
            <strong>Câu ${i + 1} (${q.points}đ)</strong>
            <p>${q.question}</p>
            ${q.type === "mcq" ? `<div class="grid grid-2">${q.options.map((o, oi) => `<label style="display:flex;gap:0.4rem;"><input type="radio" name="cq-${q.id}" value="${oi}" ${answers[q.id] === oi ? "checked" : ""} /><span>${o}</span></label>`).join("")}</div>` : q.type === "essay" ? `<textarea class="ce-es" data-qid="${q.id}" rows="3" style="width:100%;">${window.Math8Utils.escapeHtml(answers[q.id] || "")}</textarea>` : `<input class="ce-fl" data-qid="${q.id}" type="text" value="${window.Math8Utils.escapeHtml(answers[q.id] || "")}" style="width:100%;" />`}
          </div>
        `).join("")}
      </div>
      <div style="margin-top:0.85rem;display:flex;gap:0.5rem;"><button class="btn btn-cn" id="cn-sub">Nộp bài</button><button class="btn btn-outline" id="cn-ext">Thoát</button></div>
    `;
    mainEl().querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener("change", () => { activeExam.answers[r.name.replace("cq-", "")] = Number(r.value); }));
    mainEl().querySelectorAll(".ce-fl, .ce-es").forEach((inp) => inp.addEventListener("input", () => { activeExam.answers[inp.dataset.qid] = inp.value; }));
    mainEl().querySelector("#cn-ext").addEventListener("click", () => { clearInterval(activeTimer); activeExam = null; renderExams(); });
    mainEl().querySelector("#cn-sub").addEventListener("click", gradeExam);
  }

  function gradeExam() {
    clearInterval(activeTimer);
    const { exam, answers } = activeExam;
    let score = 0, maxScore = 0;
    const rows = exam.questions.map((q) => {
      maxScore += q.points;
      let got = 0;
      if (q.type === "mcq" && answers[q.id] === q.answer) got = q.points;
      else if (q.type === "fill" && (q.accepts || []).some((a) => a.toLowerCase() === String(answers[q.id] || "").trim().toLowerCase())) got = q.points;
      else if (q.type === "essay" && String(answers[q.id] || "").trim().length >= 25) got = Math.round(q.points * 0.8 * 10) / 10;
      score += got;
      return { q, got };
    });
    score = Math.round(score * 10) / 10;
    window.Math8State.recordCnExam({ id: exam.id, title: exam.title, score, maxScore, date: new Date().toLocaleDateString("vi-VN") });
    activeExam = null;
    mainEl().innerHTML = `
      <div class="card"><h2>Kết quả: ${score} / ${maxScore}</h2><button class="btn btn-sm btn-cn" id="cn-bk">Quay lại</button></div>
      <div style="display:grid;gap:0.65rem;margin-top:0.75rem;">
        ${rows.map((r, i) => `<div class="card"><div class="flex-between"><strong>Câu ${i + 1} (${r.got}/${r.q.points}đ)</strong></div><p>${r.q.question}</p><div class="callout ok">${r.q.solution}</div></div>`).join("")}
      </div>
    `;
    mainEl().querySelector("#cn-bk").addEventListener("click", renderExams);
  }

  function renderProgress() {
    const stats = window.Math8State.getCnStats();
    mainEl().innerHTML = `
      <div class="grid grid-4">
        <div class="card stat-card"><span class="stat-label">Bài hoàn thành</span><strong class="stat-value">${stats.doneLessons}/${stats.totalLessons}</strong></div>
        <div class="card stat-card"><span class="stat-label">Bài tập đúng</span><strong class="stat-value">${stats.correctEx}/${stats.totalEx}</strong></div>
        <div class="card stat-card"><span class="stat-label">Điểm TB</span><strong class="stat-value">${stats.avgScore || "—"}</strong></div>
        <div class="card stat-card"><span class="stat-label">Chuỗi ngày</span><strong class="stat-value">🔥 ${stats.streak}</strong></div>
      </div>
    `;
  }

  function renderSettings() {
    const cc = window.Math8State.getCnContent();
    mainEl().innerHTML = `
      <div class="card">
        <h3 style="margin-top:0;">⚙️ Cấu hình nội dung Công nghệ 8 (JSON)</h3>
        <textarea id="cn-je" rows="12" style="width:100%;font-family:monospace;">${window.Math8Utils.escapeHtml(JSON.stringify(cc, null, 2))}</textarea>
        <div style="display:flex;gap:0.4rem;margin-top:0.6rem;">
          <button class="btn btn-cn btn-sm" id="cn-sj">💾 Lưu JSON</button>
          <button class="btn btn-outline btn-sm" id="cn-rj">↺ Mặc định</button>
        </div>
      </div>
    `;
    mainEl().querySelector("#cn-sj").addEventListener("click", () => {
      try { window.Math8State.setCnCustomContent(JSON.parse(mainEl().querySelector("#cn-je").value)); window.Math8Utils.showToast("Đã lưu cấu hình Công nghệ 8."); }
      catch (e) { window.Math8Utils.showToast("JSON lỗi: " + e.message); }
    });
    mainEl().querySelector("#cn-rj").addEventListener("click", () => { window.Math8State.setCnCustomContent(null); renderSettings(); window.Math8Utils.showToast("Đã khôi phục mặc định."); });
  }

  window.Cn8App = { render };
})();
