import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { BookOpen, Rocket } from 'lucide-react';

export function JourneyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-4">
                Your Career Journey
              </h1>
              <p className="text-xl text-gray-700 mt-6 max-w-3xl mx-auto">
                A structured, AI-powered pathway from job search to career success. We guide you
                through every step of your professional journey.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Semester 1 */}
              <div className="bg-blue-900 rounded-lg p-8 text-white relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <BookOpen className="w-8 h-8 text-yellow-500" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Phase 1: Assessment & Foundation</h3>
                <p className="text-gray-200 mb-6">
                  Begin your journey with comprehensive skill assessment and foundational learning
                  to identify your strengths and areas for growth.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-indigo-300 mr-2">•</span>
                    <span>AI-powered skill assessment and gap analysis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-300 mr-2">•</span>
                    <span>Personalized learning roadmap</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-300 mr-2">•</span>
                    <span>Resume optimization and portfolio building</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-300 mr-2">•</span>
                    <span>Real-time progress monitoring</span>
                  </li>
                </ul>
              </div>

              {/* Semester 2 */}
              <div className="bg-indigo-100 rounded-lg p-8 text-blue-900 relative overflow-hidden border-2 border-indigo-200">
                <div className="absolute top-4 right-4">
                  <Rocket className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Phase 2: Advanced Preparation</h3>
                <p className="text-indigo-800 mb-6">
                  Master interview techniques, practice with real-world scenarios, and refine your
                  professional presence.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Advanced interview preparation modules</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>AI-powered mock interview sessions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Industry-specific Q&A databases</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    <span>Job application strategy and tracking</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
