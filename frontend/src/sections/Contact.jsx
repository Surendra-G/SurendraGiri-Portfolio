import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import emailjs from '@emailjs/browser';
import { FiGithub, FiLinkedin, FiMail, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import SectionWrapper from '../components/SectionWrapper';

// ⚠️  Replace with your EmailJS credentials from https://emailjs.com
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

const SOCIALS = [
  { Icon: FiGithub, href: 'https://github.com/Surendra-G', label: 'GitHub', color: 'hover:text-gray-800 dark:hover:text-white' },
  { Icon: FiLinkedin, href: 'https://www.linkedin.com/in/surendra-giri-4823b830b/', label: 'LinkedIn', color: 'hover:text-blue-600' },
  { Icon: FaXTwitter, href: 'https://x.com', label: 'Twitter / X', color: 'hover:text-gray-900 dark:hover:text-white' },
  { Icon: FiMail, href: 'mailto:girisurendra321@gmail.com', label: 'Email', color: 'hover:text-primary' },
];

function InputField({ id, label, type = 'text', placeholder, value, onChange, error, as: Tag = 'input' }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-dark-text">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={Tag === 'textarea' ? 5 : undefined}
        className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-bg border transition-all text-sm text-gray-900 dark:text-dark-text placeholder-gray-400 dark:placeholder-dark-muted outline-none focus:ring-2 focus:ring-primary/30 resize-none ${error
          ? 'border-red-400 dark:border-red-500 focus:border-red-400'
          : 'border-gray-200 dark:border-dark-border focus:border-primary/50'
          }`}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-red-500 text-xs flex items-center gap-1"
          >
            <FiAlertCircle className="w-3 h-3" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const formRef = useRef();

  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const validate = () => {
    const v = t('contact.validation', { returnObjects: true });
    const errs = {};
    if (!fields.name.trim()) errs.name = v.name_required;
    if (!fields.email.trim()) errs.email = v.email_required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errs.email = v.email_invalid;
    if (!fields.message.trim()) errs.message = v.message_required;
    else if (fields.message.trim().length < 10) errs.message = v.message_min;
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);

    setStatus('loading');
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setStatus('success');
      setFields({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <SectionWrapper id="contact" className="py-28 bg-light-bg dark:bg-dark-bg">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2">Say Hello</p>
          <h2 className="section-heading">{t('contact.title')}</h2>
          <p className="section-sub mx-auto">{t('contact.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Left info panel */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="text-gray-600 dark:text-dark-muted text-sm leading-relaxed">
                I'm always open to new opportunities, collaborations, or just a friendly chat.
                Drop me a message and I'll get back to you as soon as possible! 🙌
              </p>
            </div>

            {/* Social icons */}
            <div>
              <p className="text-xs font-bold text-gray-400 dark:text-dark-muted uppercase tracking-widest mb-4 flex justify-center">
                {t('contact.social_title')}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {SOCIALS.map(({ Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`w-11 h-11 rounded-full bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border flex items-center justify-center text-gray-500 dark:text-dark-muted ${color} transition-colors shadow-sm`}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact info card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-gray-100 dark:border-dark-border space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-primary text-xl">📍</span>
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-dark-text">Kathmandu, Nepal 🇳🇵</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-primary text-xl">💼</span>
                <div>
                  <p className="text-xs text-gray-400">Availability</p>
                  <p className="text-sm font-medium text-gray-800 dark:text-dark-text">Open to Remote Work</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form ref={formRef} onSubmit={handleSubmit} className="card p-7 space-y-5" noValidate>
              <InputField
                id="name"
                label={t('contact.name_label')}
                placeholder={t('contact.name_placeholder')}
                value={fields.name}
                onChange={handleChange}
                error={errors.name}
              />
              <InputField
                id="email"
                label={t('contact.email_label')}
                type="email"
                placeholder={t('contact.email_placeholder')}
                value={fields.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                id="message"
                label={t('contact.message_label')}
                placeholder={t('contact.message_placeholder')}
                value={fields.message}
                onChange={handleChange}
                error={errors.message}
                as="textarea"
              />

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${status === 'success'
                  ? 'bg-green-500 text-white cursor-default'
                  : 'btn-primary w-full justify-center'
                  }`}
                whileHover={status === 'idle' ? { scale: 1.01 } : {}}
                whileTap={status === 'idle' ? { scale: 0.98 } : {}}
              >
                {status === 'loading' && (
                  <motion.div
                    className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                )}
                {status === 'success' && <FiCheck className="w-4 h-4" />}
                {status === 'idle' && <FiSend className="w-4 h-4" />}
                {status === 'loading' && t('contact.sending')}
                {status === 'success' && t('contact.success')}
                {status === 'idle' && t('contact.send')}
                {status === 'error' && <><FiSend className="w-4 h-4" /> {t('contact.send')}</>}
              </motion.button>

              {/* Error state */}
              <AnimatePresence>
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-500 text-sm text-center flex items-center justify-center gap-1.5"
                  >
                    <FiAlertCircle /> {t('contact.error')}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
