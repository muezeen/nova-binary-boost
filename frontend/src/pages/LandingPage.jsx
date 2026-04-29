import React, { Suspense, useState } from 'react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import StatsSection from '../components/StatsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const TestimonialsSection = React.lazy(() => import('../components/TestimonialsSection'));

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Stats', href: '#stats' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#cta' },
];

const FOOTER_LINKS = [
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Contact', route: '/contact' },
];

function generateTestimonials() {
  const roles = [
    'Principal, Lincoln High School',
    'Vice Principal, Westridge Academy',
    'Head of Administration, Elmwood College',
    'Dean of Students, Northside Prep',
    'Director of Operations, Clearwater Schools',
    'Registrar, Sunrise International School',
  ];
  const quotes = [
    'Momentum completely transformed how we manage our 1,800 students. What used to take our admin team three days now takes three hours. The attendance and grade modules alone saved us thousands in manual processing.',
    'The parent portal has been a game-changer for family engagement. We have seen a 40% increase in parent participation since implementing Momentum. The interface is incredibly intuitive.',
    'I evaluated five school management platforms before choosing Momentum. Nothing else came close to the depth of features combined with such a clean, modern interface. Our teachers love it.',
    'Scheduling used to be our biggest headache at the start of every semester. With Momentum's smart scheduling tools, we built a conflict-free timetable for 60 staff in under two hours.',
    'The reporting and analytics features give us insights we never had before. We can now identify at-risk students early and intervene before small issues become big problems.',
    'Implementation was seamless and the support team was exceptional. We were fully operational within two weeks. The data migration from our legacy system was handled perfectly.',
  ];

  return roles.map((role, i) => ({
    id: faker?.string?.uuid?.() || `testimonial-${i}`,
    name: faker?.person?.fullName?.() || `Administrator ${i + 1}`,
    title: role,
    quote: quotes[i],
    avatar: `img{{professional school administrator portrait headshot ${i % 2 === 0 ? 'woman' : 'man'} corporate}}`,
    rating: 5,
  }));
}

function LandingPage() {
  const [testimonials] = useState(() => generateTestimonials());

  return (
    <div className="relative min-h-screen bg-[#0a0c1b] font-jakarta overflow-x-hidden">
      <Header
        nav_links={NAV_LINKS}
        cta_label="Get Started Free"
        logo_text="Momentum"
      />

      <main id="main-content">
        <div id="hero">
          <HeroSection
            headline={null}
            subtitle={null}
            cta_label="Start Free Trial"
            img_src="https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
          />
        </div>

        <div
          id="features"
          className="scroll-mt-20"
        >
          <FeaturesSection />
        </div>

        <div
          id="stats"
          className="scroll-mt-20"
        >
          <StatsSection />
        </div>

        <div
          id="testimonials"
          className="scroll-mt-20"
        >
          <Suspense
            fallback={
              <div className="w-full py-32 flex items-center justify-center">
                <div className="flex items-center gap-3 text-indigo-400/60">
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span className="font-jakarta text-sm">Loading testimonials…</span>
                </div>
              </div>
            }
          >
            <TestimonialsSection testimonials={testimonials} />
          </Suspense>
        </div>

        <CTASection />
      </main>

      <Footer
        footer_links={FOOTER_LINKS}
        logo_text="Momentum"
      />
    </div>
  );
}

export default LandingPage;
