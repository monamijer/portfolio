/**
 * pwa-update.js
 * Tells the visitor when a new version of the site is ready and lets them choose when to reload.
 */

import { i18n } from "./i18n.js";

const CHECK_EVERY_MS = 60 * 60 * 1000; // look for a new version once an hour while the page stays open

/**
 * @param {ServiceWorkerRegistration} registration
 */
export function watchForUpdates(registration) {
  // Live region created up front: screen readers only announce text inserted into an existing region.
  const region = document.createElement("div");
  region.className = "update-region";
  region.setAttribute("role", "status");
  region.setAttribute("aria-live", "polite");
  document.body.appendChild(region);

  let dismissed = false;
  let accepted = false; // the visitor clicked "Reload"
  let reloading = false;

  function render() {
    region.textContent = "";
    if (dismissed || !registration.waiting) return;

    const banner = document.createElement("div");
    banner.className = "update-banner";

    const message = document.createElement("p");
    message.textContent = i18n.t("update.message");

    const actions = document.createElement("div");
    actions.className = "update-actions";

    const reload = document.createElement("button");
    reload.type = "button";
    reload.className = "update-reload";
    reload.textContent = i18n.t("update.reload");
    reload.addEventListener("click", () => {
      reload.disabled = true;
      accepted = true;
      registration.waiting?.postMessage("skipWaiting");
    });

    const later = document.createElement("button");
    later.type = "button";
    later.className = "update-later";
    later.textContent = i18n.t("update.later");
    later.addEventListener("click", () => {
      dismissed = true;
      render();
    });

    actions.append(reload, later);
    banner.append(message, actions);
    region.appendChild(banner);
  }

  // The new worker takes control once it receives "skipWaiting": reload exactly once to load its files.
  // Other controller changes (first install, claim) must not reload the page by themselves.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!accepted || reloading) return;
    reloading = true;
    window.location.reload();
  });

  function track(worker) {
    worker.addEventListener("statechange", () => {
      if (worker.state === "installed" && navigator.serviceWorker.controller)
        render();
    });
  }

  // A worker may already be waiting (the visitor ignored the banner on a previous visit).
  if (registration.waiting && navigator.serviceWorker.controller) render();
  if (registration.installing) track(registration.installing);
  registration.addEventListener("updatefound", () => {
    if (registration.installing) track(registration.installing);
  });

  document.addEventListener("languageChanged", render);

  const check = () => registration.update().catch(() => {});
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") check();
  });
  setInterval(check, CHECK_EVERY_MS);
}
