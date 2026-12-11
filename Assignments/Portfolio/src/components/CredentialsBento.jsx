import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap, Users } from 'lucide-react';

function AnimatedNumber({ target, decimals = 2 }) {
  const [val, setVal] = useState((0).toFixed(decimals));
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const start = performance.now();
          const duration = 1200;

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setVal((eased * target).toFixed(decimals));
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setVal(target.toFixed(decimals));
            }
          };
          rafId = requestAnimationFrame(tick);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, decimals]);

  return <span ref={ref}>{val}</span>;
}

function updateSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function CredentialsBento() {
  return (
    <section id="credentials" style={{ scrollMarginTop: '96px' }}>
      <div className="section-head-row">
        <div>
          <span className="section-kicker">Background</span>
          <h2 className="section-h2">Education, Certifications &amp; Campus Work</h2>
        </div>
      </div>

      <div className="credentials-grid">
        {/* Education */}
        <motion.div
          className="paper-card spotlight-card cred-card"
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="section-kicker">Education</span>
            <GraduationCap size={19} className="text-accent" />
          </div>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              Chitkara University
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '3px' }}>
              B.E. CSE (Artificial Intelligence) • 2024–2028
            </p>
          </div>

          <div className="cred-subbox-grid">
            <div className="cred-item-box">
              <div className="gpa-big text-accent">
                <AnimatedNumber target={9.19} decimals={2} />
              </div>
              <div className="section-kicker" style={{ color: 'var(--text-muted)', marginTop: '3px' }}>
                Latest SGPA
              </div>
            </div>
            <div className="cred-item-box">
              <div className="gpa-big text-teal">
                <AnimatedNumber target={7.81} decimals={2} />
              </div>
              <div className="section-kicker" style={{ color: 'var(--text-muted)', marginTop: '3px' }}>
                Overall CGPA
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {['DSA', 'DBMS', 'OOP', 'Operating Systems', 'Computer Networks'].map((subj) => (
              <span className="tech-tag" key={subj}>
                {subj}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="paper-card spotlight-card cred-card"
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.06 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="section-kicker text-teal">Certifications</span>
            <Award size={19} className="text-teal" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <motion.div className="cred-item-box" whileHover={{ x: 3 }}>
              <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-primary)' }}>
                Microsoft Azure AI Fundamentals
              </div>
              <div className="section-kicker text-teal" style={{ marginTop: '4px' }}>
                AI-900 • Nov 2024
              </div>
            </motion.div>
            <motion.div className="cred-item-box" whileHover={{ x: 3 }}>
              <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-primary)' }}>
                Microsoft Azure Fundamentals
              </div>
              <div className="section-kicker text-accent" style={{ marginTop: '4px' }}>
                AZ-900 • Jul 2025
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Leadership */}
        <motion.div
          className="paper-card spotlight-card cred-card"
          onPointerMove={updateSpotlight}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.12 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="section-kicker text-amber">Leadership</span>
            <Users size={19} className="text-amber" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <motion.div className="cred-item-box" whileHover={{ x: 3 }}>
              <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-primary)' }}>
                Design Thinking Society
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Technical Team Member • Oct 2024–Jul 2026
              </div>
            </motion.div>
            <motion.div className="cred-item-box" whileHover={{ x: 3 }}>
              <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-primary)' }}>
                Brocode (Hostel Engagement Club)
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Hostel Head &amp; Graphics Lead • Jul 2025–Present
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
