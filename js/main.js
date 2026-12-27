/**
 * main.js
 * Application bootstrap: routing, feature initialisation and page lifecycle.
 */
import { Router } from "./router.js";
import { currentRoute, assetUrl } from "./paths.js";
import { setupNewsletter } from "./newsletter.js";
import { privacyView } from "./privacy.js";
import { CASE_STUDIES } from "./case-studies.js";
import {
  homeView,
  aboutView,
  projectsView,
  contactView,
  notFoundView,
  caseStudyView,
} from "./views.js";
import { i18n } from "./i18n.js";
import { initPreloader } from "./features/preloader.js";
import { setupTypingEffect, stopTypingEffect } from "./features/typing-effect.js";
import { initScrollEffects, updateScrollEffects } from "./features/scroll-effects.js";
import { setupScrollReveal } from "./features/scroll-reveal.js";
import { initReaderMode } from "./features/reader-mode.js";
import { setupProjectFilters } from "./features/project-filters.js";
import { setupFormValidation } from "./features/contact-form.js";
import { initTheme } from "./features/theme.js";
import { initMobileNav } from "./features/mobile-nav.js";
import { registerServiceWorker } from "./features/service-worker.js";

initPreloader();

const app = document.getElementById("app");

const router = new Router(app)
  .on("/", homeView)
  .on("/privacy", privacyView)
  .on("/about", aboutView)
  .on("/projects", projectsView)
  .on("/contact", contactView)
  .on("/404", notFoundView);

// One detailed page per case study: /projects/<slug>/
Object.keys(CASE_STUDIES).forEach((slug) =>
  router.on(`/projects/${slug}`, () => caseStudyView(slug)),
);

router.start();

initScrollEffects();
initReaderMode();
initTheme();
initMobileNav();

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

setupNewsletter();

function updateCvLinks() {
  const lang = i18n.currentLang === "fr" ? "fr" : "en";
  document.querySelectorAll("a[data-cv]").forEach((a) => {
    a.setAttribute("href", assetUrl(`docs/monami-jerome-cv-${lang}.pdf`));
  });
}

window.addEventListener("route:changed", ({ detail }) => {
  const currentPath = detail?.path || "/";

  /*
   * If we are leaving the home page, cancel any active
   * typing animation.
   */
  if (currentPath !== "/") {
    stopTypingEffect();
  }

  /*
   * Apply translations to the current DOM.
   *
   * This must happen before starting the typing effect so
   * the typing animation uses the current language.
   */
  i18n.applyTranslations();
  updateCvLinks();

  /*
   * Re-initialize page-specific functionality.
   */

  updateScrollEffects();

  setupScrollReveal();
  setupProjectFilters();
  setupFormValidation();

  /*
   * Home page:
   *
   * Every time the home route is entered, create a fresh
   * typing animation.
   *
   * This handles:
   * - initial home page load
   * - returning to home from another page
   * - changing language while on the home page
   */
  if (currentPath === "/") {
    setupTypingEffect();
  }
});

document.addEventListener("languageChanged", ({ detail }) => {
  const currentPath = currentRoute();

  window.dispatchEvent(
    new CustomEvent("route:changed", {
      detail: {
        path: currentPath,
        reason: "languageChanged",
        lang: detail?.lang,
      },
    }),
  );
});

i18n.applyTranslations();
updateCvLinks();
setupScrollReveal();
setupProjectFilters();
setupFormValidation();

// router.start() renders the initial route before the route:changed
// listener exists, so start the typing effect here on the home page.
if (currentRoute() === "/") {
  setupTypingEffect();
}

registerServiceWorker();
