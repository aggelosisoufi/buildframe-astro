import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initServicesOverviewMotion() {
  const sections = document.querySelectorAll<HTMLElement>("[data-services-overview]");
  if (!sections.length) {
    return;
  }

  sections.forEach((section) => {
    const cards = Array.from(
      section.querySelectorAll<HTMLElement>("[data-services-overview-card]"),
    );

    if (!cards.length) {
      return;
    }

    const resetCards = () => {
      gsap.set(cards, {
        autoAlpha: 0,
        y: 24,
      });
    };

    resetCards();

    let tween: gsap.core.Tween | null = null;

    const playCards = () => {
      tween?.kill();
      tween = gsap.to(cards, {
        autoAlpha: 1,
        y: 0,
        duration: 0.62,
        ease: "power2.out",
        stagger: 0.1,
        overwrite: "auto",
      });
    };

    ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "bottom top",
      onEnter: playCards,
      onEnterBack: playCards,
      onLeave: resetCards,
      onLeaveBack: resetCards,
    });
  });
}
