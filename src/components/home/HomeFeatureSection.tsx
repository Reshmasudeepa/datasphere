import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, FileText, MessageSquare, BookOpen } from 'lucide-react';

const FEATURES = [
  {
    title: 'Daily Job Updates',
    description:
      'Personalized job recommendations based on your role, domain, and preferences. Never miss the right opportunity.',
    link: '/services/daily-job-updates',
    icon: Bell,
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80',
  },
  {
    title: 'AI Resume Builder',
    description:
      'Create ATS-optimized resumes aligned with real job requirements. Get noticed by recruiters.',
    link: '/services/ai-resume-builder',
    icon: FileText,
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80',
  },
  {
    title: 'AI Mock Interviews',
    description:
      'Practice with AI-driven feedback in a realistic hiring environment. Build confidence and clarity.',
    link: '/services/ai-mock-interview',
    icon: MessageSquare,
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=600&q=80',
  },
  {
    title: 'Interview Prep',
    description:
      'Structured technical interview preparation based on actual job requirements. Roadmaps and Q&A banks.',
    link: '/services/interview-prep',
    icon: BookOpen,
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80',
  },
];

function FeatureCard({
  feature,
  className = '',
  fullWidth = false,
  isVisible = true,
  delay = 0,
}: {
  feature: (typeof FEATURES)[0];
  className?: string;
  fullWidth?: boolean;
  isVisible?: boolean;
  delay?: number;
}) {
  const Icon = feature.icon;
  return (
    <Link
      to={feature.link}
      className={`group flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all duration-500 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${fullWidth ? 'w-full' : 'flex-shrink-0 w-[340px] snap-center'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
        <img
          src={feature.image}
          alt={feature.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-50 transition-colors group-hover:bg-primary-100">
          <Icon className="h-6 w-6 text-primary-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
          {feature.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {feature.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 group-hover:gap-2 transition-all">
          Learn more
          <ArrowRight className="h-4 w-4 shrink-0" />
        </span>
      </div>
    </Link>
  );
}

export function HomeFeatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div
            className={`mb-12 text-center md:mb-14 transition-all duration-700 ease-out ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="inline-block px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-4">
              Powerful Features
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              Everything you need to succeed
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed">
              AI Datasphere helps students and professionals land roles at top companies with
              personalized resume support, mock interviews, and daily job matching.
            </p>
          </div>

          {/* Desktop: horizontal auto-scroll marquee */}
          <div
            className="hidden lg:block overflow-hidden w-full"
            aria-label="Feature cards"
          >
            <div
              className="flex gap-6 home-feature-marquee-track"
              style={{
                width: 'max-content',
                animation: 'homeFeatureMarquee 60s linear infinite',
              }}
            >
              {/* First set of cards */}
              <div className="flex gap-6 shrink-0">
                {FEATURES.map((feature, i) => (
                  <FeatureCard
                    key={`a-${feature.title}`}
                    feature={feature}
                    isVisible={isInView}
                    delay={200 + i * 100}
                  />
                ))}
              </div>
              {/* Duplicate set for seamless loop */}
              <div className="flex gap-6 shrink-0">
                {FEATURES.map((feature, i) => (
                  <FeatureCard
                    key={`b-${feature.title}`}
                    feature={feature}
                    isVisible={isInView}
                    delay={200 + i * 100}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile / tablet: static grid with scroll reveal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-6">
            {FEATURES.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                fullWidth
                isVisible={isInView}
                delay={200 + i * 80}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .home-feature-marquee-track {
          will-change: transform;
        }
        .home-feature-marquee-track:hover,
        .home-feature-marquee-track:focus-within {
          animation-play-state: paused !important;
        }
        @keyframes homeFeatureMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 12px)); }
        }
      `}</style>
    </section>
  );
}
