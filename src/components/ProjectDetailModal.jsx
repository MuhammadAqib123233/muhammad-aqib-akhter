import ProjectVisual from './ProjectVisual';

export default function ProjectDetailModal({ project, onClose }) {
  if (!project) return null;
  const d = project.details || {};

  const rows = [
    ['Project Overview', d.overview],
    ['Problem Statement', d.problemStatement],
    ['Dataset', d.dataset],
    ['Methodology', d.methodology],
    ['Model Architecture', d.architecture],
    ['Implementation', d.implementation],
    ['Results & Evaluation', d.evaluation],
  ].filter(([, val]) => Boolean(val));

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-badges">
              <span className={`place-badge ${project.placeType}`}>{project.place}</span>
              <span className="modal-cat mono">{project.categoryLabel}</span>
              <span className={`inline-metric ${project.ongoing ? 'ongoing' : ''}`}>
                {project.metric}
              </span>
            </div>
            <h2>{project.title}</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {(project.imageSrc || project.visualType) && (
          <div className="modal-visual">
            {project.imageSrc ? (
              <img src={project.imageSrc} alt={project.title} className="project-photo" />
            ) : (
              <ProjectVisual type={project.visualType} />
            )}
          </div>
        )}

        <div className="modal-body">
          {rows.map(([label, text]) => (
            <div className="modal-section" key={label}>
              <h4>{label}</h4>
              <p>{text}</p>
            </div>
          ))}

          <div className="modal-section">
            <h4>Technologies</h4>
            <div className="tech-tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            {d.githubUrl && (
              <a
                href={d.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                View GitHub Profile →
              </a>
            )}
            <button type="button" className="btn-outline-dark" onClick={onClose}>
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
