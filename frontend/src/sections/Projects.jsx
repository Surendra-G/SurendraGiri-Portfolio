import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import SectionWrapper from '../components/SectionWrapper';

function ProjectCard({ project, onClick }) {
  return (
    <motion.div
      className="card group cursor-pointer"
      whileHover={{ y: -6, boxShadow: '0 20px 60px -10px rgba(124,58,237,0.25)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={() => onClick(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(project)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
            <span className="text-5xl">🌸</span>
          </div>
        )}
        <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
        <div className="absolute top-3 right-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-white shadow-md`}>
            {project.category.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="font-heading font-bold text-gray-900 dark:text-white text-base leading-snug line-clamp-2">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-dark-muted leading-relaxed line-clamp-3">
          {project.description}
        </p>
        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/15 font-medium">
              {t}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-dark-border text-gray-500 dark:text-dark-muted">
              +{project.tech.length - 3}
            </span>
          )}
        </div>
        {/* Links */}
        <div className="flex gap-3 pt-2 border-t border-gray-100 dark:border-dark-border">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-dark-muted hover:text-primary transition-colors font-medium"
          >
            <FiExternalLink className="w-3.5 h-3.5" /> Link
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-dark-muted hover:text-cyan-500 transition-colors font-medium"
            >
              <FiExternalLink className="w-3.5 h-3.5" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function Modal({ project, onClose }) {
  const { t } = useTranslation();
  if (!project) return null;
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative bg-white dark:bg-dark-surface rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto z-10 shadow-2xl"
        initial={{ scale: 0.88, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.88, y: 40 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      >
        {/* Image */}
        <div className="h-56 relative overflow-hidden">
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
              <span className="text-7xl">🌸</span>
            </div>
          )}
          <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-40`} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            aria-label="Close"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-7 space-y-5">
          <div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${project.gradient} text-white`}>
              {project.category.toUpperCase()}
            </span>
            <h2 className="text-xl font-heading font-black text-gray-900 dark:text-white mt-3 leading-snug">
              {project.title}
            </h2>
          </div>
          <p className="text-gray-600 dark:text-dark-muted leading-relaxed text-sm">{project.description}</p>

          <div>
            <p className="text-xs font-bold text-gray-400 dark:text-dark-muted uppercase tracking-widest mb-3">
              {t('projects.tech_stack')}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm px-5 py-2.5">
              <FiExternalLink className="w-4 h-4" /> {t('projects.view_link')}
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm px-5 py-2.5">
                <FiExternalLink className="w-4 h-4" /> {t('projects.view_live')}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const FILTERS = ['all', 'fullstack', 'ml', 'dl'];

export default function Projects() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <SectionWrapper id="projects" className="py-28 bg-light-bg dark:bg-dark-bg">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2">Portfolio</p>
          <h2 className="section-heading">{t('projects.title')}</h2>
          <p className="section-sub mx-auto">{t('projects.subtitle')}</p>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {FILTERS.map((f) => (
            <motion.button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${filter === f
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border text-gray-600 dark:text-dark-muted hover:border-primary/40 hover:text-primary'
                }`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {t(`projects.filters.${f}`)}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <ProjectCard project={project} onClick={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </SectionWrapper>
  );
}
