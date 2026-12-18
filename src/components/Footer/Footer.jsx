import { FiGithub, FiLinkedin, FiInstagram, FiArrowUp } from 'react-icons/fi';
import { SiFiverr } from 'react-icons/si';
import './Footer.css';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const socials = [
  { icon: FiGithub, href: 'https://github.com/hassan26150', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/m-hassan-arshad-28238b3a3', label: 'LinkedIn' },
  { icon: SiFiverr, href: 'https://www.fiverr.com/m_hassan_26/', label: 'Fiverr' },
  { icon: FiInstagram, href: 'https://www.instagram.com/m.hassan___1726?gwpx=MXhyajMwNHpjMjdyaw==', label: 'Instagram' },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <button type="button" className="footer-logo" onClick={scrollToTop}>
              <span className="footer-logo-name">HASSAN ARSHAD</span>
              <span className="mono-label">SOFTWARE &amp; 3D WEB ENGINEER</span>
            </button>
            <p className="footer-tagline">
              Engineering interactive 3D web experiences, AI/ML systems, and production-grade software.
            </p>
          </div>

          <div className="footer-nav">
            <h4 className="footer-nav-title">Navigation</h4>
            <div className="footer-links">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  className="footer-link"
                  onClick={() => scrollTo(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="footer-social">
            <h4 className="footer-nav-title">Connect</h4>
            <div className="footer-social-links">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.label}
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Muhammad Hassan Arshad. All rights reserved.
          </p>
          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            <span>Back to top</span>
            <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
