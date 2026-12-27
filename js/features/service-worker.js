import { watchForUpdates } from "./pwa-update.js";

export function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/portfolio/sw.js")
        .then((registration) => {
          console.log("Service Worker registered:", registration.scope);

          // A new version waits until the visitor chooses to reload (see features/pwa-update.js).
          watchForUpdates(registration);
        })
        .catch((error) => {
          console.error("Service Worker registration failed:", error);
        });
    });
  }
}
