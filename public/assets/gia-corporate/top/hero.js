import { loadArtwork, prepareWaveHeadings } from "./artwork.js";

// ヒーローの手書きの速さ。1 が納品時の速さ（3行で約10.6秒）。2 で約5.3秒。
// 速さを変えるときは、この数字だけを変える（各線の長さ・間の取り方はそのまま比例して縮む）。
const WRITE_SPEED = 2;

async function initializeHero() {
  prepareWaveHeadings();

  const stage = document.querySelector(".artboard"),
    viewport = document.querySelector(".viewport");
  const size = () => stage.style.setProperty("--scale", viewport.clientWidth / 1440);
  new ResizeObserver(size).observe(viewport);
  size();
  function setupMotifMotion() {
    const body = document.body;
    const hidden = () => body.classList.toggle("motion-hidden", document.hidden);
    document.addEventListener("visibilitychange", hidden);
    hidden();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => body.classList.toggle("motif-offscreen", !entries[0].isIntersecting),
        { threshold: 0 },
      ).observe(document.querySelector(".fv-section"));
    }
    const ready = () =>
      requestAnimationFrame(() => {
        body.dataset.motifMotion = "ready";
      });
    if (document.fonts) document.fonts.ready.then(ready);
    else ready();
  }

  if (!(await loadArtwork())) return;

  setupMotifMotion();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let offset = 0;
  const copies = [...document.querySelectorAll(".headline .line")].map((line) => {
    const svg = line.querySelector(".handwriting"),
      duration = Number(svg.dataset.writeDuration);
    const c = {
      line,
      duration,
      start: offset,
      full: line.querySelector(".ink-complete"),
      complete: null,
      lastLocal: null,
      strokes: [...line.querySelectorAll(".ink-stroke")].map((path) => ({
        path,
        start: Number(path.dataset.start),
        duration: Number(path.dataset.duration),
        last: null,
      })),
    };
    offset += duration + 260;
    return c;
  });
  const total = offset - 260;
  let elapsed = 0;
  let last = null;
  let frame = 0;
  copies.forEach((c) => {
    c.line.classList.add("active");
    c.line.style.opacity = "1";
  });
  function render() {
    for (const c of copies) {
      const local = elapsed - c.start;
      const progress = Math.max(0, Math.min(c.duration, local));
      if (progress === c.lastLocal) continue;
      c.lastLocal = progress;
      for (const s of c.strokes) {
        const value = Math.max(0, Math.min(1, (local - s.start) / s.duration));
        if (value !== s.last) {
          s.path.style.strokeDashoffset = String(1 - value);
          s.last = value;
        }
      }
      const complete = local >= c.duration;
      if (complete !== c.complete) {
        c.full.setAttribute("opacity", complete ? "1" : "0");
        c.complete = complete;
      }
    }
  }

  function tick(now) {
    if (last !== null && !document.hidden) {
      elapsed = Math.min(total, elapsed + Math.min(now - last, 100) * WRITE_SPEED);
    }
    last = now;
    render();
    if (elapsed < total) frame = requestAnimationFrame(tick);
  }

  function showCompleteCopy() {
    cancelAnimationFrame(frame);
    elapsed = total;
    render();
  }

  document.addEventListener("visibilitychange", () => {
    last = null;
  });
  reduced.addEventListener("change", () => {
    if (reduced.matches) showCompleteCopy();
  });
  if (reduced.matches) {
    showCompleteCopy();
  } else {
    render();
    frame = requestAnimationFrame(tick);
  }
}

initializeHero();
