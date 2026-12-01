const CACHE_NAME = "studyai-grade8-v2";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  "./vendor/katex/auto-render.min.js",
  "./data/curriculum.js",
  "./data/exercises.js",
  "./data/advanced.js",
  "./data/exams.js",
  "./data/van-curriculum.js",
  "./data/van-exercises.js",
  "./data/van-exams.js",
  "./data/tin-curriculum.js",
  "./data/tin-exercises.js",
  "./data/tin-exams.js",
  "./data/gdcd-curriculum.js",
  "./data/gdcd-exercises.js",
  "./data/gdcd-exams.js",
  "./data/hoa-curriculum.js",
  "./data/hoa-exercises.js",
  "./data/hoa-exams.js",
  "./data/ly-curriculum.js",
  "./data/ly-exercises.js",
  "./data/ly-exams.js",
  "./data/sinh-curriculum.js",
  "./data/sinh-exercises.js",
  "./data/sinh-exams.js",
  "./data/dia-curriculum.js",
  "./data/dia-exercises.js",
  "./data/dia-exams.js",
  "./data/su-curriculum.js",
  "./data/su-exercises.js",
  "./data/su-exams.js",
  "./data/eng-curriculum.js",
  "./data/eng-exercises.js",
  "./data/eng-advanced.js",
  "./data/eng-exams.js",
  "./data/cn-curriculum.js",
  "./data/cn-exercises.js",
  "./data/cn-exams.js",
  "./js/state.js",
  "./js/math-render.js",
  "./js/pwa.js",
  "./js/simulations.js",
  "./js/van-simulations.js",
  "./js/tin-simulations.js",
  "./js/gdcd-simulations.js",
  "./js/hoa-simulations.js",
  "./js/ly-simulations.js",
  "./js/sinh-simulations.js",
  "./js/dia-simulations.js",
  "./js/su-simulations.js",
  "./js/eng-simulations.js",
  "./js/cn-simulations.js",
  "./js/assistant.js",
  "./js/van-app.js",
  "./js/tin-app.js",
  "./js/gdcd-app.js",
  "./js/hoa-app.js",
  "./js/ly-app.js",
  "./js/sinh-app.js",
  "./js/dia-app.js",
  "./js/su-app.js",
  "./js/eng-app.js",
  "./js/cn-app.js",
  "./js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});
