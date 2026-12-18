import { motion } from 'framer-motion';
import { FiX, FiGithub, FiExternalLink, FiCheck, FiDownload } from 'react-icons/fi';
import { BsLightningChargeFill } from 'react-icons/bs';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-container"
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-header-content">
            <span className="modal-category-tag">{project.category}</span>
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-subtitle">{project.subtitle}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <FiX size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3 className="modal-section-title">Overview</h3>
            <p className="modal-text">{project.longDescription}</p>
          </div>

          {(project.images?.length > 0 || project.videos?.length > 0) && (
            <div className="modal-section">
              <h3 className="modal-section-title">Media Gallery</h3>
              <div className="media-gallery">
                {project.videos?.map((video, i) => (
                  <div key={`video-${i}`} className="media-item">
                    <video controls preload="metadata" className="project-video" src={video} />
                  </div>
                ))}
                {project.images?.map((image, i) => (
                  <div key={`image-${i}`} className="media-item">
                    <img
                      src={image}
                      alt={`${project.title} screenshot ${i + 1}`}
                      className="project-image"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.style.display = 'none';
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="modal-section">
            <h3 className="modal-section-title">
              <BsLightningChargeFill className="section-icon" />
              <span>Key Features</span>
            </h3>
            <ul className="feature-list">
              {project.features?.map((feature, i) => (
                <li key={i} className="feature-item">
                  <FiCheck className="feature-check" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.technicalHighlights && (
            <div className="modal-section">
              <h3 className="modal-section-title">Technical Highlights</h3>
              <div className="tech-highlights">
                {project.technicalHighlights.map((highlight, i) => (
                  <div key={i} className="tech-highlight-item studio-card">
                    <span className="highlight-number">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p>{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="modal-section">
            <h3 className="modal-section-title">Tech Stack</h3>
            <div className="modal-stack">
              {project.stack?.map((tech) => (
                <span key={tech} className="modal-stack-tag">{tech}</span>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FiExternalLink size={16} />
                <span>Open Live Site</span>
              </a>
            )}
            {project.apk && (
              <a href={project.apk} download className="btn btn-primary">
                <FiDownload size={16} />
                <span>Download APK</span>
              </a>
            )}
            {project.github && project.github !== '#' && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FiGithub size={16} />
                <span>View Source Code</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
