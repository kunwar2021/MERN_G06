import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroBento from './components/HeroBento';
import FocusMarquee from './components/FocusMarquee';
import ProjectsBento from './components/ProjectsBento';
import ProjectModal from './components/ProjectModal';
import SkillsMatrix from './components/SkillsMatrix';
import CredentialsBento from './components/CredentialsBento';
import ContactBento from './components/ContactBento';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('kb_human_theme') || 'light');
  const [introReady, setIntroReady] = useState(false);
  const [inspectedProject, setInspectedProject] = useState(null);
  const [toast, setToast] = useState({
    visible: false,
    title: '',
    subtitle: '',
    isError: false,
  });

  const toastTimerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('kb_human_theme', theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleIntroFinish = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handleShowToast = useCallback((title, subtitle, isError = false) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ visible: true, title, subtitle, isError });
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <div className="warm-ambient-canvas">
        <motion.div
          className="warm-wash-one"
          animate={{ x: [0, 36, -18, 0], y: [0, 24, 40, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut' }}
        />
        <motion.div
          className="warm-wash-two"
          animate={{ x: [0, -28, 20, 0], y: [0, -30, 18, 0] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }}
        />
      </div>
      <Preloader onFinish={handleIntroFinish} />

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main className="editorial-shell">
        <HeroBento introReady={introReady} />
        <FocusMarquee />
        <CredentialsBento />
        <SkillsMatrix />
        <ProjectsBento onInspectProject={setInspectedProject} />
        <ContactBento onShowToast={handleShowToast} />
      </main>

      <Footer />

      <ProjectModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      <Toast
        visible={toast.visible}
        title={toast.title}
        subtitle={toast.subtitle}
        isError={toast.isError}
      />
    </MotionConfig>
  );
}
