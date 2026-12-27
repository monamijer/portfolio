const readerToggle = document.getElementById("readerToggle");
let readerModeEnabled = localStorage.getItem("readerMode") === "true";

function createToast() {
  const toast = document.createElement("div");

  toast.className = "reader-toast";
  toast.id = "readerToast";

  document.body.appendChild(toast);

  return toast;
}

let readerToast = null;

export function showToast(message) {
  readerToast.textContent = message;
  readerToast.classList.add("show");

  setTimeout(() => {
    readerToast.classList.remove("show");
  }, 2000);
}

function toggleReaderMode() {
  readerModeEnabled = !readerModeEnabled;

  document.body.classList.toggle("reader-mode", readerModeEnabled);

  if (readerToggle) {
    readerToggle.classList.toggle("active", readerModeEnabled);
  }

  localStorage.setItem("readerMode", readerModeEnabled);

  const message = readerModeEnabled
    ? "Reader Mode Enabled"
    : "Reader Mode Disabled";

  showToast(message);

  if (!readerToggle) {
    return;
  }

  const icon = readerToggle.querySelector("i");

  if (!icon) {
    return;
  }

  if (readerModeEnabled) {
    icon.className = "bi bi-book-half";

    readerToggle.setAttribute("aria-label", "Disable reader mode");
  } else {
    icon.className = "bi bi-book";

    readerToggle.setAttribute("aria-label", "Enable reader mode");
  }
}

export function initReaderMode() {
  readerToast = createToast();

  if (readerModeEnabled && readerToggle) {
    document.body.classList.add("reader-mode");

    readerToggle.classList.add("active");

    const icon = readerToggle.querySelector("i");

    if (icon) {
      icon.className = "bi bi-book-half";
    }

    readerToggle.setAttribute("aria-label", "Disable reader mode");
  }

  if (readerToggle) {
    readerToggle.addEventListener("click", toggleReaderMode);
  }
}
