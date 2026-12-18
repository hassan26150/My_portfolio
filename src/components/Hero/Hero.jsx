import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { SiFiverr } from 'react-icons/si';
import AxonCanvas from '../AxonCanvas/AxonCanvas';
import './Hero.css';

const roles = [
  'Software Engineer',
  'Creative 3D Developer',
  'AI/ML Engineer',
  'Full Stack Architect',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 68);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 36);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/hassan26150', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/m-hassan-arshad-28238b3a3', label: 'LinkedIn' },
    { icon: SiFiverr, href: 'https://www.fiverr.com/m_hassan_26/', label: 'Fiverr' },
    { icon: FiInstagram, href: 'https://www.instagram.com/m.hassan___1726?gwpx=MXhyajMwNHpjMjdyaw==', label: 'Instagram' },
  ];

  return (
    <section className="hero" id="hero">
      <AxonCanvas />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-content container">
        <div className="hero-top-hud">
          <span className="mono-label hero-hud-tag">
            <span className="hud-dot" />
            GPU FLUID + SDF PARTICLE FIELD
          </span>
          <span className="mono-label hero-hud-coords">
            LAHORE, PK · 31.5204° N, 74.3587° E
          </span>
        </div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <span className="mono-label">Portfolio · Software &amp; 3D Web Engineering</span>
          </div>

          <h1 className="hero-name">
            Muhammad Hassan
            <span className="hero-name-accent"> Arshad</span>
          </h1>

          <div className="hero-role">
            <span className="role-prefix">&gt;</span>
            <span className="role-dynamic">{displayText}</span>
            <span className="role-cursor">_</span>
          </div>

          <p className="hero-tagline">
            Engineering interactive 3D web experiences, production AI/ML systems, and scalable full-stack platforms across web and mobile.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => scrollTo('projects')}>
              <span>Explore Work</span>
              <FiArrowUpRight size={15} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => scrollTo('contact')}>
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>

        <div className="hero-bottom-bar">
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">8+</span>
              <span className="stat-label">Shipped Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Trained ML Models</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">80K+</span>
              <span className="stat-label">Products Indexed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">3D / AI</span>
              <span className="stat-label">WebGL &amp; Full Stack</span>
            </div>
          </div>

          <div className="hero-bottom-right">
            <div className="hero-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.label}
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>

            <button
              type="button"
              className="scroll-indicator"
              onClick={() => scrollTo('about')}
              aria-label="Scroll to About section"
            >
              <span className="mono-label">Scroll</span>
              <FiArrowDown size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
