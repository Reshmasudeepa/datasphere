import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { Link } from 'react-router-dom';
import { Monitor, FileText, Users, CheckSquare, BookOpen, Rocket } from 'lucide-react';

export function ExplorePage() {
  const services = [
    {
      title: 'Daily Job Updates',
      icon: Monitor,
      description:
        'Receive personalized job recommendations tailored to your skills and career goals. Never miss the perfect opportunity.',
      link: '/services/daily-job-updates',
    },
    {
      title: 'AI Resume Builder',
      icon: FileText,
      description:
        'Create ATS-optimized resumes that pass applicant tracking systems. Get noticed by recruiters and hiring managers.',
      link: '/services/ai-resume-builder',
    },
    {
      title: 'AI Mock Interview',
      icon: Users,
      description:
        'Practice with our advanced AI interviewer. Get instant feedback on your responses and improve your interview skills.',
      link: '/services/ai-mock-interview',
    },
    {
      title: 'Interview Prep',
      icon: CheckSquare,
      description:
        'Access comprehensive interview resources including role-specific questions and expert preparation tips.',
      link: '/services/interview-prep',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-bold text-blue-900 mb-4">Explore Our Platform</h1>
              <p className="text-xl text-gray-700">
                Discover all the tools and resources we offer to accelerate your career growth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.title}
                    to={service.link}
                    className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-blue-900">{service.title}</h2>
                    </div>
                    <p className="text-gray-700">{service.description}</p>
                  </Link>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Link
                to="/journey"
                className="bg-blue-900 rounded-lg p-8 text-white hover:bg-blue-800 transition-colors"
              >
                <div className="flex items-center gap-4 mb-4">
                  <BookOpen className="w-8 h-8 text-indigo-300" />
                  <h2 className="text-2xl font-bold">Your Career Journey</h2>
                </div>
                <p className="text-gray-200">
                  A structured, AI-powered pathway from job search to career success. We guide you
                  through every step.
                </p>
              </Link>

              <Link
                to="/internship"
                className="bg-indigo-100 rounded-lg p-8 text-blue-900 hover:bg-indigo-200 transition-colors border-2 border-indigo-200"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Rocket className="w-8 h-8 text-indigo-600" />
                  <h2 className="text-2xl font-bold">Career Development Programs</h2>
                </div>
                <p className="text-indigo-800">
                  Explore specialized career tracks across cutting-edge technology domains. Build
                  industry-relevant skills.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
