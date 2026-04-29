import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_FOOTER_LINKS = [
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Contact', route: '/contact' },
];

const DEFAULT_LOGO_TEXT = 'Momentum';

const SOCIAL_LINKS = [
  { icon: 'Twitter', href: '#', label: 'Twitter' },
  { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
  { icon: 'Github', href: '#', label: 'GitHub' },
];

function Footer({ footer_links = DEFAULT_FOOTER_LINKS, logo_text = DEFAULT_LOGO_TEXT }) {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full z-40 px-4 md:px-10 py-4"
    >
      <div
        className="
          max-w-screen-xl mx-auto
          rounded-[20px]
          bg-white/5
          backdrop-blur-md
          border border-white/10
          shadow-lg
          px-8 md:px-10 py-6
        "
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/30 border border-indigo-400/30 flex items-center justify-center flex-shrink-0">
              <Icons.GraduationCap className="w-4 h-4 text-indigo-300" strokeWidth={1.8} />
            </div>
            <span className="text-lg font-bold tracking-tight text-white font-jakarta">
              {logo_text}
            </span>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
              {footer_links.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.route}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="
                    relative text-sm font-medium text-indigo-200/70
                    hover:text-indigo-100
                    transition-colors duration-200
                    after:absolute after:left-0 after:-bottom-0.5
                    after:w-0 after:h-px after:bg-indigo-400
                    after:transition-all after:duration-200
                    hover:after:w-full
                    font-jakarta
                  "
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = Icons[social.icon] || Icons.HelpCircle;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.15, y: -1 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="
                      w-7 h-7 rounded-lg
                      bg-white/5 border border-white/10
                      flex items-center justify-center
                      text-indigo-300/60 hover:text-indigo-200
                      hover:bg-white/10 hover:border-white/20
                      transition-colors duration-200
                    "
                  >
                    <IconComponent className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </motion.a>
                );
              })}
            </div>

            <p className="text-xs text-indigo-200/30 font-jakarta tracking-wide">
              &copy; {currentYear} {logo_text}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;
