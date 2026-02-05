import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const ICON_SIZE = 36;

const ServiceIcon = ({ type, className = '' }: { type: string; className?: string }) => {
  const common = { width: ICON_SIZE, height: ICON_SIZE, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, xmlns: 'http://www.w3.org/2000/svg', className: `transition-colors duration-250 ease-in-out ${className}` };
  switch (type) {
    case 'bell':
      return (
        <svg {...common}>
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case 'document':
      return (
        <svg {...common}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...common}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M8 7h8M8 11h8" />
        </svg>
      );
    case 'liveAssistant':
      return (
        <svg {...common}>
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          <path d="M5 3v4" />
          <path d="M3 5h4" />
          <path d="M19 17v4" />
          <path d="M17 19h4" />
        </svg>
      );
    default:
      return null;
  }
};

const SERVICES = [
  { to: '/services/daily-job-updates', heading: 'Daily Job Updates', description: 'Personalized job alerts matched to your profile.', iconKey: 'bell', color: 'text-emerald-600', colorHover: 'group-hover:text-emerald-700', bgHover: 'group-hover:bg-emerald-500/10' },
  { to: '/services/ai-resume-builder', heading: 'AI Resume Builder', description: 'ATS-optimized resumes that get you noticed.', iconKey: 'document', color: 'text-violet-600', colorHover: 'group-hover:text-violet-700', bgHover: 'group-hover:bg-violet-500/10' },
  { to: '/services/ai-mock-interview', heading: 'AI Mock Interviews', description: 'Practice with AI and get detailed feedback.', iconKey: 'chat', color: 'text-teal-600', colorHover: 'group-hover:text-teal-700', bgHover: 'group-hover:bg-teal-500/10' },
  { to: '/services/interview-prep', heading: 'Interview Prep', description: 'Roadmaps, question banks, and progress tracking.', iconKey: 'book', color: 'text-orange-600', colorHover: 'group-hover:text-orange-700', bgHover: 'group-hover:bg-orange-500/10' },
  { to: '/services/live-interview-ai-assistant', heading: 'Live Interview AI Assistant', description: 'Real-time AI guidance during your actual interview.', iconKey: 'liveAssistant', color: 'text-sky-600', colorHover: 'group-hover:text-sky-700', bgHover: 'group-hover:bg-sky-500/10' },
];

