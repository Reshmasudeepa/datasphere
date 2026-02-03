import { Hero } from '../components/home/Hero';
import { HomeFeatureSection } from '../components/home/HomeFeatureSection';
import { Stats } from '../components/home/Stats';
import { Testimonials } from '../components/home/Testimonials';
import { CTASection } from '../components/home/CTASection';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <HomeFeatureSection />
      <Stats />
      <Testimonials />
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
