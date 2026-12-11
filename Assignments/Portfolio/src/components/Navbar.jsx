import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const LINKS = [
  { id: 'credentials', label: 'Education & Roles' },
  { id: 'skills', label: 'Tools' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [active, setActive] = useState('credentials');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 180;
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActive(link.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className="editorial-header"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="editorial-nav" aria-label="Main navigation">
        <a href="#top" className="editorial-brand">
          <img
            src={PROFILE.avatarUrl}
            alt="Kunwar Bansal"
            className="brand-avatar"
          />
          <span>{PROFILE.name}</span>
        </a>

        <div className="editorial-nav-links">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`editorial-nav-link${isActive ? ' active' : ''}`}
                onClick={() => setActive(link.id)}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="editorialNavUnderline"
                    className="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="editorial-nav-actions">
          <motion.button
            type="button"
            id="themeToggleBtn"
            className="icon-pill-btn"
            aria-label="Toggle theme"
            onClick={onToggleTheme}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
}
