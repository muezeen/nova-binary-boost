import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const defaultStats = [
  {
    id: 'schools',
    value: '1,240+',
    label: 'Schools Enrolled',
    icon: 'Building2',
  },
  {
    id: 'students',
    value: '680K+',
    label: 'Active Students',
    icon: 'GraduationCap',
  },
  {
    id: 'teachers',
    value: '42K+',
    label: 'Certified Teachers',
    icon: 'BookOpen',
  },
  {
    id: 'parents',
    value: '520K+',
    label: 'Parents Connected',
    icon: 'Users',
  },
];

function StatCard({ stat, index }) {
  const IconComponent = Icons[stat.icon] || Icons.HelpCircle;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{
        y: -8,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className="relative flex flex-col justify-between flex-1 min-w-[220px] rounded-[20px] p-8 overflow-hidden group cursor-default"
      style={{}}
    >
      <div className="absolute inset-0 rounded-[20px] bg-white/5 backdrop-blur-md border border-white/10 group-hover:border-indigo-400/40 group-hover:shadow-[0_8px_48px_0_rgba(99,102,241,0.25)] transition-all duration-300" />
      <div className="absolute inset-0 rounded-[20px] p-px">
        <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-indigo-400/20 via-transparent to-purple-400/10 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <span className="text-6xl lg:text-7xl font-bold tracking-tight text-indigo-300 leading-none font-inter">
          {stat.value}
        </span>
        <span className="text-sm font-semibold uppercase tracking-widest text-indigo-200/70 font-inter">
          {stat.label}
        </span>
      </div>

      <div className="relative z-10 flex justify-end mt-6">
        <IconComponent
          className="text-indigo-500/25 group-hover:text-indigo-400/40 transition-colors duration-300"
          size={52}
          strokeWidth={1.25}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

function StatsSection({ stats }) {
  const displayStats = Array.isArray(stats) && stats.length > 0 ? stats : defaultStats;

  return (
    <section
      className="relative w-full py-20 px-6 md:px-10 lg:px-16 overflow-hidden"
      aria-labelledby="stats-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c29] via-[#1e1b4b] to-[#1a1040]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.18),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_90%,rgba(129,140,248,0.10),transparent)]" />

      <div className="relative z-10 max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mb-4 font-inter">
            Trusted at Scale
          </span>
          <h2
            id="stats-heading"
            className="text-3xl md:text-4xl font-bold text-white leading-tight font-inter"
          >
            Numbers that speak for themselves
          </h2>
          <p className="mt-4 text-base text-indigo-200/60 max-w-xl mx-auto font-inter font-normal leading-relaxed">
            Momentum is powering education for institutions, educators, and families across the globe.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-5">
          {displayStats.map((stat, index) => (
            <StatCard key={stat.id || index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
