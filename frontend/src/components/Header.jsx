import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Attendance', href: '#attendance' },
  { label: 'Grades', href: '#grades' },
  { label: 'Parent Portal', href: '#portal' },
  { label: 'Pricing', href: '#pricing' },
];

const DEFAULT_CTA_LABEL = 'Get Started Free';
const DEFAULT_LOGO_TEXT = 'Momentum';

export default function Header({
  nav_links = DEFAULT_NAV_LINKS,
  cta_label = DEFAULT_CTA_LABEL,
  logo_text = DEFAULT_LOGO_TEXT,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;
  const GraduationCapIcon = Icons?.GraduationCap || Icons.Layout;

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
      transition={{ duration: 0.52, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3'
          : 'py-5'
      }`}
      role="banner"
    >
      <div
        className={`mx-auto max-w-screen-xl px-6 md:px-10 transition-all duration-500 rounded-[20px] ${
          scrolled
            ? 'bg-white/8 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-indigo-950/30 mx-4 md:mx-8'
            : 'bg-transparent mx-0'
        }`}
      >
        <div className="flex items-center justify-between h-16">

          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-xl"
            aria-label={`${logo_text} home`}
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-700/30 group-hover:shadow-indigo-500/50 transition-shadow duration-300">
              <GraduationCapIcon size={18} className="text-white" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-white font-jakarta">
              {logo_text}
              <span className="text-indigo-400">.</span>
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {nav_links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-xl transition-colors duration-200 hover:bg-white/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 group"
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-indigo-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#login"
              className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors duration-200 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Sign in
            </a>
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="relative px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-full shadow-lg shadow-indigo-700/40 hover:shadow-indigo-500/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent overflow-hidden group"
              aria-label={cta_label}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              <span className="relative">{cta_label}</span>
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <XIcon size={20} strokeWidth={2} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <MenuIcon size={20} strokeWidth={2} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            className="md:hidden mx-4 mt-2 rounded-[20px] bg-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-indigo-950/40 overflow-hidden"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col px-4 py-5 gap-1">
              {nav_links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: i * 0.05, ease: 'easeOut' }}
                  className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/8 rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-3 pt-3 border-t border-white/8 flex flex-col gap-2">
                <a
                  href="#login"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-semibold text-slate-300 hover:text-white text-center rounded-xl hover:bg-white/8 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  Sign in
                </a>
                <a
                  href="#cta"
                  onClick={() => setMobileOpen(false)}
                  className="px-5 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 text-center rounded-full shadow-lg shadow-indigo-700/30 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {cta_label}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
