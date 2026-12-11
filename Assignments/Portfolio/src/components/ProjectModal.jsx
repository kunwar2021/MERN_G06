import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, GitBranch, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            className="modal-panel"
            style={{ maxWidth: '720px' }}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                padding: '18px 22px',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div className="section-kicker">{project.categoryLabel}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px',
                    fontWeight: 700,
                    marginTop: '2px',
                  }}
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                className="icon-pill-btn"
                aria-label="Close project details"
                onClick={onClose}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {project.isLogo ? (
                <div className="rido-logo-stage" style={{ maxHeight: '220px', width: '100%' }}>
                  <img src={project.image} alt={project.title} className="rido-logo-img" />
                </div>
              ) : (
                <div className="browser-frame">
                  <div className="rido-preview-box" style={{ maxHeight: '250px' }}>
                    <img src={project.image} alt={project.title} />
                  </div>
                </div>
              )}

              <div>
                <div className="section-kicker" style={{ marginBottom: '10px' }}>
                  What I Built
                </div>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    paddingLeft: '18px',
                    color: 'var(--text-secondary)',
                    fontSize: '14px',
                  }}
                >
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="tech-tag-row">
                {project.tech.map((t) => (
                  <span className="tech-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', paddingTop: '6px' }}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary"
                  >
                    <span>Open Live App</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-secondary"
                >
                  <GitBranch size={15} />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
