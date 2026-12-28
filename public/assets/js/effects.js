// Interaction layer: header capsule, stack band, footer name, hero variant switch.

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- header: scrolled state, hide on scroll down, sliding nav pill ---------- */
export function initHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 12);
    const isMenuOpen = header.querySelector("[data-menu-toggle]")?.getAttribute("aria-expanded") === "true";
    header.classList.toggle("is-hidden", y > 400 && y > lastY + 4 && !isMenuOpen);
    if (y < lastY - 4) header.classList.remove("is-hidden");
    lastY = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  initNavIndicator(header);
}

function initNavIndicator(header) {
  const indicator = header.querySelector("[data-nav-indicator]");
  const links = [...header.querySelectorAll(".nav a")];
  if (!indicator || !links.length) return;
  let active = null;

  const moveTo = (link) => {
    links.forEach((a) => a.classList.toggle("is-lit", a === link));
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.opacity = "1";
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  };

  links.forEach((a) => a.addEventListener("mouseenter", () => moveTo(a)));
  header.querySelector(".nav__list").addEventListener("mouseleave", () => moveTo(active));

  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        active = links.find((a) => a.getAttribute("href") === `#${entry.target.id}`) ?? null;
        moveTo(active);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));

  // hero is not in the nav: clear the pill when back at the top
  const hero = document.querySelector("#top");
  if (hero) {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.5) {
        active = null;
        moveTo(null);
      }
    }, { threshold: [0.5] }).observe(hero);
  }
  document.addEventListener("langchange", () => requestAnimationFrame(() => moveTo(active)));
}

/* ---------- dark band: cursor spotlight, focus dimming, chip stagger + random ping ---------- */
export function initStackBand() {
  const band = document.querySelector("[data-spotlight]");
  if (band) {
    band.addEventListener("pointermove", (e) => {
      const r = band.getBoundingClientRect();
      band.style.setProperty("--mx", `${e.clientX - r.left}px`);
      band.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  const stack = document.querySelector("[data-stack]");
  if (!stack) return;
  stack.querySelectorAll(".chips").forEach((list) => {
    [...list.children].forEach((li, i) => li.style.setProperty("--i", String(i)));
  });
  stack.querySelectorAll(".stack__group").forEach((group) => {
    group.addEventListener("mouseenter", () => stack.classList.add("has-focus"));
    group.addEventListener("mouseleave", () => stack.classList.remove("has-focus"));
  });

  initStackFlow(stack);

  if (prefersReducedMotion()) return;
  const chips = [...stack.querySelectorAll(".chips li")];
  let isVisible = false;
  new IntersectionObserver(([e]) => (isVisible = e.isIntersecting)).observe(stack);
  setInterval(() => {
    if (!isVisible || document.hidden) return;
    const chip = chips[Math.floor(Math.random() * chips.length)];
    chip.classList.add("is-ping");
    setTimeout(() => chip.classList.remove("is-ping"), 1200);
  }, 900);
}

/* Automate → Build → Move → Ship → Principles: one step active at a time,
   the pulse on the flow line travels with it. Hovering a step jumps to it. */
const STEP_MS = 2800;

function initStackFlow(stack) {
  const steps = [...stack.querySelectorAll("[data-step]")];
  const pulse = stack.querySelector(".stack__pulse");
  if (!steps.length) return;
  let current = 0;
  let timer = 0;

  const activate = (index) => {
    current = index;
    steps.forEach((s, i) => s.classList.toggle("is-active", i === index));
    pulse?.style.setProperty("--step", String(index));
  };
  const schedule = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!document.hidden) activate((current + 1) % steps.length);
    }, STEP_MS);
  };

  activate(0);
  if (prefersReducedMotion()) return;

  steps.forEach((s, i) => s.addEventListener("mouseenter", () => { activate(i); schedule(); }));
  new IntersectionObserver(([e]) => (e.isIntersecting ? schedule() : clearInterval(timer)), { threshold: 0.2 }).observe(stack);
}

/* ---------- footer: split letters, fit to width, staggered reveal, magnetic lift ---------- */
export function initBigName() {
  const root = document.querySelector("[data-bigname]");
  if (!root) return;
  const lines = [...root.querySelectorAll(".bigname__line")];
  let index = 0;

  lines.forEach((line) => {
    const text = line.textContent;
    const accentFrom = Number(line.dataset.accentFrom ?? Infinity);
    line.textContent = "";
    line.setAttribute("aria-hidden", "true");
    [...text].forEach((char, pos) => {
      const span = document.createElement("span");
      span.className = pos >= accentFrom ? "ch ch--accent" : "ch";
      span.textContent = char === " " ? "\u00a0" : char;
      span.style.setProperty("--i", String(index++));
      line.append(span);
    });
  });

  const fit = () => {
    const available = root.clientWidth;
    lines.forEach((line) => {
      line.style.setProperty("--fit", "100px");
      const ratio = available / line.offsetWidth;
      const factor = line.classList.contains("bigname__line--serif") ? 0.5 : 0.94;
      line.style.setProperty("--fit", `${Math.floor(100 * ratio * factor)}px`);
    });
  };
  document.fonts?.ready.then(fit);
  fit();
  new ResizeObserver(fit).observe(root);

  new IntersectionObserver(
    ([e], obs) => {
      if (!e.isIntersecting) return;
      root.classList.add("is-in");
      setTimeout(() => root.classList.add("is-live"), 1600);
      obs.disconnect();
    },
    { threshold: 0.3 }
  ).observe(root);

  if (prefersReducedMotion()) return;
  const chars = [...root.querySelectorAll(".ch")];
  const RADIUS = 180;
  root.addEventListener("pointermove", (e) => {
    chars.forEach((ch) => {
      const r = ch.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const pull = Math.max(0, 1 - dist / RADIUS);
      ch.style.setProperty("--lift", `${(-pull * 0.14).toFixed(3)}em`);
      ch.classList.toggle("is-hot", pull > 0.55);
    });
  });
  root.addEventListener("pointerleave", () => {
    chars.forEach((ch) => {
      ch.style.setProperty("--lift", "0");
      ch.classList.remove("is-hot");
    });
  });
}

/* ---------- hero: live counter + variant switcher (local preview only) ---------- */
export function createCounter() {
  const el = document.querySelector("[data-counter]");
  let count = 0;
  let pending = false;
  return () => {
    if (!el) return;
    count++;
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      el.textContent = count.toLocaleString("pt-BR");
      pending = false;
    });
  };
}

export function initHeroSwitch() {
  const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);
  const params = new URLSearchParams(location.search);
  if (!isLocal && !params.has("hero")) return;

  const html = document.documentElement;
  const current = () => html.dataset.hero ?? "a";
  const bar = document.createElement("div");
  bar.className = "hero-switch";
  bar.innerHTML = `<span>hero</span>${["a", "b", "c"].map((v) => `<button type="button" data-v="${v}">${v.toUpperCase()}</button>`).join("")}`;
  const sync = () => bar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === current())));

  bar.addEventListener("click", (e) => {
    const v = e.target.closest("button")?.dataset.v;
    if (!v) return;
    if (v === "a") delete html.dataset.hero;
    else html.dataset.hero = v;
    const url = new URL(location.href);
    url.searchParams.set("hero", v);
    history.replaceState(null, "", url);
    window.scrollTo({ top: 0 });
    sync();
  });
  sync();
  document.body.append(bar);
}
