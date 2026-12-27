import { i18n } from "../i18n.js";

let typingCleanup = null;

export function setupTypingEffect() {
  /*
   * Cancel any previous typing animation.
   *
   * This prevents old setTimeout callbacks from continuing
   * to modify the DOM after the page has changed.
   */
  if (typingCleanup) {
    typingCleanup();
    typingCleanup = null;
  }

  /*
   * Find the typing elements in the current DOM.
   *
   * The home view can be destroyed and recreated by the router,
   * so these elements must always be queried again.
   */
  const typingElement = document.getElementById("typing-text");
  const typingCursor = document.querySelector(".typing-cursor");

  /*
   * If the typing element does not exist, we are not on
   * the home page.
   */
  if (!typingElement) {
    return;
  }

  /*
   * Get the currently translated tagline.
   *
   * i18n.t() uses the currently selected language.
   */
  const getTagline = () => {
    return i18n.t("profile.tagline");
  };

  /*
   * Get the current translated phrase.
   */
  let currentPhrase = getTagline();

  /*
   * Convert <br> tags into newline characters.
   *
   * Example:
   *
   * "I craft clean<br>digital experiences"
   *
   * becomes:
   *
   * "I craft clean\ndigital experiences"
   *
   * This makes character counting easier.
   */
  let plainText = currentPhrase.replace(/<br\s*\/?>/gi, "\n");

  /*
   * Reduced motion: show the full tagline, no typing animation.
   */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingElement.innerHTML = currentPhrase;
    if (typingCursor) typingCursor.style.display = "none";
    return;
  }

  /*
   * Current character position.
   */
  let charIndex = 0;

  /*
   * Reference to the current timeout.
   */
  let typingTimeout = null;

  /*
   * Indicates whether this typing animation has been cancelled.
   *
   * Once true, old callbacks will stop immediately.
   */
  let cancelled = false;

  /*
   * Escape HTML before inserting partially typed text.
   *
   * This prevents translated text from accidentally being
   * interpreted as HTML while the animation is running.
   *
   * Newlines are converted back into <br>.
   */
  function escapeHtml(text) {
    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML.replace(/\n/g, "<br>");
  }

  /*
   * Render the characters that have already been typed.
   */
  function renderText() {
    const visibleText = plainText.slice(0, charIndex);

    typingElement.innerHTML = escapeHtml(visibleText);
  }

  /*
   * Finish the typing animation.
   *
   * At the end, we insert the complete translated phrase.
   * This guarantees that the final text exactly matches
   * the translation stored in i18n.
   */
  function finishTyping() {
    if (cancelled) {
      return;
    }

    /*
     * Make sure the character index represents the
     * complete phrase.
     */
    charIndex = plainText.length;

    /*
     * Display the complete translated phrase.
     */
    typingElement.innerHTML = currentPhrase;

    /*
     * Hide the cursor after typing has finished.
     */
    if (typingCursor) {
      typingCursor.classList.add("hidden");
    }

    /*
     * No active timer remains.
     */
    typingTimeout = null;
  }

  /*
   * Type one character and schedule the next one.
   */
  function typeNextCharacter() {
    /*
     * Stop immediately if this animation was cancelled.
     */
    if (cancelled) {
      return;
    }

    /*
     * If all characters have already been typed,
     * finish the animation.
     */
    if (charIndex >= plainText.length) {
      finishTyping();
      return;
    }

    /*
     * Add one character.
     */
    charIndex++;

    /*
     * Render the updated text.
     */
    renderText();

    /*
     * If this was the final character, finish immediately.
     */
    if (charIndex >= plainText.length) {
      finishTyping();
      return;
    }

    /*
     * Schedule the next character.
     *
     * 60ms controls the typing speed.
     */
    typingTimeout = setTimeout(typeNextCharacter, 60);
  }

  /*
   * Start a new typing animation.
   *
   * The default 1000ms delay gives the preloader/page transition
   * time to finish before typing begins.
   */
  function startTyping(delay = 1000) {
    if (cancelled) {
      return;
    }

    /*
     * Reset the typing state.
     */
    charIndex = 0;

    /*
     * Clear any existing text.
     */
    typingElement.innerHTML = "";

    /*
     * Show the cursor while typing.
     */
    if (typingCursor) {
      typingCursor.classList.remove("hidden");
    }

    /*
     * Wait before starting the first character.
     */
    typingTimeout = setTimeout(() => {
      if (!cancelled) {
        typeNextCharacter();
      }
    }, delay);
  }

  /*
   * Create the cleanup function for this typing cycle.
   *
   * This function:
   * - cancels the animation
   * - clears the active timeout
   * - prevents old callbacks from touching the DOM
   */
  const cleanup = () => {
    cancelled = true;

    if (typingTimeout !== null) {
      clearTimeout(typingTimeout);
      typingTimeout = null;
    }
  };

  /*
   * Store the cleanup function globally.
   *
   * The next call to setupTypingEffect() will use it to
   * cancel this animation before starting a new one.
   */
  typingCleanup = cleanup;

  /*
   * Start the typing animation.
   */
  startTyping(1000);
}

export function stopTypingEffect() {
  if (typingCleanup) {
    typingCleanup();
    typingCleanup = null;
  }
}
