const CACHE_NAME = "studyai-grade8-1.1.0-b7be824e";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.webmanifest",
  "./icons/icon-128.png",
  "./icons/icon-16.png",
  "./icons/icon-192.png",
  "./icons/icon-48.png",
  "./icons/icon-512.png",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  "./vendor/katex/auto-render.min.js",
  "./vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "./data/advanced.js",
  "./data/cn-curriculum.js",
  "./data/cn-exams.js",
  "./data/cn-exercises.js",
  "./data/curriculum.js",
  "./data/dia-curriculum.js",
  "./data/dia-exams.js",
  "./data/dia-exercises.js",
  "./data/eng-advanced.js",
  "./data/eng-curriculum.js",
  "./data/eng-exams.js",
  "./data/eng-exercises.js",
  "./data/exams.js",
  "./data/exercises.js",
  "./data/gdcd-curriculum.js",
  "./data/gdcd-exams.js",
  "./data/gdcd-exercises.js",
  "./data/hoa-curriculum.js",
  "./data/hoa-exams.js",
  "./data/hoa-exercises.js",
  "./data/ly-curriculum.js",
  "./data/ly-exams.js",
  "./data/ly-exercises.js",
  "./data/sinh-curriculum.js",
  "./data/sinh-exams.js",
  "./data/sinh-exercises.js",
  "./data/su-curriculum.js",
  "./data/su-exams.js",
  "./data/su-exercises.js",
  "./data/tin-curriculum.js",
  "./data/tin-exams.js",
  "./data/tin-exercises.js",
  "./data/van-curriculum.js",
  "./data/van-exams.js",
  "./data/van-exercises.js",
  "./js/app.js",
  "./js/assistant.js",
  "./js/cn-app.js",
  "./js/cn-simulations.js",
  "./js/dia-app.js",
  "./js/dia-simulations.js",
  "./js/eng-app.js",
  "./js/eng-simulations.js",
  "./js/gdcd-app.js",
  "./js/gdcd-simulations.js",
  "./js/hoa-app.js",
  "./js/hoa-simulations.js",
  "./js/loader.js",
  "./js/ly-app.js",
  "./js/ly-simulations.js",
  "./js/math-render.js",
  "./js/pwa.js",
  "./js/safety.js",
  "./js/simulations.js",
  "./js/sinh-app.js",
  "./js/sinh-simulations.js",
  "./js/state.js",
  "./js/su-app.js",
  "./js/su-simulations.js",
  "./js/tin-app.js",
  "./js/tin-simulations.js",
  "./js/van-app.js",
  "./js/van-simulations.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: "no-cache" }).then((resp) => {
            if (!resp.ok) throw new Error(`Failed to cache ${url}: ${resp.status}`);
            return cache.put(url, resp);
          })
        )
      )
    ).then(() => self.skipWaiting())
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
  if (!event.request.url.startsWith(self.location.origin)) return;

  // Network-First for HTML navigation so users always get the latest shell when online
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Stale-While-Revalidate for static assets (JS, CSS, icons, data)
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => cached);

      if (cached) {
        event.waitUntil(networkFetch.catch(() => {}));
        return cached;
      }
      return networkFetch;
    })
  );
});
