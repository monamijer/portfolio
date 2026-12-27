/**
 * i18n.js
 * Internationalization system with English, French, Swahili, Spanish, German and Lingala support.
 */

import en from "./locales/en.js";
import fr from "./locales/fr.js";
import sw from "./locales/sw.js";
import es from "./locales/es.js";
import de from "./locales/de.js";
import ln from "./locales/ln.js";

const translations = { en, fr, sw, es, de, ln };

const languages = {
  en: { flag: "🇬🇧", name: "English" },
  fr: { flag: "🇫🇷", name: "Français" },
  sw: { flag: "🇹🇿", name: "Kiswahili" },
  es: { flag: "🇪🇸", name: "Español" },
  ln: { flag: "🇨🇩", name: "Lingala" },
  de: { flag: "🇩🇪", name: "Deutsch" },
};

class I18n {
  constructor() {
    this.currentLang = localStorage.getItem("lang") || "en";
    this.init();
  }

  init() {
    this.setupLanguageSwitcher();
    this.applyTranslations();
  }

  setLang(lang) {
    if (!translations[lang]) return;
    this.currentLang = lang;
    localStorage.setItem("lang", lang);
    this.applyTranslations();
    this.updateSwitcherUI();
    document.dispatchEvent(
      new CustomEvent("languageChanged", { detail: { lang } }),
    );
  }

  t(key) {
    const keys = key.split(".");
    const lookup = (lang) => keys.reduce((v, k) => v?.[k], translations[lang]);
    return lookup(this.currentLang) || lookup("en") || key;
  }

  applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translation = this.t(key);
      if (translation) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          if (key.includes("placeholder")) {
            el.placeholder = translation;
          } else {
            el.value = translation;
          }
        } else if (translation.includes("<br>")) {
          el.innerHTML = translation;
        } else {
          el.textContent = translation;
        }
      }
    });

    document.documentElement.lang = this.currentLang;
  }

  setupLanguageSwitcher() {
    const container = document.getElementById("langSwitcher");
    if (!container) return;

    container.innerHTML = `
      <button class="lang-toggle" id="langToggle" aria-label="${this.currentLang.toUpperCase()}, Change language" aria-haspopup="true" aria-expanded="false">
        ${languages[this.currentLang].flag}
        <span>${this.currentLang.toUpperCase()}</span>
        <i class="bi bi-chevron-down"></i>
      </button>
      <div class="lang-dropdown" id="langDropdown">
        ${Object.entries(languages)
        .map(
          ([code, lang]) => `
          <button class="lang-option ${code === this.currentLang ? "active" : ""}" data-lang="${code}">
            <span>${lang.flag}</span>
            <span>${lang.name}</span>
            ${code === this.currentLang ? '<i class="bi bi-check"></i>' : ""}
          </button>
        `,
        )
        .join("")}
      </div>
    `;

    const toggle = document.getElementById("langToggle");
    const dropdown = document.getElementById("langDropdown");

    toggle.addEventListener("click", () => {
      dropdown.classList.toggle("open");
      toggle.setAttribute("aria-expanded", dropdown.classList.contains("open"));
    });

    dropdown.addEventListener("click", (e) => {
      const option = e.target.closest(".lang-option");
      if (option) {
        this.setLang(option.dataset.lang);
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!container.contains(e.target)) {
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  updateSwitcherUI() {
    const toggle = document.getElementById("langToggle");
    const dropdown = document.getElementById("langDropdown");
    if (!toggle || !dropdown) return;

    toggle.setAttribute("aria-label", `${this.currentLang.toUpperCase()}, Change language`);
    toggle.innerHTML = `
      ${languages[this.currentLang].flag}
      <span>${this.currentLang.toUpperCase()}</span>
      <i class="bi bi-chevron-down"></i>
    `;

    dropdown.innerHTML = Object.entries(languages)
      .map(
        ([code, lang]) => `
      <button class="lang-option ${code === this.currentLang ? "active" : ""}" data-lang="${code}">
        <span>${lang.flag}</span>
        <span>${lang.name}</span>
        ${code === this.currentLang ? '<i class="bi bi-check"></i>' : ""}
      </button>
    `,
      )
      .join("");
  }
}

const i18n = new I18n();
export { i18n, translations };