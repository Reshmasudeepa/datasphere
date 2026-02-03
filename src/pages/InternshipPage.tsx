import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import {
  Search,
  Monitor,
  Globe,
  Brain,
  Wrench,
  Keyboard,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface InternshipDomain {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const domains: InternshipDomain[] = [
  {
    title: 'Data Engineering',
    icon: Search,
    description: 'Work with large datasets, ETL processes, and data pipelines.',
  },
  {
    title: 'Full Stack Development',
    icon: Monitor,
    description: 'Build complete web applications with front-end and back-end technologies.',
  },
  {
    title: 'Sales Force',
    icon: Globe,
    description: "Develop solutions on the world's leading CRM platform.",
  },
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    description: 'Create intelligent systems and predictive models.',
  },
  {
    title: 'DevOps',
    icon: Wrench,
    description: 'Streamline development processes and manage cloud infrastructure.',
  },
  {
    title: 'FinTech',
    icon: Keyboard,
    description: 'Develop innovative solutions for the financial technology sector.',
  },
];

export function InternshipPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-20 bg-gradient-to-b from-indigo-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6">
              Career Development Programs
            </h1>
            <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
              Explore specialized career tracks across cutting-edge technology domains. Our
              comprehensive programs provide hands-on experience and industry-relevant skills to
              accelerate your career growth.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {domains.map((domain) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={domain.title}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-blue-900 mb-3">{domain.title}</h3>
                    <p className="text-gray-600">{domain.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mb-8">
              <p className="text-lg text-gray-700 mb-6">
                Gain practical experience, build your professional network, and develop the skills
                that top employers are looking for. Start your journey to career success today.
              </p>
              <Link
                to="/register"
                className="inline-block bg-blue-900 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-blue-800 transition-colors"
              >
                Get Started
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
