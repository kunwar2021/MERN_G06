import { motion } from 'motion/react';

const FOCUS_THEMES = [
  'Backend REST Architecture',
  'Agentic MCP Workflows',
  '2-Opt Corridor Optimization',
  'Computer Vision Inference',
  'NLP Text Classification',
  'Role-Based Auth & ORM',
  'Cold-Chain Route Costing',
  'Full-Stack Product Delivery',
];

export default function FocusMarquee() {
  return (
    <div className="focus-marquee-wrap" aria-label="Core engineering focus areas">
      <motion.div
        className="focus-marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 30,
            ease: 'linear',
          },
        }}
      >
        {[...FOCUS_THEMES, ...FOCUS_THEMES].map((item, idx) => (
          <div className="marquee-item" key={`${item}-${idx}`}>
            <span className="marquee-dot" />
            <span>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
