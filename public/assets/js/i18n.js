// PT text lives in the HTML (it's what search engines index).
// This file only holds the English strings, keyed by data-i18n.
// On load, the PT strings are captured from the DOM so switching back is lossless.

const EN = {
  skip: "Skip to content",
  "brand.role": "automation &amp; data",
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.stack": "Stack",
  "nav.services": "Services",
  "nav.projects": "Projects",
  "nav.contact": "Contact",
  "nav.cta": "Get in touch →",
  "nav.menu": "Open menu",

  "hero.eyebrow": "Luis Felipe Bezerra — Automation &amp; Data Engineer",
  "hero.title": "Manual work becomes a <em>system</em> that runs itself.",
  "hero.marker": "Python first. Spreadsheets last.",
  "hero.lede":
    "For 4+ years I've been building RPA bots, integrations and data pipelines in Python for healthcare, legal, finance and tech companies. The goal never changes: fewer repetitive clicks, more trustworthy data.",
  "hero.cta.work": "See experience ↓",
  "hero.cta.contact": "Get in touch →",
  "hero.cta.code": "See the code ↗",
  "hero.status": "Open to new projects — full-time or contract",

  "stats.years": "years in automation",
  "stats.companies": "companies, from IT support to consulting",
  "stats.sectors": "sectors: healthcare, legal, finance and tech",
  "stats.tools": "tools in the day-to-day stack",
  "stats.note": "Honest numbers. The context is right below.",

  "about.title": "The best bot is the one <em>nobody notices</em>.",
  "about.p1":
    "I'm a Python developer specialized in RPA and high-complexity process automation. I started in IT support, automating whatever hurt day to day, and since then I've worked at a law firm, a credit cooperative and technology consultancies, always turning operational routine into code.",
  "about.p2":
    "Today the work goes beyond the bot: I design API integrations, message queues like RabbitMQ and Amazon SQS, and pipelines that take data to where it becomes a decision, such as Databricks. I write code for whoever maintains it next, with SOLID, design patterns and clean code.",
  "about.availability": "How I work",
  "about.clt.title": "Individual — full-time (CLT)",
  "about.clt.text": "For team positions: on-site, hybrid or remote.",
  "about.pj.title": "LF DEV — contract",
  "about.pj.text": "Contracts and fixed-scope projects through my company, L F Silva Bezerra Desenvolvimento de Software Ltda.",

  "exp.title": "Five companies, <em>one pattern</em>.",
  "exp.sub": "Find the manual process, understand why it exists, and get it out of the way.",
  "exp.present": "present",
  "exp.now": "now",
  "exp.dbc": "Building and evolving Python automations for enterprise clients, from process discovery to deployment.",
  "exp.meta": "Built RPA bots and integrations for clients' business processes, with version control and continuous delivery.",
  "exp.sicredi": "Analysis and automation of operational processes at a cooperative financial institution.",
  "exp.eb": "Automation of legal routines: data capture from portals and systems, document and spreadsheet generation, and internal integrations.",
  "exp.unimed": "IT support and the first automations of internal tasks. That's where the taste for killing repetitive work began.",
  "exp.linkedin": "Full history on LinkedIn ↗",
  "sector.tech": "Technology consulting",
  "sector.finance": "Credit cooperative",
  "sector.legal": "Legal",
  "sector.health": "Healthcare",
  "month.aug": "Aug",
  "month.sep": "Sep",
  "month.oct": "Oct",
  "month.may": "May",

  "stack.title": "Tools that <em>show up in the work</em>.",
  "stack.automate": "Automate",
  "stack.build": "Build",
  "stack.move": "Move data",
  "stack.ship": "Ship",
  "stack.principles": "Principles",

  "serv.title": "What I <em>solve</em>.",
  "serv.rpa.title": "RPA bots",
  "serv.rpa.text": "Web and desktop automation with Selenium, BotCity, Pywinauto and UiPath, for processes that still depend on someone clicking.",
  "serv.api.title": "APIs &amp; integrations",
  "serv.api.text": "FastAPI and Django services that connect systems that don't talk to each other, with clear contracts and real error handling.",
  "serv.data.title": "Data &amp; queues",
  "serv.data.text": "Collecting, cleaning and delivering data with RabbitMQ, Amazon SQS, MongoDB, MySQL and Databricks, from messy portal to trustworthy table.",
  "serv.ops.title": "Deploy &amp; operations",
  "serv.ops.text": "Containers and CI/CD with Docker, Jenkins, GitLab and Azure DevOps, so the automation keeps working after hand-off.",

  "proj.title": "Projects <em>after hours</em>.",
  "proj.tag.product": "product",
  "proj.tag.experiment": "experiment",
  "proj.tag.code": "open source",
  "proj.btc": "Real-time Bitcoin calculator with currency conversion and price tracking.",
  "proj.poker": "Full poker application built with a vibe-coding approach.",
  "proj.site": "This website. Plain HTML, CSS and JavaScript, a contact form on Cloudflare Pages Functions, and a deploy on every push.",
  "proj.open": "open",
  "proj.code": "see code",

  "contact.title": "Got a process that's <em>still manual</em>?",
  "contact.sub": "Tell me about it. A job, a project or just an idea: I read and reply personally.",
  "form.name": "Name",
  "form.email": "Email",
  "form.message": "Message",
  "form.submit": "Send message →",

  "footer.built": "Handmade in HTML, CSS and JavaScript. Hosted on Cloudflare.",
};

// Messages used only from JS (form feedback).
export const MESSAGES = {
  pt: {
    sending: "Enviando…",
    ok: "Mensagem enviada. Obrigado, respondo em breve.",
    invalid: "Confira os campos destacados.",
    error: "Não consegui enviar agora. Tente de novo ou me chame no LinkedIn.",
    rateLimited: "Muitas tentativas. Espere um minuto e tente de novo.",
  },
  en: {
    sending: "Sending…",
    ok: "Message sent. Thanks, I'll get back to you soon.",
    invalid: "Please check the highlighted fields.",
    error: "Couldn't send right now. Try again or reach me on LinkedIn.",
    rateLimited: "Too many attempts. Wait a minute and try again.",
  },
};

const STORAGE_KEY = "lf-lang";
const SUPPORTED = ["pt", "en"];
const HTML_LANG = { pt: "pt-BR", en: "en" };

let ptCache = null;
let current = "pt";

function capturePortuguese(root) {
  const cache = new Map();
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!cache.has(key)) cache.set(key, el.innerHTML.trim());
  });
  return cache;
}

function detectInitialLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (SUPPORTED.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    /* storage blocked: fall through to browser language */
  }
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function getLang() {
  return current;
}

export function applyLang(lang, root = document) {
  if (!SUPPORTED.includes(lang)) return;
  ptCache ??= capturePortuguese(root);
  const dict = lang === "en" ? EN : Object.fromEntries(ptCache);

  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });

  current = lang;
  document.documentElement.lang = HTML_LANG[lang];
  root.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* non-critical */
  }
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function initI18n() {
  ptCache = capturePortuguese(document);
  const initial = detectInitialLang();
  if (initial !== "pt") applyLang(initial);

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
}
