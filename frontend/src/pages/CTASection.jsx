import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

function CTASection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const ArrowRight = Icons?.ArrowRight || Icons.HelpCircle;
  const CheckCircle = Icons?.CheckCircle || Icons.Check;
  const Loader2 = Icons?.Loader2 || Icons.HelpCircle;
  const Zap = Icons?.Zap || Icons.Star;

  const validateEmail = (val) => {
    if (!val.trim()) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email address.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1600);
  };

  const handleChange = (e) => {
    setEmail(e.currentTarget.value);
    if (error) setError(validateEmail(e.currentTarget.value));
  };

  return (
    <section className="relative w-full py-28 md:py-36 px-6 md:px-12 overflow-hidden" id="cta" aria-labelledby="cta-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0c1b] via-[#1e1b4b] to-[#0f0e2e]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-indigo-600/20 blur-[130px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-violet-700/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-indigo-800/15 blur-[90px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-300 text-xs font-semibold tracking-widest uppercase mb-6 font-jakarta"
        >
          <Zap size={12} strokeWidth={2.2} />
          Limited Early Access
        </motion.div>

        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08] font-jakarta mb-6"
        >
          Ready to transform
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-violet-300 to-indigo-400">
            your school?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
          className="text-lg text-indigo-100/60 font-jakarta leading-relaxed mb-12 max-w-xl"
        >
          Join over 1,200 institutions already using Momentum. Start your free 30-day trial — no credit card required.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
          className="w-full max-w-lg"
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex flex-col items-center gap-4 py-10 px-8 rounded-[20px] bg-indigo-500/10 border border-indigo-400/30 backdrop-blur-md"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-emerald-400" strokeWidth={1.8} />
                </div>
                <p className="text-white font-jakarta font-semibold text-xl">You&apos;re on the list!</p>
                <p className="text-indigo-200/60 text-sm font-jakarta">
                  We&apos;ll be in touch at <span className="text-indigo-300 font-medium">{email}</span> with your early access details.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col sm:flex-row gap-3 w-full"
                aria-label="Early access sign up form"
              >
                <div className="flex-1 flex flex-col gap-1.5">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={handleChange}
                      placeholder="Enter your work email"
                      aria-label="Work email address"
                      aria-describedby={error ? 'cta-email-error' : undefined}
                      aria-invalid={!!error}
                      disabled={status === 'loading'}
                      className={`w-full px-5 py-4 rounded-full bg-white/5 backdrop-blur-sm border ${
                        error ? 'border-red-400/60' : 'border-white/15'
                      } text-white placeholder-indigo-300/40 font-jakarta text-sm focus:outline-none focus:border-indigo-400/60 focus:bg-white/8 transition-all duration-200 disabled:opacity-60`}
                    />
                  </div>
                  <AnimatePresence>
                    {error && (
                      <motion.p
                        id="cta-email-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        role="alert"
                        className="text-xs text-red-400 font-jakarta pl-4"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: status === 'loading' ? 1 : 1.04 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.97 }}
                  className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-700 text-white font-jakarta font-semibold text-sm shadow-lg shadow-indigo-700/40 hover:shadow-indigo-500/60 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 whitespace-nowrap overflow-hidden flex-shrink-0"
                  aria-label="Request early access"
                >
                  <span className="absolute inset-0 rounded-full bg-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="relative">Sending…</span>
                    </>
                  ) : (
                    <>
                      <span className="relative">Get Early Access</span>
                      <ArrowRight className="w-4 h-4 relative transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>

          {status !== 'success' && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-4 text-xs text-indigo-300/40 font-jakarta"
            >
              By signing up you agree to our Privacy Policy. No spam, ever.
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-6 mt-14"
        >
          {[
            { icon: 'Shield', text: 'SOC 2 Compliant' },
            { icon: 'Lock', text: 'End-to-End Encrypted' },
            { icon: 'Activity', text: '99.9% Uptime SLA' },
          ].map((item) => {
            const LIcon = Icons?.[item.icon] || Icons.HelpCircle;
            return (
              <div key={item.text} className="flex items-center gap-2 text-indigo-300/50">
                <LIcon size={14} strokeWidth={1.8} className="text-indigo-400/60" />
                <span className="text-xs font-jakarta font-medium tracking-wide">{item.text}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default CTASection;
