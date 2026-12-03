import Image from "next/image";
import { Icon } from "./ui";

export function Services() {
  return (
    <div className="intro-grid portfolio-services" id="services">
      <section className="panel stats-panel">
        <span className="service-hover-highlight" aria-hidden="true" />
        <div className="intro-title">
          <h2>Websites built<br />around your business.</h2>
        </div>
        <p>Design, development, and redesigns that make your business easy to understand.</p>
        <div className="service-visual">
          <div className="service-illustration" aria-hidden="true">
            <Image src="/illustrations/website-responsive.png" alt="" fill sizes="(max-width: 600px) 90vw, (max-width: 1100px) 40vw, 30vw" />
          </div>
          <div className="service-keywords"><span className="service-keyword-slot"><span className="service-keyword">Responsive design</span></span><span className="service-keyword-slot"><span className="service-keyword">Brand-led layouts</span></span></div>
        </div>
      </section>
      <section className="panel stack-intro">
        <span className="service-hover-highlight" aria-hidden="true" />
        <div className="intro-title">
          <h2>Applications that<br />bring your ideas to life.</h2>
        </div>
        <p>Connected interfaces, data, and features — built for your product or your team.</p>
        <div className="service-visual">
          <div className="service-illustration" aria-hidden="true">
            <Image src="/illustrations/application-connections.png" alt="" fill sizes="(max-width: 600px) 90vw, (max-width: 1100px) 50vw, 40vw" />
          </div>
          <div className="service-keywords"><span className="service-keyword-slot"><span className="service-keyword">Full stack development</span></span><span className="service-keyword-slot"><span className="service-keyword">AI integrations</span></span></div>
        </div>
      </section>
    </div>
  );
}

export function ExperienceAndToolkit() {
  return (
    <div className="experience-grid portfolio-background" id="experience">
      <section className="panel experience-panel" aria-labelledby="experience-heading">
        <header className="experience-heading">
          <p className="section-label"><span />Experience</p>
          <h2 id="experience-heading">Teams I’ve <span>worked with.</span></h2>
        </header>
        <ol className="experience-track">
          {[
            {
              company: "Anhelm",
              role: "Web Designer / Developer",
              start: "2026-06",
              startLabel: "Jun 2026",
              end: null,
              endLabel: "Present",
              summary: "Responsive client websites, from design to launch.",
            },
            {
              company: "NettSaga AS",
              role: "Web Designer / Developer",
              start: "2026-02",
              startLabel: "Feb 2026",
              end: "2026-05",
              endLabel: "May 2026",
              summary: "Website redesigns for international businesses.",
            },
            {
              company: "Codeability",
              role: "Full Stack Developer Intern",
              start: "2025-09",
              startLabel: "Sep 2025",
              end: "2025-11",
              endLabel: "Nov 2025",
              summary: "Interfaces, APIs, and database integrations.",
            },
          ].map((job) => (
            <li className={`experience-entry${job.end === null ? " is-current" : ""}`} key={job.company}>
              <article className="experience-entry-body">
                <span className="background-hover-highlight" aria-hidden="true" />
                <div className="experience-entry-content">
                  <div className="experience-entry-top">
                    <div className="experience-company">
                      <h3>{job.company}</h3>
                      {job.end === null && <span className="experience-current">Current</span>}
                    </div>
                    <p className="experience-dates">
                      <time dateTime={job.start}>{job.startLabel}</time>
                      <span> — </span>
                      {job.end ? <time dateTime={job.end}>{job.endLabel}</time> : <span>{job.endLabel}</span>}
                    </p>
                  </div>
                  <p className="experience-role">{job.role}</p>
                  <p className="experience-summary">{job.summary}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <div className="experience-footer">
          <a className="experience-resume" href="/Daniel_Canoy_Resume.pdf" download>
            <span className="background-hover-highlight" aria-hidden="true" />
            <span className="experience-resume-content">Download résumé <span className="experience-resume-icon"><Icon name="download" /></span></span>
          </a>
        </div>
      </section>
      <section className="panel toolkit-panel" id="skills" aria-labelledby="toolkit-heading">
        <h2 id="toolkit-heading"><span>Toolkit</span> for<br />my workflow.</h2>
        <ul className="toolkit-logos" aria-label="Tools I work with">
          {[
            ["claude", "Claude"],
            ["codex", "Codex"],
            ["nextjs", "Next.js"],
            ["swift", "Swift"],
            ["postgres", "Postgres"],
            ["supabase", "Supabase"],
            ["wordpress", "WordPress"],
            ["shopify", "Shopify"],
            ["vue", "Vue.js"],
          ].map(([slug, name]) => (
            <li className="toolkit-logo-item" key={slug}>
              <div className="toolkit-logo-tile">
                <span className="background-hover-highlight" aria-hidden="true" />
                <Image
                  className="toolkit-logo-image"
                  src={`/illustrations/toolkit/${slug}.png`}
                  alt=""
                  width={88}
                  height={88}
                  sizes="88px"
                />
                <span className="toolkit-logo-label">{name}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="toolkit-credential">BS Information Technology<br /><span>Holy Trinity University · 2025</span></p>
      </section>
    </div>
  );
}
