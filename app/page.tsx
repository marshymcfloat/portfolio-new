import { HeroIllustration, MobileHeroIllustration } from "./hero-illustration";
import Image from "next/image";
import { Icon } from "./ui";
import { PortfolioMotion } from "./portfolio-motion";
import { ContactForm, Navigation, ProjectShowcase } from "./portfolio-interactions";
import { Services, ExperienceAndToolkit } from "./portfolio-sections";

const email = "mailto:canoydaniel06@gmail.com";
const github = "https://github.com/marshymcfloat";

export default function Home() {
  return (
    <PortfolioMotion>
      <a className="skip-link" href="#main">Skip to content</a>
      <aside className="sidebar portrait-sidebar" aria-label="About Daniel Canoy">
        <Image
          className="sidebar-portrait"
          src="/images/daniel-studio-higgsfield-v4.jpg"
          alt="Studio portrait of Daniel Canoy wearing glasses, standing against a plum backdrop."
          fill
          sizes="(max-width: 1100px) calc(100vw - 32px), (min-width: 1921px) 486px, 27vw"
          preload
          quality={85}
        />
        <div className="sidebar-portrait-shade" aria-hidden="true" />
        <div className="profile-header">
          <a className="wordmark" href="#home" aria-label="Daniel Canoy home">DC<span>.</span></a>
          <p className="profile-location">
            Puerto Princesa
            <span>Philippines</span>
          </p>
        </div>
        <div className="profile-overlay">
          <div className="profile">
            <div className="profile-heading">
              <div className="profile-identity">
                <p className="profile-role">Full Stack Developer</p>
                <h2><span>Daniel</span>{" "}<span>Canoy<span className="profile-name-dot">.</span></span></h2>
              </div>
              <a className="profile-resume" data-profile-control="resume" href="/Daniel_Canoy_Resume.pdf" download aria-label="Download Daniel Canoy’s résumé">
                <span className="profile-control-highlight" aria-hidden="true" />
                <span className="profile-control-content"><Icon name="download" /><span>Résumé</span></span>
              </a>
            </div>
            <div className="profile-actions">
              <a className="button profile-cta" data-profile-control="cta" href="#contact">
                <span className="profile-control-highlight" aria-hidden="true" />
                <span className="profile-control-content">Work with me <span className="profile-cta-arrow"><Icon name="arrow" /></span></span>
              </a>
              <div className="sidebar-social">
                <div className="social-links">
                  <a href={github} data-profile-control="social" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><span className="profile-control-highlight" aria-hidden="true" /><span className="profile-control-content"><Icon name="github" /></span></a>
                  <a href={email} data-profile-control="social" aria-label="Email Daniel" title="Email Daniel"><span className="profile-control-highlight" aria-hidden="true" /><span className="profile-control-content"><Icon name="mail" /></span></a>
                  <a href="tel:+639385540016" data-profile-control="social" aria-label="Call Daniel" title="Call Daniel"><span className="profile-control-highlight" aria-hidden="true" /><span className="profile-control-content"><Icon name="phone" /></span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
      <main id="main" className="main-content">
        <section className="panel hero" aria-labelledby="hero-heading">
          <div className="hero-backdrop" aria-hidden="true"><HeroIllustration /></div>
          <div className="hero-art" aria-hidden="true"><MobileHeroIllustration /></div>
          <div className="hero-copy">
            <h1 id="hero-heading">Code That Solves Real <span>Problems.</span></h1>
            <p>Websites and applications for businesses and growing teams.</p>
            <div className="hero-footer">
              <div className="hero-skills" aria-label="Core technologies">
                <span className="skill-tag-slot"><span className="skill-tag tag-role">Next.js</span></span>
                <span className="skill-tag-slot"><span className="skill-tag tag-developer">React</span></span>
                <span className="skill-tag-slot"><span className="skill-tag tag-next">TypeScript</span></span>
                <span className="skill-tag-slot"><span className="skill-tag tag-stack">PostgreSQL</span></span>
              </div>
              <div className="hero-links">
                <a className="hero-cta" href="#works"><span className="hero-cta-label">View projects<span className="hero-cta-underline" aria-hidden="true" /></span><Icon name="arrow" /></a>
              </div>
            </div>
          </div>
        </section>
        <Services />
        <section id="works" className="panel works-panel portfolio-works" aria-label="Selected work">
          <p className="section-label"><span />Selected work</p>
          <ProjectShowcase />
        </section>
        <ExperienceAndToolkit />
        <section id="contact" className="panel contact-panel portfolio-contact" aria-labelledby="contact-heading">
          <p className="section-label"><span />Work together</p>
          <div className="portfolio-contact-intro">
            <div className="contact-headline">
              <h2 id="contact-heading">Let’s build<br /><span>what’s next.</span></h2>
              <p>A website, a product, or the next developer on your team.</p>
            </div>
            <div className="contact-invitation">
              <a className="contact-email-action" href={email}>
                <span className="contact-email-copy">
                  <span className="contact-email-label">Start a conversation</span>
                  <span className="contact-email">canoydaniel06<wbr />@gmail.com</span>
                </span>
                <span className="contact-arrow" aria-hidden="true"><Icon name="arrow" /></span>
              </a>
            </div>
          </div>
          <ContactForm />
        </section>
        <footer className="portfolio-footer">
          <div className="footer-bottom">
            <p>© 2026 Daniel Canoy</p>
            <a href="#home">Back to top <Icon name="arrow" /></a>
          </div>
        </footer>
      </main>
      <Navigation />
    </PortfolioMotion>
  );
}

