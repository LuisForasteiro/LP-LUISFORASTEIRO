// Hero B — adicione em public/assets/js/main.js (initPipeline já é importado lá).

function createCounter() {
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

initPipeline(document.querySelector("[data-pipeline-panel]"), {
  theme: "dark",
  gateRatio: 0.5,
  lanes: 7,
  padTop: 0.24,
  padBottom: 0.24,
  densityDesktop: 0.0007,
  onProcessed: createCounter(),
});
