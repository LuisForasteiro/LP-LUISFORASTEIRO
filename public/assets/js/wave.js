// Stack background: a field of dots rippling like a slow wave.
// Distinct from the hero (which is a left→right flow): here nothing travels,
// the surface breathes. Crests pick up the brand blue.

const CONFIG = {
  spacing: 22,          // px between dots
  amplitude: 14,        // px of vertical displacement
  speed: 0.0006,        // wave speed (per ms)
  ink: "14, 21, 36",
  blue: "31, 95, 214",
  maxAlpha: 0.22,
};

export function initWave(canvas) {
  if (!canvas?.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let rafId = 0;
  let isVisible = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const t = time * CONFIG.speed;
    const { spacing, amplitude } = CONFIG;

    for (let y = spacing / 2; y < height; y += spacing) {
      // fade toward the bottom so the cards stay readable
      const vertical = Math.max(0, 1 - y / (height * 0.85));
      if (vertical <= 0) break;
      for (let x = spacing / 2; x < width; x += spacing) {
        const wave = Math.sin(x * 0.012 + t) * Math.cos(y * 0.018 - t * 0.7) + Math.sin((x + y) * 0.006 + t * 1.3) * 0.5;
        const crest = Math.max(0, wave); // 0..~1.5
        const dy = wave * amplitude * vertical;
        const alpha = (0.05 + crest * 0.12) * vertical * (CONFIG.maxAlpha / 0.2);
        const color = crest > 0.9 ? CONFIG.blue : CONFIG.ink;
        const size = 1 + crest * 0.8;
        ctx.fillStyle = `rgba(${color}, ${Math.min(alpha * (crest > 0.9 ? 2.4 : 1), 0.6)})`;
        ctx.fillRect(x - size / 2, y + dy - size / 2, size, size);
      }
    }
    if (isVisible && !reduceMotion) rafId = requestAnimationFrame(draw);
  }

  resize();
  draw(0);

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      draw(performance.now());
    }, 150);
  });

  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    cancelAnimationFrame(rafId);
    if (isVisible && !reduceMotion) rafId = requestAnimationFrame(draw);
  }).observe(canvas);
}
