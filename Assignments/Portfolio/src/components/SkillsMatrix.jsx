import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILLS } from '../data/portfolioData';

const SKILL_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'languages', label: 'Languages' },
  { key: 'frameworks', label: 'Frameworks' },
  { key: 'aiml', label: 'AI / ML' },
  { key: 'cloud', label: 'Data, Cloud & Auth' },
];

export default function SkillsMatrix() {
  const [filter, setFilter] = useState('all');

  const visible = filter === 'all' ? SKILLS : SKILLS.filter((s) => s.cat === filter);

  return (
    <section id="skills" style={{ scrollMarginTop: '96px' }}>
      <div className="section-head-row">
        <div>
          <span className="section-kicker">Technical Stack</span>
          <h2 className="section-h2">Tools &amp; Technologies</h2>
        </div>

        <div className="filter-group" role="tablist" aria-label="Filter technical skills">
          {SKILL_FILTERS.map((f) => {
            const active = filter === f.key;
            const count =
              f.key === 'all' ? SKILLS.length : SKILLS.filter((s) => s.cat === f.key).length;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-btn${active ? ' active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterBg"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                {f.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <motion.div className="paper-card skills-box" id="skills-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((skill, idx) => (
            <motion.span
              key={skill.name}
              layout
              className="skill-chip"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              whileHover={{ y: -2, scale: 1.03 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 24,
                delay: Math.min(idx * 0.012, 0.18),
              }}
            >
              {skill.name}
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
