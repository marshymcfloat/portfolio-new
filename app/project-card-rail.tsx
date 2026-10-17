"use client";

import { projects } from "./project-data";
import { ProjectGallery } from "./project-gallery";
import { Icon } from "./ui";

export function ProjectCardRail() {
  return (
    <div className="project-mobile">
      <div className="project-card-rail" role="region" aria-label="Project cards. Scroll horizontally to explore." tabIndex={0} data-lenis-prevent-horizontal>
        <ol className="project-card-track">
          {projects.map((project, index) => (
            <li key={project.id} className="project-card-item">
              <article className="project-card" aria-labelledby={`mobile-project-${project.id}`}>
                <header className="project-card-heading">
                  <p className="project-card-category"><span>{project.category}</span><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></p>
                  <h2 id={`mobile-project-${project.id}`}>{project.name}<span>.</span></h2>
                </header>
                <ProjectGallery project={project} variant="card" />
                <p className="project-card-summary">{project.description}</p>
                <div className="project-card-footer">
                  <a className="project-visit" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} website`}>Visit website<span><Icon name="arrow" /></span></a>
                  {project.repository ? <a className="project-repository" href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source code`}><Icon name="github" />Code</a> : null}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
      <p className="project-card-hint"><span>Swipe to explore</span><span>{projects.length} projects</span></p>
    </div>
  );
}
