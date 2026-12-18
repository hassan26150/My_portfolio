import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Experiments.css';

const filterChips = [
  'All',
  'Light',
  'Physics',
  'Fluids',
  'Grid',
  'Audio',
  'Volumes',
  'Particles',
  'Capture',
  'Render',
];

const studies = [
  {
    id: 'lattices-zone',
    title: 'Lattices / Zone',
    tags: ['Grid', 'Light', 'Volumes'],
    description: 'Spatial lattice geometry and volumetric depth study with controlled light falloff.',
    videoUrl: 'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/oraciteslArea.mp4',
  },
  {
    id: 'prism-shell',
    title: 'Prism / Shell',
    tags: ['Light', 'Render', 'Capture'],
    description: 'Refractive glass shell dispersion and real-time surface specular response.',
    videoUrl: 'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/facet-glass-hero.mp4',
  },
  {
    id: 'nebular-loop',
    title: 'Nebular / Loop',
    tags: ['Particles', 'Fluids', 'Physics'],
    description: 'Continuous particle advection loop driven by curl-noise turbulence fields.',
    videoUrl: 'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/stellarmind-hero.mp4',
  },
  {
    id: 'fall-forward',
    title: 'Fall / Forward',
    tags: ['Physics', 'Audio', 'Render'],
    description: 'Kinetic forward-motion study exploring momentum, camera easing, and depth.',
    videoUrl: 'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/thedropthroughArea.mp4',
  },
];

export default function Experiments() {
  const [ref, isVisible] = useScrollReveal(0.1);
  const [activeChip, setActiveChip] = useState('All');
  const [failedVideos, setFailedVideos] = useState({});

  const visibleStudies = activeChip === 'All'
    ? studies
    : studies.filter((s) => s.tags.includes(activeChip));

  const handleVideoError = (id) => {
    setFailedVideos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="section experiments" id="experiments">
      <div className="container" ref={ref}>
        <div className="experiments-layout">
          <motion.div
            className="experiments-header-col"
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">04 // Creative &amp; 3D Lab</span>
            <h2 className="section-title">
              Motion &amp; <span className="gradient-text">WebGL Studies</span>
            </h2>
            <p className="section-subtitle">
              Real-time GPU particle simulation above in the hero, paired with AXON-inspired motion and shader reference studies exploring light, fluids, volumes, and spatial physics.
            </p>

            <div className="experiment-chips" role="tablist" aria-label="Filter visual studies">
              {filterChips.map((chip) => (
                <button
                  type="button"
                  key={chip}
                  className={`filter-btn ${activeChip === chip ? 'active' : ''}`}
                  onClick={() => setActiveChip(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="experiments-grid">
            {visibleStudies.map((study, i) => (
              <motion.article
                key={study.id}
                className="experiment-card studio-card"
                initial={{ opacity: 0, y: 24 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div className="experiment-media">
                  {!failedVideos[study.id] ? (
                    <video
                      className="experiment-video"
                      src={study.videoUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onError={() => handleVideoError(study.id)}
                    />
                  ) : (
                    <div className="experiment-video-fallback">
                      <span className="mono-label">RENDER STUDY // {study.title}</span>
                    </div>
                  )}
                  <span className="experiment-idx mono-label">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="experiment-body">
                  <div className="experiment-meta-top">
                    <h3 className="experiment-title">{study.title}</h3>
                    <span className="mono-label experiment-ref">REF STUDY</span>
                  </div>
                  <p className="experiment-desc">{study.description}</p>
                  <div className="experiment-tags">
                    {study.tags.map((t) => (
                      <span key={t} className="stack-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

