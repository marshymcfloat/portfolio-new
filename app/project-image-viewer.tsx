"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { Project } from "./project-data";
import { fitImageToSource } from "./lib/image-transition";
import { bindProjectHover } from "./lib/project-hover";
import { gsap, useGSAP, motionQuery } from "./lib/motion";
import { Icon } from "./ui";

type ProjectImageViewerProps = {
  project: Project;
  initialIndex: number;
  getSourceImage: (index: number) => HTMLImageElement | null;
  onScreenChange: (index: number) => void;
  onDismiss: () => void;
};

export function ProjectImageViewer({ project, initialIndex, getSourceImage, onScreenChange, onDismiss }: ProjectImageViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLImageElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const screenAnimation = useRef<gsap.core.Tween | null>(null);
  const hiddenSources = useRef(new Map<HTMLImageElement, string>());
  const closing = useRef(false);
  const activeIndex = useRef(initialIndex);
  const previous = useRef(initialIndex);
  const screen = project.screens[index];

  function hideSource(source: HTMLImageElement) {
    if (!hiddenSources.current.has(source)) hiddenSources.current.set(source, source.style.visibility);
    source.style.visibility = "hidden";
  }

  function restoreSources() {
    hiddenSources.current.forEach((visibility, source) => { source.style.visibility = visibility; });
    hiddenSources.current.clear();
  }

  function preparePreview(image: HTMLImageElement, source: HTMLImageElement | null, screenIndex: number) {
    // Carry the already-decoded preview while the original image loads.
    const preview = source?.complete && source.naturalWidth ? source.currentSrc : project.screens[screenIndex].image.blurDataURL;
    if (!image.complete && preview) image.style.backgroundImage = `url("${preview}")`;
  }

  const { contextSafe } = useGSAP(() => {
    const dialog = dialogRef.current;
    const image = heroRef.current;
    if (!dialog || !image) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const page = document.documentElement;
    const oldOverflow = page.style.overflow;
    const oldGutter = page.style.scrollbarGutter;
    const source = getSourceImage(initialIndex);
    const sourceBounds = source?.getBoundingClientRect();
    page.style.scrollbarGutter = "stable";
    page.style.overflow = "hidden";
    dialog.showModal();
    closeButton.current?.focus({ preventScroll: true });
    const imageBounds = image.getBoundingClientRect();
    const origin = sourceBounds ? fitImageToSource(imageBounds, sourceBounds) : null;
    preparePreview(image, source, initialIndex);
    const preference = window.matchMedia(motionQuery);

    if (preference.matches) {
      if (source && origin) hideSource(source);
      const reveal = gsap.timeline({ onComplete: restoreSources });
      animation.current = reveal;
      reveal.fromTo(scrimRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 0);
      reveal.fromTo(surfaceRef.current, { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, 0.1);
      reveal.fromTo(image, origin ?? { opacity: 0, scale: 0.96, x: 0, y: 8 }, {
        x: 0, y: 0, scale: 1, opacity: 1, duration: 0.62, ease: "power3.inOut", clearProps: "transform,opacity",
      }, 0);
      reveal.fromTo(".project-viewer-header, .project-viewer-footer", { opacity: 0, y: 8 }, {
        opacity: 1, y: 0, duration: 0.28, stagger: 0.04, ease: "power3.out", clearProps: "transform,opacity",
      }, 0.28);
    }

    const settle = () => {
      // A breakpoint can hide the originating gallery while its dialog is open.
      if (!getSourceImage(activeIndex.current)?.getClientRects().length) { onDismiss(); return; }
      animation.current?.progress(1);
      screenAnimation.current?.progress(1);
    };
    const onPreferenceChange = () => { if (!preference.matches) settle(); };
    preference.addEventListener("change", onPreferenceChange);
    window.addEventListener("resize", settle, { passive: true });
    return () => {
      preference.removeEventListener("change", onPreferenceChange);
      window.removeEventListener("resize", settle);
      animation.current?.kill();
      screenAnimation.current?.kill();
      restoreSources();
      dialog.close();
      page.style.overflow = oldOverflow;
      page.style.scrollbarGutter = oldGutter;
      const destination = getSourceImage(activeIndex.current)?.closest("button") ?? trigger;
      if (destination?.isConnected) destination.focus({ preventScroll: true });
    };
  }, { scope: dialogRef });

  useGSAP(() => {
    if (!dialogRef.current) return;
    const hover = bindProjectHover(dialogRef.current);
    return () => hover.cleanup();
  }, { scope: dialogRef });

  useGSAP(() => {
    if (previous.current === index) return;
    const direction = index > previous.current ? 1 : -1;
    previous.current = index;
    const image = heroRef.current;
    if (image) preparePreview(image, getSourceImage(index), index);
    if (!window.matchMedia(motionQuery).matches) return;
    screenAnimation.current = gsap.fromTo(imageRef.current, { opacity: 0, x: direction * 12 }, {
      opacity: 1, x: 0, duration: 0.28, ease: "power3.out", clearProps: "transform,opacity",
    });
  }, { scope: dialogRef, dependencies: [index], revertOnUpdate: true });

  const selectScreen = (next: number) => {
    if (closing.current || next === activeIndex.current) return;
    animation.current?.progress(1);
    activeIndex.current = next;
    onScreenChange(next);
    setIndex(next);
  };

  const dismiss = () => contextSafe(() => {
    if (closing.current) return;
    closing.current = true;
    if (!window.matchMedia(motionQuery).matches) { onDismiss(); return; }
    animation.current?.kill();
    screenAnimation.current?.progress(1);
    const image = heroRef.current;
    const source = getSourceImage(activeIndex.current);
    const destination = image && source ? fitImageToSource(image.getBoundingClientRect(), source.getBoundingClientRect(), {
      x: Number(gsap.getProperty(image, "x")),
      y: Number(gsap.getProperty(image, "y")),
      scale: Number(gsap.getProperty(image, "scaleX")),
    }) : null;
    if (source && destination) hideSource(source);
    const exit = gsap.timeline({ onComplete: () => { restoreSources(); onDismiss(); } });
    animation.current = exit;
    exit.to(".project-viewer-header, .project-viewer-footer", { opacity: 0, y: 4, duration: 0.14, ease: "power2.out", overwrite: true }, 0);
    exit.to(surfaceRef.current, { opacity: 0, scale: 0.985, duration: 0.24, ease: "power2.in", overwrite: true }, 0.04);
    exit.to(scrimRef.current, { opacity: 0, duration: 0.38, ease: "power2.inOut", overwrite: true }, 0.1);
    if (image) exit.to(image, { ...(destination ?? { opacity: 0, scale: 0.96 }), duration: 0.48, ease: "power3.inOut", overwrite: true }, 0);
  })();

  return (
    <dialog
      ref={dialogRef}
      className="project-viewer"
      aria-labelledby="project-viewer-title"
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}
      onKeyDown={(event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        selectScreen((activeIndex.current + (event.key === "ArrowRight" ? 1 : -1) + project.screens.length) % project.screens.length);
      }}
    >
      <div ref={scrimRef} className="project-viewer-scrim" aria-hidden="true" />
      <div className="project-viewer-panel">
        <div ref={surfaceRef} className="project-viewer-surface" aria-hidden="true" />
        <header className="project-viewer-header">
          <div><p>{project.name}</p><h3 id="project-viewer-title" aria-live="polite">{screen.label}</h3></div>
          <button ref={closeButton} type="button" className="project-viewer-close" data-project-hover="control" aria-label="Close screenshot viewer" onClick={dismiss}><Icon name="close" /></button>
        </header>
        <div ref={imageRef} className="project-viewer-image">
          <Image ref={heroRef} key={screen.image.src} src={screen.image} alt={screen.alt} quality={90} style={{ "--viewer-image-ratio": screen.image.width / screen.image.height } as CSSProperties} loading="eager" decoding="async" draggable={false} onLoad={(event) => { event.currentTarget.style.backgroundImage = "none"; }} />
        </div>
        <footer className="project-viewer-footer">
          <div className="project-viewer-selector" role="group" aria-label="Choose screenshot">
            {project.screens.map((item, screenIndex) => (
              <button key={item.label} type="button" data-project-hover="control" aria-pressed={index === screenIndex} onClick={() => selectScreen(screenIndex)}><span aria-hidden="true">0{screenIndex + 1}</span>{item.label}</button>
            ))}
          </div>
          <a data-project-hover="link" href={screen.image.src} target="_blank" rel="noreferrer">Open original<Icon name="arrow" /></a>
        </footer>
      </div>
    </dialog>
  );
}
