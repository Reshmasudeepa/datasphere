import { Link } from 'react-router-dom';
import { Mail, MapPin, HelpCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-gray-800">Datasphere</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm mb-4">
              AI-powered hiring enablement platform helping job seekers accelerate their career
              growth with personalized job recommendations, intelligent resume optimization, and
              comprehensive interview preparation.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="mailto:support@aidatasphere.com"
                className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-200 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-200 transition-colors"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/features', label: 'Features' },
                { to: '/pricing', label: 'Pricing' },
                { to: '/news', label: 'News' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="footer-link text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                { to: '/services/daily-job-updates', label: 'Daily Job Updates' },
                { to: '/services/ai-resume-builder', label: 'AI Resume Builder' },
                { to: '/services/ai-mock-interview', label: 'AI Mock Interviews' },
                { to: '/services/interview-prep', label: 'Interview Prep' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="footer-link text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:support@aidatasphere.com"
                  className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
                >
                  support@aidatasphere.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-600 text-sm">York, PA 17402, USA</span>
              </li>
            </ul>
            {/* Help Message Box */}
            <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-100">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Need help?</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Our support team responds within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} AI Datasphere. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="#"
                className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="#"
                className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
