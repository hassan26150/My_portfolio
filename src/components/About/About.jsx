import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FiMapPin, FiCode, FiBriefcase, FiCpu } from 'react-icons/fi';
import './About.css';

export default function About() {
  const [ref, isVisible] = useScrollReveal(0.15);

  const highlights = [
    { icon: FiCpu, label: 'AI/ML Systems', value: 'End-to-End' },
    { icon: FiCode, label: 'Full Stack & 3D', value: 'Web + Mobile' },
    { icon: FiBriefcase, label: 'Experience', value: 'Production-Grade' },
    { icon: FiMapPin, label: 'Location', value: 'Lahore, PK' },
  ];

  return (
    <section className="section section-surface about" id="about">
      <div className="container" ref={ref}>
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">01 // About Me</span>
          <h2 className="section-title">
            Building the <span className="gradient-text">Future</span> with Code, 3D &amp; AI
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-photo-wrapper"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <div className="about-photo-frame studio-card">
              <div className="about-photo-container">
                <img
                  src="/profile.jpg"
                  alt="Muhammad Hassan Arshad"
                  className="profile-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="photo-placeholder" id="profile-photo-area" style={{ display: 'none' }}>
                  <span className="photo-initials">HA</span>
                  <span className="mono-label">Profile Image</span>
                </div>
              </div>
              <div className="about-photo-caption">
                <span className="mono-label">MUHAMMAD HASSAN ARSHAD</span>
                <span className="mono-label" style={{ color: 'var(--accent)' }}>BS SOFTWARE ENGINEERING</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            <p className="about-bio">
              Software Engineer with hands-on experience building production AI/ML systems end-to-end — from trained predictive models to deployed Generative AI pipelines. I design and ship microservices architectures, train and deploy machine learning models, integrate LLMs and diffusion models into production mobile apps, and build full-stack web platforms from scratch.
            </p>
            <p className="about-bio">
              Comfortable across the entire ML lifecycle: synthetic data generation, feature engineering, model training, and microservice deployment. I combine strong engineering fundamentals with AI-augmented development to build fast without compromising on system design.
            </p>
            <p className="about-bio">
              Graduated with a <span className="text-highlight">BS in Software Engineering</span> from the University of Central Punjab, Lahore.
            </p>

            <div className="about-highlights">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="highlight-card studio-card"
                  initial={{ opacity: 0, y: 16 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.35 + i * 0.08 }}
                >
                  <div className="highlight-top">
                    <item.icon className="highlight-icon" size={18} />
                    <span className="mono-label">{item.label}</span>
                  </div>
                  <span className="highlight-value">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
