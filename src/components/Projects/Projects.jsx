import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi';
import projects from '../../data/projects';
import ProjectModal from '../ProjectModal/ProjectModal';
import './Projects.css';

const filters = ['All', '3D & Creative Web', 'AI/ML', 'Full Stack'];

function ProjectCard({ project, index, isVisible, onSelect, featured }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const previewImg = project.images?.[0];

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      className={`project-card studio-card ${featured ? 'featured-card' : 'regular-card'}`}
      initial={{ opacity: 0, y: 28 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="project-preview-wrap">
        {previewImg ? (
          <img
            src={previewImg}
            alt={`${project.title} preview`}
            className="project-preview-img"
            loading="lazy"
          />
        ) : (
          <div className="project-preview-fallback">
            <span className="mono-label">{project.category}</span>
            <span className="fallback-title">{project.title}</span>
          </div>
        )}
        <div className="project-preview-overlay">
          <span className="mono-label preview-index">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="project-badge">{project.category}</span>
        </div>
      </div>

      <div className="project-card-content">
        <div className="project-title-row">
          <div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>
        </div>

        <p className="project-desc">{project.description}</p>

        <div className="project-stack">
          {project.stack.slice(0, featured ? 6 : 4).map((tech) => (
            <span key={tech} className="stack-tag">{tech}</span>
          ))}
          {project.stack.length > (featured ? 6 : 4) && (
            <span className="stack-tag stack-more">
              +{project.stack.length - (featured ? 6 : 4)}
            </span>
          )}
        </div>

        <div className="project-card-footer">
          <button
            type="button"
            className="project-link case-study-link"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
          >
            <span>Case Study</span>
            <FiArrowRight size={14} />
          </button>

          <div className="project-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-btn"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Live Demo</span>
                <FiExternalLink size={13} />
              </a>
            )}
            {project.github && project.github !== '#' && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub repository`}
              >
                <FiGithub size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [ref, isVisible] = useScrollReveal(0.08);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const featured = filtered.filter((p) => p.featured);
  const regular = filtered.filter((p) => !p.featured);

  return (
    <section className="section section-surface projects" id="projects">
      <div className="container" ref={ref}>
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">03 // Selected Works</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span> &amp; Case Studies
          </h2>
          <p className="section-subtitle">
            Interactive 3D web experiences, AI/ML platforms, and production full-stack applications.
          </p>
        </motion.div>

        <div className="project-filters">
          {filters.map((f) => (
            <button
              type="button"
              key={f}
              className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {featured.length > 0 && (
              <div className="featured-projects">
                {featured.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    isVisible={isVisible}
                    onSelect={setSelectedProject}
                    featured
                  />
                ))}
              </div>
            )}

            {regular.length > 0 && (
              <div className="regular-projects">
                {regular.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={featured.length + i}
                    isVisible={isVisible}
                    onSelect={setSelectedProject}
                    featured={false}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
