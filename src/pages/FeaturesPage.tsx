import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { FileText, MessageCircle, Bell, BarChart3, ArrowRight } from 'lucide-react';
import ResumePng from './Resume.png';
import InterviewPrep from './Job Interview.png';
import JobUpdates from './Job Calendar.png';
import GraduationBook from './GraduationBook.png';

const features = [
  {
    icon: FileText,
    title: 'AI Resume Builder',
    description:
      'Create ATS-optimized resumes aligned with real job requirements. Get noticed by recruiters and pass screening systems.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80',
    link: '/services/ai-resume-builder',
  },
  {
    icon: MessageCircle,
    title: 'AI Mock Interviews',
    description:
      'Practice with AI-driven feedback in a realistic hiring environment. Build confidence and articulate your strengths effectively.',
    image: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=600&q=80',
    link: '/services/ai-mock-interview',
  },
  {
    icon: Bell,
    title: 'Daily Job Updates',
    description:
      'Curated job opportunities matched to your profile. Personalized recommendations delivered daily based on your skills and goals.',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80',
    link: '/services/daily-job-updates',
  },
  {
    icon: BarChart3,
    title: 'Career Assessment',
    description:
      'Understand your strengths, interests, and skill gaps connected to real roles and career paths. Make informed career decisions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    link: '/services/interview-prep',
  },
];

const TeamIllustration = () => (
  <svg viewBox="0 0 600 400" fill="none" className="w-full h-full">
    <rect x="150" y="100" width="400" height="250" rx="8" fill="#F0F9FF" stroke="#93C5FD" strokeWidth="2" />
    <rect x="150" y="100" width="400" height="30" rx="8" fill="#3B82F6" />
    <circle cx="165" cy="115" r="4" fill="#DBEAFE" />
    <circle cx="178" cy="115" r="4" fill="#DBEAFE" />
    <circle cx="191" cy="115" r="4" fill="#DBEAFE" />
    <rect x="170" y="150" width="250" height="30" rx="15" fill="white" stroke="#93C5FD" strokeWidth="2" />
    <circle cx="400" cy="165" r="12" fill="#3B82F6" />
    <path d="M397 162 L403 168" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <rect x="170" y="200" width="100" height="80" rx="6" fill="#DBEAFE" />
    <rect x="185" y="215" width="70" height="6" rx="3" fill="#3B82F6" opacity="0.5" />
    <rect x="185" y="230" width="60" height="4" rx="2" fill="#93C5FD" />
    <rect x="185" y="240" width="65" height="4" rx="2" fill="#93C5FD" />
    <circle cx="220" cy="255" r="15" fill="#3B82F6" />
    <path d="M216 250 L226 255 L216 260 Z" fill="white" />
    <rect x="290" y="200" width="50" height="80" rx="6" fill="#E0F2FE" />
    <circle cx="315" cy="225" r="15" fill="#3B82F6" />
    <rect x="360" y="200" width="100" height="80" rx="6" fill="#DBEAFE" />
    <rect x="375" y="215" width="70" height="4" rx="2" fill="#3B82F6" opacity="0.3" />
    <rect x="375" y="225" width="60" height="4" rx="2" fill="#93C5FD" opacity="0.5" />
    <rect x="120" y="340" width="30" height="8" rx="4" fill="#3B82F6" />
    <circle cx="135" cy="344" r="5" fill="#60A5FA" />
    <rect x="160" y="335" width="20" height="15" rx="3" fill="#93C5FD" />
  </svg>
);

const FeatureIllustration = ({ index }: { index: number }) => {
  const illustrations = [
    <img src={ResumePng} alt="Resume Builder" className="w-full h-full object-contain" />,
    <img src={InterviewPrep} alt="Mock Interview" className="w-full h-full object-contain" />,
    <img src={JobUpdates} alt="Job Updates" className="w-full h-full object-contain" />,
    <img src={GraduationBook} alt="Career Assessment" className="w-full h-full object-contain" />,
  ];
  return illustrations[index] ?? illustrations[0];
};

export function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-blue-50 to-blue-50">
      <Header />

      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full">
                <span className="text-sm font-semibold text-blue-700">AI-Powered Platform</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Build Your Career with
                <span className="text-blue-600"> Smart Tools</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Transform your job search journey with our comprehensive suite of AI-powered career tools.
                From resume building to interview preparation, we've got everything you need to land your dream job.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/signup"
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-colors inline-flex items-center gap-2"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/demo"
                  className="px-8 py-3 bg-white hover:bg-gray-50 text-blue-700 font-semibold rounded-full border-2 border-blue-600 transition-colors"
                >
                  Watch Demo
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold text-blue-600">50K+</div>
                  <div className="text-sm text-gray-600 mt-1">Active Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">98%</div>
                  <div className="text-sm text-gray-600 mt-1">Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">24/7</div>
                  <div className="text-sm text-gray-600 mt-1">AI Support</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full max-w-lg mx-auto">
                <TeamIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium text-blue-600 tracking-wider uppercase mb-3">FEATURES</p>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
            Our Features & Services.
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive suite of AI-powered tools designed to accelerate your career growth
          </p>
        </div>
      </section>

      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Desktop: horizontal marquee, right to left */}
          <div className="hidden lg:block overflow-hidden w-full" aria-label="Feature cards">
            <div
              className="flex gap-6 features-marquee-track"
              style={{
                width: 'max-content',
                animation: 'featuresMarquee 70s linear infinite',
              }}
            >
              <div className="flex gap-6 shrink-0">
                {features.map((feature, index) => (
                  <Link key={`a-${feature.title}`} to={feature.link} className="group flex-shrink-0 w-[280px]">
                    <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                      <div className="w-full h-40 mb-5 flex items-center justify-center">
                        <div className="w-32 h-32">
                          <FeatureIllustration index={index} />
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-lg font-semibold text-blue-700 mb-2 text-center">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-xs leading-relaxed text-center mb-5 flex-1">
                          {feature.description}
                        </p>
                        <div className="flex justify-center">
                          <button type="button" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-full transition-colors">
                            Learn More
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="flex gap-6 shrink-0">
                {features.map((feature, index) => (
                  <Link key={`b-${feature.title}`} to={feature.link} className="group flex-shrink-0 w-[280px]">
                    <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
                      <div className="w-full h-40 mb-5 flex items-center justify-center">
                        <div className="w-32 h-32">
                          <FeatureIllustration index={index} />
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-lg font-semibold text-blue-700 mb-2 text-center">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-xs leading-relaxed text-center mb-5 flex-1">
                          {feature.description}
                        </p>
                        <div className="flex justify-center">
                          <button type="button" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-full transition-colors">
                            Learn More
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile / tablet: static grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-6">
            {features.map((feature, index) => (
              <Link key={feature.title} to={feature.link} className="group">
                <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="w-full h-40 mb-5 flex items-center justify-center">
                    <div className="w-32 h-32">
                      <FeatureIllustration index={index} />
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold text-blue-700 mb-2 text-center">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-xs leading-relaxed text-center mb-5 flex-1">
                      {feature.description}
                    </p>
                    <div className="flex justify-center">
                      <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-full transition-colors">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <style>{`
          .features-marquee-track { will-change: transform; }
          .features-marquee-track:hover,
          .features-marquee-track:focus-within { animation-play-state: paused !important; }
          @keyframes featuresMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50% - 12px)); }
          }
        `}</style>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
