import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiDownload } from 'react-icons/fi';
import './Navbar.css';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const allSections = ['hero', ...navLinks.map((l) => l.id)];

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let current = 'hero';
      let idx = 0;
      allSections.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            current = id;
            idx = i;
          }
        }
      });
      setActiveSection(current);
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar-container container">
        <button
          type="button"
          className="navbar-brand"
          onClick={scrollToTop}
          aria-label="Muhammad Hassan Arshad — Back to top"
        >
          <span className="brand-star-wrap">
            <svg viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
              <circle cx="20" cy="20" r="19" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
              <path
                d="M20 5L21.9 18.1L35 20L21.9 21.9L20 35L18.1 21.9L5 20L18.1 18.1L20 5Z"
                fill="var(--accent)"
              />
              <path
                d="M10.5 10.5L18.8 18.8M29.5 10.5L21.2 18.8M29.5 29.5L21.2 21.2M10.5 29.5L18.8 21.2"
                stroke="var(--text)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="brand-meta">
            <span className="brand-title">HASSAN ARSHAD</span>
            <span className="brand-subtitle">CREATIVE &amp; AI ENGINEER</span>
          </span>
        </button>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.span className="nav-indicator" layoutId="navIndicator" />
              )}
            </button>
          ))}
        </div>

        <div className="navbar-right">
          <div className="nav-counter" title="Section progress">
            <span className="nav-counter-num">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="nav-counter-sep">/</span>
            <span className="nav-counter-total">08</span>
          </div>

          <a href="/resume.pdf" download className="btn btn-secondary navbar-cta">
            <FiDownload size={14} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-menu-inner container">
              {navLinks.map((link, i) => (
                <button
                  type="button"
                  key={link.id}
                  className={`mobile-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => scrollTo(link.id)}
                >
                  <span className="mobile-link-idx">{String(i + 1).padStart(2, '0')}</span>
                  <span>{link.label}</span>
                </button>
              ))}
              <a href="/resume.pdf" download className="btn btn-primary mobile-cta">
                <FiDownload size={15} />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
