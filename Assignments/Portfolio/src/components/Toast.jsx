import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Toast({ visible, title, subtitle, isError }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-toast"
          id="toastNotification"
          className={`toast-notification${isError ? ' toast-error' : ''}`}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          {isError ? (
            <AlertCircle size={19} style={{ color: 'var(--accent-rose)', flexShrink: 0 }} />
          ) : (
            <CheckCircle2 size={19} style={{ color: 'var(--accent-secondary)', flexShrink: 0 }} />
          )}
          <div>
            <div style={{ fontWeight: 600, fontSize: '13.5px', color: 'var(--text-primary)' }}>
              {title}
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>{subtitle}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
