import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initHeaderAnimation() {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;

  const isOverlay = header.classList.contains("site-header--overlay");
  const background = header.dataset.headerBg ?? "solid";
  const isTransparent = background === "transparent";
  const setSolid = (isSolid: boolean) =>
    header.classList.toggle("is-solid", isSolid);

  if (!isOverlay && !isTransparent) {
    setSolid(true);
  }

  const compactTween = gsap.to(header, {
    "--header-pad-y": "0.6rem",
    "--header-brand-size": "0.95rem",
    "--header-brand-subsize": "0.6rem",
    "--header-logo-h": "22px",
    duration: 0.5,
    ease: "linear",
    paused: true,
  });

  ScrollTrigger.create({
    trigger: document.body,
    start: "top -24",
    end: "top -24",
    onEnter: () => {
      if (!isTransparent) {
        setSolid(true);
      }
      compactTween.play();
    },
    onLeaveBack: () => {
      compactTween.reverse();
      if (isOverlay || isTransparent) setSolid(false);
    },
  });
}
