// PT text lives in the HTML (it's what search engines index).
// This file only holds the English strings, keyed by data-i18n.
// On load, the PT strings are captured from the DOM so switching back is lossless.

const EN = {
  skip: "Skip to content",
  "brand.role": "RPA &amp; backend",
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.stack": "Stack",
  "nav.services": "Services",
  "nav.projects": "Projects",
  "nav.contact": "Contact",
  "nav.cta": "Get in touch →",
  "nav.menu": "Open menu",

  "hero.eyebrow": "Luis Felipe Silva Bezerra — RPA &amp; Backend Python Developer",
  "hero.title": "Manual work becomes a <em>system</em> that runs itself.",
  "hero.lede":
    "For 5+ years I've been building RPA bots, APIs and integrations in Python for healthcare, legal, finance and retail companies. Fewer repetitive clicks, more trustworthy data.",
  "hero.cta.work": "See experience ↓",
  "hero.cta.contact": "Get in touch →",
  "hero.cta.code": "See the code ↗",
  "hero.status": "Open to new projects — full-time or contract",

  "stats.years": "years automating processes",
  "stats.companies": "companies, from IT support to consulting",
  "stats.sectors": "sectors: healthcare, legal, finance and retail",
  "stats.tools": "tools in the day-to-day stack",

  "about.title": "The best bot is the one <em>nobody notices</em>.",
  "about.p1":
    "I'm a Python developer specialized in RPA and high-complexity process automation: web and desktop bots, web scraping, captchas and orchestration.",
  "about.p2":
    "I've worked in healthcare, a law firm, a credit cooperative and technology consultancies. The job was always the same: take a manual process, understand its rules and ship a typed, versioned automation that's easy to maintain, using SOLID and design patterns.",
  "about.f.base": "Based in",
  "about.f.base.v": "Campo Grande, Brazil · remote",
  "about.f.focus": "Focus",
  "about.f.focus.v": "RPA, backend, APIs and systems integration",
  "about.f.now": "Now",
  "about.f.edu": "Education",
  "about.f.edu.v": "B.Sc. Computer Science — Uniderp (2019–2023)",

  "exp.title": "Bots in production <em>leave traces</em>.",
  "exp.sub": "Five companies, one pattern: find the manual process, understand why it exists, and get it out of the way.",
  "exp.present": "present",
  "exp.now": "now",
  "exp.role.dev": "RPA Software Developer",
  "exp.role.analyst": "RPA Development Analyst",
  "exp.role.intern": "IT Intern",

  "exp.dbc.where": "Porto Alegre, Brazil · remote",
  "exp.dbc.summary": "RPA automations for Frigelar's critical processes, across web and desktop environments.",
  "exp.dbc.bullets":
    "<li>Python bots orchestrated by BotCity: execution, monitoring and scaling.</li><li>Web with Selenium; desktop with Pywinauto and Microsoft Insights to map UI elements.</li><li>Pydantic for validation and strong typing of the data flowing in and out of the bots.</li><li>UV for reproducible environments and dependencies; code versioned on Azure DevOps.</li>",

  "exp.meta.now": "now Insi",
  "exp.meta.where": "São Leopoldo, Brazil · remote",
  "exp.meta.summary": "Built and maintained automations for clients' desktop and web applications.",
  "exp.meta.bullets":
    "<li>GUI interaction through Selenium, Pywinauto, PyAutoGUI and Microsoft Insights.</li><li>Bot orchestration with BotCity.</li><li>Captcha solving with 2Captcha for protected processes.</li><li>Code standardized on a shared design pattern; GitLab and Azure DevOps.</li>",

  "exp.sicredi.where": "Campo Grande, Brazil · on-site",
  "exp.sicredi.summary": "Bots and internal/external API integrations at a cooperative financial institution.",
  "exp.sicredi.bullets":
    "<li>Integrated internal and external APIs to make systems more efficient.</li><li>Python and Selenium bots orchestrated by UiPath.</li><li>Databricks for data storage.</li><li>SOLID principles for modular, reusable code; Git and GitLab.</li>",

  "exp.eb.where": "Campo Grande, Brazil · hybrid",
  "exp.eb.summary": "Process automation on legal portals: from logging in past captchas and authenticators to downloading lawsuits and receipts.",
  "exp.eb.bullets":
    "<li>Automated download of lawsuit files and payment receipts with Selenium and BotCity.</li><li>Captcha solving with 2Captcha and automated authenticator (2FA) capture.</li><li>Pywinauto, OpenPyXL, Requests and Django; data in MongoDB and SQL.</li><li>Automated builds with Jenkins.</li>",

  "case.before": "Before",
  "case.built": "What I built",
  "case.result": "Result",
  "case.eb1.title": "CPF and CNPJ registration status monitor",
  "case.eb1.tag": "daily bot · Brazilian Federal Revenue",
  "case.eb1.m1": "lookups per day, nobody operating",
  "case.eb1.m2": "per lookup, from manual to bot",
  "case.eb1.m3": "of manual work freed per day*",
  "case.eb1.f1": "Team spreadsheet",
  "case.eb1.f3": "Hourly bot (BotCity)",
  "case.eb1.f4": "Portal + captcha solving",
  "case.eb1.f5": "Excel by email if irregular",
  "case.eb1.before": "The team checked by hand, one document at a time, whether the CPF or CNPJ (Brazilian individual and company tax IDs) of clients and counterparties was in good standing with the Federal Revenue (suspended, cancelled, unfit, null). Each lookup took about 5 minutes, with a captcha in the way.",
  "case.eb1.built": "A Python and Selenium bot, orchestrated by BotCity, that reads the spreadsheet kept by the team, stores the documents in MongoDB and, every hour, checks each one's status on the government portal, solving the captcha through the 2Captcha API. I also led the migration of the legacy bot (WDG) to Python in 2022, when we adopted BotCity in the platform's early days.",
  "case.eb1.result": "100 to 200 lookups a day running on their own, about 2 minutes each. The team stopped hunting for problems: it only gets an Excel file by email when a document is irregular, and acts on it directly.",
  "case.eb1.note": "* Estimate: 100–200 lookups × ~5 manual minutes ≈ 180–360 hours per month, over 22 business days.",

  "exp.unimed.summary": "Support for the corporate systems of a healthcare cooperative. My first contact with production systems and with the real cost of repetitive work.",
  "exp.unimed.chip": "IT support",
  "exp.linkedin": "Full history on LinkedIn ↗",
  "month.aug": "Aug",
  "month.sep": "Sep",
  "month.oct": "Oct",
  "month.may": "May",

  "stack.title": "Tools that <span class=\"accent\">show up in the work</span>.",
  "stack.automate": "Automate",
  "stack.build": "Build",
  "stack.move": "Move data",
  "stack.ship": "Ship",
  "stack.principles": "Principles",

  "serv.title": "What I <em>solve</em>.",
  "serv.rpa.title": "RPA bots",
  "serv.rpa.text": "Web and desktop automation with BotCity, UiPath, Selenium and Pywinauto, for processes that still depend on someone clicking.",
  "serv.api.title": "APIs &amp; integrations",
  "serv.api.text": "FastAPI and Django services that connect systems that don't talk to each other, with Pydantic-validated data and real error handling.",
  "serv.data.title": "Data &amp; queues",
  "serv.data.text": "Collecting and delivering data with RabbitMQ, Amazon SQS, MongoDB, MySQL and Databricks: from messy portal to trustworthy table.",
  "serv.ops.title": "Deploy &amp; operations",
  "serv.ops.text": "Docker, Jenkins, GitLab and Azure DevOps so the automation keeps working after hand-off, with reproducible environments via UV.",

  "proj.title": "Projects <em>after hours</em>.",
  "proj.tag.product": "product",
  "proj.tag.experiment": "experiment",
  "proj.tag.code": "open source",
  "proj.btc": "Real-time Bitcoin price calculation and tracking, integrated with the CoinGecko API.",
  "proj.poker": "Full poker application built with a vibe-coding approach.",
  "proj.site": "This website. Plain HTML, CSS and JavaScript, a contact form on Cloudflare Pages Functions, and a deploy on every push.",
  "proj.open": "open",
  "proj.code": "see code",

  "faq.title": "Straight <em>answers</em>.",
  "faq.q1": "What does an RPA developer do?",
  "faq.a1": "Builds Python bots that operate web and desktop systems instead of people, plus the APIs and integrations around them. I use BotCity and UiPath for orchestration, Selenium for web and Pywinauto for desktop.",
  "faq.q2": "Do you work remotely?",
  "faq.a2": "Yes. I live in Campo Grande, Brazil, and have worked remotely since 2024 for companies in Porto Alegre and São Leopoldo. I've also worked on-site and hybrid.",
  "faq.q3": "Can I hire you as a contractor?",
  "faq.a3": "Yes. Besides full-time roles, I take contracts and projects through my company LF DEV (L F Silva Bezerra Desenvolvimento de Software Ltda).",
  "faq.q4": "Which RPA tools do you work with?",
  "faq.a4": "BotCity and UiPath for orchestration; Selenium, Pywinauto, PyAutoGUI and Microsoft Insights for UI interaction; 2Captcha for captchas; Pydantic for data validation.",
  "faq.q5": "Which industries have you worked in?",
  "faq.a5": "Healthcare (Unimed Campo Grande), legal (Ernesto Borges Advogados), finance (Sicredi), retail and distribution (Frigelar, via DBC Company) and technology consulting (Meta, now Insi, and DBC Company).",

  "contact.title": "Got a process that's <em>still manual</em>?",
  "contact.sub": "Tell me about it. A job, a project or just an idea: I read and reply personally.",
  "form.name": "Name",
  "form.email": "Email",
  "form.message": "Message",
  "form.submit": "Send message →",

  "footer.top": "Back to top",
  "footer.built": "Handmade in HTML, CSS and JavaScript. Hosted on Cloudflare.",
  "footer.updated": "Updated Dec 2026",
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
