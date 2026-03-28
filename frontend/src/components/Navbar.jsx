import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi';

const NAV_ITEMS = ['home', 'about', 'projects', 'experience', 'contact'];

export default function Navbar() {
  const { t } = useTranslation();
  const { isDark, toggleTheme } = useTheme();
  const { lang, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i] === 'home' ? 'hero' : NAV_ITEMS[i];
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActive(NAV_ITEMS[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (item) => {
    const id = item === 'home' ? 'hero' : item;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-surface shadow-sm' : 'bg-transparent'
          }`}
        aria-label="Main navigation"
      >
        <div className="section-container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo('home')}
            className="text-xl font-heading font-bold text-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            SG<span className="text-cyan-500">.</span>
          </motion.button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <motion.button
                key={item}
                onClick={() => scrollTo(item)}
                className={`relative text-sm font-medium transition-colors ${active === item
                  ? 'text-primary'
                  : 'text-gray-500 dark:text-dark-muted hover:text-primary'
                  }`}
                whileHover={{ y: -1 }}
              >
                {t(`nav.${item}`)}
                {active === item && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              onClick={toggleLanguage}
              className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold border border-primary/20 text-primary hover:bg-primary/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle language"
            >
              <span className={lang === 'en' ? 'opacity-100' : 'opacity-40'}>EN</span>
              <span className="text-gray-400 font-light">|</span>
              <span className={lang === 'np' ? 'opacity-100' : 'opacity-40'}>NP</span>
            </motion.button>

            <motion.button
              onClick={toggleTheme}
              className="icon-btn"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              aria-label={isDark ? 'Light mode' : 'Dark mode'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <HiSun className="w-4 h-4" />
                  </motion.span>
                ) : (
                  <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <HiMoon className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              onClick={() => setMenuOpen((v) => !v)}
              className="icon-btn md:hidden"
              whileTap={{ scale: 0.9 }}
              aria-label="Menu"
            >
              {menuOpen ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 right-0 w-72 bg-white dark:bg-dark-surface z-50 shadow-2xl flex flex-col pt-24 px-8 gap-6"
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className={`text-left text-lg font-medium transition-colors ${active === item ? 'text-primary' : 'text-gray-700 dark:text-dark-text hover:text-primary'
                    }`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ x: 6 }}
                >
                  {t(`nav.${item}`)}
                </motion.button>
              ))}
              <div className="pt-4 border-t border-gray-100 dark:border-dark-border">
                <button
                  onClick={toggleLanguage}
                  className="w-full py-2.5 rounded-full border border-primary/30 text-primary text-sm font-bold hover:bg-primary/10 transition-colors"
                >
                  {lang === 'en' ? 'Switch to नेपाली' : 'Switch to English'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
