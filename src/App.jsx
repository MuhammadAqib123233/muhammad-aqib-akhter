import { useEffect, useState } from 'react';
import {
  ACADEMIC_WORK,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  RESEARCH_INTERESTS,
  SKILL_CATEGORIES,
} from './data/portfolioData';
import ProjectVisual from './components/ProjectVisual';
import ProjectDetailModal from './components/ProjectDetailModal';
import FlutterWordPressView from './components/FlutterWordPressView';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('featured');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewMode, setViewMode] = useState(() =>
    window.location.hash === '#flutter-wordpress' ? 'flutter-wp' : 'main'
  );

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      if (hash === '#flutter-wordpress') {
        setViewMode('flutter-wp');
        setSelectedProject(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash.startsWith('#project/')) {
        const id = hash.replace('#project/', '');
        const found = PROJECTS.find((p) => p.id === id);
        if (found) setSelectedProject(found);
      } else {
        setViewMode('main');
      }
    };
    window.addEventListener('hashchange', syncHash);
    syncHash();
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const openProject = (project) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#project/${project.id}`);
  };

  const closeProject = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', viewMode === 'flutter-wp' ? '#flutter-wordpress' : '#projects');
  };

  const openFlutterWpView = () => {
    setViewMode('flutter-wp');
    window.location.hash = '#flutter-wordpress';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToMain = (targetHash = '#hero') => {
    setViewMode('main');
    window.location.hash = targetHash;
  };

  const visibleProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'featured') {
      return showAllProjects || project.featured;
    }
    return project.category === activeFilter;
  });

  return (
    <>
      {/* NAVIGATION */}
      <header className="top-nav" id="top-nav">
        <div className="container nav-inner">
          <a
            href="#hero"
            className="brand"
            onClick={(e) => {
              if (viewMode !== 'main') {
                e.preventDefault();
                backToMain('#hero');
              }
            }}
          >
            <img
              src="/assets/avatar-topbar.jpg"
              alt={PROFILE.name}
              className="brand-avatar"
            />
            <div className="brand-meta">
              <span className="brand-name">{PROFILE.name}</span>
              <span className="brand-role">AI Engineer · ML &amp; Computer Vision</span>
            </div>
          </a>

          <ul className="nav-links">
            <li><a href="#hero" onClick={() => viewMode !== 'main' && backToMain('#hero')}>Home</a></li>
            <li><a href="#projects" onClick={() => viewMode !== 'main' && backToMain('#projects')}>Projects</a></li>
            <li><a href="#research" onClick={() => viewMode !== 'main' && backToMain('#research')}>Research</a></li>
            <li><a href="#experience" onClick={() => viewMode !== 'main' && backToMain('#experience')}>Experience</a></li>
            <li><a href="#skills" onClick={() => viewMode !== 'main' && backToMain('#skills')}>Skills</a></li>
            <li>
              <a
                href="#engineering"
                onClick={(e) => {
                  if (viewMode !== 'main') {
                    e.preventDefault();
                    backToMain('#engineering');
                  }
                }}
              >
                Flutter &amp; WordPress
              </a>
            </li>
            <li><a href="#contact" onClick={() => viewMode !== 'main' && backToMain('#contact')}>Contact</a></li>
          </ul>

          <div className="nav-actions">
            <a href={PROFILE.cvUrl} download className="btn btn-ghost">
              Download CV
            </a>
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={() => viewMode !== 'main' && backToMain('#contact')}
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      {viewMode === 'flutter-wp' ? (
        <FlutterWordPressView
          onBack={() => backToMain('#engineering')}
          onSelectProject={openProject}
        />
      ) : (
        <main>
          {/* 1. HERO / INTRODUCTION */}
          <section className="hero" id="hero">
            <div className="hero-grid-bg" />
            <div className="container hero-inner">
              <div className="hero-left">
                <div className="hero-eyebrow">{PROFILE.name}</div>
                <h1 className="hero-title">
                  AI Engineer | <span>Machine Learning &amp; Computer Vision</span>
                </h1>
                <p className="hero-desc">
                  Computer Science graduate specializing in Deep Learning, Computer Vision,
                  Medical Imaging, Image Processing and Generative AI. Experienced in developing
                  machine learning solutions, AI-powered applications and production-oriented
                  intelligent systems.
                </p>
                <p className="hero-subdesc">
                  Also experienced in software engineering, Flutter mobile development, backend
                  systems and full-stack web development.
                </p>

                <div className="hero-cta-row">
                  <a href="#projects" className="btn btn-primary btn-lg">
                    Explore AI &amp; Research Projects
                  </a>
                  <a href="#research" className="btn btn-ghost btn-lg">
                    Research Interests
                  </a>
                  <a href={PROFILE.cvUrl} download className="btn btn-ghost btn-lg">
                    Download CV
                  </a>
                </div>

                <div className="social-pills">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" className="social-pill">
                    GitHub
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-pill">
                    LinkedIn
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="social-pill">
                    Email
                  </a>
                </div>
              </div>

              <div className="hero-right">
                <div className="portrait-halo" />
                <img
                  src="/assets/hero-portrait.png"
                  alt={PROFILE.name}
                  className="hero-portrait"
                />
              </div>
            </div>
          </section>

          {/* 2. SELECTED PROJECTS */}
          <section className="section" id="projects">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">01 / Portfolio</div>
                  <h2 className="section-title">Selected Projects</h2>
                </div>
                <p className="section-subtitle">
                  Six core AI, Computer Vision, and Machine Learning projects featured below. Filter by domain or expand the full archive; click any card for architecture and evaluation details.
                </p>
              </div>

              <div className="filter-bar">
                {PROJECT_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`filter-pill ${activeFilter === f.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveFilter(f.id);
                      setShowAllProjects(false);
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="projects-grid">
                {visibleProjects.map((project) => (
                  <article
                    className="project-card clickable"
                    key={project.id}
                    onClick={() => openProject(project)}
                  >
                    {(project.visualType || project.imageSrc) && (
                      <div className={`project-visual ${project.imageSrc ? 'has-photo' : ''}`}>
                        {!project.imageSrc && (
                          <>
                            <span className="project-badge">{project.categoryLabel}</span>
                            <span
                              className={`project-metric-pill ${project.ongoing ? 'ongoing' : ''}`}
                            >
                              {project.metric}
                            </span>
                          </>
                        )}
                        {project.imageSrc ? (
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            className="project-photo"
                            loading="lazy"
                          />
                        ) : (
                          <ProjectVisual type={project.visualType} />
                        )}
                      </div>
                    )}
                    <div className="project-body">
                      <div className="project-meta-row">
                        <span className={`place-badge ${project.placeType}`}>
                          {project.place}
                        </span>
                        {(!project.visualType || project.imageSrc) && (
                          <span className={`inline-metric ${project.ongoing ? 'ongoing' : ''}`}>
                            {project.metric}
                          </span>
                        )}
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-desc">{project.description}</p>
                      <div className="tech-tags">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="card-detail-link mono">View Project Details →</div>
                    </div>
                  </article>
                ))}
              </div>

              {activeFilter === 'featured' && (
                <div className="projects-footer-action">
                  <button
                    type="button"
                    className="btn-outline-dark"
                    onClick={() => setShowAllProjects((prev) => !prev)}
                  >
                    {showAllProjects
                      ? 'Show Top 6 Featured Projects'
                      : `Explore Full Project Archive (${PROJECTS.length} Projects)`}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* 3. RESEARCH INTERESTS */}
          <section className="section section-dark" id="research">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">02 / Academic Direction</div>
                  <h2 className="section-title">Research Interests</h2>
                </div>
                <p className="section-subtitle">
                  Research directions I am actively pursuing for Master&apos;s and scholarship study in AI, Computer Vision, and Medical Imaging.
                </p>
              </div>

              <div className="research-grid">
                {RESEARCH_INTERESTS.map((ri) => (
                  <div
                    className={`research-card ${ri.wide ? 'wide' : ''}`}
                    key={ri.code}
                  >
                    <div className="research-code mono">{ri.code}</div>
                    <h3>{ri.title}</h3>
                    <p>{ri.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. RESEARCH & ACADEMIC WORK */}
          <section className="section section-white" id="academic-work">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">03 / Methodologies &amp; Studies</div>
                  <h2 className="section-title">Research &amp; Academic Work</h2>
                </div>
                <p className="section-subtitle">
                  Academic machine learning and computer vision investigations supporting graduate research readiness.
                </p>
              </div>

              <div className="academic-grid">
                {ACADEMIC_WORK.map((item) => (
                  <article
                    className={`academic-card ${item.isPaper ? 'paper-highlight' : ''}`}
                    key={item.title}
                  >
                    <span className={`academic-badge mono ${item.isPaper ? 'prep' : ''}`}>
                      {item.badge}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <ul className="exp-list">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. PROFESSIONAL EXPERIENCE (AI & CV) */}
          <section className="section" id="experience">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">04 / Industry &amp; Research Experience</div>
                  <h2 className="section-title">Professional Experience</h2>
                </div>
                <p className="section-subtitle">
                  Applied AI engineering, enterprise automation, and computer vision model development.
                </p>
              </div>

              <div className="exp-grid">
                <div className="exp-card">
                  <div className="exp-top">
                    <div>
                      <div className="exp-role">AI Engineer / MTO AI</div>
                      <div className="exp-company">Artistic Milliners</div>
                    </div>
                    <span className="exp-date">June 2026 – Present</span>
                  </div>
                  <ul className="exp-list">
                    <li>Developing AI-powered enterprise applications and automating business workflows.</li>
                    <li>Building AI agents within Oracle Fusion Cloud and Oracle AI Agent Studio.</li>
                    <li>Implementing custom RAG-based applications (FastAPI + React) and predictive analytics pipelines.</li>
                  </ul>
                </div>

                <div className="exp-card cyan-border">
                  <div className="exp-top">
                    <div>
                      <div className="exp-role">AI Research Engineer Intern — Computer Vision &amp; AI</div>
                      <div className="exp-company">SwiftVision AI</div>
                    </div>
                    <span className="exp-date">Feb 2026 – Mar 2026</span>
                  </div>
                  <ul className="exp-list">
                    <li>Fine-tuned YOLOv8 on custom CCTV datasets for real-time threat detection.</li>
                    <li>Engineered OpenCV RTSP stream handling, frame extraction, and real-time video processing.</li>
                    <li>Researched, quantized, and optimized Gemma-3B for on-device iOS food calorie estimation.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 6. ADDITIONAL SOFTWARE ENGINEERING EXPERIENCE */}
          <section className="section section-white" id="engineering">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">05 / Supporting Background</div>
                  <h2 className="section-title">Additional Software Engineering Experience</h2>
                </div>
                <button
                  type="button"
                  className="btn-outline-dark"
                  onClick={openFlutterWpView}
                >
                  Open Shareable Flutter &amp; WordPress Page →
                </button>
              </div>

              <div className="secondary-exp-grid">
                <div className="secondary-panel">
                  <h3>
                    Flutter &amp; Mobile Development
                    <span className="secondary-badge">2023 – 2025</span>
                  </h3>
                  <div className="mini-item">
                    <div className="mini-title">VativeApps — Junior Flutter Developer (Mar 2025 – Sep 2025)</div>
                    <div className="mini-desc">Cross-platform Flutter apps (Reelvybe, LOL), MVC architecture, WebSockets, and Agora Video SDK real-time communication.</div>
                  </div>
                  <div className="mini-item">
                    <div className="mini-title">NextxAi — Flutter Developer (Nov 2024 – Mar 2025)</div>
                    <div className="mini-desc">Built Al Mushaf independently using BLoC, MVVM, Repository Pattern, Firebase/backend integration, and Google Play MVP release.</div>
                  </div>
                  <div className="mini-item">
                    <div className="mini-title">SoftThrive — Mobile App Developer (Sep 2023 – Mar 2024)</div>
                    <div className="mini-desc">Doclink cross-platform Flutter app with Agora video consultations, Firebase real-time messaging, and API integration.</div>
                  </div>
                </div>

                <div className="secondary-panel">
                  <h3>
                    Backend &amp; Web Development
                    <span className="secondary-badge">Full-Stack &amp; Freelance</span>
                  </h3>
                  <div className="mini-item">
                    <div className="mini-title">Laravel, PHP &amp; REST APIs</div>
                    <div className="mini-desc">Admin panels, relational databases, Paystack payment gateway (Doclink), and custom PHP API integrations.</div>
                  </div>
                  <div className="mini-item">
                    <div className="mini-title">WordPress Customization &amp; Third-Party APIs</div>
                    <div className="mini-desc">US USPTO Trademark API integration (Trademark Hornet), Houzez &amp; Elementor customization (MB Homes), Contact Form 7 &amp; SEO (Comet Estimating).</div>
                  </div>
                  <div className="mini-item">
                    <div className="mini-title">React &amp; Cross-Platform Web/Mobile</div>
                    <div className="mini-desc">React frontends for AI/RAG applications, WordPress-to-mobile conversion (Spotlight Qa), and Firebase latency optimization (Mon Ami).</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. TECHNICAL SKILLS (NO PERCENTAGE BARS) */}
          <section className="section section-dark" id="skills">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">06 / Technical Capabilities</div>
                  <h2 className="section-title">Technical Skills</h2>
                </div>
                <p className="section-subtitle">
                  Organized across five domains, with AI, Machine Learning, and Computer Vision as my primary specialization.
                </p>
              </div>

              {SKILL_CATEGORIES.filter((c) => c.featured).map((cat) => (
                <div className="skills-featured-card" key={cat.code}>
                  <div className="skill-cat-head">
                    <div className="skill-cat-title">
                      <span className="skill-cat-code">{cat.code}</span>
                      <h3>{cat.title}</h3>
                    </div>
                    <span className="primary-focus-tag">Primary Specialization</span>
                  </div>
                  <div className="skill-tags-wrap">
                    {cat.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="skills-subgrid">
                {SKILL_CATEGORIES.filter((c) => !c.featured).map((cat) => (
                  <div className="skill-cat-card" key={cat.code}>
                    <div className="skill-cat-head">
                      <div className="skill-cat-title">
                        <span className="skill-cat-code">{cat.code}</span>
                        <h3>{cat.title}</h3>
                      </div>
                    </div>
                    <div className="skill-tags-wrap">
                      {cat.skills.map((skill) => (
                        <span className="skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. EDUCATION & CERTIFICATIONS */}
          <section className="section section-white" id="education">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="section-kicker">07 / Academic Background</div>
                  <h2 className="section-title">Education &amp; Certifications</h2>
                </div>
              </div>

              <div className="edu-grid">
                <div className="edu-card">
                  <div className="edu-year">JAN 2021 – FEB 2025</div>
                  <div className="edu-degree">BS Computer Science</div>
                  <div className="edu-school">Sindh Madressatul Islam University (SMIU), Karachi</div>
                </div>
                <div className="edu-card">
                  <div className="edu-year">NOV 2019 – NOV 2022</div>
                  <div className="edu-degree">Diploma in Advanced Software Engineering</div>
                  <div className="edu-school">Aptech Education Pakistan</div>
                </div>
                <div className="edu-card">
                  <div className="edu-year">CERTIFICATION</div>
                  <div className="edu-degree">Mobile App Development, Data Science &amp; Machine Learning Bootcamp</div>
                  <div className="edu-school">Udemy</div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. CONTACT */}
          <section className="section" id="contact">
            <div className="container">
              <div className="cta-banner">
                <div>
                  <h2>Let&apos;s Build Something Intelligent</h2>
                  <p>
                    Open to international Master&apos;s and research scholarship opportunities,
                    remote AI/ML and Data Science roles, computer vision projects, and selected
                    Flutter and WordPress collaborations.
                  </p>
                  <div style={{ marginTop: '20px' }}>
                    <a href={PROFILE.cvUrl} download className="btn btn-primary">
                      Download CV (PDF)
                    </a>
                  </div>
                </div>
                <div className="contact-cards">
                  <a href={`mailto:${PROFILE.email}`} className="contact-chip">
                    <small>Email</small>
                    <span>{PROFILE.email}</span>
                  </a>
                  <a href="tel:+923152831226" className="contact-chip">
                    <small>Phone / WhatsApp</small>
                    <span>{PROFILE.phone}</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-chip"
                  >
                    <small>LinkedIn</small>
                    <span>/in/muhammad-aqib-akhter</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-chip"
                  >
                    <small>GitHub</small>
                    <span>/MuhammadAqib1232</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 {PROFILE.name} — {PROFILE.role}</span>
          <span className="mono">AI · Computer Vision · Data Science</span>
        </div>
      </footer>

      <ProjectDetailModal project={selectedProject} onClose={closeProject} />
    </>
  );
}
