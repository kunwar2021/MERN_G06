import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, GitBranch, Mail, MapPin } from 'lucide-react';
import { PROFILE, TERMINAL_TABS } from '../data/portfolioData';

const TERM_KEYS = ['mcp', 'benchmarks'];

const ROTATING_PHRASES = [
  'I build backend systems & applied AI.',
  'I design REST APIs & MCP workflows.',
  'I train YOLO11 vision & NLP models.',
  'I ship full-stack React & Django apps.',
];

function updateSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function HeroBento({ introReady = true }) {
  const [termTab, setTermTab] = useState('mcp');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const activeData = TERMINAL_TABS[termTab];

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="top" className="hero-grid">
      {/* Left 7-col Main Editorial Card */}
      <motion.div
        className="paper-card spotlight-card hero-left-card"
        onPointerMove={updateSpotlight}
        initial={{ opacity: 0, y: 24 }}
        animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.08 }}
      >
        <div>
          <div className="location-note">
            <MapPin size={13} />
            <span>{PROFILE.locationNote}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m Kunwar —{' '}
            <span className="hero-rotating-slot" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phraseIndex}
                  className="hero-title-serif"
                  style={{ display: 'inline-block' }}
                  initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -18, filter: 'blur(4px)' }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <p className="hero-lead">{PROFILE.heroSubtitle}</p>
        </div>

        <div className="hero-cta-row">
          <motion.a
            href="#credentials"
            className="btn-editorial-primary"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Explore Background</span>
            <ArrowDown size={15} />
          </motion.a>

          <motion.a
            href="#contact"
            className="btn-editorial-secondary"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={15} className="text-accent" />
            <span>Get in Touch</span>
          </motion.a>

          <motion.a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-secondary"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <GitBranch size={15} className="text-teal" />
            <span>GitHub</span>
          </motion.a>
        </div>
      </motion.div>

      {/* Right 5-col Portrait Focus Card + Engineering Architecture Snapshot */}
      <div className="hero-right-col">
        <motion.div
          className="paper-card spotlight-card identity-card"
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0, x: 22 }}
          animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 22 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.16 }}
          whileHover={{ y: -3 }}
        >
          <img
            src={PROFILE.avatarUrl}
            alt="Kunwar Bansal Portrait"
            className="identity-avatar"
          />
          <div className="identity-meta">
            <div className="identity-top">
              <h2 className="identity-name">{PROFILE.name}</h2>
              <span className="role-chip">{PROFILE.roleBadge}</span>
            </div>
            <p className="identity-sub">{PROFILE.degreeShort}</p>
          </div>
        </motion.div>

        <motion.div
          className="paper-card spotlight-card terminal-card"
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0, x: 22 }}
          animate={introReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 22 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.24 }}
        >
          <div className="terminal-topbar">
            <span className="terminal-label">engineering / snapshot</span>

            <div className="terminal-tabs" role="tablist" aria-label="Architecture snapshot tabs">
              {TERM_KEYS.map((key) => {
                const active = termTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`term-tab-btn${active ? ' active' : ''}`}
                    onClick={() => setTermTab(key)}
                  >
                    {active && (
                      <motion.span
                        layoutId="termTabBg"
                        className="term-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    {TERMINAL_TABS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="terminal-body" id="terminal-body">
            <AnimatePresence mode="wait">
              <motion.pre
                key={termTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                style={{ margin: 0, whiteSpace: 'pre-wrap' }}
              >
                {activeData.lines.map((line, idx) =>
                  line.type === 'brace' ? (
                    <div key={idx} style={{ color: '#c4bfb6' }}>
                      {line.val}
                    </div>
                  ) : (
                    <div key={idx}>
                      {'  '}
                      <span style={{ color: '#fb923c' }}>{line.key}</span>:{' '}
                      <span style={{ color: '#5eead4' }}>{line.val}</span>
                    </div>
                  )
                )}
              </motion.pre>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
