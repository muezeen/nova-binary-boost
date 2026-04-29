import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

export default function CTASection({ cta_label = 'Start Your Free Trial', cta_note = 'No credit card required. Setup in minutes.' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative w-full py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.18)_0%,_transparent_70%)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center gap-8"
      >
        <div className="rounded-[20px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_64px_0_rgba(99,102,241,0.18)] px-10 py-14 md:px-16 md:py-16 w-full flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            <span className="inline-flex items-center gap-2 text-indigo-300 text-xs font-semibold tracking-widest uppercase bg-indigo-500/10 border border-indigo-400/20 rounded-full px-4 py-1.5">
              <Icons.Zap size={13} className="text-indigo-400" />
              Ready to transform your school?
            </span>
            <h2 className="font-jakarta text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
              Everything your school needs,{' '}
              <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                in one place.
              </span>
            </h2>
            <p className="font-jakarta text-base md:text-lg text-indigo-100/70 leading-relaxed max-w-md">
              Join thousands of administrators, teachers, and parents who run smarter schools with Momentum. Manage students, grades, attendance, and communication effortlessly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-col items-center gap-3 w-full"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              className="relative inline-flex items-center justify-center gap-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-jakarta font-semibold text-base md:text-lg px-10 py-4 shadow-[0_0_32px_0_rgba(99,102,241,0.45)] hover:shadow-[0_0_52px_0_rgba(99,102,241,0.7)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-950 w-full max-w-xs"
              aria-label={cta_label}
            >
              <Icons.ArrowRight size={18} className="shrink-0" />
              {cta_label}
            </motion.button>
            {cta_note && (
              <p className="font-jakarta text-sm text-indigo-300/60 tracking-wide">
                {cta_note}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: 'easeOut' }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/8 pt-6 w-full"
          >
            {[
              { icon: 'ShieldCheck', label: 'SOC 2 Compliant' },
              { icon: 'Lock', label: 'Data Encrypted' },
              { icon: 'Users', label: '10,000+ Schools' },
            ].map(({ icon, label }) => {
              const Icon = Icons[icon] || Icons.HelpCircle;
              return (
                <span key={label} className="flex items-center gap-1.5 text-indigo-300/60 text-xs font-jakarta font-medium">
                  <Icon size={13} className="text-indigo-400/70" />
                  {label}
                </span>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}