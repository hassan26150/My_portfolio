import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FiEdit3 } from 'react-icons/fi';
import './Blog.css';

export default function Blog() {
  const [ref, isVisible] = useScrollReveal(0.15);

  return (
    <section className="section section-surface blog" id="blog">
      <div className="container" ref={ref}>
        <motion.div
          className="blog-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">07 // Writing &amp; Notes</span>
          <h2 className="section-title">
            Thoughts &amp; <span className="gradient-text">Insights</span>
          </h2>
        </motion.div>

        <motion.div
          className="blog-coming-soon studio-card"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="coming-soon-top">
            <div className="coming-soon-icon">
              <FiEdit3 size={24} />
            </div>
            <span className="mono-label coming-soon-status">IN PROGRESS</span>
          </div>
          <h3 className="coming-soon-title">Technical Articles Coming Soon</h3>
          <p className="coming-soon-desc">
            I'm working on articles about AI/ML engineering, microservices architecture, interactive 3D web experiences, and building production-grade systems. Stay tuned for deep dives into the technical decisions behind my projects.
          </p>
          <div className="coming-soon-topics">
            <span className="topic-tag">AI/ML Engineering</span>
            <span className="topic-tag">System Design</span>
            <span className="topic-tag">Microservices</span>
            <span className="topic-tag">LLM Integration</span>
            <span className="topic-tag">WebGL &amp; 3D Web</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
