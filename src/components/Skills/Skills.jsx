import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import skills from '../../data/skills';
import './Skills.css';

export default function Skills() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skills.map((s) => s.category)];
  const displayed = activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory);

  return (
    <section className="section skills" id="skills">
      <div className="container" ref={ref}>
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">02 // Technical Skills</span>
          <h2 className="section-title">
            Engineering <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            Technologies I use to bring ideas to life — from training ML models to deploying full-stack systems.
          </p>
        </motion.div>

        <div className="skills-filters">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="skills-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {displayed.map((group, gi) => (
              <div key={group.category} className="skill-category-card studio-card">
                <div className="skill-category-header">
                  <div className="skill-category-title-wrap">
                    <group.icon className="skill-category-icon" size={18} />
                    <h3 className="skill-category-title">{group.category}</h3>
                  </div>
                  <span className="mono-label">{String(group.items.length).padStart(2, '0')}</span>
                </div>

                <div className="skill-items">
                  {group.items.map((skill, si) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-info">
                        <span className="skill-name-wrap">
                          {skill.icon && <skill.icon className="skill-item-icon" size={14} />}
                          <span className="skill-name">{skill.name}</span>
                        </span>
                        <span className="skill-level-text">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 0.85, delay: 0.08 * gi + 0.04 * si, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
