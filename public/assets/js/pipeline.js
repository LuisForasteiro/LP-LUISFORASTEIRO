// Hero background: scattered "raw" particles drift in from the left,
// cross a processing gate, and leave in ordered lanes. Messy input → clean output.

const THEMES = {
  light: { raw: "14, 21, 36", clean: "27, 79, 156", accent: "31, 95, 214", gate: "14, 21, 36", lane: "27, 79, 156", rawAlpha: 0.2 },
  dark: { raw: "230, 236, 245", clean: "230, 236, 245", accent: "76, 194, 255", gate: "76, 194, 255", lane: "230, 236, 245", rawAlpha: 0.45 },
};

const DEFAULTS = {
  densityDesktop: 0.00011, // particles per px² of canvas
  densityMobile: 0.00006,
  maxParticles: 220,
  lanes: 9,
  gateRatio: 0.58,
  speedMin: 0.35,
  speedMax: 0.95,
  accentChance: 0.18,
  padTop: 0.18,
  padBottom: 0.18,
  theme: "light",
  onProcessed: null,
};

const rand = (min, max) => min + Math.random() * (max - min);

function createParticle(width, height, laneYs, scatterX = false) {
  return {
    x: scatterX ? rand(-width * 0.1, width) : rand(-80, -4),
    y: rand(height * 0.05, height * 0.95),
    lane: laneYs[Math.floor(Math.random() * laneYs.length)],
    speed: rand(DEFAULTS.speedMin, DEFAULTS.speedMax),
    size: rand(1, 2.2),
    wobble: rand(0, Math.PI * 2),
    isAccent: Math.random() < DEFAULTS.accentChance,
    isCounted: false,
  };
}

export function initPipeline(canvas, options = {}) {
  if (!canvas?.getContext) return;
  const cfg = { ...DEFAULTS, ...options };
  const colors = THEMES[cfg.theme] ?? THEMES.light;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let laneYs = [];
  let particles = [];
  let rafId = 0;
  let isVisible = true;

  const computeLanes = () => {
    const top = height * cfg.padTop;
    const bottom = height * (1 - cfg.padBottom);
    const step = (bottom - top) / (cfg.lanes - 1);
    return Array.from({ length: cfg.lanes }, (_, i) => top + i * step);
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    laneYs = computeLanes();
    const density = width < 720 ? cfg.densityMobile : cfg.densityDesktop;
    const count = Math.min(cfg.maxParticles, Math.max(40, Math.round(width * height * density)));
    particles = Array.from({ length: count }, () => createParticle(width, height, laneYs, true));
    return true;
  }

  function drawLanes(gateX) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${colors.lane}, 0.07)`;
    laneYs.forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(gateX, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    });
    ctx.strokeStyle = `rgba(${colors.gate}, 0.2)`;
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.moveTo(gateX, height * 0.1);
    ctx.lineTo(gateX, height * 0.9);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function step(p, gateX) {
    const progress = Math.min(Math.max((p.x - gateX * 0.55) / (gateX * 0.45), 0), 1);
    const eased = progress * progress * (3 - 2 * progress); // smoothstep
    p.wobble += 0.02;
    p.y += (p.lane - p.y) * 0.04 * eased + Math.sin(p.wobble) * 0.6 * (1 - eased);
    p.x += p.speed * (1 + eased * 1.4);
    return eased;
  }

  function draw(p, eased) {
    const isProcessed = eased >= 1;
    if (isProcessed && !p.isCounted) {
      p.isCounted = true;
      cfg.onProcessed?.();
    }
    const color = isProcessed ? (p.isAccent ? colors.accent : colors.clean) : colors.raw;
    const alpha = isProcessed ? (p.isAccent ? 0.95 : 0.5) : colors.rawAlpha + eased * 0.25;
    ctx.fillStyle = `rgba(${color}, ${alpha})`;
    if (isProcessed) {
      ctx.fillRect(p.x, p.y - 0.75, p.size * 4, 1.5); // clean records render as dashes
      return;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const gateX = width * cfg.gateRatio;
    drawLanes(gateX);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const eased = step(p, gateX);
      if (p.x > width + 10) {
        particles[i] = createParticle(width, height, laneYs);
        continue;
      }
      draw(p, eased);
    }
    if (isVisible && !reduceMotion) rafId = requestAnimationFrame(frame);
  }

  function start() {
    cancelAnimationFrame(rafId);
    if (!width && !resize()) return;
    if (reduceMotion) {
      for (let t = 0; t < 400; t++) particles.forEach((p) => step(p, width * cfg.gateRatio));
      frame();
      return;
    }
    rafId = requestAnimationFrame(frame);
  }

  resize();

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => resize() && reduceMotion && frame(), 150);
  });

  // Also re-measures when the canvas becomes visible (e.g. hero variant switch).
  new ResizeObserver(() => resize()).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible) start();
    else cancelAnimationFrame(rafId);
  }).observe(canvas);
}