const SCROLL_THRESHOLD = 8;
const NAV_TRANSITION_MS = 280;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y <= SCROLL_THRESHOLD) {
          setNavVisible(true);
        } else if (y > lastScrollY.current) {
          setNavVisible(false);
        } else {
          setNavVisible(true);
        }
        lastScrollY.current = y;
        ticking.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-transform duration-300 ease-out py-3 px-4 bg-transparent"
      style={{
        transform: navVisible ? 'translateY(0)' : 'translateY(-120%)',
        transitionDuration: `${NAV_TRANSITION_MS}ms`,
      }}
    >
      <nav className="max-w-7xl mx-auto bg-white rounded-full border border-gray-200 shadow-lg px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Codaptics Home">
            <span className="overflow-hidden rounded-xl flex-shrink-0">
              <img
                src="/logo.png"
                alt=""
                className="h-8 w-auto object-contain opacity-100"
              />
            </span>
            <div className="flex flex-col justify-center leading-tight gap-0">
              <span className="text-base font-semibold text-gray-900 tracking-normal">Codaptics</span>
              <span className="text-[11px] font-normal text-sky-500 tracking-wider">• TALENT SOLUTIONS</span>
            </div>
          </Link>

          {/* Desktop Navigation - centered */}
          <div className="hidden lg:flex items-center justify-center gap-6 flex-1">
            <Link
              to="/features"
              className="text-[14px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Features
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-[14px] font-medium transition-colors duration-200 ${isServicesOpen
                  ? 'text-gray-900'
                  : 'text-gray-700 hover:text-gray-900'
                  }`}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown panel - 3+2 grid, centered */}
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 transition-opacity duration-200 ease-out ${isServicesOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
                role="menu"
                aria-label="Services"
              >
                <div className={`w-[min(36rem,calc(100vw-2rem))] bg-white shadow-xl rounded-xl border border-gray-200 overflow-hidden transition-all duration-200 ${isServicesOpen ? 'translate-y-0' : '-translate-y-1'}`}>
                  <div className="p-6">
                    {/* Row 1: 3 items */}
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {SERVICES.slice(0, 3).map(({ to, heading, description, iconKey, color, colorHover, bgHover }) => (
                        <Link
                          key={to}
                          to={to}
                          role="menuitem"
                          className={`group flex flex-col items-center text-center p-5 rounded-lg transition-all duration-250 ease-in-out min-h-[140px] justify-center ${bgHover}`}
                        >
                          <div className={`flex items-center justify-center w-9 h-9 mb-4 ${color} ${colorHover}`}>
                            <ServiceIcon type={iconKey} />
                          </div>
                          <div className="font-semibold text-gray-900 text-sm mb-1">{heading}</div>
                          <div className="text-xs text-gray-500 leading-snug">{description}</div>
                        </Link>
                      ))}
                    </div>
                    {/* Row 2: 2 items, horizontally centered */}
                    <div className="flex justify-center gap-3">
                      {SERVICES.slice(3, 5).map(({ to, heading, description, iconKey, color, colorHover, bgHover }) => (
                        <Link
                          key={to}
                          to={to}
                          role="menuitem"
                          className={`group flex flex-col items-center text-center p-5 rounded-lg transition-all duration-250 ease-in-out min-h-[140px] justify-center w-[calc((100%-1.5rem)/3)] shrink-0 ${bgHover}`}
                        >
                          <div className={`flex items-center justify-center w-9 h-9 mb-4 ${color} ${colorHover}`}>
                            <ServiceIcon type={iconKey} />
                          </div>
                          <div className="font-semibold text-gray-900 text-sm mb-1">{heading}</div>
                          <div className="text-xs text-gray-500 leading-snug">{description}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/pricing"
              className="text-[14px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Pricing
            </Link>

            <Link
              to="/blog"
              className="text-[14px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              News
            </Link>

            <Link
              to="/contact"
              className="text-[14px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Contact
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
           
            <Link
              to="/login"
              className="text-[14px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Sign in
            </Link>
          
            <Link
              to="/register"
              className="px-4 py-2 text-[14px] font-semibold text-white bg-primary-600 rounded-full hover:bg-primary-700 transition-colors duration-200"
            >
              GET STARTED
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 mt-4 border-t border-gray-200 space-y-2">
            <Link
              to="/features"
              className="block px-4 py-3 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <div>
              <button
                className="w-full flex items-center justify-between px-4 py-3 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200"
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isMobileServicesOpen && (
                <div className="pl-2 space-y-1 mt-1">
                  {SERVICES.map(({ to, heading, description, iconKey, color }) => (
                    <Link
                      key={to}
                      to={to}
                      className="flex items-start gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                    >
                      <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${color}`}>
                        <ServiceIcon type={iconKey} />
                      </div>
                      <div>
                        <span className="font-medium text-gray-900 block">{heading}</span>
                        <span className="text-xs text-gray-500 mt-0.5 block">{description}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/enterprise"
              className="block px-4 py-3 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Enterprise
            </Link>
            <Link
              to="/resources"
              className="block px-4 py-3 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Resources
            </Link>
            <Link
              to="/pricing"
              className="block px-4 py-3 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg font-medium transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="pt-4 mt-4 border-t border-gray-200 flex flex-col gap-2">
              <Link
                to="/login"
                className="block px-4 py-3 text-center text-[14px] font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign in
              </Link>
              <Link
                to="/demo"
                className="block px-4 py-3 text-center text-[14px] font-semibold text-primary-600 border-2 border-primary-600 rounded-lg transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                REQUEST A DEMO
              </Link>
              <Link
                to="/register"
                className="block px-4 py-3 text-center text-[14px] font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                GET STARTED
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}