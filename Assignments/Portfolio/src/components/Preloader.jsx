import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion } from 'motion/react';

const NAMASTE_CHARS = ['नमस्ते', '!'];
const CRAFT_TAGS = ['Backend REST APIs', 'Agentic MCP', 'Applied AI & Vision'];

export default function Preloader({ onFinish }) {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const dismissedRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    setVisible(false);
    if (onFinishRef.current) onFinishRef.current();
  }, []);

  useEffect(() => {
    document.body.style.overflowY = visible ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
      document.body.style.overflowY = '';
    };
  }, [visible]);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.72,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setPercent(Math.round(latest));
      },
    });

    const timer = setTimeout(() => {
      dismiss();
    }, 1880);

    return () => {
      controls.stop();
      clearTimeout(timer);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-namaste-preloader"
          id="preloader"
          className="preloader-overlay"
          onClick={dismiss}
          role="button"
          tabIndex={0}
          aria-label="Welcome screen, click to enter portfolio"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') dismiss();
          }}
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Architectural background grid & warm living ambient glow */}
          <div className="preloader-grid" aria-hidden="true" />
          <motion.div
            className="preloader-orb preloader-orb-terracotta"
            aria-hidden="true"
            animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.78, 0.5] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="preloader-orb preloader-orb-teal"
            aria-hidden="true"
            animate={{ scale: [1.08, 0.96, 1.08], opacity: [0.42, 0.7, 0.42] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Top studio hairline header */}
          <motion.div
            className="preloader-chrome-top"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="preloader-studio-id">
              <span className="preloader-live-dot" />
              <span>KUNWAR BANSAL · PORTFOLIO</span>
            </div>
            <span className="preloader-coords">RAJPURA, PB · 30.48°N</span>
          </motion.div>

          {/* Center floating typographic + Animated Namaste Hands stage */}
          <motion.div
            className="preloader-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Real Illustrated Articulated Namaste Hands */}
            <div className="preloader-emblem-wrap" aria-hidden="true">
              {/* Soft rotating halo ring */}
              <motion.svg
                viewBox="0 0 144 144"
                className="preloader-orbit-svg"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="72"
                  cy="72"
                  r="64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeDasharray="4 7"
                  opacity="0.4"
                />
                <circle cx="72" cy="8" r="2.8" fill="var(--accent-primary)" />
                <circle cx="72" cy="136" r="2.8" fill="var(--accent-secondary)" />
              </motion.svg>

              {/* Warm ripple pulse the moment both palms meet */}
              <motion.div
                className="preloader-namaste-ripple"
                initial={{ scale: 0.45, opacity: 0 }}
                animate={{ scale: [0.45, 1.35], opacity: [0, 0.55, 0] }}
                transition={{ duration: 0.9, delay: 0.48, ease: 'easeOut' }}
              />

              {/* Two separate arms & palms sweeping together into Namaste */}
              <motion.svg
                viewBox="0 0 128 128"
                className="preloader-mudra-svg"
                animate={{ y: [0, 0, 4, 0], scale: [1, 1, 1.05, 1] }}
                transition={{
                  duration: 1.1,
                  delay: 0.52,
                  times: [0, 0.25, 0.65, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Warm blessing rays radiating once palms touch */}
                <g stroke="var(--accent-primary)" strokeWidth="2.4" strokeLinecap="round" fill="none">
                  <motion.path
                    d="M64 11 V18"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.5 }}
                  />
                  <motion.path
                    d="M45 17 L50 23"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.54 }}
                  />
                  <motion.path
                    d="M83 17 L78 23"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.54 }}
                  />
                  <motion.path
                    d="M34 30 L41 33"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 0.35, delay: 0.58 }}
                  />
                  <motion.path
                    d="M94 30 L87 33"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 0.35, delay: 0.58 }}
                  />
                </g>

                {/* Subtle warm background glow behind joined palms */}
                <motion.circle
                  cx="64"
                  cy="56"
                  r="26"
                  fill="var(--accent-primary-soft)"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                />

                {/* LEFT ARM & PALM (rotates & glides right from bottom-left into center seam x=64) */}
                <motion.g
                  style={{ transformOrigin: '34px 104px' }}
                  initial={{ x: -20, rotate: -18, opacity: 0 }}
                  animate={{ x: 0, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 16, delay: 0.08 }}
                >
                  {/* Back shadow finger peak */}
                  <path
                    d="M63 26 C59 27 56 32 54 41 L58 43 Z"
                    fill="#eabfa3"
                    stroke="var(--text-primary)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Main Left Hand + Wrist */}
                  <path
                    d="M64 25 C61 25 58 29 55 40 C52 50 49 61 48 69 C47 74 44 79 38 85 L27 96 L42 108 L52 94 C57 88 61 83 64 78 Z"
                    fill="#f8d7bf"
                    stroke="var(--text-primary)"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Finger & knuckle contours */}
                  <path
                    d="M57 38 C56 46 55 54 55 61 M53 49 C52 55 52 60 52 66"
                    fill="none"
                    stroke="var(--text-primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  {/* Front Left Thumb */}
                  <path
                    d="M55 77 C54 68 56 56 61 48 C63 49 64 56 63.5 72"
                    fill="#fce3d0"
                    stroke="var(--text-primary)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Left Sleeve Cuff */}
                  <path
                    d="M19 101 L32 88 L47 102 L34 115 Z"
                    fill="var(--accent-primary)"
                    stroke="var(--text-primary)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="28"
                    y1="93"
                    x2="42"
                    y2="106"
                    stroke="#faf8f5"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </motion.g>

                {/* RIGHT ARM & PALM (rotates & glides left from bottom-right into center seam x=64) */}
                <motion.g
                  style={{ transformOrigin: '94px 104px' }}
                  initial={{ x: 20, rotate: 18, opacity: 0 }}
                  animate={{ x: 0, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 16, delay: 0.08 }}
                >
                  {/* Main Right Hand + Wrist */}
                  <path
                    d="M64 25 C67 25 70 29 73 40 C76 50 79 61 80 69 C81 74 84 79 90 85 L101 96 L86 108 L76 94 C71 88 67 83 64 78 Z"
                    fill="#f3cba9"
                    stroke="var(--text-primary)"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Finger & knuckle contours */}
                  <path
                    d="M71 38 C72 46 73 54 73 61 M75 49 C76 55 76 60 76 66"
                    fill="none"
                    stroke="var(--text-primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                  {/* Front Right Thumb */}
                  <path
                    d="M73 77 C74 68 72 56 67 48 C65 49 64 56 64.5 72"
                    fill="#f8d7bf"
                    stroke="var(--text-primary)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Right Sleeve Cuff */}
                  <path
                    d="M109 101 L96 88 L81 102 L94 115 Z"
                    fill="var(--accent-secondary)"
                    stroke="var(--text-primary)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="100"
                    y1="93"
                    x2="86"
                    y2="106"
                    stroke="#faf8f5"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </motion.g>
              </motion.svg>
            </div>

            {/* Staggered Devanagari Greeting */}
            <h2 className="preloader-hindi-hero" aria-label="Namaste">
              {NAMASTE_CHARS.map((ch, idx) => (
                <span key={`${ch}-${idx}`} className="preloader-char-mask">
                  <motion.span
                    className={idx === NAMASTE_CHARS.length - 1 ? 'preloader-char accent' : 'preloader-char'}
                    initial={{ y: '115%', opacity: 0, rotate: 4 }}
                    animate={{ y: '0%', opacity: 1, rotate: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 240,
                      damping: 20,
                      delay: 0.35 + idx * 0.08,
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </h2>

            {/* Hand-drawn accent swoosh underline */}
            <svg viewBox="0 0 220 14" className="preloader-swoosh" aria-hidden="true">
              <motion.path
                d="M 8 9 Q 110 2 212 8"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            <motion.p
              className="preloader-lead"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
            >
              Welcome — glad you&apos;re here.
            </motion.p>

            {/* Staggered craft pills */}
            <div className="preloader-pills-row">
              {CRAFT_TAGS.map((tag, i) => (
                <motion.span
                  key={tag}
                  className="preloader-craft-pill"
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                    delay: 0.5 + i * 0.08,
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Expressive segmented counter + progress bar */}
            <div className="preloader-meter">
              <div className="preloader-meter-row">
                <span className="preloader-meter-label">INITIALIZING WORKSPACE</span>
                <span className="preloader-meter-pct">{String(percent).padStart(2, '0')}%</span>
              </div>
              <div className="preloader-bar-track">
                <motion.div
                  className="preloader-bar-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.72, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bottom studio footer cue */}
          <motion.div
            className="preloader-chrome-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          >
            <span>SDE &amp; AI/ML ENGINEERING</span>
            <span className="preloader-skip-hint">Click anywhere to skip &rarr;</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
