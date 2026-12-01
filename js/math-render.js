(function () {
  function renderMath(rootEl) {
    const target = rootEl || document.body;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(target, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: "ignore",
          ignoredClasses: ["no-math"]
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    }
  }

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function speakVietnamese(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt này không hỗ trợ đọc giọng nói (Web Speech API).");
      return { ok: false, reason: "unsupported" };
    }
    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/\$\$[\s\S]*?\$\$/g, " công thức toán học ")
      .replace(/\$[^$]*?\$/g, " biểu thức ")
      .replace(/<[^>]+>/g, " ");

    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "vi-VN";
    utter.rate = 1.0;
    if (viVoice) utter.voice = viVoice;

    window.speechSynthesis.speak(utter);

    if (!viVoice) {
      showToast("Thiết bị chưa cài giọng đọc tiếng Việt chuẩn; đang dùng giọng mặc định của trình duyệt.");
      return { ok: true, limited: true };
    }
    showToast("Đang đọc nội dung bài học bằng tiếng Việt...");
    return { ok: true, limited: false };
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function speakEnglish(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ đọc giọng nói (Web Speech API).");
      return { ok: false, reason: "unsupported" };
    }
    window.speechSynthesis.cancel();
    const cleanText = String(text || "").replace(/<[^>]+>/g, " ");
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "en-US";
    utter.rate = 0.95;
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
    if (!enVoice) {
      showToast("Thiết bị chưa cài giọng tiếng Anh chuẩn; đang dùng giọng mặc định.");
      return { ok: true, limited: true };
    }
    showToast("Playing English audio...");
    return { ok: true, limited: false };
  }

  window.Math8Utils = {
    renderMath,
    showToast,
    speakVietnamese,
    speakEnglish,
    stopSpeaking,
    escapeHtml
  };
})();
