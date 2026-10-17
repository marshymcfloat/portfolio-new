"use client";

import { useEffect, type RefObject } from "react";

export function useProjectSwipe(ref: RefObject<HTMLDivElement | null>, onStep?: (direction: number) => void) {
  useEffect(() => {
    const stage = ref.current;
    if (!stage || !onStep) return;
    let gesture: { id: number; x: number; y: number; started: number; threshold: number; horizontal: boolean } | null = null;
    let suppressClick = false;

    const onDown = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      suppressClick = false;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, started: event.timeStamp, threshold: Math.min(90, stage.clientWidth * 0.15), horizontal: false };
    };
    const onMove = (event: PointerEvent) => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.horizontal) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.25) { gesture = null; return; }
        gesture.horizontal = true;
        suppressClick = true;
        stage.setPointerCapture(event.pointerId);
        stage.classList.add("is-swiping");
      }
      event.preventDefault();
    };
    const reset = () => {
      const pointerId = gesture?.id;
      gesture = null;
      stage.classList.remove("is-swiping");
      if (pointerId !== undefined && stage.hasPointerCapture(pointerId)) stage.releasePointerCapture(pointerId);
    };
    const onUp = (event: PointerEvent) => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const dx = event.clientX - gesture.x;
      const speed = Math.abs(dx) / Math.max(1, event.timeStamp - gesture.started);
      const changeProject = gesture.horizontal && (Math.abs(dx) >= gesture.threshold || (Math.abs(dx) >= 30 && speed > 0.5));
      reset();
      if (changeProject) onStep(dx < 0 ? 1 : -1);
    };
    const onClick = (event: MouseEvent) => {
      if (!suppressClick || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    };
    const onLeave = () => { if (!gesture?.horizontal) reset(); };
    const preventDrag = (event: DragEvent) => event.preventDefault();

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", reset);
    stage.addEventListener("lostpointercapture", reset);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("click", onClick, true);
    stage.addEventListener("dragstart", preventDrag);
    window.addEventListener("blur", reset);

    return () => {
      reset();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", reset);
      stage.removeEventListener("lostpointercapture", reset);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("click", onClick, true);
      stage.removeEventListener("dragstart", preventDrag);
      window.removeEventListener("blur", reset);
    };
  }, [ref, onStep]);
}
