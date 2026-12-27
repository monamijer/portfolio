import { i18n } from "../i18n.js";
import { showToast } from "./reader-mode.js";

export function initTheme() {
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = themeBtn ? themeBtn.querySelector("i") : null;

  const themeColor = document.getElementById("themeColor");

  const applyTheme = (dark, animate = true) => {
    if (animate) {
      document.body.classList.add("theme-transitioning");

      setTimeout(() => {
        document.body.classList.remove("theme-transitioning");
      }, 500);
    }

    document.documentElement.dataset.theme = dark ? "dark" : "";

    if (themeIcon) {
      themeIcon.className = dark ? "bi bi-sun" : "bi bi-moon-stars";
    }

    // Update theme color meta tag
    if (themeColor) {
      themeColor.setAttribute("content", dark ? "#141210" : "#f5f3ee");
    }
  };

  /*
   * Check if the user has a saved theme preference.
   */
  const savedTheme = localStorage.getItem("theme");

  /*
   * Detect whether it is night time.
   *
   * Night time is considered to be between 6 PM and 6 AM.
   */
  const isNightTime = () => {
    const hour = new Date().getHours();

    return hour < 6 || hour >= 18;
  };

  /*
   * Detect the system theme preference.
   */
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  /*
   * Apply theme based on priority:
   *
   * 1. Saved user preference
   * 2. System preference
   * 3. Time of day
   */
  if (savedTheme) {
    applyTheme(savedTheme === "dark", false);
  } else if (prefersDark) {
    applyTheme(true, false);
  } else if (isNightTime()) {
    applyTheme(true, false);
  } else {
    applyTheme(false, false);
  }

  /*
   * Listen for system theme changes.
   */
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        applyTheme(e.matches || isNightTime());
      }
    });

  /*
   * Check every hour for time-based theme changes.
   */
  setInterval(() => {
    if (!localStorage.getItem("theme")) {
      applyTheme(isNightTime());
    }
  }, 3600000);

  /*
   * Manual theme toggle.
   */
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const newTheme = document.documentElement.dataset.theme !== "dark";

      applyTheme(newTheme);

      localStorage.setItem("theme", newTheme ? "dark" : "light");

      showToast(
        newTheme
          ? i18n.t("common.darkModeEnabled")
          : i18n.t("common.lightModeEnabled"),
      );
    });
  }
}
