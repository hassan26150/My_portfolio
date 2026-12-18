import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FiCalendar, FiMapPin, FiBriefcase } from 'react-icons/fi';
import { experience } from '../../data/experience';
import './Experience.css';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal(0.12);

  return (
    <section className="section section-surface experience" id="experience">
      <div className="container" ref={ref}>
        <motion.div
          className="exp-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">05 // Experience</span>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="timeline">
          <div className="timeline-line" />
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -28 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.12 }}
            >
              <div className="timeline-dot">
                <div className="timeline-dot-inner" />
              </div>

              <div className="timeline-card studio-card">
                <div className="timeline-card-header">
                  <div className="timeline-role-info">
                    <div className="timeline-title-row">
                      <h3 className="timeline-role">{exp.role}</h3>
                      {exp.employmentType && (
                        <span className="timeline-type-badge">
                          <FiBriefcase size={11} />
                          {exp.employmentType}
                        </span>
                      )}
                    </div>
                    <span className="timeline-company">{exp.company}</span>
                  </div>

                  <div className="timeline-meta">
                    <span className="timeline-meta-item">
                      <FiCalendar size={13} />
                      {exp.period}
                    </span>
                    <span className="timeline-meta-item">
                      <FiMapPin size={13} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="timeline-desc">{exp.description}</p>

                {exp.achievements?.length > 0 && (
                  <ul className="timeline-achievements">
                    {exp.achievements.map((achievement, j) => (
                      <li key={j} className="timeline-achievement">
                        <span className="achievement-bullet" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.stack?.length > 0 && (
                  <div className="timeline-stack">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="stack-tag">{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
