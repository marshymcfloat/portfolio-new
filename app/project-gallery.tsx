"use client";

import { useCallback, useId, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { Project } from "./project-data";
import { ProjectImageViewer } from "./project-image-viewer";
import { useProjectSwipe } from "./lib/use-project-swipe";
import { bindProjectHover } from "./lib/project-hover";
import { gsap, useGSAP, motionQuery } from "./lib/motion";
import { Icon } from "./ui";

export function ProjectGallery({ project, onStep, variant = "showcase" }: { project: Project; onStep?: (direction: number) => void; variant?: "showcase" | "card" }) {
  const galleryId = useId();
  const [selected, setSelected] = useState(0);
  const [enlarged, setEnlarged] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef(0);
  const hover = useRef<ReturnType<typeof bindProjectHover> | null>(null);
  const dismissViewer = useCallback(() => { setEnlarged(null); hover.current?.resume(); }, []);
  const getSourceImage = useCallback((screenIndex: number) => stage.current?.querySelector<HTMLImageElement>(`[data-screen-index='${screenIndex}'] img`) ?? null, []);
  useProjectSwipe(stage, onStep);

  useGSAP(() => {
    if (!root.current) return;
    hover.current = bindProjectHover(root.current, ".project-screen-slot, .project-screen-selector [data-project-hover]");
    return () => { hover.current?.cleanup(); hover.current = null; };
  }, { scope: root });

  useGSAP(() => {
    if (previous.current === selected) return;
    const direction = selected > previous.current ? 1 : -1;
    previous.current = selected;
    if (enlarged !== null) return;
    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      gsap.fromTo(`[data-screen-index='${selected}']`, { opacity: 0, x: direction * 12 }, {
        opacity: 1, x: 0, duration: 0.32, ease: "power3.out", clearProps: "transform,opacity",
      });
    }, root);
    return () => media.revert();
  }, { scope: root, dependencies: [selected, enlarged], revertOnUpdate: true });

  const { presentation } = project;
  const style = {
    "--project-tint": presentation.colors[0],
    "--project-base": presentation.colors[1],
    "--project-columns": presentation.columns.map((weight) => `minmax(0, ${weight}fr)`).join(" "),
  } as CSSProperties;

  return (
    <div ref={root} className={`project-gallery${variant === "card" ? " project-gallery--card" : ""}`}>
      <div ref={stage} className={`project-stage project-stage--${presentation.layout}`} style={style} aria-label={`${project.name} screenshots.${onStep ? " Swipe left or right to change projects." : " Open the preview to view both screenshots."}`}>
        {project.screens.map((screen, screenIndex) => (
          <div
            key={screen.image.src}
            className={`project-screen-slot project-screen-${screenIndex === 0 ? "primary" : "secondary"}`}
            style={{ "--screen-ratio": screen.image.width / screen.image.height } as CSSProperties}
            data-screen-index={screenIndex}
            data-active={selected === screenIndex}
            data-project-hover="screen"
          >
            <button
              type="button"
              id={`${galleryId}-screen-${screenIndex}`}
              className="project-screen"
              data-hover-surface
              aria-label={`Enlarge ${project.name}: ${screen.label}`}
              aria-haspopup="dialog"
              onClick={() => { hover.current?.freeze(); setSelected(screenIndex); setEnlarged(screenIndex); }}
            >
              <span className="project-screen-bar">
                <span className="project-window-dots" aria-hidden="true"><i /><i /><i /></span>
                <span>{screen.label}</span>
                <Icon name="expand" />
              </span>
              <Image
                src={screen.image}
                alt={screen.alt}
                sizes={variant === "card" ? "(max-width: 480px) 75vw, 340px" : screenIndex === 0 ? "(max-width: 600px) 85vw, (max-width: 1100px) 55vw, 40vw" : "(max-width: 600px) 85vw, (max-width: 1100px) 45vw, 30vw"}
                placeholder="blur"
                quality={85}
                decoding="async"
                draggable={false}
              />
              <span className="project-hover-wash" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
      {variant !== "card" ? <div className="project-screen-selector" role="group" aria-label={`${project.name} screenshots`}>
        {project.screens.map((screen, screenIndex) => (
          <button key={screen.label} type="button" data-project-hover="control" aria-pressed={selected === screenIndex} aria-controls={`${galleryId}-screen-${screenIndex}`} onClick={() => setSelected(screenIndex)}>
            <span aria-hidden="true">0{screenIndex + 1}</span>{screen.label}
          </button>
        ))}
      </div> : null}
      {enlarged !== null ? <ProjectImageViewer project={project} initialIndex={enlarged} getSourceImage={getSourceImage} onScreenChange={setSelected} onDismiss={dismissViewer} /> : null}
    </div>
  );
}
