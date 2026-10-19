"use client";

import { gsap, motionQuery } from "./motion";

export function bindProjectHover(root: HTMLElement, selector = "[data-project-hover]") {
  let frozen = false;
  let controls: { freeze: () => void; resume: () => void }[] = [];
  const media = gsap.matchMedia();
  const layoutQuery = root.closest(".project-mobile") ? " and (max-width: 760px)" : root.closest(".project-showcase--desktop") ? " and (min-width: 761px)" : "";

  media.add(`(hover: hover) and (pointer: fine) and ${motionQuery}${layoutQuery}`, () => {
    const cleanups: (() => void)[] = [];
    const releases: ((event?: PointerEvent) => void)[] = [];
    const resets: (() => void)[] = [];

    root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      const kind = element.dataset.projectHover;
      const surface = element.querySelector<HTMLElement>("[data-hover-surface]") ?? element;
      const icon = element.querySelector<SVGElement>(".icon");
      const wash = element.querySelector<HTMLElement>(".project-hover-wash");
      const isScreen = kind === "screen";
      const isTab = kind === "tab";
      const isLink = kind === "link";
      const yTo = gsap.quickTo(surface, "y", { duration: 0.42, ease: "power3.out" });
      const scaleTo = gsap.quickTo(surface, "scale", { duration: 0.42, ease: "power3.out" });
      const iconTo = icon ? gsap.quickTo(icon, isLink ? "x" : "scale", { duration: 0.35, ease: "power3.out" }) : null;
      const iconYTo = icon && isLink ? gsap.quickTo(icon, "y", { duration: 0.35, ease: "power3.out" }) : null;
      const washTo = wash ? gsap.quickTo(wash, "opacity", { duration: 0.3, ease: "power2.out" }) : null;
      const tweens = [yTo, scaleTo, iconTo, iconYTo, washTo].filter((tween) => tween !== null);
      let inside = false;
      let focused = false;
      let pointer: number | null = null;
      let lastState = 0;

      const sync = () => {
        if (frozen) return;
        const state = pointer !== null ? 2 : inside || focused ? 1 : 0;
        if (state === lastState) return;
        lastState = state;
        const pressed = state === 2;
        const active = state !== 0;
        yTo.tween.duration(pressed ? 0.14 : 0.42);
        scaleTo.tween.duration(pressed ? 0.14 : 0.42);
        yTo(pressed ? 0 : active ? (isScreen ? -5 : -2) : 0);
        scaleTo(pressed ? (isScreen ? 0.992 : 0.97) : active ? (isScreen ? 1.012 : isTab || isLink ? 1 : 1.035) : 1);
        iconTo?.(isLink ? (active ? 2 : 0) : active ? 1.12 : 1);
        iconYTo?.(active ? -2 : 0);
        washTo?.(active ? 1 : 0);
      };
      const enter = (event: PointerEvent) => { if (event.pointerType === "touch") return; inside = true; sync(); };
      const leave = () => { inside = false; pointer = null; sync(); };
      const down = (event: PointerEvent) => {
        if (frozen || event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return;
        pointer = event.pointerId;
        sync();
      };
      const release = (event?: PointerEvent) => {
        if (pointer === null || (event && event.pointerId !== pointer)) return;
        pointer = null;
        sync();
      };
      const focus = (event: FocusEvent) => { focused = event.target instanceof Element && event.target.matches(":focus-visible"); sync(); };
      const blur = () => { focused = false; sync(); };
      const reset = () => { inside = false; focused = false; pointer = null; sync(); };

      element.addEventListener("pointerenter", enter);
      element.addEventListener("pointerleave", leave);
      element.addEventListener("pointerdown", down);
      element.addEventListener("focusin", focus);
      element.addEventListener("focusout", blur);
      releases.push(release);
      resets.push(reset);
      controls.push({
        freeze: () => tweens.forEach((tween) => tween.tween.pause()),
        resume: () => {
          inside = element.matches(":hover");
          focused = element.matches(":focus-visible") || Boolean(element.querySelector(":focus-visible"));
          pointer = null;
          lastState = -1;
          sync();
        },
      });
      cleanups.push(() => {
        element.removeEventListener("pointerenter", enter);
        element.removeEventListener("pointerleave", leave);
        element.removeEventListener("pointerdown", down);
        element.removeEventListener("focusin", focus);
        element.removeEventListener("focusout", blur);
      });
    });

    const releaseAll = (event: PointerEvent) => releases.forEach((release) => release(event));
    const resetAll = () => resets.forEach((reset) => reset());
    window.addEventListener("pointerup", releaseAll);
    window.addEventListener("pointercancel", resetAll);
    window.addEventListener("blur", resetAll);
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      window.removeEventListener("pointerup", releaseAll);
      window.removeEventListener("pointercancel", resetAll);
      window.removeEventListener("blur", resetAll);
      controls = [];
    };
  });

  return {
    // Hold the exact source geometry throughout the shared-image zoom.
    freeze: () => { frozen = true; controls.forEach((control) => control.freeze()); },
    resume: () => { frozen = false; controls.forEach((control) => control.resume()); },
    cleanup: () => media.revert(),
  };
}
