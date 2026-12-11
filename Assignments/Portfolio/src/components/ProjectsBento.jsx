import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BarChart3, ExternalLink, Eye, GitBranch, Maximize2, Server } from 'lucide-react';
import { PROJECTS, RIDO_TABS } from '../data/portfolioData';

const FILTERS = [
  { key: 'all', label: 'All Work' },
  { key: 'agentic', label: 'Full-Stack & MCP' },
  { key: 'vision', label: 'Vision & NLP' },
];

const RIDO_TAB_KEYS = ['overview', 'mcp', 'live'];

function CardIcon({ name }) {
  if (name === 'eye') return <Eye size={18} className="text-accent" />;
  if (name === 'server') return <Server size={18} className="text-teal" />;
  return <BarChart3 size={18} className="text-amber" />;
}

function updateSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function ProjectsBento({ onInspectProject }) {
  const [filter, setFilter] = useState('all');
  const [ridoTab, setRidoTab] = useState('overview');

  const flagship = PROJECTS.find((p) => p.id === 'rido');
  const secondary = PROJECTS.filter((p) => p.id !== 'rido');

  const showFlagship = filter === 'all' || filter === 'agentic';
  const visibleSecondary =
    filter === 'all' ? secondary : secondary.filter((p) => p.category === filter);

  return (
    <section id="projects" style={{ scrollMarginTop: '96px' }}>
      <div className="section-head-row">
        <div>
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-h2">Projects I&apos;ve Built</h2>
        </div>

        <div className="filter-group" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const active = filter === f.key;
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
                    layoutId="projectFilterBg"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div className="projects-grid" layout>
        <AnimatePresence mode="popLayout">
          {showFlagship && flagship && (
            <motion.article
              key={flagship.id}
              layout
              className="paper-card spotlight-card flagship-card"
              onPointerMove={updateSpotlight}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: 'spring', stiffness: 250, damping: 24 }}
            >
              <div className="flagship-inner">
                <div className="flagship-left">
                  <div className="rido-topbar">
                    <span className="section-kicker">{flagship.categoryLabel}</span>

                    <div className="rido-tabs-wrap" role="tablist" aria-label="RIDO architecture tabs">
                      {RIDO_TAB_KEYS.map((tabKey) => {
                        const active = ridoTab === tabKey;
                        return (
                          <button
                            key={tabKey}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            className={`rido-tab-btn${active ? ' active' : ''}`}
                            onClick={() => setRidoTab(tabKey)}
                          >
                            {active && (
                              <motion.span
                                layoutId="ridoTabBg"
                                className="rido-tab-bg"
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              />
                            )}
                            {RIDO_TABS[tabKey].label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(21px, 2.2vw, 25px)',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {flagship.title}
                  </h3>

                  <div style={{ minHeight: '92px' }}>
                    <AnimatePresence mode="wait">
                      {ridoTab === 'overview' && (
                        <motion.p
                          key="overview"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16 }}
                          style={{ color: 'var(--text-secondary)', fontSize: '15px' }}
                        >
                          {RIDO_TABS.overview.text}
                        </motion.p>
                      )}
                      {ridoTab === 'mcp' && (
                        <motion.div
                          key="mcp"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16 }}
                          style={{
                            padding: '14px 16px',
                            borderRadius: '10px',
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-hairline)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '12.5px',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <span className="text-accent">Transport:</span> {RIDO_TABS.mcp.transport}
                          {' · '}
                          <span className="text-teal">Routing:</span> {RIDO_TABS.mcp.balancer}
                          {' · '}
                          <span>SOPs:</span> {RIDO_TABS.mcp.rag}
                        </motion.div>
                      )}
                      {ridoTab === 'live' && (
                        <motion.div
                          key="live"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.16 }}
                          style={{
                            padding: '14px 16px',
                            borderRadius: '10px',
                            background: 'var(--bg-surface)',
                            border: '1px solid var(--border-hairline)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '12px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '14px' }}>
                              {RIDO_TABS.live.headline}
                            </div>
                            <div
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '11.5px',
                                color: 'var(--text-muted)',
                                marginTop: '3px',
                              }}
                            >
                              {RIDO_TABS.live.subtext}
                            </div>
                          </div>
                          <a
                            href={RIDO_TABS.live.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-editorial-primary"
                            style={{ padding: '7px 14px', fontSize: '12.5px' }}
                          >
                            <span>Open Live App</span>
                            <ExternalLink size={13} />
                          </a>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="tech-tag-row">
                    {flagship.tech.map((t) => (
                      <span className="tech-tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="card-action-row">
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={() => onInspectProject(flagship)}
                    >
                      <Maximize2 size={14} />
                      <span>Read Architecture Notes</span>
                    </button>

                    <div style={{ display: 'flex', gap: '16px' }}>
                      <a
                        href={flagship.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link-btn text-teal"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link-btn"
                      >
                        <GitBranch size={14} />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>

                <motion.div
                  className="flagship-right"
                  whileHover={{ scale: 1.015 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <div
                    className="rido-logo-stage"
                    style={{ cursor: 'pointer' }}
                    onClick={() => onInspectProject(flagship)}
                  >
                    <motion.img
                      src={flagship.image}
                      alt="RIDO Logistics & Delivery Logo"
                      className="rido-logo-img"
                      whileHover={{ scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    />
                  </div>
                </motion.div>
              </div>
            </motion.article>
          )}

          {visibleSecondary.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              className="paper-card spotlight-card secondary-proj-card"
              onPointerMove={updateSpotlight}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{
                type: 'spring',
                stiffness: 250,
                damping: 24,
                delay: idx * 0.05,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="section-kicker">{project.categoryLabel}</span>
                  <CardIcon name={project.icon} />
                </div>

                <div
                  className="proj-logo-stage-mini"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onInspectProject(project)}
                >
                  <motion.img
                    src={project.image}
                    alt={`${project.title} Logo`}
                    className="proj-logo-img-mini"
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  />
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '17.5px',
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: 'var(--text-primary)',
                  }}
                >
                  {project.title}
                </h3>

                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {project.shortDesc}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="tech-tag-row">
                  {project.tech.map((t) => (
                    <span className="tech-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="card-action-row">
                  <button
                    type="button"
                    className="inline-link-btn"
                    onClick={() => onInspectProject(project)}
                  >
                    <Maximize2 size={14} />
                    <span>Project Details</span>
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link-btn text-teal"
                  >
                    <GitBranch size={14} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
