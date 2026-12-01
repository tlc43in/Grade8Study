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

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      console.warn("Không thể đọc localStorage, dùng trạng thái mặc định.", e);
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Không thể lưu localStorage:", e);
    }
  }

  function touchStreak() {
    const today = todayStr();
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
    const base = window.MATH8_DATA;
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
      state.customContent = custom;
      saveState();
    },
    setActiveSubject(subj) {
      state.activeSubject = subj;
      saveState();
    },
    getVanContent() {
      const base = window.VAN8_DATA;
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
      state.vanCustomContent = custom;
      saveState();
    },
    getTinContent() {
      const base = window.TIN8_DATA;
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
      state.tinCustomContent = custom;
      saveState();
    },
    getGdcdContent() {
      const base = window.GDCD8_DATA;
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
      state.gdcdCustomContent = custom;
      saveState();
    },
    getHoaContent() {
      const base = window.HOA8_DATA;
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
      state.hoaCustomContent = custom;
      saveState();
    },
    getLyContent() {
      const base = window.LY8_DATA;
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
      state.lyCustomContent = custom;
      saveState();
    },
    getSinhContent() {
      const base = window.SINH8_DATA;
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
      state.sinhCustomContent = custom;
      saveState();
    },
    getDiaContent() {
      const base = window.DIA8_DATA;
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
      state.diaCustomContent = custom;
      saveState();
    },
    getSuContent() {
      const base = window.SU8_DATA;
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
      state.suCustomContent = custom;
      saveState();
    },
    getEngContent() {
      const base = window.ENG8_DATA;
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
      state.engCustomContent = custom;
      saveState();
    },
    getCnContent() {
      const base = window.CN8_DATA;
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
      state.cnCustomContent = custom;
      saveState();
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(jsonText) {
      const parsed = JSON.parse(jsonText);
      state = Object.assign(defaultState(), parsed);
      saveState();
      return state;
    },
    resetAll() {
      state = defaultState();
      saveState();
    }
  };
})();
