import { MESSAGES, getLang } from "./i18n.js";

const ENDPOINT = "/api/contact";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateFields(form) {
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  const checks = [
    [name, name.value.trim().length >= 2],
    [email, EMAIL_RE.test(email.value.trim())],
    [message, message.value.trim().length >= 10],
  ];
  checks.forEach(([field, isValid]) => field.setAttribute("aria-invalid", String(!isValid)));
  const firstInvalid = checks.find(([, isValid]) => !isValid);
  firstInvalid?.[0].focus();
  return !firstInvalid;
}

function setStatus(el, text, kind = "") {
  el.textContent = text;
  el.classList.toggle("is-ok", kind === "ok");
  el.classList.toggle("is-error", kind === "error");
}

export function initContactForm(form) {
  if (!form) return;
  const status = form.querySelector("[data-form-status]");
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const t = MESSAGES[getLang()];

    if (!validateFields(form)) {
      setStatus(status, t.invalid, "error");
      return;
    }

    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      company: form.elements.company.value, // honeypot
      lang: getLang(),
    };

    button.disabled = true;
    setStatus(status, t.sending);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json().catch(() => ({}));

      if (response.ok && body.success) {
        form.reset();
        setStatus(status, t.ok, "ok");
      } else if (response.status === 429) {
        setStatus(status, t.rateLimited, "error");
      } else if (response.status === 400) {
        setStatus(status, t.invalid, "error");
      } else {
        setStatus(status, t.error, "error");
      }
    } catch {
      setStatus(status, t.error, "error");
    } finally {
      button.disabled = false;
    }
  });

  form.addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true") {
      event.target.removeAttribute("aria-invalid");
    }
  });
}
