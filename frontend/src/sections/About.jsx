import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import { skills } from '../data/portfolioData';
import SectionWrapper from '../components/SectionWrapper';

const stats = [
  { key: 'stat1_value', labelKey: 'stat1_label' },
  { key: 'stat2_value', labelKey: 'stat2_label' },
  { key: 'stat3_value', labelKey: 'stat3_label' },
];

// Auto-scrolling skill marquee
function SkillMarquee() {
  // Duplicate for seamless loop
  const doubled = [...skills, ...skills];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-dark-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-dark-surface to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-5"
        style={{ width: 'max-content' }}
        animate={{ x: [0, `-${skills.length * 116}px`] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1, y: -4 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="flex flex-col items-center justify-center gap-2 min-w-[100px] px-4 py-5 rounded-2xl bg-gray-50 dark:bg-dark-bg border border-gray-100 dark:border-dark-border shadow-sm hover:shadow-md hover:border-primary/30 transition-shadow"
          >
            <skill.Icon
              style={{ color: skill.color, fontSize: '2rem' }}
              aria-label={skill.name}
            />
            <span className="text-[11px] font-semibold text-gray-600 dark:text-dark-muted text-center leading-tight whitespace-nowrap">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function About() {
  const { t } = useTranslation();
  const [imgRef, imgInView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <SectionWrapper id="about" className="py-28 bg-white dark:bg-dark-surface">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2">Who I Am</p>
          <h2 className="section-heading">{t('about.title')}</h2>
          <p className="section-sub mx-auto">{t('about.subtitle')}</p>
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Profile image */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -50 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Decorative rotating ring */}
              <motion.div
                className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-primary/30 to-cyan-500/20"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-[24px] overflow-hidden shadow-2xl shadow-primary/20 border-2 border-white dark:border-dark-border"
                whileHover={{ scale: 1.03, rotate: -1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img
                  src="/images/profile.png"
                  alt="Surendra Giri"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
              </motion.div>
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 bg-white dark:bg-dark-surface border border-gray-100 dark:border-dark-border rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="text-2xl">🇳🇵</span>
                <div>
                  <p className="text-xs font-bold text-gray-900 dark:text-white">Based in Nepal</p>
                  <p className="text-[10px] text-gray-400">Open to Remote</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Bio + stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <p className="text-gray-600 dark:text-dark-muted leading-relaxed text-base">{t('about.bio1')}</p>
            <p className="text-gray-600 dark:text-dark-muted leading-relaxed text-base">{t('about.bio2')}</p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map(({ key, labelKey }) => (
                <div key={key} className="text-center p-4 rounded-2xl bg-gray-50 dark:bg-dark-bg border border-gray-100 dark:border-dark-border">
                  <p className="text-2xl font-heading font-black text-gradient">{t(`about.${key}`)}</p>
                  <p className="text-xs text-gray-500 dark:text-dark-muted mt-1">{t(`about.${labelKey}`)}</p>
                </div>
              ))}
            </div>

            <a href="https://drive.google.com/file/d/1gAa9cMQYwmPUETuNwXI-rtQssOwiWYVG/view?usp=sharing" download className="btn-primary flex w-fit justify-center mt-4">
              📄 {t('about.download_cv')}
            </a>
          </motion.div>
        </div>

        {/* Skills marquee */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-8 text-center">
            {t('about.skills_title')}
          </h3>
          <SkillMarquee />
        </div>
      </div>
    </SectionWrapper>
  );
}
