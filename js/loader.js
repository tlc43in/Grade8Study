/* Tải mã & dữ liệu từng môn theo nhu cầu (chỉ khi học sinh mở môn đó).
   Toán luôn được nạp sẵn trong index.html; 10 môn còn lại được nạp khi chọn môn lần đầu.
   Danh sách FILES cũng được tools/build.js dùng để kiểm tra service worker và đóng gói extension. */
(function () {
  "use strict";

  const SUBJECTS = {
    van: { prefix: "van-", files: ["data/van-curriculum.js", "data/van-exercises.js", "data/van-exams.js", "js/van-simulations.js", "js/van-app.js"] },
    tinhoc: { prefix: "tin-", files: ["data/tin-curriculum.js", "data/tin-exercises.js", "data/tin-exams.js", "js/tin-simulations.js", "js/tin-app.js"] },
    gdcd: { prefix: "gdcd-", files: ["data/gdcd-curriculum.js", "data/gdcd-exercises.js", "data/gdcd-exams.js", "js/gdcd-simulations.js", "js/gdcd-app.js"] },
    hoahoc: { prefix: "hoa-", files: ["data/hoa-curriculum.js", "data/hoa-exercises.js", "data/hoa-exams.js", "js/hoa-simulations.js", "js/hoa-app.js"] },
    vatly: { prefix: "ly-", files: ["data/ly-curriculum.js", "data/ly-exercises.js", "data/ly-exams.js", "js/ly-simulations.js", "js/ly-app.js"] },
    sinhhoc: { prefix: "sinh-", files: ["data/sinh-curriculum.js", "data/sinh-exercises.js", "data/sinh-exams.js", "js/sinh-simulations.js", "js/sinh-app.js"] },
    dialy: { prefix: "dia-", files: ["data/dia-curriculum.js", "data/dia-exercises.js", "data/dia-exams.js", "js/dia-simulations.js", "js/dia-app.js"] },
    lichsu: { prefix: "su-", files: ["data/su-curriculum.js", "data/su-exercises.js", "data/su-exams.js", "js/su-simulations.js", "js/su-app.js"] },
    ngoaingu: { prefix: "eng-", files: ["data/eng-curriculum.js", "data/eng-exercises.js", "data/eng-advanced.js", "data/eng-exams.js", "js/eng-simulations.js", "js/eng-app.js"] },
    congnghe: { prefix: "cn-", files: ["data/cn-curriculum.js", "data/cn-exercises.js", "data/cn-exams.js", "js/cn-simulations.js", "js/cn-app.js"] }
  };

  const loaded = {};
  const pending = {};

  function subjectForRoute(route) {
    const r = String(route || "");
    return Object.keys(SUBJECTS).find((k) => r.startsWith(SUBJECTS[k].prefix)) || null;
  }

  function isLoaded(key) {
    return !SUBJECTS[key] || !!loaded[key];
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.async = false; // giữ đúng thứ tự: dữ liệu → mô phỏng → giao diện môn
      el.onload = () => resolve();
      el.onerror = () => { el.remove(); reject(new Error("Không tải được " + src)); };
      document.body.appendChild(el);
    });
  }

  function load(key) {
    if (isLoaded(key)) return Promise.resolve();
    if (pending[key]) return pending[key];
    const files = SUBJECTS[key].files;
    pending[key] = Promise.all(files.map(loadScript))
      .then(() => {
        loaded[key] = true;
        if (window.StudySafety) window.StudySafety.shuffleLoadedData();
      })
      .finally(() => { delete pending[key]; });
    return pending[key];
  }

  const FILES = Object.keys(SUBJECTS).reduce((all, k) => all.concat(SUBJECTS[k].files), []);
  window.StudyLoader = { SUBJECTS, FILES, subjectForRoute, isLoaded, load };
})();
