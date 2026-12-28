import { initI18n } from "./i18n.js";
import { initPipeline } from "./pipeline.js";
import { initContactForm } from "./contact-form.js";
import { initHeader, initStackBand, initBigName, initHeroSwitch, createCounter } from "./effects.js";

function initMobileMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    menu.hidden = !isOpen;
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const counts = new Map();
  items.forEach((el) => {
    const n = counts.get(el.parentElement) ?? 0;
    el.style.setProperty("--reveal-delay", `${Math.min(n, 6) * 80}ms`);
    counts.set(el.parentElement, n + 1);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => observer.observe(el));
}

function initClock() {
  const el = document.querySelector("[data-clock]");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "America/Campo_Grande",
  });
  const tick = () => (el.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 1000);
}

function initFaq() {
  // only one answer open at a time keeps the list scannable
  const items = document.querySelectorAll("[data-faq] details");
  items.forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) items.forEach((other) => other !== d && (other.open = false));
    })
  );
}

function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));
}

initI18n();
initHeader();
initMobileMenu();
initReveal();
initClock();
initFaq();
initYear();
initStackBand();
initBigName();
initHeroSwitch();
initPipeline(document.querySelector("[data-pipeline]"));
initPipeline(document.querySelector("[data-pipeline-panel]"), {
  theme: "dark",
  gateRatio: 0.5,
  lanes: 7,
  padTop: 0.24,
  padBottom: 0.24,
  densityDesktop: 0.0007,
  onProcessed: createCounter(),
});
initContactForm(document.querySelector("[data-contact-form]"));
