import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="editorial-footer">
      <div className="editorial-footer-inner">
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          © {year} {PROFILE.name} &middot; Built with React in Rajpura, Punjab.
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <a
            href="#top"
            style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            Top
          </a>
          <a
            href="#credentials"
            style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            Education
          </a>
          <a
            href="#skills"
            style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            Tools
          </a>
          <a
            href="#projects"
            style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            Projects
          </a>
          <a
            href="#contact"
            style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontWeight: 500 }}
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
