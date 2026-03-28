import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';

const LINKS = [
  { Icon: FiGithub, href: 'https://github.com/Surendra-G', label: 'GitHub' },
  { Icon: FiLinkedin, href: 'https://linkedin.com/in/surendra-giri-4823b830b/', label: 'LinkedIn' },
  { Icon: FaXTwitter, href: 'https://x.com', label: 'Twitter' },
  { Icon: FiMail, href: 'mailto:girisurendra321@gmail.com', label: 'Email' },
];

const NAV = ['hero', 'about', 'projects', 'experience', 'contact'];

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-dark-border">
      <div className="section-container py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo('hero')}
            className="text-2xl font-heading font-black text-primary"
            whileHover={{ scale: 1.05 }}
          >
            SG<span className="text-cyan-500">.</span>
          </motion.button>

          {/* Tagline */}
          <p className="text-gray-500 dark:text-dark-muted text-sm text-center">
            {t('footer.tagline')}
          </p>

          {/* Quick nav */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 dark:text-dark-muted">
            {NAV.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="hover:text-primary transition-colors capitalize"
              >
                {id === 'hero' ? 'Home' : id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {LINKS.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-gray-200 dark:border-dark-border flex items-center justify-center text-gray-400 dark:text-dark-muted hover:text-primary hover:border-primary/40 transition-colors"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-3.5 h-3.5" />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gray-100 dark:bg-dark-border" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full text-xs text-gray-400 dark:text-dark-muted">
            <p>{t('footer.copyright', { year })}</p>
            <p className="flex items-center gap-1">
              {t('footer.made_with')}
            </p>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => scrollTo('hero')}
        className="fixed bottom-6 right-6 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/50 transition-shadow z-40"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-label="Back to top"
      >
        ↑
      </motion.button>
    </footer>
  );
}
