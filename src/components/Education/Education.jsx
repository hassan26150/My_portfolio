import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FiBookOpen, FiCheckCircle, FiMapPin, FiCalendar } from 'react-icons/fi';
import { education } from '../../data/experience';
import './Education.css';

export default function Education() {
  const [ref, isVisible] = useScrollReveal(0.15);

  return (
    <section className="section education" id="education">
      <div className="container" ref={ref}>
        <motion.div
          className="edu-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">06 // Education</span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        {education.map((edu) => (
          <motion.div
            key={edu.id}
            className="edu-card studio-card"
            initial={{ opacity: 0, y: 28 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="edu-icon-wrapper">
              <FiBookOpen size={24} />
            </div>

            <div className="edu-content">
              <div className="edu-top">
                <div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                  <div className="edu-meta-row">
                    <span className="edu-meta-item">
                      <FiMapPin size={13} />
                      {edu.location}
                    </span>
                    <span className="edu-meta-item">
                      <FiCalendar size={13} />
                      {edu.period}
                    </span>
                  </div>
                </div>

                {edu.status && (
                  <div className="edu-status-badge">
                    <FiCheckCircle size={14} />
                    <span>{edu.status}</span>
                  </div>
                )}
              </div>

              <div className="edu-coursework">
                <h4 className="coursework-title">Relevant Coursework</h4>
                <div className="coursework-tags">
                  {edu.coursework.map((course) => (
                    <span key={course} className="coursework-tag">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
