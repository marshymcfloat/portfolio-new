"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP } from "./lib/motion";

export function SmoothScroll() {
  useGSAP(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
      prevent: (node) =>
        node.tagName === "TEXTAREA" || node.tagName === "SELECT",
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const focusTargets = new Set<HTMLElement>();

    // Keep fragment history, keyboard focus, and modified clicks intact.
    const onAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (
        !link ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self")
      )
        return;
      const url = new URL(link.href);
      if (
        url.origin !== location.origin ||
        url.pathname !== location.pathname ||
        url.search !== location.search ||
        !url.hash
      )
        return;
      let id: string;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (location.hash !== url.hash)
        history.pushState(history.state, "", url.hash);
      const keyboard =
        event.detail === 0 || link.classList.contains("skip-link");
      lenis.scrollTo(target, {
        duration: 1.15,
        lerp: 0,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        onComplete: () => {
          if (!keyboard) return;
          const temporaryTabIndex = !target.hasAttribute("tabindex");
          if (temporaryTabIndex) {
            target.tabIndex = -1;
            focusTargets.add(target);
          }
          target.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener("click", onAnchorClick);

    // Refresh after accordions, form feedback, fonts, or responsive layout changes.
    let refreshTimer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 150);
    });
    observer.observe(document.body);

    return () => {
      clearTimeout(refreshTimer);
      observer.disconnect();
      document.removeEventListener("click", onAnchorClick);
      focusTargets.forEach((target) => target.removeAttribute("tabindex"));
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  });
  return null;
}
