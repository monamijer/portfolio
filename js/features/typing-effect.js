import { i18n } from "../i18n/index.js";

let typingCleanup = null;

export function setupTypingEffect() {
  // Cancel the previous run so old timers cannot touch the new view
  if (typingCleanup) {
    typingCleanup();
    typingCleanup = null;
  }

  // The router recreates the home view, so query the elements again
  const typingElement = document.getElementById("typing-text");
  const typingCursor = document.querySelector(".typing-cursor");

  if (!typingElement) {
    return;
  }

  const getTagline = () => {
    return i18n.t("profile.tagline");
  };

  let currentPhrase = getTagline();

  let plainText = currentPhrase.replace(/<br\s*\/?>/gi, "\n");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingElement.innerHTML = currentPhrase;
    if (typingCursor) typingCursor.style.display = "none";
    return;
  }

  let charIndex = 0;

  let typingTimeout = null;

  let cancelled = false;

  // Escape partially typed text so translations are never parsed as HTML
  function escapeHtml(text) {
    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML.replace(/\n/g, "<br>");
  }

  function renderText() {
    const visibleText = plainText.slice(0, charIndex);

    typingElement.innerHTML = escapeHtml(visibleText);
  }

  function finishTyping() {
    if (cancelled) {
      return;
    }

    charIndex = plainText.length;

    typingElement.innerHTML = currentPhrase;

    if (typingCursor) {
      typingCursor.classList.add("hidden");
    }

    typingTimeout = null;
  }

  function typeNextCharacter() {
    if (cancelled) {
      return;
    }

    if (charIndex >= plainText.length) {
      finishTyping();
      return;
    }

    charIndex++;

    renderText();

    if (charIndex >= plainText.length) {
      finishTyping();
      return;
    }

    typingTimeout = setTimeout(typeNextCharacter, 60);
  }

  function startTyping(delay = 1000) {
    if (cancelled) {
      return;
    }

    charIndex = 0;

    typingElement.innerHTML = "";

    if (typingCursor) {
      typingCursor.classList.remove("hidden");
    }

    typingTimeout = setTimeout(() => {
      if (!cancelled) {
        typeNextCharacter();
      }
    }, delay);
  }

  const cleanup = () => {
    cancelled = true;

    if (typingTimeout !== null) {
      clearTimeout(typingTimeout);
      typingTimeout = null;
    }
  };

  typingCleanup = cleanup;

  // Wait for the preloader and page transition to finish
  startTyping(1000);
}

export function stopTypingEffect() {
  if (typingCleanup) {
    typingCleanup();
    typingCleanup = null;
  }
}
