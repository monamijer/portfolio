import { PROFILE } from "../data.js";

/* ── CONTACT ────────────────────────────────────────────────── */
export const contactView = () => /* html */ `
  <div class="container page">
    <div class="contact-grid">

      <div class="contact-info reveal reveal-left">
        <span class="section-label" data-i18n="common.contact">Contact</span>
        <h1 data-i18n="common.letsWorkTogether">Let's work<br>together.</h1>
        <p data-i18n="common.contactText">Have a project in mind or just want to say hi? My inbox is open.</p>

        <div class="contact-links">
          <a class="contact-link-item" href="mailto:${PROFILE.email}">
            <i class="bi bi-envelope"></i> ${PROFILE.email}
          </a>
          <a class="contact-link-item" href="${PROFILE.socials.github}" target="_blank" rel="noopener">
            <i class="bi bi-github"></i> github.com/monamijer
          </a>
          <a class="contact-link-item" href="${PROFILE.socials.linkedin}" target="_blank" rel="noopener">
            <i class="bi bi-linkedin"></i> LinkedIn
          </a>
          <a class="contact-link-item" href="${PROFILE.socials.instagram}" target="_blank" rel="noopener">
            <i class="bi bi-instagram"></i> Instagram
          </a>
        </div>
      </div>

      <form
        class="contact-form reveal reveal-right reveal-delay-1"
        id="contactForm"
        action="https://formsubmit.co/monamijer2005@gmail.com"
        method="POST"
        novalidate
      >
        <input type="hidden" name="_captcha" value="false" />
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0" />
        <input type="hidden" name="_subject" value="New message from portfolio" />

        <div class="form-group">
          <label for="name" data-i18n="common.yourName">Your Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="" 
            required 
            minlength="2"
            maxlength="50"
            autocomplete="name"
            aria-describedby="name-error"
          />
          <small class="error-message" id="name-error" data-error-for="name"></small>
        </div>

        <div class="form-group">
          <label for="email" data-i18n="common.yourEmail">Your Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="" 
            required 
            autocomplete="email"
            aria-describedby="email-error"
          />
          <small class="error-message" id="email-error" data-error-for="email"></small>
        </div>

        <div class="form-group">
          <label for="message" data-i18n="common.message">Message</label>
          <textarea 
            id="message" 
            name="message" 
            data-i18n="common.messagePlaceholder" 
            placeholder="Tell me about your project…" 
            required 
            minlength="10"
            maxlength="1000"
            aria-describedby="message-error"
          ></textarea>
          <small class="error-message" id="message-error" data-error-for="message"></small>
          <small class="char-counter" data-char-for="message"></small>
        </div>

        <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center">
          <i class="bi bi-send"></i> <span data-i18n="common.sendMessage">Send Message</span>
        </button>

        <div class="form-feedback" id="formFeedback" role="status" aria-live="polite"></div>
      </form>

    </div>
  </div>
`;
