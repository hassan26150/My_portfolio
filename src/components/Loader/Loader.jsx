import { motion, AnimatePresence } from 'framer-motion';
import './Loader.css';

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="loader-content">
            <motion.div
              className="loader-emblem"
              initial={{ opacity: 0, scale: 0.9, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5 }}
            >
              <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
                <circle cx="32" cy="32" r="30" stroke="#2a2a2a" strokeWidth="1" />
                <circle cx="32" cy="32" r="24" stroke="#aa88ff" strokeWidth="0.75" strokeDasharray="3 4" />
                <path
                  d="M32 10L34.8 29.2L54 32L34.8 34.8L32 54L29.2 34.8L10 32L29.2 29.2L32 10Z"
                  fill="#aa88ff"
                />
                <path
                  d="M17.5 17.5L30.5 30.5M46.5 17.5L33.5 30.5M46.5 46.5L33.5 33.5M17.5 46.5L30.5 33.5"
                  stroke="#dddddd"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            <div className="loader-identity">
              <span className="loader-name">MUHAMMAD HASSAN ARSHAD</span>
              <span className="loader-sub">INITIALIZING WEBGL &amp; PORTFOLIO</span>
            </div>

            <div className="loader-bar-container">
              <motion.div
                className="loader-bar"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
