import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useTranslation } from 'react-i18next';
import { experience } from '../data/portfolioData';
import SectionWrapper from '../components/SectionWrapper';

function TimelineItem({ item, index }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`flex items-start gap-0 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Card – desktop takes half width */}
      <motion.div
        className="flex-1 md:max-w-[calc(50%-2rem)]"
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <div className="card p-6 hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-300 ml-8 md:ml-0">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl flex-shrink-0">
              {item.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-bold text-gray-900 dark:text-white text-base leading-tight">
                {item.role}
              </h3>
              <p className="text-primary text-sm font-medium mt-0.5">{item.company}</p>
              <p className="text-gray-400 dark:text-dark-muted text-xs mt-1">{item.period}</p>
              <p className="text-gray-600 dark:text-dark-muted text-sm mt-3 leading-relaxed">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/15 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Center line + dot — hidden mobile */}
      <div className="hidden md:flex flex-col items-center gap-0 flex-shrink-0 w-16">
        <motion.div
          className="w-5 h-5 rounded-full bg-primary border-4 border-white dark:border-dark-bg shadow-lg shadow-primary/40 z-10 mt-7"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2, type: 'spring', stiffness: 300 }}
        />
      </div>

      {/* Spacer for alternating */}
      <div className="hidden md:block flex-1" />
    </div>
  );
}

export default function Experience() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="experience" className="py-28 bg-white dark:bg-dark-surface">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2">Journey</p>
          <h2 className="section-heading">{t('experience.title')}</h2>
          <p className="section-sub mx-auto">{t('experience.subtitle')}</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line — desktop only */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-cyan-500/30 to-transparent" />

          {/* Mobile left line */}
          <div className="md:hidden absolute left-3.5 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-cyan-500/30 to-transparent" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
