import { i18n } from "../i18n/index.js";

let contactRevalidate = null;
// One permanent listener: the global languageChanged handler below re-initialises the form while the
// event is still being dispatched, so a listener removed and re-added there would be skipped.
document.addEventListener("languageChanged", () => contactRevalidate?.());

export function setupFormValidation() {
  const form = document.getElementById("contactForm");

  if (!form) {
    return;
  }

  const fields = {
    name: {
      element: document.getElementById("name"),

      validators: [
        {
          validate: (value) => value.length >= 2,
          messageKey: "common.formNameMin",
        },
        {
          validate: (value) => value.length <= 50,
          messageKey: "common.formNameMax",
        },
        {
          validate: (value) => /^[\p{L}\p{M}\s'’.-]+$/u.test(value),
          messageKey: "common.formNameChars",
        },
      ],
    },

    email: {
      element: document.getElementById("email"),

      validators: [
        {
          validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
          messageKey: "common.formEmail",
        },
      ],
    },

    message: {
      element: document.getElementById("message"),

      validators: [
        {
          validate: (value) => value.length >= 10,
          messageKey: "common.formMessageMin",
        },
        {
          validate: (value) => value.length <= 1000,
          messageKey: "common.formMessageMax",
        },
      ],
    },
  };

  function validateField(fieldName) {
    const field = fields[fieldName];

    if (!field || !field.element) {
      return true;
    }

    const value = field.element.value.trim();

    let isValid = true;
    let errorMessage = "";

    for (const validator of field.validators) {
      if (!validator.validate(value)) {
        isValid = false;
        errorMessage = i18n.t(validator.messageKey);
        break;
      }
    }

    const errorElement = document.querySelector(
      `[data-error-for="${fieldName}"]`,
    );

    if (isValid) {
      field.element.classList.add("valid");
      field.element.classList.remove("invalid");
      field.element.removeAttribute("aria-invalid");

      if (errorElement) {
        errorElement.textContent = "";
        errorElement.classList.remove("show");
      }
    } else {
      field.element.classList.remove("valid");
      field.element.classList.add("invalid");
      field.element.setAttribute("aria-invalid", "true");

      if (errorElement) {
        errorElement.textContent = errorMessage;
        errorElement.classList.add("show");
      }
    }

    return isValid;
  }

  function updateCharCounter() {
    const messageField = fields.message.element;

    const charCounter = document.querySelector('[data-char-for="message"]');

    if (!charCounter || !messageField) {
      return;
    }

    const length = messageField.value.length;
    const maxLength = 1000;
    const remaining = maxLength - length;

    charCounter.textContent = `${length} / ${maxLength}`;

    if (remaining < 100) {
      charCounter.classList.add("warning");
    } else {
      charCounter.classList.remove("warning");
    }

    if (remaining < 20) {
      charCounter.classList.add("danger");
    } else {
      charCounter.classList.remove("danger");
    }
  }

  Object.keys(fields).forEach((fieldName) => {
    const field = fields[fieldName];

    if (!field.element) {
      return;
    }

    field.element.addEventListener("blur", () => {
      validateField(fieldName);
    });

    field.element.addEventListener("input", () => {
      if (field.element.classList.contains("invalid")) {
        validateField(fieldName);
      }

      if (fieldName === "message") {
        updateCharCounter();
      }
    });
  });

  updateCharCounter();

  // A visible error is rewritten when the language changes (see the listener at the top of this section).
  contactRevalidate = () => {
    Object.keys(fields).forEach((fieldName) => {
      if (fields[fieldName].element?.classList.contains("invalid")) {
        validateField(fieldName);
      }
    });
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let allValid = true;

    Object.keys(fields).forEach((fieldName) => {
      if (!validateField(fieldName)) {
        allValid = false;
      }
    });

    if (!allValid) {
      const firstInvalid = form.querySelector(".invalid");

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');

    const feedback = document.getElementById("formFeedback");

    if (!submitBtn) {
      return;
    }

    submitBtn.disabled = true;

    submitBtn.innerHTML = `<i class="bi bi-hourglass-split"></i> ${i18n.t(
      "common.sending",
    )}`;

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        if (feedback) {
          feedback.className = "form-feedback success";

          feedback.textContent = i18n.t("common.success");
        }

        form.reset();

        Object.keys(fields).forEach((fieldName) => {
          if (!fields[fieldName].element) {
            return;
          }

          fields[fieldName].element.classList.remove("valid", "invalid");

          const errorElement = document.querySelector(
            `[data-error-for="${fieldName}"]`,
          );

          if (errorElement) {
            errorElement.textContent = "";
            errorElement.classList.remove("show");
          }
        });

        updateCharCounter();
      } else {
        throw new Error("Server error");
      }
    } catch {
      if (feedback) {
        feedback.className = "form-feedback error";

        feedback.textContent = i18n.t("common.error");
      }
    } finally {
      submitBtn.disabled = false;

      submitBtn.innerHTML = `<i class="bi bi-send"></i> ${i18n.t(
        "common.sendMessage",
      )}`;
    }
  });
}
