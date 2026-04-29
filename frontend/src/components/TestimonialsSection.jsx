import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
};

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
  exit: (dir) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    transition: { duration: 0.35, ease: 'easeIn' },
  }),
};

function TestimonialCard({ testimonial, index, isMobile }) {
  const Wrapper = isMobile ? motion.div : motion.div;
  return (
    <Wrapper
      key={testimonial.id}
      custom={index}
      variants={isMobile ? undefined : cardVariants}
      initial={isMobile ? undefined : 'hidden'}
      animate={isMobile ? undefined : 'visible'}
      exit={isMobile ? undefined : 'exit'}
      whileHover={{
        y: -6,
        boxShadow: '0 8px 48px 0 rgba(99,102,241,0.22)',
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      className="relative flex flex-col items-center gap-6 rounded-[20px] border border-indigo-400/20 bg-white/5 backdrop-blur-xl p-10 shadow-[0_4px_32px_0_rgba(49,46,129,0.18)] overflow-hidden"
    >
      <div className="absolute inset-0 rounded-[20px] pointer-events-none bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5" />
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 rounded-full ring-2 ring-indigo-400/40 ring-offset-2 ring-offset-transparent overflow-hidden shadow-[0_0_18px_2px_rgba(99,102,241,0.25)]">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/150x150/312E81/C7D2FE?text=User';
            }}
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 text-center">
        <span className="font-semibold text-base text-white tracking-wide" style={undefined}>
          {testimonial.name}
        </span>
        <span
          className="inline-block text-xs font-medium tracking-widest uppercase text-indigo-300 border-b border-indigo-400/60 pb-0.5 px-2"
        >
          {testimonial.title}
        </span>
      </div>
      <div className="flex-1 flex items-start">
        <Icons.Quote className="w-4 h-4 text-indigo-400/60 mr-2 mt-1 flex-shrink-0" />
        <p className="text-sm leading-relaxed text-indigo-100/80 italic line-clamp-4 text-center">
          {testimonial.quote}
        </p>
      </div>
      <div className="flex gap-0.5 mt-auto">
        {Array.from({ length: 5 }).map((_, i) => (
          <Icons.Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < testimonial.rating
                ? 'text-indigo-300 fill-indigo-300'
                : 'text-indigo-800'
            }`}
          />
        ))}
      </div>
    </Wrapper>
  );
}

function TestimonialsSection({ testimonials = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const total = testimonials.length;

  const goTo = (idx, dir) => {
    setDirection(dir);
    setCurrentIndex((idx + total) % total);
  };

  const handlePrev = () => goTo(currentIndex - 1, -1);
  const handleNext = () => goTo(currentIndex + 1, 1);

  if (!total) return null;

  return (
    <section className="relative w-full py-24 px-4 md:px-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c2e] via-[#1a1650] to-[#0c0a24] -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-indigo-600/10 blur-[90px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full bg-purple-700/10 blur-[80px] -z-10" />

      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col items-center gap-3 mb-16 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-indigo-300 border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 rounded-full">
            <Icons.MessageSquare className="w-3.5 h-3.5" />
            Trusted by Educators
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            What School Leaders{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
              Are Saying
            </span>
          </h2>
          <p className="max-w-xl text-indigo-200/60 text-sm md:text-base mt-1">
            Administrators and educators across hundreds of schools trust Momentum to streamline their daily operations.
          </p>
        </div>

        {isMobile ? (
          <div className="relative flex flex-col items-center gap-6">
            <div className="w-full max-w-sm overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <TestimonialCard
                    testimonial={testimonials[currentIndex]}
                    index={0}
                    isMobile
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 flex items-center justify-center hover:bg-indigo-500/25 hover:border-indigo-400/60 transition-all duration-200 active:scale-95"
              >
                <Icons.ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > currentIndex ? 1 : -1)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? 'w-6 bg-indigo-400'
                        : 'w-1.5 bg-indigo-700 hover:bg-indigo-500'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 flex items-center justify-center hover:bg-indigo-500/25 hover:border-indigo-400/60 transition-all duration-200 active:scale-95"
              >
                <Icons.ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} isMobile={false} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default TestimonialsSection;
