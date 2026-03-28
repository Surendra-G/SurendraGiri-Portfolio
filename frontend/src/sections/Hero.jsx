import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTypewriter } from '../hooks/useTypewriter';
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi';
import { HiOutlineMail } from 'react-icons/hi';

const ORBS = [
  { w: 500, h: 500, x: '65%', y: '-10%', from: 'from-primary/25', to: 'to-cyan-500/10', dur: 10 },
  { w: 350, h: 350, x: '-5%', y: '55%', from: 'from-cyan-500/20', to: 'to-primary/5', dur: 14 },
  { w: 250, h: 250, x: '80%', y: '65%', from: 'from-primary/15', to: 'to-violet-900/5', dur: 12 },
];

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const { t } = useTranslation();
  const roles = t('hero.roles', { returnObjects: true });
  const typed = useTypewriter(Array.isArray(roles) ? roles : []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-light-bg dark:bg-dark-bg"
    >
      {/* Animated gradient orbs */}
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${orb.from} ${orb.to} blur-3xl pointer-events-none`}
          style={{ width: orb.w, height: orb.h, left: orb.x, top: orb.y }}
          animate={{ x: [0, 40, -25, 0], y: [0, -30, 40, 0], scale: [1, 1.12, 0.92, 1] }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle, #7c3aed 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-container text-center pt-24 pb-16">
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">

          {/* Badge */}
          <motion.div variants={item} className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              {t('hero.greeting')}
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-7xl lg:text-8xl font-heading font-black tracking-tight text-gray-900 dark:text-white"
          >
            {t('hero.name')}
          </motion.h1>

          {/* Typewriter */}
          <motion.div variants={item} className="h-10 sm:h-12 flex items-center justify-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-gradient">
              {typed}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="ml-0.5"
              >
                |
              </motion.span>
            </h2>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 dark:text-dark-muted leading-relaxed"
          >
            {t('hero.tagline')}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button onClick={() => scrollTo('projects')} className="btn-primary">
              {t('hero.cta_projects')} →
            </button>
            <button onClick={() => scrollTo('contact')} className="btn-outline">
              {t('hero.cta_contact')}
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center justify-center gap-3 pt-2">
            {[
              { href: 'https://github.com/Surendra-G', Icon: FiGithub, label: 'GitHub' },
              { href: 'https://linkedin.com/in/surendra-giri-4823b830b/', Icon: FiLinkedin, label: 'LinkedIn' },
              { href: 'mailto:girisurendra321@gmail.com', Icon: HiOutlineMail, label: 'Email' },
            ].map(({ href, Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-dark-border flex items-center justify-center text-gray-500 dark:text-dark-muted hover:text-primary hover:border-primary/40 transition-colors"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs text-gray-400 dark:text-dark-muted hover:text-primary transition-colors"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to About"
      >
        <span className="tracking-widest uppercase text-[10px]">{t('hero.scroll')}</span>
        <FiArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
