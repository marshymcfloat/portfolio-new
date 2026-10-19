"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { projects } from "./project-data";
import { ProjectNavigation } from "./project-navigation";
import { ProjectGallery } from "./project-gallery";
import { ProjectCardRail } from "./project-card-rail";
import { Icon, type IconName } from "./ui";
import { gsap, ScrollTrigger, useGSAP, motionQuery } from "./lib/motion";
import { bindProjectHover } from "./lib/project-hover";

export function ProjectShowcase() {
  return <><DesktopProjectShowcase /><ProjectCardRail /></>;
}

function DesktopProjectShowcase() {
  const [{ index, revision }, setSelection] = useState({ index: 0, revision: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const direction = useRef(1);
  const requestedIndex = useRef(0);
  const entrance = useRef<gsap.core.Timeline | null>(null);
  const exit = useRef<gsap.core.Tween | null>(null);
  const project = projects[index];

  const selectProject = useCallback((nextIndex: number, nextDirection = 1) => {
    const next = (nextIndex + projects.length) % projects.length;
    if (next === requestedIndex.current) return;
    requestedIndex.current = next;
    direction.current = nextDirection;
    setActiveIndex(next);

    const feature = root.current?.querySelector<HTMLElement>(".project-feature");
    const commit = () => {
      exit.current = null;
      const latest = requestedIndex.current;
      if (feature && !window.matchMedia(motionQuery).matches) gsap.set(feature, { clearProps: "transform,opacity" });
      setSelection((current) => ({ index: latest, revision: current.revision + 1 }));
    };
    if (!feature || !window.matchMedia(motionQuery).matches) {
      exit.current?.kill();
      entrance.current?.kill();
      if (feature) gsap.set(feature, { clearProps: "transform,opacity" });
      commit();
      return;
    }
    // Finish the current exit, then show only the most recent request.
    if (exit.current) return;
    entrance.current?.kill();
    exit.current = gsap.to(feature, {
      opacity: 0, x: -nextDirection * 10, duration: 0.16, ease: "power2.in", overwrite: "auto", onComplete: commit,
    });
  }, []);

  const stepProject = useCallback((step: number) => {
    selectProject(requestedIndex.current + step, step);
  }, [selectProject]);

  useGSAP(() => () => {
    exit.current?.kill();
    entrance.current?.kill();
  }, { scope: root });

  useGSAP(() => {
    const media = gsap.matchMedia();
    if (revision > 0) media.add(motionQuery, () => {
      const reveal = gsap.timeline({ defaults: { ease: "power3.out" } });
      entrance.current = reveal;
      reveal.fromTo(".project-feature", { opacity: 0, x: direction.current * 14 }, {
        opacity: 1, x: 0, duration: 0.42, clearProps: "transform,opacity",
      }, 0);
      reveal.fromTo(".project-screen-slot", { opacity: 0, y: 10 }, {
        opacity: 1, y: 0, duration: 0.44, stagger: 0.06, clearProps: "transform,opacity",
      }, 0.04);
      const showFocusedContent = () => reveal.progress(1);
      const feature = root.current?.querySelector(".project-feature");
      feature?.addEventListener("focusin", showFocusedContent);
      return () => feature?.removeEventListener("focusin", showFocusedContent);
    }, root);
    const hover = root.current ? bindProjectHover(root.current, ".project-links [data-project-hover]") : null;
    return () => { hover?.cleanup(); media.revert(); };
  }, { scope: root, dependencies: [index, revision], revertOnUpdate: true });

  return (
    <div ref={root} className="project-showcase project-showcase--desktop" role="region" aria-roledescription="carousel" aria-label="Selected projects">
      <article id="selected-project" className="project-feature" aria-labelledby="selected-project-name">
        <header className="project-heading" aria-live="polite" aria-atomic="true">
          <div>
            <p className="project-category">{project.category}</p>
            <h2 id="selected-project-name">{project.name}<span>.</span></h2>
          </div>
          <p className="project-summary">{project.description}</p>
        </header>
        <ProjectGallery key={project.id} project={project} onStep={stepProject} />
        <div className="project-meta">
          <div className="project-details">
            <ul className="project-technologies" aria-label={project.detailsLabel}>
              {project.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            {project.credit ? <p className="project-credit">{project.credit}</p> : null}
          </div>
          <div className="project-links">
            {project.repository ? <a className="project-repository" data-project-hover="control" href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source code`}><Icon name="github" />Code</a> : null}
            <a className="project-visit" data-project-hover="link" href={project.url} target="_blank" rel="noreferrer">Visit website<span><Icon name="arrow" /></span></a>
          </div>
        </div>
      </article>
      <ProjectNavigation index={activeIndex} onSelect={selectProject} />
    </div>
  );
}

export function ContactForm() {
  const [draft, setDraft] = useState<string | null>(null);
  const draftLink = useRef<HTMLAnchorElement>(null);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useGSAP(() => {
    const details = detailsRef.current;
    const summary = details?.querySelector("summary");
    const body = details?.querySelector<HTMLElement>(".contact-form-body");
    const indicator = details?.querySelector(".contact-compose-toggle > span");
    if (!details || !summary || !body || !indicator) return;

    const media = gsap.matchMedia();
    media.add(motionQuery, (context) => {
      let expanded = details.open;
      let transition: gsap.core.Tween | undefined;
      gsap.set(indicator, { rotation: expanded ? 45 : 0 });

      const toggle = context.add("toggleForm", (event: MouseEvent) => {
        event.preventDefault();
        const interrupted = transition?.isActive();
        const wasExpanded = interrupted ? expanded : details.open;
        transition?.kill();
        expanded = !wasExpanded;
        details.open = true;
        if (!expanded && body.contains(document.activeElement)) summary.focus();
        body.inert = !expanded;
        // Change layout once; animate only the revealed content.
        if (expanded && !interrupted) gsap.set(body, { opacity: 0, y: 6 });
        transition = gsap.to(body, {
          opacity: expanded ? 1 : 0,
          y: expanded ? 0 : 6,
          duration: 0.22,
          ease: "power2.out",
          onComplete: () => {
            details.open = expanded;
            body.inert = false;
            gsap.set(body, { clearProps: "transform,opacity" });
          },
        });
        gsap.to(indicator, { rotation: expanded ? 45 : 0, duration: 0.25, overwrite: "auto" });
      }) as (event: MouseEvent) => void;

      summary.addEventListener("click", toggle);
      return () => {
        summary.removeEventListener("click", toggle);
        details.open = expanded;
        body.inert = false;
      };
    }, details);
    return () => media.revert();
  }, { scope: detailsRef });

  useEffect(() => {
    if (draft) draftLink.current?.focus();
  }, [draft]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = "Let’s work together — Daniel Canoy";
    const body = `Hi Daniel,\n\n${data.get("message")}\n\nName: ${data.get("name")}\nCompany: ${data.get("company") || "Not specified"}\nEmail: ${data.get("email")}`;
    setDraft(`mailto:canoydaniel06@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  }

  return (
    <details ref={detailsRef} className="portfolio-contact-details">
      <summary>
        <span className="contact-compose-label"><Icon name="message" />Write a message</span>
        <span className="contact-compose-toggle" aria-hidden="true"><span>+</span></span>
      </summary>
      <div className="contact-form-body">
        <form className="contact-form" onSubmit={submit} onChange={() => setDraft(null)}>
          <div className="form-three">
            <label>
              <span>Your name <span className="required-mark" aria-hidden="true">*</span></span>
              <input name="name" placeholder="Your name" required autoComplete="name" maxLength={100} />
            </label>
            <label>
              Company (optional)
              <input name="company" placeholder="Company name" autoComplete="organization" maxLength={100} />
            </label>
            <label>
              <span>Your email <span className="required-mark" aria-hidden="true">*</span></span>
              <input name="email" type="email" placeholder="you@company.com" required autoComplete="email" maxLength={200} />
            </label>
          </div>
          <label>
            <span>Message <span className="required-mark" aria-hidden="true">*</span></span>
            <textarea data-lenis-prevent name="message" placeholder="Tell me about your project or the role you have in mind." required rows={4} maxLength={4000} />
          </label>
          <div className="form-submit">
            <button className="button" type="submit">Prepare email <Icon name="arrow" /></button>
            <span>Review and send in your email app.</span>
          </div>
          {draft ? (
            <div className="contact-result" role="status">
              <p>Your email draft is ready.</p>
              <a ref={draftLink} className="button" href={draft}>Open email draft <Icon name="mail" /></a>
            </div>
          ) : null}
        </form>
      </div>
    </details>
  );
}

const links: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "services", label: "Services", icon: "grid" },
  { id: "works", label: "Projects", icon: "layers" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "contact", label: "Contact", icon: "mail" },
];

export function Navigation() {
  const [active, setActive] = useState("home");
  useGSAP(() => {
    let thresholds: { id: string; top: number }[] = [];
    let previous = "";
    const update = () => {
      let current = "home";
      for (const { id, top } of thresholds) {
        if (window.scrollY > top) current = id;
      }
      if (current === previous) return;
      previous = current;
      setActive(current);
    };
    const measure = () => {
      const offset = window.scrollY - window.innerHeight * 0.45;
      thresholds = links.flatMap(({ id }) => {
        const element = document.getElementById(id);
        return element ? [{ id, top: element.getBoundingClientRect().top + offset }] : [];
      });
      update();
    };
    // Cache geometry on layout refresh, never during scrolling.
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: measure });
  }, []);
  return (
    <nav className="floating-nav" aria-label="Main navigation">
      {links.map((link) => (
        <a key={link.id} href={`#${link.id}`} aria-label={link.label} aria-current={active === link.id ? "location" : undefined}>
          <Icon name={link.icon} /><span>{link.label}</span>
        </a>
      ))}
    </nav>
  );
}

