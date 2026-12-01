(function () {
  const STORAGE_KEY = "math8_app_state_v1";

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      activeSubject: "toan",
      completedLessons: [],
      exerciseHistory: {},
      examHistory: [],
      savedExams: [],
      hsgCompleted: [],
      hsgExamHistory: [],
      dailyChallengeSolved: {},
      vanCompletedLessons: [],
      vanExerciseHistory: {},
      vanExamHistory: [],
      vanSavedExams: [],
      vanCustomContent: null,
      tinCompletedLessons: [],
      tinExerciseHistory: {},
      tinExamHistory: [],
      tinSavedExams: [],
      tinCustomContent: null,
      gdcdCompletedLessons: [],
      gdcdExerciseHistory: {},
      gdcdExamHistory: [],
      gdcdSavedExams: [],
      gdcdCustomContent: null,
      hoaCompletedLessons: [],
      hoaExerciseHistory: {},
      hoaExamHistory: [],
      hoaSavedExams: [],
      hoaCustomContent: null,
      lyCompletedLessons: [],
      lyExerciseHistory: {},
      lyExamHistory: [],
      lySavedExams: [],
      lyCustomContent: null,
      sinhCompletedLessons: [],
      sinhExerciseHistory: {},
      sinhExamHistory: [],
      sinhSavedExams: [],
      sinhCustomContent: null,
      diaCompletedLessons: [],
      diaExerciseHistory: {},
      diaExamHistory: [],
      diaSavedExams: [],
      diaCustomContent: null,
      suCompletedLessons: [],
      suExerciseHistory: {},
      suExamHistory: [],
      suSavedExams: [],
      suCustomContent: null,
      engCompletedLessons: [],
      engExerciseHistory: {},
      engExamHistory: [],
      engSavedExams: [],
      engHsgCompleted: [],
      engHsgExamHistory: [],
      engDailySolved: {},
      engCustomContent: null,
      cnCompletedLessons: [],
      cnExerciseHistory: {},
      cnExamHistory: [],
      cnSavedExams: [],
      cnCustomContent: null,
      streak: { count: 1, lastDate: todayStr() },
      settings: { theme: "light", fontSize: "md" },
      customContent: null
    };
  }


  /* ---------- Kiểm tra & làm sạch dữ liệu (chống hỏng trạng thái và XSS qua file nhập / cấu hình) ---------- */
  const CUSTOM_FIELDS = {
    customContent: "MATH8_DATA", vanCustomContent: "VAN8_DATA", tinCustomContent: "TIN8_DATA", gdcdCustomContent: "GDCD8_DATA",
    hoaCustomContent: "HOA8_DATA", lyCustomContent: "LY8_DATA", sinhCustomContent: "SINH8_DATA", diaCustomContent: "DIA8_DATA",
    suCustomContent: "SU8_DATA", engCustomContent: "ENG8_DATA", cnCustomContent: "CN8_DATA"
  };
  const CONTENT_KEYS = ["curriculum", "exercises", "advanced", "exams"];
  /* Môn chưa được tải (tải theo nhu cầu) → trả về nội dung rỗng thay vì làm lỗi. */
  const EMPTY_CONTENT = Object.freeze({ curriculum: [], exercises: [], advanced: [], exams: [] });
  const ccKey = (field) => STORAGE_KEY + "::" + field;
  const safety = () => window.StudySafety;
  const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

  /* Kiểm tra cấu trúc nội dung tùy chỉnh; ném Error với thông báo tiếng Việt nếu sai. Trả về bản đã làm sạch. */
  function validateCustomContent(c) {
    if (c == null) return null;
    if (!isObj(c)) throw new Error("Nội dung phải là một đối tượng JSON {…}.");
    const out = {};
    CONTENT_KEYS.forEach((k) => {
      const v = c[k];
      if (v == null) return;
      if (k === "curriculum") {
        if (!Array.isArray(v)) throw new Error('"curriculum" phải là mảng các chương.');
        v.forEach((ch, i) => {
          if (!isObj(ch)) throw new Error(`Chương thứ ${i + 1} không phải đối tượng.`);
          if (!Array.isArray(ch.lessons)) throw new Error(`Chương thứ ${i + 1} thiếu mảng "lessons".`);
          ch.lessons.forEach((l, j) => {
            if (!isObj(l) || typeof l.id !== "string" || !l.id) throw new Error(`Chương ${i + 1}, bài ${j + 1}: thiếu "id".`);
          });
        });
      } else if (k === "exercises") {
        if (!Array.isArray(v)) throw new Error('"exercises" phải là mảng câu hỏi.');
        v.forEach((e, i) => {
          if (!isObj(e) || typeof e.id !== "string" || !e.id) throw new Error(`Bài tập thứ ${i + 1} thiếu "id".`);
          if (Array.isArray(e.options) && typeof e.answer === "number" && (e.answer < 0 || e.answer >= e.options.length)) {
            throw new Error(`Bài tập ${e.id}: "answer" nằm ngoài số phương án.`);
          }
        });
      } else if (!Array.isArray(v) && !isObj(v)) {
        throw new Error(`"${k}" phải là mảng hoặc đối tượng.`);
      }
      out[k] = v;
    });
    if (!Object.keys(out).length) throw new Error("Không có phần nội dung hợp lệ (curriculum, exercises, advanced, exams).");
    const clean = safety() ? safety().sanitizeDeep(out) : out;
    if (safety()) safety().shuffleChoices(clean);
    return clean;
  }


  /* Nội dung tùy chỉnh thiếu trường (vd. bài học không có "coreKnowledge") sẽ làm giao diện lỗi.
     Bổ sung giá trị rỗng theo khuôn của dữ liệu gốc; sai kiểu thì báo lỗi. */
  const shaped = new WeakSet();
  const kindOf = (v) => Array.isArray(v) ? "array" : typeof v === "string" ? "string" : isObj(v) ? "object" : typeof v === "number" ? "number" : null;
  function commonShape(list, depth) {
    depth = depth || 0;
    const tpl = {};
    if (!list.length || depth > 3) return tpl;
    Object.keys(list[0]).forEach((k) => {
      const t = kindOf(list[0][k]);
      if (!t || !list.every((x) => x && kindOf(x[k]) === t)) return;
      tpl[k] = t === "object" ? { kind: t, shape: commonShape(list.map((x) => x[k]), depth + 1) } : { kind: t };
    });
    return tpl;
  }
  function emptyOf(spec) {
    if (spec.kind === "array") return [];
    if (spec.kind === "string") return "";
    if (spec.kind === "number") return 0;
    const o = {};
    Object.keys(spec.shape || {}).forEach((k) => { o[k] = emptyOf(spec.shape[k]); });
    return o;
  }
  function fillShape(items, tpl, label) {
    items.forEach((it, i) => fillOne(it, tpl, label + " thứ " + (i + 1)));
  }
  function fillOne(it, tpl, where) {
    Object.keys(tpl).forEach((k) => {
      const spec = tpl[k];
      if (it[k] === undefined || it[k] === null) it[k] = emptyOf(spec);
      else if (spec.kind === "string" && typeof it[k] === "number") it[k] = String(it[k]);
      else if (kindOf(it[k]) !== spec.kind) throw new Error(`${where}: trường "${k}" sai kiểu dữ liệu.`);
      else if (spec.kind === "object") fillOne(it[k], spec.shape || {}, where + "." + k);
    });
  }
  function shapeLike(custom, base) {
    if (!custom || !base || shaped.has(custom)) return custom;
    if (Array.isArray(custom.curriculum) && Array.isArray(base.curriculum) && base.curriculum.length) {
      const chTpl = commonShape(base.curriculum); delete chTpl.lessons;
      fillShape(custom.curriculum, chTpl, "Chương");
      const baseLessons = [].concat(...base.curriculum.map((c) => c.lessons || []));
      fillShape([].concat(...custom.curriculum.map((c) => c.lessons)), commonShape(baseLessons), "Bài học");
    }
    if (Array.isArray(custom.exercises) && Array.isArray(base.exercises) && base.exercises.length) {
      fillShape(custom.exercises, commonShape(base.exercises), "Bài tập");
    }
    shaped.add(custom);
    return custom;
  }
  /* Gọi trong các hàm get…Content(): chuẩn hóa nội dung tùy chỉnh; nếu không dùng được thì bỏ và báo. */
  function shapeCustom(field, base) {
    if (!state[field] || base === EMPTY_CONTENT) return;
    try { shapeLike(state[field], base); } catch (e) {
      console.warn("Bỏ nội dung tùy chỉnh không dùng được:", field, e.message);
      state[field] = null; saveState();
      if (window.Math8Utils && window.Math8Utils.showToast) window.Math8Utils.showToast("Nội dung tùy chỉnh không hợp lệ (" + e.message + ") – đã dùng lại nội dung mặc định.");
    }
  }

  /* Gộp có kiểm tra kiểu dữ liệu vào trạng thái mặc định (dùng khi tải và khi nhập file). */
  function normalizeState(parsed, warnings) {
    const next = defaultState();
    if (!isObj(parsed)) return next;
    const clean = safety() ? safety().sanitizeDeep(parsed) : parsed;
    Object.keys(next).forEach((k) => {
      if (!(k in clean)) return;
      const d = next[k], v = clean[k];
      if (k in CUSTOM_FIELDS) {
        try { next[k] = validateCustomContent(v); } catch (e) { next[k] = null; if (warnings) warnings.push(k + ": " + e.message); }
        return;
      }
      if (Array.isArray(d)) { if (Array.isArray(v)) next[k] = v; return; }
      if (isObj(d)) { if (isObj(v)) next[k] = Object.assign(d, v); return; }
      if (typeof v === typeof d) next[k] = v;
    });
    if (!(typeof next.streak.count === "number" && next.streak.count >= 0)) next.streak.count = 1;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(next.streak.lastDate))) next.streak.lastDate = todayStr();
    if (next.settings.theme !== "dark" && next.settings.theme !== "light") next.settings.theme = "light";
    if (typeof next.settings.fontSize !== "string") next.settings.fontSize = "md";
    Object.keys(next).forEach((k) => {
      if (/ExerciseHistory$|^exerciseHistory$/.test(k)) {
        Object.keys(next[k]).forEach((id) => { if (!isObj(next[k][id])) delete next[k][id]; });
      }
    });
    return next;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (isObj(parsed)) {
        Object.keys(CUSTOM_FIELDS).forEach((f) => {
          const cc = localStorage.getItem(ccKey(f));
          if (cc) { try { parsed[f] = JSON.parse(cc); } catch (e) { parsed[f] = null; } }
        });
      }
      const warnings = [];
      const st = normalizeState(parsed, warnings);
      if (warnings.length) console.warn("Bỏ qua nội dung tùy chỉnh không hợp lệ:", warnings);
      return st;
    } catch (e) {
      console.warn("Không thể đọc localStorage, dùng trạng thái mặc định.", e);
      return defaultState();
    }
  }

  let state = loadState();

  /* Lưu: phần tiến độ một khóa, mỗi nội dung tùy chỉnh một khóa riêng (chỉ ghi khi thay đổi).
     Trả về false và báo cho người dùng nếu bộ nhớ đầy / bị chặn. */
  const ccCache = {};
  let lastSaveWarn = 0;
  function saveState() {
    try {
      const main = {};
      Object.keys(state).forEach((k) => { if (!(k in CUSTOM_FIELDS)) main[k] = state[k]; });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(main));
      Object.keys(CUSTOM_FIELDS).forEach((f) => {
        const str = state[f] ? JSON.stringify(state[f]) : "";
        if (ccCache[f] === str) return;
        if (str) localStorage.setItem(ccKey(f), str); else localStorage.removeItem(ccKey(f));
        ccCache[f] = str;
      });
      return true;
    } catch (e) {
      console.warn("Không thể lưu localStorage:", e);
      if (Date.now() - lastSaveWarn > 15000) {
        lastSaveWarn = Date.now();
        const msg = "Không lưu được tiến độ: bộ nhớ trình duyệt đầy hoặc bị chặn. Hãy vào Cài đặt → Xuất dữ liệu để sao lưu và khôi phục nội dung mặc định cho các môn không cần tùy chỉnh.";
        if (window.Math8Utils && window.Math8Utils.showToast) window.Math8Utils.showToast(msg);
      }
      return false;
    }
  }

  /* Lưu nội dung tùy chỉnh: kiểm tra cấu trúc, làm sạch, và chỉ giữ phần khác với nội dung gốc. */
  function setCustom(field, custom) {
    if (custom == null) { state[field] = null; return saveState(); }
    if (!isObj(custom)) throw new Error("Nội dung phải là một đối tượng JSON {…}.");
    const base = window[CUSTOM_FIELDS[field]];  // có thể chưa tải: khi đó lưu toàn bộ phần người dùng gửi
    let changed = custom;
    if (base) {
      changed = {};
      CONTENT_KEYS.forEach((k) => {
        if (custom[k] != null && JSON.stringify(custom[k]) !== JSON.stringify(base[k])) changed[k] = custom[k];
      });
      if (!Object.keys(changed).length) { state[field] = null; return saveState(); }
    }
    const clean = validateCustomContent(changed);
    if (base) shapeLike(clean, base);
    state[field] = clean;
    if (!saveState()) throw new Error("Không lưu được vào trình duyệt (bộ nhớ đầy hoặc bị chặn).");
    return true;
  }

  function touchStreak() {
    const today = todayStr();
    if (!state.streak || typeof state.streak !== "object") state.streak = { count: 1, lastDate: today };
    if (state.streak.lastDate === today) return;
    const prev = new Date(state.streak.lastDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      state.streak.count += 1;
    } else if (diffDays > 1) {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    saveState();
  }

  function getContent() {
    const base = window.MATH8_DATA || EMPTY_CONTENT;
    shapeCustom("customContent", base);
    if (!state.customContent) return base;
    return {
      curriculum: state.customContent.curriculum || base.curriculum,
      exercises: state.customContent.exercises || base.exercises,
      advanced: state.customContent.advanced || base.advanced,
      exams: state.customContent.exams || base.exams
    };
  }

  function getStats() {
    const content = getContent();
    const totalLessons = content.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
    const doneLessons = state.completedLessons.length;
    const exKeys = Object.keys(state.exerciseHistory);
    const totalEx = content.exercises.length;
    const correctEx = exKeys.filter((k) => state.exerciseHistory[k].lastCorrect).length;
    const remainingEx = Math.max(0, totalEx - correctEx);

    let avgScore = 0;
    if (state.examHistory.length > 0) {
      const sum10 = state.examHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
      avgScore = Math.round((sum10 / state.examHistory.length) * 10) / 10;
    } else if (exKeys.length > 0) {
      avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
    }

    return {
      totalLessons,
      doneLessons,
      totalEx,
      correctEx,
      remainingEx,
      avgScore,
      streak: state.streak.count,
      hsgDone: state.hsgCompleted.length,
      hsgTotal: content.advanced.problems.length
    };
  }

  window.Math8State = {
    get: () => state,
    save: saveState,
    touchStreak,
    getContent,
    getStats,
    toggleLessonComplete(lessonId) {
      touchStreak();
      const idx = state.completedLessons.indexOf(lessonId);
      if (idx >= 0) state.completedLessons.splice(idx, 1);
      else state.completedLessons.push(lessonId);
      saveState();
    },
    recordExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.exerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.exerciseHistory[ex.id] = prev;
      saveState();
    },
    recordExam(result) {
      touchStreak();
      state.examHistory.unshift(result);
      if (state.examHistory.length > 40) state.examHistory.pop();
      saveState();
    },
    saveCustomExam(exam) {
      state.savedExams.unshift(exam);
      saveState();
    },
    toggleHsgProblem(probId) {
      touchStreak();
      const idx = state.hsgCompleted.indexOf(probId);
      if (idx >= 0) state.hsgCompleted.splice(idx, 1);
      else state.hsgCompleted.push(probId);
      saveState();
    },
    recordHsgExam(result) {
      touchStreak();
      state.hsgExamHistory.unshift(result);
      saveState();
    },
    setTheme(theme) {
      state.settings.theme = theme;
      document.documentElement.setAttribute("data-theme", theme);
      saveState();
    },
    setFontSize(size) {
      state.settings.fontSize = size;
      document.documentElement.setAttribute("data-font", size);
      saveState();
    },
    setCustomContent(custom) {
      return setCustom("customContent", custom);
    },
    setActiveSubject(subj) {
      state.activeSubject = subj;
      saveState();
    },
    getVanContent() {
      const base = window.VAN8_DATA || EMPTY_CONTENT;
      shapeCustom("vanCustomContent", base);
      if (!state.vanCustomContent) return base;
      return {
        curriculum: state.vanCustomContent.curriculum || base.curriculum,
        exercises: state.vanCustomContent.exercises || base.exercises,
        exams: state.vanCustomContent.exams || base.exams
      };
    },
    getVanStats() {
      const vc = this.getVanContent();
      const totalLessons = vc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.vanCompletedLessons.length;
      const exKeys = Object.keys(state.vanExerciseHistory);
      const totalEx = vc.exercises.length;
      const correctEx = exKeys.filter((k) => state.vanExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.vanExamHistory.length > 0) {
        const sum10 = state.vanExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.vanExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleVanLessonComplete(lessonId) {
      touchStreak();
      const idx = state.vanCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.vanCompletedLessons.splice(idx, 1);
      else state.vanCompletedLessons.push(lessonId);
      saveState();
    },
    recordVanExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.vanExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.vanExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordVanExam(result) {
      touchStreak();
      state.vanExamHistory.unshift(result);
      if (state.vanExamHistory.length > 40) state.vanExamHistory.pop();
      saveState();
    },
    saveVanCustomExam(exam) {
      state.vanSavedExams.unshift(exam);
      saveState();
    },
    setVanCustomContent(custom) {
      return setCustom("vanCustomContent", custom);
    },
    getTinContent() {
      const base = window.TIN8_DATA || EMPTY_CONTENT;
      shapeCustom("tinCustomContent", base);
      if (!state.tinCustomContent) return base;
      return {
        curriculum: state.tinCustomContent.curriculum || base.curriculum,
        exercises: state.tinCustomContent.exercises || base.exercises,
        exams: state.tinCustomContent.exams || base.exams
      };
    },
    getTinStats() {
      const tc = this.getTinContent();
      const totalLessons = tc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.tinCompletedLessons.length;
      const exKeys = Object.keys(state.tinExerciseHistory);
      const totalEx = tc.exercises.length;
      const correctEx = exKeys.filter((k) => state.tinExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.tinExamHistory.length > 0) {
        const sum10 = state.tinExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.tinExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleTinLessonComplete(lessonId) {
      touchStreak();
      const idx = state.tinCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.tinCompletedLessons.splice(idx, 1);
      else state.tinCompletedLessons.push(lessonId);
      saveState();
    },
    recordTinExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.tinExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.tinExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordTinExam(result) {
      touchStreak();
      state.tinExamHistory.unshift(result);
      if (state.tinExamHistory.length > 40) state.tinExamHistory.pop();
      saveState();
    },
    saveTinCustomExam(exam) {
      state.tinSavedExams.unshift(exam);
      saveState();
    },
    setTinCustomContent(custom) {
      return setCustom("tinCustomContent", custom);
    },
    getGdcdContent() {
      const base = window.GDCD8_DATA || EMPTY_CONTENT;
      shapeCustom("gdcdCustomContent", base);
      if (!state.gdcdCustomContent) return base;
      return {
        curriculum: state.gdcdCustomContent.curriculum || base.curriculum,
        exercises: state.gdcdCustomContent.exercises || base.exercises,
        exams: state.gdcdCustomContent.exams || base.exams
      };
    },
    getGdcdStats() {
      const gc = this.getGdcdContent();
      const totalLessons = gc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.gdcdCompletedLessons.length;
      const exKeys = Object.keys(state.gdcdExerciseHistory);
      const totalEx = gc.exercises.length;
      const correctEx = exKeys.filter((k) => state.gdcdExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.gdcdExamHistory.length > 0) {
        const sum10 = state.gdcdExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.gdcdExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleGdcdLessonComplete(lessonId) {
      touchStreak();
      const idx = state.gdcdCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.gdcdCompletedLessons.splice(idx, 1);
      else state.gdcdCompletedLessons.push(lessonId);
      saveState();
    },
    recordGdcdExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.gdcdExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.gdcdExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordGdcdExam(result) {
      touchStreak();
      state.gdcdExamHistory.unshift(result);
      if (state.gdcdExamHistory.length > 40) state.gdcdExamHistory.pop();
      saveState();
    },
    saveGdcdCustomExam(exam) {
      state.gdcdSavedExams.unshift(exam);
      saveState();
    },
    setGdcdCustomContent(custom) {
      return setCustom("gdcdCustomContent", custom);
    },
    getHoaContent() {
      const base = window.HOA8_DATA || EMPTY_CONTENT;
      shapeCustom("hoaCustomContent", base);
      if (!state.hoaCustomContent) return base;
      return {
        curriculum: state.hoaCustomContent.curriculum || base.curriculum,
        exercises: state.hoaCustomContent.exercises || base.exercises,
        exams: state.hoaCustomContent.exams || base.exams
      };
    },
    getHoaStats() {
      const hc = this.getHoaContent();
      const totalLessons = hc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.hoaCompletedLessons.length;
      const exKeys = Object.keys(state.hoaExerciseHistory);
      const totalEx = hc.exercises.length;
      const correctEx = exKeys.filter((k) => state.hoaExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.hoaExamHistory.length > 0) {
        const sum10 = state.hoaExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.hoaExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleHoaLessonComplete(lessonId) {
      touchStreak();
      const idx = state.hoaCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.hoaCompletedLessons.splice(idx, 1);
      else state.hoaCompletedLessons.push(lessonId);
      saveState();
    },
    recordHoaExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.hoaExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.hoaExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordHoaExam(result) {
      touchStreak();
      state.hoaExamHistory.unshift(result);
      if (state.hoaExamHistory.length > 40) state.hoaExamHistory.pop();
      saveState();
    },
    saveHoaCustomExam(exam) {
      state.hoaSavedExams.unshift(exam);
      saveState();
    },
    setHoaCustomContent(custom) {
      return setCustom("hoaCustomContent", custom);
    },
    getLyContent() {
      const base = window.LY8_DATA || EMPTY_CONTENT;
      shapeCustom("lyCustomContent", base);
      if (!state.lyCustomContent) return base;
      return {
        curriculum: state.lyCustomContent.curriculum || base.curriculum,
        exercises: state.lyCustomContent.exercises || base.exercises,
        exams: state.lyCustomContent.exams || base.exams
      };
    },
    getLyStats() {
      const lc = this.getLyContent();
      const totalLessons = lc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.lyCompletedLessons.length;
      const exKeys = Object.keys(state.lyExerciseHistory);
      const totalEx = lc.exercises.length;
      const correctEx = exKeys.filter((k) => state.lyExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.lyExamHistory.length > 0) {
        const sum10 = state.lyExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.lyExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleLyLessonComplete(lessonId) {
      touchStreak();
      const idx = state.lyCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.lyCompletedLessons.splice(idx, 1);
      else state.lyCompletedLessons.push(lessonId);
      saveState();
    },
    recordLyExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.lyExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.lyExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordLyExam(result) {
      touchStreak();
      state.lyExamHistory.unshift(result);
      if (state.lyExamHistory.length > 40) state.lyExamHistory.pop();
      saveState();
    },
    saveLyCustomExam(exam) {
      state.lySavedExams.unshift(exam);
      saveState();
    },
    setLyCustomContent(custom) {
      return setCustom("lyCustomContent", custom);
    },
    getSinhContent() {
      const base = window.SINH8_DATA || EMPTY_CONTENT;
      shapeCustom("sinhCustomContent", base);
      if (!state.sinhCustomContent) return base;
      return {
        curriculum: state.sinhCustomContent.curriculum || base.curriculum,
        exercises: state.sinhCustomContent.exercises || base.exercises,
        exams: state.sinhCustomContent.exams || base.exams
      };
    },
    getSinhStats() {
      const sc = this.getSinhContent();
      const totalLessons = sc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.sinhCompletedLessons.length;
      const exKeys = Object.keys(state.sinhExerciseHistory);
      const totalEx = sc.exercises.length;
      const correctEx = exKeys.filter((k) => state.sinhExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.sinhExamHistory.length > 0) {
        const sum10 = state.sinhExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.sinhExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleSinhLessonComplete(lessonId) {
      touchStreak();
      const idx = state.sinhCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.sinhCompletedLessons.splice(idx, 1);
      else state.sinhCompletedLessons.push(lessonId);
      saveState();
    },
    recordSinhExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.sinhExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.sinhExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordSinhExam(result) {
      touchStreak();
      state.sinhExamHistory.unshift(result);
      if (state.sinhExamHistory.length > 40) state.sinhExamHistory.pop();
      saveState();
    },
    saveSinhCustomExam(exam) {
      state.sinhSavedExams.unshift(exam);
      saveState();
    },
    setSinhCustomContent(custom) {
      return setCustom("sinhCustomContent", custom);
    },
    getDiaContent() {
      const base = window.DIA8_DATA || EMPTY_CONTENT;
      shapeCustom("diaCustomContent", base);
      if (!state.diaCustomContent) return base;
      return {
        curriculum: state.diaCustomContent.curriculum || base.curriculum,
        exercises: state.diaCustomContent.exercises || base.exercises,
        exams: state.diaCustomContent.exams || base.exams
      };
    },
    getDiaStats() {
      const dc = this.getDiaContent();
      const totalLessons = dc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.diaCompletedLessons.length;
      const exKeys = Object.keys(state.diaExerciseHistory);
      const totalEx = dc.exercises.length;
      const correctEx = exKeys.filter((k) => state.diaExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.diaExamHistory.length > 0) {
        const sum10 = state.diaExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.diaExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleDiaLessonComplete(lessonId) {
      touchStreak();
      const idx = state.diaCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.diaCompletedLessons.splice(idx, 1);
      else state.diaCompletedLessons.push(lessonId);
      saveState();
    },
    recordDiaExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.diaExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.diaExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordDiaExam(result) {
      touchStreak();
      state.diaExamHistory.unshift(result);
      if (state.diaExamHistory.length > 40) state.diaExamHistory.pop();
      saveState();
    },
    saveDiaCustomExam(exam) {
      state.diaSavedExams.unshift(exam);
      saveState();
    },
    setDiaCustomContent(custom) {
      return setCustom("diaCustomContent", custom);
    },
    getSuContent() {
      const base = window.SU8_DATA || EMPTY_CONTENT;
      shapeCustom("suCustomContent", base);
      if (!state.suCustomContent) return base;
      return {
        curriculum: state.suCustomContent.curriculum || base.curriculum,
        exercises: state.suCustomContent.exercises || base.exercises,
        exams: state.suCustomContent.exams || base.exams
      };
    },
    getSuStats() {
      const sc = this.getSuContent();
      const totalLessons = sc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.suCompletedLessons.length;
      const exKeys = Object.keys(state.suExerciseHistory);
      const totalEx = sc.exercises.length;
      const correctEx = exKeys.filter((k) => state.suExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.suExamHistory.length > 0) {
        const sum10 = state.suExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.suExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleSuLessonComplete(lessonId) {
      touchStreak();
      const idx = state.suCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.suCompletedLessons.splice(idx, 1);
      else state.suCompletedLessons.push(lessonId);
      saveState();
    },
    recordSuExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.suExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.suExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordSuExam(result) {
      touchStreak();
      state.suExamHistory.unshift(result);
      if (state.suExamHistory.length > 40) state.suExamHistory.pop();
      saveState();
    },
    saveSuCustomExam(exam) {
      state.suSavedExams.unshift(exam);
      saveState();
    },
    setSuCustomContent(custom) {
      return setCustom("suCustomContent", custom);
    },
    getEngContent() {
      const base = window.ENG8_DATA || EMPTY_CONTENT;
      shapeCustom("engCustomContent", base);
      if (!state.engCustomContent) return base;
      return {
        curriculum: state.engCustomContent.curriculum || base.curriculum,
        exercises: state.engCustomContent.exercises || base.exercises,
        advanced: state.engCustomContent.advanced || base.advanced,
        exams: state.engCustomContent.exams || base.exams
      };
    },
    getEngStats() {
      const ec = this.getEngContent();
      const totalLessons = ec.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.engCompletedLessons.length;
      const exKeys = Object.keys(state.engExerciseHistory);
      const totalEx = ec.exercises.length;
      const correctEx = exKeys.filter((k) => state.engExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.engExamHistory.length > 0) {
        const sum10 = state.engExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.engExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return {
        totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore,
        streak: state.streak.count,
        hsgDone: state.engHsgCompleted.length
      };
    },
    toggleEngLessonComplete(lessonId) {
      touchStreak();
      const idx = state.engCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.engCompletedLessons.splice(idx, 1);
      else state.engCompletedLessons.push(lessonId);
      saveState();
    },
    recordEngExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.engExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.engExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordEngExam(result) {
      touchStreak();
      state.engExamHistory.unshift(result);
      if (state.engExamHistory.length > 40) state.engExamHistory.pop();
      saveState();
    },
    saveEngCustomExam(exam) {
      state.engSavedExams.unshift(exam);
      saveState();
    },
    recordEngHsg(id) {
      touchStreak();
      if (!state.engHsgCompleted.includes(id)) state.engHsgCompleted.push(id);
      saveState();
    },
    recordEngHsgExam(result) {
      touchStreak();
      state.engHsgExamHistory.unshift(result);
      if (state.engHsgExamHistory.length > 30) state.engHsgExamHistory.pop();
      saveState();
    },
    markEngDailySolved(dateStr) {
      touchStreak();
      state.engDailySolved[dateStr] = true;
      saveState();
    },
    setEngCustomContent(custom) {
      return setCustom("engCustomContent", custom);
    },
    getCnContent() {
      const base = window.CN8_DATA || EMPTY_CONTENT;
      shapeCustom("cnCustomContent", base);
      if (!state.cnCustomContent) return base;
      return {
        curriculum: state.cnCustomContent.curriculum || base.curriculum,
        exercises: state.cnCustomContent.exercises || base.exercises,
        exams: state.cnCustomContent.exams || base.exams
      };
    },
    getCnStats() {
      const cc = this.getCnContent();
      const totalLessons = cc.curriculum.reduce((sum, ch) => sum + ch.lessons.length, 0);
      const doneLessons = state.cnCompletedLessons.length;
      const exKeys = Object.keys(state.cnExerciseHistory);
      const totalEx = cc.exercises.length;
      const correctEx = exKeys.filter((k) => state.cnExerciseHistory[k].lastCorrect).length;
      const remainingEx = Math.max(0, totalEx - correctEx);
      let avgScore = 0;
      if (state.cnExamHistory.length > 0) {
        const sum10 = state.cnExamHistory.reduce((acc, ex) => acc + (ex.maxScore > 0 ? (ex.score / ex.maxScore) * 10 : 0), 0);
        avgScore = Math.round((sum10 / state.cnExamHistory.length) * 10) / 10;
      } else if (exKeys.length > 0) {
        avgScore = Math.round((correctEx / exKeys.length) * 10 * 10) / 10;
      }
      return { totalLessons, doneLessons, totalEx, correctEx, remainingEx, avgScore, streak: state.streak.count };
    },
    toggleCnLessonComplete(lessonId) {
      touchStreak();
      const idx = state.cnCompletedLessons.indexOf(lessonId);
      if (idx >= 0) state.cnCompletedLessons.splice(idx, 1);
      else state.cnCompletedLessons.push(lessonId);
      saveState();
    },
    recordCnExercise(ex, isCorrect) {
      touchStreak();
      const prev = state.cnExerciseHistory[ex.id] || { attempts: 0, correct: 0, topicKey: ex.topicKey, level: ex.level };
      prev.attempts += 1;
      if (isCorrect) prev.correct += 1;
      prev.lastCorrect = isCorrect;
      prev.timestamp = Date.now();
      state.cnExerciseHistory[ex.id] = prev;
      saveState();
    },
    recordCnExam(result) {
      touchStreak();
      state.cnExamHistory.unshift(result);
      if (state.cnExamHistory.length > 40) state.cnExamHistory.pop();
      saveState();
    },
    saveCnCustomExam(exam) {
      state.cnSavedExams.unshift(exam);
      saveState();
    },
    setCnCustomContent(custom) {
      return setCustom("cnCustomContent", custom);
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(jsonText) {
      let parsed;
      try { parsed = JSON.parse(jsonText); } catch (e) { throw new Error("File không phải JSON hợp lệ."); }
      if (!isObj(parsed)) throw new Error("File không phải bản sao lưu StudyAI (cần một đối tượng {…}).");
      const defaults = defaultState();
      if (!Object.keys(defaults).some((k) => k in parsed)) throw new Error("File không chứa dữ liệu học tập StudyAI.");
      const warnings = [];
      const next = normalizeState(parsed, warnings);
      const prev = state;
      state = next;
      if (!saveState()) { state = prev; throw new Error("Không lưu được vào trình duyệt (bộ nhớ đầy hoặc bị chặn)."); }
      if (warnings.length) console.warn("Đã bỏ qua phần không hợp lệ khi nhập:", warnings);
      return state;
    },
    resetAll() {
      state = defaultState();
      saveState();
    }
  };
})();
