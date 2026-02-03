import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';

export function KnowYourselfPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-blue-900 mb-6">Platform Features</h1>
            <p className="text-xl text-gray-700">
              Explore the powerful features and tools that help you succeed in your job search and
              career development.
            </p>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
