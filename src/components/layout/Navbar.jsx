import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { dark, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href) => {
    setOpen(false);
    setActive(href);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-slate-50/80 dark:bg-dark-bg/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-cyan-500/10 shadow-lg shadow-slate-200/20 dark:shadow-black/20 text-slate-800 dark:text-slate-100'
            : 'bg-transparent text-slate-800 dark:text-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a
              href="#hero"
              onClick={() => handleClick('#hero')}
              className="flex items-center gap-2 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                <span className="font-display font-black text-dark-bg text-sm">IA</span>
              </div>
              <span className="font-display font-bold text-lg hidden sm:block">
                <span className="gradient-text">Infant Akash</span>
              </span>
            </motion.a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map(link => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                  className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-200 relative group
                    ${active === link.href ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'}`}
                  whileHover={{ y: -1 }}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-cyan-400 rounded-full transition-all duration-300
                    ${active === link.href ? 'w-4' : 'w-0 group-hover:w-4'}`} />
                </motion.a>
              ))}

              <motion.button
                onClick={toggle}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="ml-2 p-2 rounded-lg glass text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="Toggle theme"
              >
                {dark ? <FiSun size={16} /> : <FiMoon size={16} />}
              </motion.button>

              <motion.a
                href="/resume/W_INFANT_AKASH_Resume.pdf"
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="ml-2 btn-primary text-sm py-2 px-4"
              >
                Resume
              </motion.a>
            </div>

            {/* Mobile */}
            <div className="md:hidden flex items-center gap-2">
              <motion.button onClick={toggle} whileTap={{ scale: 0.9 }}
                className="p-2 text-slate-400" aria-label="Toggle theme">
                {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
              </motion.button>
              <motion.button
                onClick={() => setOpen(!open)}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-slate-300"
                aria-label="Menu"
              >
                {open ? <FiX size={22} /> : <FiMenu size={22} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-72 z-40 bg-white/95 dark:bg-dark-surface/95 backdrop-blur-xl border-l border-slate-200 dark:border-white/10 flex flex-col pt-20 px-6"
          >
            <div className="flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                  className="px-4 py-3 rounded-xl text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-500/5 dark:hover:bg-cyan-500/10 font-body font-medium transition-all duration-200 flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                  {link.label}
                </motion.a>
              ))}
            </div>
            <motion.a
              href="/resume.pdf"
              download
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-6 btn-primary text-center"
            >
              Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
