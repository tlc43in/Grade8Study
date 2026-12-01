(function () {
  let deferredPrompt = null;

  function initPwa() {
    const isHttp = location.protocol === "http:" || location.protocol === "https:";
    if (isHttp && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("SW registration skipped:", err.message);
      });
    }

    const installBtn = document.getElementById("pwa-install-btn");
    if (!installBtn) return;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.style.display = "inline-flex";
    });

    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) {
        if (window.Math8Utils && window.Math8Utils.showToast) {
          window.Math8Utils.showToast("Trên iPhone/iPad: chọn Chia sẻ → Thêm vào Màn hình chính. Trên máy tính: dùng menu trình duyệt → Cài đặt ứng dụng.");
        }
        return;
      }
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.style.display = "none";
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.style.display = "none";
      if (window.Math8Utils && window.Math8Utils.showToast) {
        window.Math8Utils.showToast("Đã cài đặt StudyAI Lớp 8 thành công!");
      }
    });
  }

  window.addEventListener("DOMContentLoaded", initPwa);
})();
