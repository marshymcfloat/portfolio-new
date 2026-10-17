"use client";

import { useRef, type KeyboardEvent } from "react";
import { projects } from "./project-data";
import { gsap, useGSAP, motionQuery } from "./lib/motion";
import { bindProjectHover } from "./lib/project-hover";

type ProjectNavigationProps = {
  index: number;
  onSelect: (index: number, direction: number) => void;
};

export function ProjectNavigation({ index, onSelect }: ProjectNavigationProps) {
  const root = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const syncIndicator = useRef<(() => void) | null>(null);

  useGSAP(() => {
    if (!root.current) return;
    const hover = bindProjectHover(root.current);
    return () => hover.cleanup();
  }, { scope: root });

  useGSAP(() => {
    const picker = pickerRef.current;
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    if (!picker || !track || !indicator) return;

    const media = gsap.matchMedia();
    media.add({ motion: motionQuery, reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
      const reduced = Boolean(context.conditions?.reduced);
      let measured: { selected: HTMLElement; left: number; width: number; viewport: number; maxScroll: number } | null = null;
      let transition: gsap.core.Timeline | undefined;
      let resizeFrame = 0;
      let dragFrame = 0;
      let dragged = false;
      let drag: { id: number; x: number; y: number; scroll: number; max: number; next: number } | null = null;

      gsap.set(indicator, { x: 0, scaleX: 0, opacity: 1, force3D: true });

      const sync = () => {
        const selected = track.querySelector<HTMLElement>("[aria-pressed='true']");
        if (!selected) return;

        // Keep fractional positions; measure only when selection or layout changes.
        const bounds = selected.getBoundingClientRect();
        const left = bounds.left - track.getBoundingClientRect().left;
        const width = bounds.width;
        const viewport = picker.clientWidth;
        const maxScroll = Math.max(0, picker.scrollWidth - viewport);
        if (measured?.selected === selected && Math.abs(measured.left - left) < 0.1 && Math.abs(measured.width - width) < 0.1 && measured.viewport === viewport && measured.maxScroll === maxScroll) return;

        const scroll = picker.scrollLeft;
        let targetScroll = scroll;
        if (left < scroll + 12) targetScroll = left - 12;
        else if (left + width > scroll + viewport - 12) targetScroll = left + width - viewport + 12;
        targetScroll = gsap.utils.clamp(0, maxScroll, targetScroll);
        const immediate = reduced || !measured;
        measured = { selected, left, width, viewport, maxScroll };

        // Retarget from the current position without resetting an interrupted tween.
        transition?.kill();
        if (immediate) {
          gsap.set(indicator, { x: left, scaleX: width / 100 });
          picker.scrollLeft = targetScroll;
        } else {
          transition = gsap.timeline({ defaults: { duration: 0.5, ease: "power3.out" } });
          transition.to(indicator, { x: left, scaleX: width / 100 }, 0);
          if (Math.abs(targetScroll - scroll) > 0.5) transition.to(picker, { scrollLeft: targetScroll }, 0);
        }
      };
      syncIndicator.current = sync;
      sync();

      const scheduleResize = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(sync);
      };
      const observer = new ResizeObserver(scheduleResize);
      observer.observe(picker);
      observer.observe(track);

      const stopAutoScroll = () => gsap.killTweensOf(picker, "scrollLeft");
      const flushDrag = () => {
        dragFrame = 0;
        if (drag && dragged) picker.scrollLeft = drag.next;
      };
      const onDown = (event: PointerEvent) => {
        if (!event.isPrimary || event.button !== 0) return;
        dragged = false;
        // Touch keeps the browser's native scrolling and momentum.
        if (event.pointerType === "touch") { stopAutoScroll(); return; }
        const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("button[data-project-index]") : null;
        if (button) {
          event.preventDefault();
          button.focus({ preventScroll: true });
        }
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, scroll: picker.scrollLeft, next: picker.scrollLeft, max: picker.scrollWidth - picker.clientWidth };
      };
      const onMove = (event: PointerEvent) => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!dragged) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
          if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
          stopAutoScroll();
          drag.scroll = picker.scrollLeft;
          dragged = true;
          picker.setPointerCapture(event.pointerId);
          picker.classList.add("is-dragging");
        }
        event.preventDefault();
        drag.next = gsap.utils.clamp(0, drag.max, drag.scroll - dx);
        if (!dragFrame) dragFrame = requestAnimationFrame(flushDrag);
      };
      const finishDrag = () => {
        cancelAnimationFrame(dragFrame);
        flushDrag();
        const pointerId = drag?.id;
        drag = null;
        picker.classList.remove("is-dragging");
        if (pointerId !== undefined && picker.hasPointerCapture(pointerId)) picker.releasePointerCapture(pointerId);
      };
      const cancelDrag = () => { finishDrag(); dragged = false; };
      const onLeave = () => { if (!dragged) drag = null; };
      const onClick = (event: MouseEvent) => {
        if (!dragged || event.detail === 0) return;
        event.preventDefault();
        event.stopPropagation();
        dragged = false;
      };

      picker.addEventListener("pointerdown", onDown);
      picker.addEventListener("pointermove", onMove);
      picker.addEventListener("pointerup", finishDrag);
      picker.addEventListener("pointercancel", cancelDrag);
      picker.addEventListener("lostpointercapture", finishDrag);
      picker.addEventListener("pointerleave", onLeave);
      picker.addEventListener("click", onClick, true);
      picker.addEventListener("wheel", stopAutoScroll, { passive: true });
      window.addEventListener("blur", cancelDrag);

      return () => {
        syncIndicator.current = null;
        transition?.kill();
        observer.disconnect();
        cancelAnimationFrame(resizeFrame);
        finishDrag();
        picker.removeEventListener("pointerdown", onDown);
        picker.removeEventListener("pointermove", onMove);
        picker.removeEventListener("pointerup", finishDrag);
        picker.removeEventListener("pointercancel", cancelDrag);
        picker.removeEventListener("lostpointercapture", finishDrag);
        picker.removeEventListener("pointerleave", onLeave);
        picker.removeEventListener("click", onClick, true);
        picker.removeEventListener("wheel", stopAutoScroll);
        window.removeEventListener("blur", cancelDrag);
      };
    }, root);
    return () => media.revert();
  }, { scope: root });

  useGSAP(() => { syncIndicator.current?.(); }, { dependencies: [index], scope: root });

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("button[data-project-index]") : null;
    if (!button || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = Number(button.dataset.projectIndex);
    const next = event.key === "Home" ? 0 : event.key === "End" ? projects.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + projects.length) % projects.length;
    trackRef.current?.querySelector<HTMLButtonElement>(`[data-project-index='${next}']`)?.focus({ preventScroll: true });
    onSelect(next, event.key === "ArrowLeft" || event.key === "Home" ? -1 : 1);
  }

  return (
    <div ref={root} className="project-navigation">
      <div ref={pickerRef} className="project-picker" role="group" aria-label="Choose a project" data-lenis-prevent-horizontal onKeyDown={onKeyDown}>
        <div ref={trackRef} className="project-picker-track">
          {projects.map((item, projectIndex) => (
            <button type="button" key={item.id} data-project-index={projectIndex} data-project-hover="tab" aria-pressed={index === projectIndex} aria-controls="selected-project" aria-label={`Show ${item.name}`} onClick={() => onSelect(projectIndex, projectIndex > index ? 1 : -1)}>
              <span className="project-picker-label" data-hover-surface><span className="project-picker-number" aria-hidden="true">{String(projectIndex + 1).padStart(2, "0")}</span>{item.shortName ?? item.name}</span>
            </button>
          ))}
          <span ref={indicatorRef} className="project-active-indicator" aria-hidden="true" />
        </div>
      </div>
      <span className="project-count" aria-label={`Project ${index + 1} of ${projects.length}`}>{String(index + 1).padStart(2, "0")}<span> / {projects.length}</span></span>
    </div>
  );
}
