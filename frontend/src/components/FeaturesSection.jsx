import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultFeatures = [
  {
    id: 'student-management',
    icon: 'Users',
    title: 'Student Management',
    description: 'Centralize every student profile, enrollment record, and academic history in one unified dashboard. Effortlessly manage cohorts, track progress, and surface insights at a glance.',
  },
  {
    id: 'teacher-management',
    icon: 'GraduationCap',
    title: 'Teacher Management',
    description: 'Onboard educators, assign subjects, and monitor workloads with precision. Streamlined tools for performance reviews, certifications, and department coordination.',
  },
  {
    id: 'attendance',
    icon: 'CalendarCheck',
    title: 'Attendance Tracking',
    description: 'Automate daily roll calls with real-time digital registers. Instant alerts for chronic absences, exportable reports, and full compliance-ready audit trails.',
  },
  {
    id: 'grades',
    icon: 'BarChart2',
    title: 'Grades & Assessment',
    description: 'Configure custom grading rubrics, publish results instantly, and generate detailed transcripts. Analytics highlight learning gaps before they become systemic issues.',
  },
  {
    id: 'scheduling',
    icon: 'Clock',
    title: 'Smart Scheduling',
    description: 'Build conflict-free timetables with intelligent drag-and-drop tools. Sync classrooms, staff availability, and curriculum requirements in minutes, not hours.',
  },
  {
    id: 'parent-portal',
    icon: 'MessageSquare',
    title: 'Parent Portal',
    description: 'Give families transparent, real-time access to attendance, grades, and announcements. Foster school-home partnerships through secure, two-way messaging.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

function FeatureCard({ feature }) {
  const IconComponent = Icons[feature.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="relative flex flex-col items-center text-center rounded-[20px] p-10 bg-white/5 backdrop-blur-[20px] border border-white/10 shadow-[0_8px_40px_rgba(99,102,241,0.18)] overflow-hidden group"
    >
      <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/5 pointer-events-none" />

      <div className="mb-6 flex items-center justify-center w-14 h-14 rounded-[14px] bg-gradient-to-br from-indigo-500/30 to-violet-600/20 border border-indigo-400/20 shadow-[0_0_20px_rgba(129,140,248,0.25)]">
        <IconComponent
          size={24}
          strokeWidth={1.8}
          className="text-indigo-300"
        />
      </div>

      <h3 className="font-semibold text-xl text-white tracking-tight mb-3 font-jakarta">
        {feature.title}
      </h3>

      <p className="text-sm leading-relaxed text-indigo-200/70 font-jakarta flex-1">
        {feature.description}
      </p>

      <div className="mt-8 w-16 h-[2px] rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 opacity-70 group-hover:w-24 group-hover:opacity-100 transition-all duration-500" />
    </motion.div>
  );
}

function FeaturesSection({ features }) {
  const items = Array.isArray(features) && features.length > 0 ? features : defaultFeatures;

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0e2e] via-[#131033] to-[#0c0b25] -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-indigo-600/10 blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-violet-700/8 blur-[100px] -z-10" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-semibold tracking-widest uppercase mb-5 font-jakarta">
            <Icons.Layers size={13} strokeWidth={2} />
            Platform Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight font-jakarta">
            Everything your institution
            <span className="block mt-1 bg-gradient-to-r from-indigo-300 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
              needs to excel
            </span>
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-indigo-200/60 text-base leading-relaxed font-jakarta">
            Momentum brings every aspect of school administration into a single, elegant system — reducing friction and elevating outcomes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {items.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturesSection;
