// Hero background: scattered "raw" particles drift in from the left,
// cross a processing gate, and leave in ordered lanes. Messy input → clean output.

const CONFIG = {
  densityDesktop: 0.00011, // particles per px² of canvas
  densityMobile: 0.00006,
  maxParticles: 220,
  lanes: 9,
  gateRatio: 0.58, // x position of the "gate" as a fraction of width
  speedMin: 0.35,
  speedMax: 0.95,
  accentChance: 0.14,
  colors: {
    raw: "21, 21, 18",
    clean: "32, 37, 26",
    accent: "169, 207, 28",
    gate: "21, 21, 18",
  },
};

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function createParticle(width, height, laneYs, scatterX = false) {
  return {
    x: scatterX ? rand(-width * 0.1, width) : rand(-80, -4),
    y: rand(height * 0.05, height * 0.95),
    lane: laneYs[Math.floor(Math.random() * laneYs.length)],
    speed: rand(CONFIG.speedMin, CONFIG.speedMax),
    size: rand(1, 2.2),
    wobble: rand(0, Math.PI * 2),
    isAccent: Math.random() < CONFIG.accentChance,
  };
}

export function initPipeline(canvas) {
  if (!canvas?.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let laneYs = [];
  let particles = [];
  let rafId = 0;
  let isVisible = true;

  function computeLanes() {
    const top = height * 0.18;
    const bottom = height * 0.82;
    const step = (bottom - top) / (CONFIG.lanes - 1);
    return Array.from({ length: CONFIG.lanes }, (_, i) => top + i * step);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    laneYs = computeLanes();

    const density = width < 720 ? CONFIG.densityMobile : CONFIG.densityDesktop;
    const count = Math.min(CONFIG.maxParticles, Math.round(width * height * density));
    particles = Array.from({ length: count }, () => createParticle(width, height, laneYs, true));
  }

  function drawLanes(gateX) {
    ctx.lineWidth = 1;
    laneYs.forEach((y) => {
      ctx.strokeStyle = `rgba(${CONFIG.colors.clean}, 0.07)`;
      ctx.beginPath();
      ctx.moveTo(gateX, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    });

    ctx.strokeStyle = `rgba(${CONFIG.colors.gate}, 0.16)`;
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
    const noise = Math.sin(p.wobble) * 0.6 * (1 - eased);
    p.y += (p.lane - p.y) * 0.04 * eased + noise;
    p.x += p.speed * (1 + eased * 1.4);
    return eased;
  }

  function draw(p, eased) {
    const isProcessed = eased >= 1;
    const color = isProcessed && p.isAccent ? CONFIG.colors.accent : isProcessed ? CONFIG.colors.clean : CONFIG.colors.raw;
    const alpha = isProcessed ? (p.isAccent ? 0.95 : 0.55) : 0.22 + eased * 0.25;
    ctx.fillStyle = `rgba(${color}, ${alpha})`;
    if (isProcessed) {
      ctx.fillRect(p.x, p.y - 0.75, p.size * 4, 1.5); // clean records render as dashes
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const gateX = width * CONFIG.gateRatio;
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
    rafId = requestAnimationFrame(frame);
  }

  resize();
  if (reduceMotion) {
    // a single static frame, pre-advanced so lanes are already populated
    for (let t = 0; t < 400; t++) particles.forEach((p) => step(p, width * CONFIG.gateRatio));
    frame();
  } else {
    start();
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (reduceMotion) frame();
    }, 150);
  });

  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible && !reduceMotion) start();
  }).observe(canvas);
}
