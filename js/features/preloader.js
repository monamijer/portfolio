const preloader = document.getElementById("preloader");
const preloaderProgress = document.querySelector(".preloader-progress");
const preloaderText = document.querySelector(".preloader-text");

const loadingMessages = [
  "Loading...",
  "Preparing...",
  "Almost there...",
  "Welcome!",
];

function updatePreloader(value) {
  if (preloaderProgress) {
    preloaderProgress.style.width = value + "%";
  }

  if (preloaderText) {
    const messageIndex = Math.floor(
      (value / 100) * (loadingMessages.length - 1),
    );

    preloaderText.textContent = loadingMessages[messageIndex];
  }
}

function hidePreloader() {
  if (preloader) {
    preloader.classList.add("hidden");

    setTimeout(() => {
      preloader.remove();
    }, 500);
  }
}

/*
 * The bar follows real elapsed time and the page's load event instead of random steps: it stays
 * up for a short minimum (no flash), ends as soon as the page is loaded, and never longer than the
 * maximum. Visitors who already saw it in this session, or who prefer reduced motion, skip it.
 */
const PRELOADER_MIN_MS = 500;
const PRELOADER_MAX_MS = 3000;

function preloaderAlreadySeen() {
  try {
    return sessionStorage.getItem("preloaderSeen") === "1";
  } catch {
    return false;
  }
}

function runPreloader() {
  if (!preloader) {
    return;
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || preloaderAlreadySeen()) {
    preloader.remove();
    return;
  }

  let pageLoaded = document.readyState === "complete";
  window.addEventListener("load", () => (pageLoaded = true), { once: true });

  const startedAt = performance.now();

  const timer = setInterval(() => {
    const elapsed = performance.now() - startedAt;
    updatePreloader(Math.min(90, (elapsed / PRELOADER_MIN_MS) * 90));

    if ((pageLoaded && elapsed >= PRELOADER_MIN_MS) || elapsed >= PRELOADER_MAX_MS) {
      clearInterval(timer);
      updatePreloader(100);

      try {
        sessionStorage.setItem("preloaderSeen", "1");
      } catch {
        // Private mode: the preloader simply shows again next time.
      }

      setTimeout(hidePreloader, 150);
    }
  }, 50);
}

export function initPreloader() {
  updatePreloader(0);
  runPreloader();
}
