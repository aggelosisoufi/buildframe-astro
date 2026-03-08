import { gsap } from "gsap";

type MobileMenuElements = {
  toggle: HTMLButtonElement;
  menu: HTMLElement;
  panel: HTMLElement;
  close: HTMLButtonElement | null;
  items: HTMLElement[];
};

const getElements = (): MobileMenuElements | null => {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.querySelector<HTMLElement>("[data-mobile-menu]");
  if (!toggle || !menu) return null;

  const panel = menu.querySelector<HTMLElement>("[data-mobile-menu-panel]");
  if (!panel) return null;

  const close = menu.querySelector<HTMLButtonElement>("[data-mobile-menu-close]");
  const items = Array.from(menu.querySelectorAll<HTMLElement>("[data-mobile-menu-item]"));

  return {
    toggle,
    menu,
    panel,
    close,
    items,
  };
};

export const initMobileMenu = () => {
  const elements = getElements();
  if (!elements) return;

  const { toggle, menu, panel, close, items } = elements;

  if (menu.dataset.mobileMenuReady === "true") return;
  menu.dataset.mobileMenuReady = "true";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const initialOverflow = document.documentElement.style.overflow;

  // Used for styling/animations that should react immediately on open/close click,
  // even when the GSAP timeline keeps the menu "active" until reverse completes.
  const setVisualOpenState = (isOpen: boolean) => {
    menu.classList.toggle("is-open", isOpen);
  };

  const setOpenState = (isOpen: boolean) => {
    menu.classList.toggle("active", isOpen);
    menu.setAttribute("aria-hidden", isOpen ? "false" : "true");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");

    document.documentElement.style.overflow = isOpen ? "hidden" : initialOverflow;
  };

  if (prefersReducedMotion) {
    setOpenState(false);
    setVisualOpenState(false);

    toggle.addEventListener("click", () => {
      setOpenState(true);
      setVisualOpenState(true);
      close?.focus();
    });

    close?.addEventListener("click", () => {
      setVisualOpenState(false);
      setOpenState(false);
      toggle.focus();
    });

    items.forEach((item) => {
      item.addEventListener("click", () => {
        setVisualOpenState(false);
        setOpenState(false);
      });
    });

    window.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!menu.classList.contains("active")) return;
      setVisualOpenState(false);
      setOpenState(false);
      toggle.focus();
    });

    return;
  }

  gsap.set(panel, { clipPath: "inset(0 100% 0 0)" });
  gsap.set(items, { autoAlpha: 0, y: 12 });

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "none" },
  });

  tl.to(panel, { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "none" });
  tl.to(
    items,
    { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.08 },
    ">",
  );

  tl.eventCallback("onStart", () => {
    setOpenState(true);
  });

  tl.eventCallback("onComplete", () => {
    close?.focus();
  });

  tl.eventCallback("onReverseComplete", () => {
    setOpenState(false);
    toggle.focus();
  });

  const openMenu = () => {
    if (menu.classList.contains("active")) return;
    setVisualOpenState(true);
    tl.play(0);
  };

  const closeMenu = () => {
    if (!menu.classList.contains("active")) return;
    setVisualOpenState(false);
    tl.reverse();
  };

  toggle.addEventListener("click", () => {
    if (menu.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  close?.addEventListener("click", closeMenu);

  items.forEach((item) => {
    item.addEventListener("click", () => {
      closeMenu();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMenu();
  });
};
