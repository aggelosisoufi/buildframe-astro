import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initAboutMotion() {
  const heroPanel = document.querySelector<HTMLElement>("[data-about-hero-panel]");
  const header = document.querySelector<HTMLElement>("[data-header]");

  const setHeroPanelOffset = () => {
    if (!heroPanel || !header) return;

    const headerHeight = Math.ceil(header.getBoundingClientRect().height);
    heroPanel.style.setProperty("--about-header-offset", `${headerHeight}px`);
  };

  setHeroPanelOffset();
  requestAnimationFrame(setHeroPanelOffset);
  window.addEventListener("load", setHeroPanelOffset, { once: true });
  window.addEventListener("resize", setHeroPanelOffset);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const heroCopy = document.querySelectorAll<HTMLElement>("[data-about-hero-copy]");
  if (heroPanel) {
    heroPanel.style.willChange = "transform";

    const tl = gsap.timeline();

    tl.to(heroPanel, {
      x: 0,
      duration: 1.4,
      ease: "power3.out",
      force3D: true,
      onComplete: () => {
        heroPanel.style.willChange = "auto";
      },
    }).from(
      heroCopy,
      {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.12,
      },
      ">-0.6",
    );
  }
  

  const swipeSection = document.querySelector<HTMLElement>("[data-about-swipe]");
  if (swipeSection) {
    const mask = swipeSection.querySelector<HTMLElement>("[data-about-swipe-mask]");
    const swipeText = swipeSection.querySelectorAll<HTMLElement>("[data-about-swipe-text]");

    if (mask || swipeText.length) {
      const swipeTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: swipeSection,
          start: "top 70%",
          once: true,
        },
      });

      if (mask) {
        swipeTimeline.to(mask, {
          xPercent: 100,
          duration: 1.1,
          ease: "power2.out",
        });
      }

      if (swipeText.length) {
        swipeTimeline.from(
          swipeText,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.08,
          },
          mask ? "-=0.4" : 0,
        );
      }
    }
  }

  const founderSection = document.querySelector<HTMLElement>("[data-about-founder]");
  if (founderSection) {
    const cover = founderSection.querySelector<HTMLElement>("[data-about-founder-cover]");

    if (cover) {
      gsap.fromTo(
        cover,
        { scaleX: 1 },
        {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: founderSection,
            start: "top 70%",
            toggleActions: "play none none reset",
          },
        },
      );
    }
  }

  const actionPanel = document.querySelector<HTMLElement>("[data-about-action-panel]");
  if (actionPanel) {
    gsap.from(actionPanel, {
      x: 80,
      opacity: 0,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: actionPanel,
        start: "top 75%",
      },
    });
  }
}
