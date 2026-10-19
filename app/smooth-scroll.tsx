"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP, motionQuery } from "./lib/motion";

export function SmoothScroll() {
  useGSAP(() => {
    let lenis: Lenis | undefined;
    const media = gsap.matchMedia();
    media.add(`(min-width: 761px) and (hover: hover) and (pointer: fine) and ${motionQuery}`, () => {
      const smooth = new Lenis({
        autoRaf: false,
        autoResize: false,
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
        prevent: (node) =>
          node.tagName === "TEXTAREA" || node.tagName === "SELECT",
      });
      lenis = smooth;
      let ticking = false;
      let disposed = false;
      let clock = 1;
      let lastTime = 0;
      smooth.raf(clock);
      const sleep = () => { ticking = false; gsap.ticker.remove(tick); };
      const tick = () => {
        const now = performance.now();
        clock += Math.min(now - lastTime, 64);
        lastTime = now;
        smooth.raf(clock);
        if (smooth.isScrolling !== "smooth") sleep();
      };
      const wake = () => {
        if (ticking || disposed || document.hidden) return;
        lastTime = performance.now();
        ticking = true;
        gsap.ticker.add(tick);
      };
      // Lenis dispatches virtual-scroll before starting its tween.
      const onVirtualScroll = () => queueMicrotask(wake);
      const onVisibilityChange = () => {
        if (document.hidden) sleep();
        else if (smooth.isScrolling === "smooth") wake();
      };
      smooth.on("scroll", ScrollTrigger.update);
      smooth.on("virtual-scroll", onVirtualScroll);
      document.addEventListener("visibilitychange", onVisibilityChange);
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
        smooth.scrollTo(target, {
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
        wake();
      };
      document.addEventListener("click", onAnchorClick);

      return () => {
        disposed = true;
        sleep();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        document.removeEventListener("click", onAnchorClick);
        focusTargets.forEach((target) => target.removeAttribute("tabindex"));
        smooth.off("scroll", ScrollTrigger.update);
        smooth.off("virtual-scroll", onVirtualScroll);
        smooth.destroy();
        lenis = undefined;
      };
    });

    // Refresh after accordions, form feedback, fonts, or responsive layout changes.
    let refreshTimer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        lenis?.resize();
        ScrollTrigger.refresh();
      }, 150);
    });
    observer.observe(document.body);
    observer.observe(document.documentElement);

    return () => {
      clearTimeout(refreshTimer);
      observer.disconnect();
      media.revert();
    };
  });
  return null;
}
