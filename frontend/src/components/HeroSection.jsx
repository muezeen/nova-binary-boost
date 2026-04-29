import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: 'easeOut',
    },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: 'easeOut',
      delay: 0.35,
    },
  },
};

function HeroSection({ headline, subtitle, cta_label, img_src }) {
  const ArrowRight = Icons?.ArrowRight || Icons.HelpCircle;
  const Sparkles = Icons?.Sparkles || Icons.Star;

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#0a0c1b] flex items-center">

      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0c1b] via-[#0f1235] to-[#1e1b4b] opacity-100" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-indigo-700/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-violet-800/10 blur-[80px] pointer-events-none" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{}}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#818CF8" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-40 w-full max-w-screen-xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16">

          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-8 max-w-2xl">

            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium font-jakarta"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              School Management Reimagined
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-jakarta font-extrabold text-5xl md:text-6xl leading-[1.08] tracking-tight text-white"
            >
              {headline || (
                <>
                  The Smarter Way
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300">
                    to Run Your School
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-jakarta text-xl md:text-2xl text-indigo-100/70 leading-relaxed max-w-xl"
            >
              {subtitle || 'Momentum unifies student records, attendance, grades, scheduling, and parent communication into one elegant, powerful platform.'}
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-jakarta font-semibold text-lg shadow-lg shadow-indigo-700/40 hover:shadow-indigo-500/60 transition-all duration-300 w-full sm:w-auto justify-center"
              >
                <span className="absolute inset-0 rounded-full bg-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" />
                {cta_label || 'Start Free Trial'}
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-indigo-500/40 text-indigo-200 hover:text-white hover:border-indigo-400/70 font-jakarta font-medium text-lg transition-all duration-300 backdrop-blur-sm bg-white/5 w-full sm:w-auto justify-center"
              >
                Watch Demo
              </motion.button>
            </motion.div>

            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-6 pt-2"
            >
              {[
                { label: '12,000+', sub: 'Students Managed' },
                { label: '98%', sub: 'Uptime SLA' },
                { label: '4.9★', sub: 'Admin Rating' },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="font-jakarta font-bold text-xl text-white">{stat.label}</div>
                  <div className="font-jakarta text-xs text-indigo-300/70 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="flex-shrink-0 w-full md:w-[480px] lg:w-[540px]"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-indigo-500/30 to-violet-600/20 blur-2xl scale-105" />
              <div className="relative rounded-[20px] overflow-hidden border border-indigo-500/20 shadow-2xl shadow-indigo-900/60 bg-white/5 backdrop-blur-sm">
                <img
                  src={img_src || 'img{{school management dashboard analytics indigo deep space}'}
                  alt="School management dashboard interface"
                  className="w-full h-auto object-cover block"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/540x380/1e1b4b/818cf8?text=Momentum+Dashboard';
                  }}
                />

                <div className="absolute top-4 left-4 flex gap-2">
                  {['bg-red-400', 'bg-yellow-400', 'bg-green-400'].map((c) => (
                    <div key={c} className={`w-3 h-3 rounded-full ${c} opacity-80`} />
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1, duration: 0.6, ease: 'easeOut' }}
                  className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-white/10 backdrop-blur-md border border-white/20 shadow-lg"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-jakarta text-white text-xs font-medium">247 Active Sessions</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3, duration: 0.6, ease: 'easeOut' }}
                  className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-indigo-600/80 backdrop-blur-md border border-indigo-400/30 shadow-lg"
                >
                  <span className="font-jakarta text-white text-xs font-semibold">Attendance 96.4%</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
