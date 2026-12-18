import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiInstagram, FiCheck
} from 'react-icons/fi';
import { SiFiverr } from 'react-icons/si';
import { BsWhatsapp } from 'react-icons/bs';
import './Contact.css';

export default function Contact() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:m.hassanarshad2602@gmail.com?subject=${subject}&body=${body}`;
    setStatus('success');
    setTimeout(() => setStatus(null), 4000);
  };

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: 'm.hassanarshad2602@gmail.com', href: 'mailto:m.hassanarshad2602@gmail.com' },
    { icon: FiPhone, label: 'Phone', value: '+92 302 1655890', href: 'tel:+923021655890' },
    { icon: BsWhatsapp, label: 'WhatsApp', value: '+92 302 1655890', href: 'https://wa.me/923021655890' },
    { icon: FiMapPin, label: 'Location', value: 'Lahore, Pakistan', href: null },
  ];

  const socials = [
    { icon: FiGithub, href: 'https://github.com/hassan26150', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/m-hassan-arshad-28238b3a3', label: 'LinkedIn' },
    { icon: SiFiverr, href: 'https://www.fiverr.com/m_hassan_26/', label: 'Fiverr' },
    { icon: FiInstagram, href: 'https://www.instagram.com/m.hassan___1726?gwpx=MXhyajMwNHpjMjdyaw==', label: 'Instagram' },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="container" ref={ref}>
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">08 // Get In Touch</span>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Have a 3D web experience, AI/ML system, or full-stack project in mind? Reach out directly.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.form
            className="contact-form studio-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -28 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                required
                rows={5}
                className="form-input form-textarea"
              />
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              <FiSend size={14} />
              <span>Send Message</span>
            </button>

            {status === 'success' && (
              <div className="form-status success">
                <FiCheck /> Message ready to send! Check your email client.
              </div>
            )}
          </motion.form>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 28 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="contact-cards">
              {contactInfo.map((item) => (
                <div key={item.label} className="contact-info-card studio-card">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact-info-link">
                      <div className="contact-info-icon">
                        <item.icon size={18} />
                      </div>
                      <div className="contact-info-text">
                        <span className="contact-info-label">{item.label}</span>
                        <span className="contact-info-value">{item.value}</span>
                      </div>
                    </a>
                  ) : (
                    <div className="contact-info-link">
                      <div className="contact-info-icon">
                        <item.icon size={18} />
                      </div>
                      <div className="contact-info-text">
                        <span className="contact-info-label">{item.label}</span>
                        <span className="contact-info-value">{item.value}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="contact-socials studio-card">
              <h4 className="contact-socials-title">Follow &amp; Connect</h4>
              <div className="contact-social-links">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
