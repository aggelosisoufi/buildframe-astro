type ScrollerElements = {
  scroller: HTMLElement;
  viewport: HTMLElement;
  track: HTMLElement;
};

const getScrollerElements = (scroller: HTMLElement): ScrollerElements | null => {
  const viewport = scroller.querySelector<HTMLElement>("[data-scroller-viewport]");
  const track = scroller.querySelector<HTMLElement>("[data-scroller-track]");

  if (!viewport || !track) {
    return null;
  }

  return { scroller, viewport, track };
};

const getDurationMs = (track: HTMLElement) => {
  const raw = window.getComputedStyle(track).getPropertyValue("--duration").trim();
  const seconds = Number.parseFloat(raw);
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : 30000;
};

const wrapScrollLeft = (viewport: HTMLElement, loopWidth: number) => {
  if (!Number.isFinite(loopWidth) || loopWidth <= 0) return;

  if (viewport.scrollLeft >= loopWidth) {
    viewport.scrollLeft -= loopWidth;
  } else if (viewport.scrollLeft < 0) {
    viewport.scrollLeft += loopWidth;
  }
};

export const initProjectScroller = () => {
  const scrollers = Array.from(
    document.querySelectorAll<HTMLElement>("[data-project-scroller]"),
  );

  if (!scrollers.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  scrollers.forEach((scroller) => {
    if (scroller.dataset.scrollerReady === "true") return;
    scroller.dataset.scrollerReady = "true";

    const elements = getScrollerElements(scroller);
    if (!elements) return;

    const { viewport, track } = elements;

    if (reduceMotion) {
      viewport.style.overflowX = "auto";
      return;
    }

    let loopWidth = 0;
    let durationMs = 0;
    let lastFrame = 0;

    const measure = () => {
      loopWidth = track.scrollWidth / 2;
      durationMs = getDurationMs(track);
    };

    measure();
    new ResizeObserver(measure).observe(track);

    const tick = (timestamp: number) => {
      if (!lastFrame) lastFrame = timestamp;
      const dtMs = timestamp - lastFrame;
      lastFrame = timestamp;

      if (loopWidth > 0 && durationMs > 0 && dtMs > 0) {
        const autoSpeed = loopWidth / durationMs; // px/ms
        viewport.scrollLeft += autoSpeed * dtMs;
        wrapScrollLeft(viewport, loopWidth);
      }

      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  });
};
