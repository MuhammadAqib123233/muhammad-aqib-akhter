import { PROJECTS, PROFILE } from '../data/portfolioData';

export default function FlutterWordPressView({ onBack, onSelectProject }) {
  const mobileProjects = PROJECTS.filter((p) => p.category === 'flutter');
  const webProjects = PROJECTS.filter((p) => p.category === 'web');

  return (
    <div className="fw-page">
      <section className="hero fw-hero">
        <div className="hero-grid-bg" />
        <div className="container fw-hero-inner">
          <button type="button" className="back-pill" onClick={onBack}>
            ← Back to Full AI &amp; Research Portfolio
          </button>
          <h1 className="hero-title" style={{ fontSize: '2.5rem' }}>
            Flutter Mobile &amp; <span>WordPress Engineering</span>
          </h1>
          <p className="hero-desc">
            Dedicated client &amp; recruiter showcase for cross-platform Flutter applications,
            real-time video/chat integrations (Agora, ZegoCloud, WebSockets, Firebase), Laravel backends,
            and custom WordPress solutions.
          </p>
          <div className="hero-cta-row">
            <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-lg">
              Discuss a Project
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost btn-lg">
              LinkedIn Profile
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-kicker">Mobile Engineering</div>
              <h2 className="section-title">Flutter &amp; Real-Time Applications</h2>
            </div>
          </div>
          <div className="projects-grid">
            {mobileProjects.map((project) => (
              <article
                className="project-card clickable"
                key={project.id}
                onClick={() => onSelectProject(project)}
              >
                {project.imageSrc && (
                  <div className="project-visual has-photo">
                    <img src={project.imageSrc} alt={project.title} className="project-photo" />
                  </div>
                )}
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className={`place-badge ${project.placeType}`}>{project.place}</span>
                    <span className="inline-metric">{project.metric}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="tech-tags">
                    {project.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-kicker">Web &amp; CMS Engineering</div>
              <h2 className="section-title">WordPress, PHP &amp; Full-Stack Web</h2>
            </div>
          </div>
          <div className="projects-grid">
            {webProjects.map((project) => (
              <article
                className="project-card clickable"
                key={project.id}
                onClick={() => onSelectProject(project)}
              >
                {project.imageSrc && (
                  <div className="project-visual has-photo">
                    <img src={project.imageSrc} alt={project.title} className="project-photo" />
                  </div>
                )}
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className={`place-badge ${project.placeType}`}>{project.place}</span>
                    <span className="inline-metric">{project.metric}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="tech-tags">
                    {project.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
