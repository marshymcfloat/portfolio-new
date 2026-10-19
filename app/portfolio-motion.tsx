"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, motionQuery } from "./lib/motion";
import { finishMotionStartup, isMotionStartupPending } from "./lib/motion-startup";

export function PortfolioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const animateEntrance = useRef<boolean | null>(null);

  useGSAP(
    () => {
      // Keep the initial decision through Strict Mode's effect replay.
      animateEntrance.current ??= isMotionStartupPending() && window.matchMedia(motionQuery).matches;
      let entranceStarted = false;
      const media = gsap.matchMedia();
      media.add(
        motionQuery,
        () => {
          if (!animateEntrance.current || entranceStarted) return;
          entranceStarted = true;
          const select = gsap.utils.selector(root);
          const intro = gsap.timeline({
            defaults: {
              duration: 0.95,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          });
          intro
            .from(
              ".sidebar-portrait",
              {
                scale: 1.025,
                opacity: 0,
                duration: 1.2,
                transformOrigin: "50% 20%",
                clearProps: "transform,transformOrigin,opacity",
              },
              0,
            )
            .from(
              ".profile-header > *",
              { y: 6, opacity: 0, stagger: 0.06, duration: 0.65 },
              0.08,
            )
            .from(
              ".profile-role, .profile h2",
              { y: 12, opacity: 0, stagger: 0.08, duration: 0.75 },
              0.16,
            )
            .from(".profile-resume, .profile-cta", { y: 8, opacity: 0, stagger: 0.06, duration: 0.65 }, 0.3)
            .from(".sidebar-social a", { y: 6, opacity: 0, stagger: 0.04, duration: 0.6 }, 0.38)
            .from(".hero-copy h1", { y: 30, opacity: 0, duration: 1.15 }, 0.08)
            .from(
              ".hero-copy > p, .hero-cta",
              { y: 18, opacity: 0, stagger: 0.12 },
              0.25,
            )
            .from(
              ".hero-backdrop",
              { opacity: 0, duration: 1.2, clearProps: "opacity" },
              0,
            )
            .from(".skill-tag-slot", { y: 16, opacity: 0, stagger: 0.08 }, 0.35)
            .from(
              ".floating-nav > a",
              { y: 8, opacity: 0, stagger: 0.035, duration: 0.6 },
              0.25,
            );

          const reveals: { element: HTMLElement; tween: gsap.core.Tween }[] =
            [];
          const revealTargets: { element: HTMLElement; distance: number; stagger: number }[] = [];
          const reveal = (element: HTMLElement, distance = 26, stagger = 0) => {
            revealTargets.push({ element, distance, stagger });
          };

          select(".section-label").forEach((element: HTMLElement) =>
            reveal(element, 10),
          );
          select(
            ".portfolio-services > .panel, .project-showcase, .project-mobile, .experience-panel, .toolkit-panel, .portfolio-contact-details, .footer-bottom",
          ).forEach((element: HTMLElement) => reveal(element));
          select(".contact-headline, .contact-invitation").forEach((element: HTMLElement, index: number) =>
            reveal(element, 18, index * 0.08),
          );

          // Complete layout reads before GSAP writes starting transforms.
          const visibleTargets = revealTargets.filter(({ element }) =>
            element.getClientRects().length > 0 && element.getBoundingClientRect().bottom > 0,
          );
          const mobileArt = root.current?.querySelector<HTMLElement>(".hero-art");
          const revealMobileArt = mobileArt && mobileArt.getClientRects().length > 0 && mobileArt.getBoundingClientRect().bottom > 0;
          visibleTargets.forEach(({ element, distance, stagger }) => {
            const tween = gsap.fromTo(
              element,
              { opacity: 0, y: distance },
              {
                opacity: 1,
                y: 0,
                duration: 0.9,
                delay: stagger,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: element,
                  start: "top 94%",
                  once: true,
                },
              },
            );
            reveals.push({ element, tween });
          });

          if (revealMobileArt) {
            const tween = gsap.fromTo(mobileArt, {
              y: 12, rotation: -6, scale: 0.96, opacity: 0,
            }, {
              y: 0, rotation: 0, scale: 1, opacity: 1,
              duration: 1.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: mobileArt, start: "top 90%", once: true },
            });
            reveals.push({ element: mobileArt, tween });
          }

          const onFocus = (event: FocusEvent) => {
            if (!(event.target instanceof Node)) return;
            for (const { element, tween } of reveals) {
              if (element.contains(event.target)) tween.progress(1);
            }
            if (
              event.target instanceof Element &&
              event.target.closest(".sidebar, .hero, .floating-nav")
            )
              intro.progress(1);
          };
          const node = root.current;
          node?.addEventListener("focusin", onFocus);
          return () => node?.removeEventListener("focusin", onFocus);
        },
        root,
      );

      media.add(
        `(hover: hover) and (pointer: fine) and ${motionQuery}`,
        () => {
          const select = gsap.utils.selector(root);
          const cleanups: (() => void)[] = [];
          const hoverResets: (() => void)[] = [];

          const bindHover = (element: HTMLElement, animate: (active: boolean) => void) => {
            let active = false;
            const update = (next: boolean) => {
              if (next === active) return;
              active = next;
              animate(active);
            };
            const enter = (event: PointerEvent) => { if (event.pointerType !== "touch") update(true); };
            const leave = () => update(element.matches(":focus-visible"));
            const focus = () => update(element.matches(":focus-visible"));
            const blur = () => update(element.matches(":hover"));
            const reset = () => update(false);
            element.addEventListener("pointerenter", enter);
            element.addEventListener("pointerleave", leave);
            element.addEventListener("focus", focus);
            element.addEventListener("blur", blur);
            hoverResets.push(reset);
            cleanups.push(() => {
              element.removeEventListener("pointerenter", enter);
              element.removeEventListener("pointerleave", leave);
              element.removeEventListener("focus", focus);
              element.removeEventListener("blur", blur);
            });
          };

          select(".portfolio-services > .panel").forEach((card: HTMLElement) => {
            const illustration = card.querySelector(".service-illustration");
            const highlight = card.querySelector(".service-hover-highlight");
            if (!illustration || !highlight) return;
            const liftTo = gsap.quickTo(illustration, "y", { duration: 0.55, ease: "power3.out" });
            const scaleTo = gsap.quickTo(illustration, "scale", { duration: 0.55, ease: "power3.out" });
            const highlightTo = gsap.quickTo(highlight, "opacity", { duration: 0.4, ease: "power2.out" });
            bindHover(card, (active) => { liftTo(active ? -6 : 0); scaleTo(active ? 1.025 : 1); highlightTo(active ? 1 : 0); });
          });

          select(".skill-tag-slot, .service-keyword-slot").forEach((slot: HTMLElement) => {
            const pill = slot.querySelector(".skill-tag, .service-keyword");
            if (!pill) return;
            const liftTo = gsap.quickTo(pill, "y", { duration: 0.4, ease: "power3.out" });
            const scaleTo = gsap.quickTo(pill, "scale", { duration: 0.4, ease: "power3.out" });
            bindHover(slot, (active) => { liftTo(active ? -3 : 0); scaleTo(active ? 1.035 : 1); });
          });

          select(".hero-cta").forEach((link: HTMLElement) => {
            const label = link.querySelector(".hero-cta-label");
            const icon = link.querySelector(".icon");
            const underline = link.querySelector(".hero-cta-underline");
            if (!label || !icon || !underline) return;
            const labelTo = gsap.quickTo(label, "x", { duration: 0.4, ease: "power3.out" });
            const iconXTo = gsap.quickTo(icon, "x", { duration: 0.4, ease: "power3.out" });
            const iconYTo = gsap.quickTo(icon, "y", { duration: 0.4, ease: "power3.out" });
            const underlineTo = gsap.quickTo(underline, "scaleX", { duration: 0.4, ease: "power3.out" });
            bindHover(link, (active) => {
              labelTo(active ? 2 : 0);
              iconXTo(active ? 3 : 0);
              iconYTo(active ? -3 : 0);
              underlineTo(active ? 1 : 0);
            });
          });

          select(".experience-entry, .toolkit-logo-item, .experience-resume").forEach((element: HTMLElement) => {
            const highlight = element.querySelector(".background-hover-highlight");
            if (!highlight) return;
            const opacityTo = gsap.quickTo(highlight, "opacity", { duration: 0.35, ease: "power2.out" });

            if (element.classList.contains("toolkit-logo-item")) {
              const tile = element.querySelector(".toolkit-logo-tile");
              const logo = element.querySelector(".toolkit-logo-image");
              if (!tile || !logo) return;
              const liftTo = gsap.quickTo(tile, "y", { duration: 0.45, ease: "power3.out" });
              const scaleTo = gsap.quickTo(logo, "scale", { duration: 0.45, ease: "power3.out" });
              bindHover(element, (active) => { liftTo(active ? -5 : 0); scaleTo(active ? 1.06 : 1); opacityTo(active ? 1 : 0); });
            } else if (element.classList.contains("experience-entry")) {
              const content = element.querySelector(".experience-entry-content");
              if (!content) return;
              const shiftTo = gsap.quickTo(content, "x", { duration: 0.4, ease: "power3.out" });
              bindHover(element, (active) => { shiftTo(active ? 3 : 0); opacityTo(active ? 1 : 0); });
            } else {
              const icon = element.querySelector(".icon");
              const circle = element.querySelector(".experience-resume-icon");
              if (!icon || !circle) return;
              const iconTo = gsap.quickTo(icon, "y", { duration: 0.35, ease: "power3.out" });
              const circleTo = gsap.quickTo(circle, "scale", { duration: 0.4, ease: "power3.out" });
              bindHover(element, (active) => { iconTo(active ? 2 : 0); circleTo(active ? 1.08 : 1); opacityTo(active ? 1 : 0); });
            }
          });

          select(".portrait-sidebar [data-profile-control]").forEach((link: HTMLElement) => {
            const content = link.querySelector(".profile-control-content");
            const highlight = link.querySelector(".profile-control-highlight");
            const icon = link.querySelector(".icon");
            if (!content || !highlight || !icon) return;
            const isCta = link.dataset.profileControl === "cta";
            const isResume = link.dataset.profileControl === "resume";
            const liftTo = gsap.quickTo(content, "y", { duration: 0.42, ease: "power3.out" });
            const highlightTo = gsap.quickTo(highlight, "opacity", { duration: 0.35, ease: "power2.out" });
            const iconXTo = gsap.quickTo(icon, "x", { duration: 0.4, ease: "power3.out" });
            const iconYTo = gsap.quickTo(icon, "y", { duration: 0.4, ease: "power3.out" });
            const circle = link.querySelector(".profile-cta-arrow");
            const scaleTo = gsap.quickTo(circle ?? icon, "scale", { duration: 0.42, ease: "power3.out" });
            const color = isCta ? null : gsap.to(link, {
              color: isResume ? "var(--foreground)" : "var(--accent-soft)",
              paused: true, duration: 0.35, ease: "power2.inOut",
            });
            bindHover(link, (active) => {
              liftTo(active ? (isResume ? 0 : isCta ? -1 : -2) : 0);
              highlightTo(active ? 1 : 0);
              iconXTo(active && isCta ? 1.5 : 0);
              iconYTo(active ? (isResume ? 2 : isCta ? -1.5 : 0) : 0);
              scaleTo(active ? 1.07 : 1);
              if (active) color?.play();
              else color?.reverse();
            });
          });

          select(".portrait-sidebar .wordmark").forEach((link: HTMLElement) => {
            const color = gsap.to(link, { color: "var(--accent-soft)", paused: true, duration: 0.35, ease: "power2.inOut" });
            bindHover(link, (active) => { if (active) color.play(); else color.reverse(); });
          });

          select(".contact-email-action, .portfolio-contact .button").forEach((link: HTMLElement) => {
            const icon = link.querySelector(".icon");
            if (!icon) return;

            const hover = gsap.to(icon, {
              paused: true,
              x: link.classList.contains("contact-email-action") ? 4 : link.classList.contains("button") ? 2 : 0,
              y: link.classList.contains("contact-email-action") ? -4 : link.classList.contains("profile-resume") ? 2 : -2,
              duration: 0.22,
              ease: "power2.out",
            });
            const syncHover = () => {
              if (link.matches(":hover, :focus-visible")) hover.play();
              else hover.reverse();
            };
            const events = ["pointerenter", "pointerleave", "focus", "blur"];
            events.forEach((event) => link.addEventListener(event, syncHover));
            cleanups.push(() => {
              events.forEach((event) => link.removeEventListener(event, syncHover));
            });
          });

          const resetHovers = () => hoverResets.forEach((reset) => reset());
          window.addEventListener("blur", resetHovers);
          return () => {
            window.removeEventListener("blur", resetHovers);
            cleanups.forEach((cleanup) => cleanup());
          };
        },
        root,
      );

      media.add(
        `(min-width: 761px) and (pointer: fine) and ${motionQuery}`,
        () => {
          // Small scroll-linked movement on decorative elements only.
          // Animate the HTML wrapper so the filtered SVG can stay rasterized.
          gsap.to(".hero-backdrop", {
            y: -16,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        },
        root,
      );
      // Every entrance now has its starting styles; reveal them together.
      finishMotionStartup();
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="portfolio-shell" id="home">
      {children}
    </div>
  );
}
