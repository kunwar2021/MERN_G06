import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const COPY_ITEMS = [
  { key: 'email', label: 'Personal Email', display: PROFILE.email, copyValue: PROFILE.email },
  {
    key: 'uniEmail',
    label: 'University Email',
    display: PROFILE.universityEmail,
    copyValue: PROFILE.universityEmail,
  },
  { key: 'phone', label: 'Phone', display: PROFILE.phone, copyValue: PROFILE.phone },
  { key: 'github', label: 'GitHub', display: PROFILE.githubDisplay, copyValue: PROFILE.githubUrl },
];

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`;

function buildMailtoHref({ name, email, message }) {
  const senderName = name.trim() || 'Portfolio Visitor';
  const senderEmail = email.trim() || 'Not provided';
  const note = message.trim() || '';
  const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
  const body = encodeURIComponent(
    `Name: ${senderName}\nReply-To: ${senderEmail}\n\nMessage:\n${note}`
  );
  return `mailto:${PROFILE.email}?cc=${encodeURIComponent(
    PROFILE.universityEmail
  )}&subject=${subject}&body=${body}`;
}

export default function ContactBento({ onShowToast }) {
  const [copiedKey, setCopiedKey] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errorField, setErrorField] = useState('');
  const [sending, setSending] = useState(false);

  const refs = {
    name: useRef(null),
    email: useRef(null),
    message: useRef(null),
  };

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.copyValue);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedKey(item.key);
    onShowToast(`${item.label} copied`, `${item.display} is ready to paste.`, false);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === item.key ? '' : prev));
    }, 1500);
  };

  const triggerError = (field, message) => {
    setErrorField(field);
    refs[field]?.current?.focus();
    onShowToast('Please check your note', message, true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) return triggerError('name', 'Please enter your name.');
    if (!email) return triggerError('email', 'Please enter your email address.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return triggerError('email', 'Please enter a valid email address.');
    }
    if (!message) return triggerError('message', 'Please write a short message.');

    setSending(true);
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _cc: PROFILE.universityEmail,
          _subject: `Portfolio Inquiry from ${name}`,
          _template: 'table',
          message,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      const delivered = response.ok && (payload?.success === true || payload?.success === 'true');
      const needsActivation =
        typeof payload?.message === 'string' &&
        payload.message.toLowerCase().includes('activation');

      if (delivered) {
        setFormData({ name: '', email: '', message: '' });
        setErrorField('');
        onShowToast(
          'Message emailed',
          `Sent to ${PROFILE.email} & ${PROFILE.universityEmail}.`,
          false
        );
      } else if (needsActivation) {
        onShowToast(
          'One-time inbox activation needed',
          `Open ${PROFILE.email} to confirm FormSubmit, or click Open in Email App.`,
          false
        );
      } else {
        throw new Error(payload?.message || 'Unable to deliver via FormSubmit');
      }
    } catch {
      const mailtoHref = buildMailtoHref({ name, email, message });
      window.location.href = mailtoHref;
      onShowToast(
        'Opening your email app',
        `Prepared draft to ${PROFILE.email} & ${PROFILE.universityEmail}.`,
        false
      );
    } finally {
      setSending(false);
    }
  };

  const mailtoUrl = buildMailtoHref(formData);

  return (
    <section id="contact" style={{ scrollMarginTop: '96px' }}>
      <div className="section-head-row">
        <div>
          <span className="section-kicker">Say Hello</span>
          <h2 className="section-h2">Contact &amp; Quick Links</h2>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-copy-col">
          {COPY_ITEMS.map((item) => {
            const isCopied = copiedKey === item.key;
            return (
              <motion.div
                key={item.key}
                className="paper-card copy-card"
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="section-kicker" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: '14.5px',
                      color: 'var(--text-primary)',
                      marginTop: '2px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.display}
                  </div>
                </div>

                <motion.button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(item)}
                  whileTap={{ scale: 0.94 }}
                >
                  {isCopied ? <Check size={14} className="text-teal" /> : <Copy size={14} />}
                  <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        <form
          id="contact-form"
          className="paper-card contact-form-card"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="form-2col">
            <div>
              <label className="field-label" htmlFor="sender-name">
                Your Name
              </label>
              <input
                ref={refs.name}
                id="sender-name"
                name="name"
                type="text"
                className={`editorial-input${errorField === 'name' ? ' input-error' : ''}`}
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => {
                  setFormData((p) => ({ ...p, name: e.target.value }));
                  if (errorField === 'name') setErrorField('');
                }}
              />
            </div>

            <div>
              <label className="field-label" htmlFor="sender-email">
                Email Address
              </label>
              <input
                ref={refs.email}
                id="sender-email"
                name="email"
                type="email"
                className={`editorial-input${errorField === 'email' ? ' input-error' : ''}`}
                placeholder="you@company.com"
                value={formData.email}
                onChange={(e) => {
                  setFormData((p) => ({ ...p, email: e.target.value }));
                  if (errorField === 'email') setErrorField('');
                }}
              />
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="sender-msg">
              Message
            </label>
            <textarea
              ref={refs.message}
              id="sender-msg"
              name="message"
              rows={3}
              className={`editorial-input${errorField === 'message' ? ' input-error' : ''}`}
              placeholder="Write about an internship, project, or collaboration..."
              value={formData.message}
              onChange={(e) => {
                setFormData((p) => ({ ...p, message: e.target.value }));
                if (errorField === 'message') setErrorField('');
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--text-muted)',
              }}
            >
              Sends to {PROFILE.email} &amp; {PROFILE.universityEmail}
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href={mailtoUrl}
                className="btn-editorial-secondary"
                style={{ padding: '10px 14px', fontSize: '13px' }}
              >
                <Mail size={14} className="text-accent" />
                <span>Open in Email App</span>
              </a>

              <motion.button
                type="submit"
                id="submitMsgBtn"
                className="btn-editorial-primary"
                disabled={sending}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
                <Send size={14} />
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
