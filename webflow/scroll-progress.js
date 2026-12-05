(() => {
  const wakes = [...document.querySelectorAll("[data-header] [data-wake]")];
  for (const nav of document.querySelectorAll("[data-header] .am-header-nav")) nav.setAttribute("data-header-fade", "");
  if (!wakes.length) return;
  let frame = 0, rangeDirty = true, range = 0, previous = -1;
  function paint() {
    frame = 0;
    if (rangeDirty) {
      range = document.documentElement.scrollHeight - window.innerHeight;
      rangeDirty = false;
    }
    const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
    if (progress === previous) return;
    previous = progress;
    for (const wake of wakes) wake.style.setProperty("--am-page-progress", String(progress));
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function resize() {
    rangeDirty = true;
    queue();
  }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  new ResizeObserver(resize).observe(document.body);
  resize();
})();
