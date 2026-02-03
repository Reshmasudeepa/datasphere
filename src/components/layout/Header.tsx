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
    default:
      return null;
  }
};

const SERVICES = [
  { to: '/services/daily-job-updates', heading: 'Daily Job Updates', description: 'Personalized job alerts matched to your profile.', iconKey: 'bell', color: 'text-emerald-600', colorHover: 'group-hover:text-emerald-700', bgHover: 'group-hover:bg-emerald-500/10' },
  { to: '/services/ai-resume-builder', heading: 'AI Resume Builder', description: 'ATS-optimized resumes that get you noticed.', iconKey: 'document', color: 'text-violet-600', colorHover: 'group-hover:text-violet-700', bgHover: 'group-hover:bg-violet-500/10' },
  { to: '/services/ai-mock-interview', heading: 'AI Mock Interviews', description: 'Practice with AI and get detailed feedback.', iconKey: 'chat', color: 'text-teal-600', colorHover: 'group-hover:text-teal-700', bgHover: 'group-hover:bg-teal-500/10' },
  { to: '/services/interview-prep', heading: 'Interview Prep', description: 'Roadmaps, question banks, and progress tracking.', iconKey: 'book', color: 'text-orange-600', colorHover: 'group-hover:text-orange-700', bgHover: 'group-hover:bg-orange-500/10' },
];

const SCROLL_THRESHOLD = 60;
const NAVBAR_HEIGHT = 80; // Approximate height for transform calculation

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY < SCROLL_THRESHOLD) {
            setIsNavbarVisible(true);
          } else if (currentScrollY > lastScrollY.current && currentScrollY > NAVBAR_HEIGHT) {
            setIsNavbarVisible(false);
          } else if (currentScrollY < lastScrollY.current) {
            setIsNavbarVisible(true);
          }
          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when navbar hides (prevents orphaned menus)
  useEffect(() => {
    if (!isNavbarVisible) {
      setIsServicesOpen(false);
    }
  }, [isNavbarVisible]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-[transform] duration-300 ease-out bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
      style={{ transform: isNavbarVisible ? 'translateY(0)' : 'translateY(-100%)' }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 text-white text-sm font-bold">
              AI
            </span>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 group-hover:text-gray-700 transition-colors">
              Datasphere
            </span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center justify-center flex-1 space-x-1">
            <Link
              to="/features"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              Features
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className={`flex items-center space-x-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isServicesOpen ? 'text-gray-900 bg-gray-100' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                }`}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50"
                  role="menu"
                  aria-label="Services"
                >
                  <div className="w-[min(32rem,calc(100vw-2rem))] bg-white shadow-xl rounded-xl border border-gray-200 overflow-hidden">
                    <div className="grid grid-cols-2 gap-1 p-6">
                      {SERVICES.map(({ to, heading, description, iconKey, color, colorHover, bgHover }) => (
                        <Link
                          key={to}
                          to={to}
                          role="menuitem"
                          className={`group flex flex-col items-center text-center p-5 rounded-lg transition-all duration-250 ease-in-out ${bgHover}`}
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
              )}
            </div>
            <Link
              to="/pricing"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              Pricing
            </Link>
            <Link
              to="/news"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              News
            </Link>
            <Link
              to="/contact"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              Contact
            </Link>
          </div>

          {/* Right side - Log in link + Get Started button (desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-1 bg-gray-50 rounded-xl p-4 border border-gray-100">
            <Link
              to="/features"
              className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <div>
              <button
                className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 font-medium"
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileServicesOpen && (
                <div className="mt-1 ml-4 space-y-0.5">
                  {SERVICES.map(({ to, heading, description, iconKey, color }) => (
                    <Link
                      key={to}
                      to={to}
                      className="flex items-start gap-3 px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                    >
                      <div className={`flex items-center justify-center w-9 h-9 rounded-lg shrink-0 mt-0.5 ${color}`}>
                        <ServiceIcon type={iconKey} />
                      </div>
                      <div>
                        <span className="font-medium block">{heading}</span>
                        <span className="text-xs text-gray-500 mt-0.5 block">{description}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/pricing"
              className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              to="/news"
              className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              News
            </Link>
            <Link
              to="/contact"
              className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
              <Link
                to="/login"
                className="block px-4 py-3 text-center text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="block bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-center hover:bg-blue-700 transition-all duration-200 shadow-md"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
