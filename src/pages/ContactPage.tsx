import { useState } from 'react';
import { MapPin, Mail, Headphones, Check } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic can be wired to an API later
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page title section */}
        <div className="text-center mb-12">
          <p className="inline-block px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mb-6">
            We're here to help
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Get in touch</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Have questions about our platform? Our team is here to help. Reach out and we'll respond quickly.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg">
            <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
            <a
              href="https://maps.google.com/?q=York+PA+17402"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              York, PA 17402, USA
            </a>
            <p className="text-sm text-gray-500 mt-1">Our headquarters</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg">
            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
            <a
              href="mailto:support@aidatasphere.com"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              support@aidatasphere.com
            </a>
            <p className="text-sm text-gray-500 mt-1">Drop us a line anytime</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg">
            <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
              <Headphones className="w-6 h-6 text-violet-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Support</h3>
            <span className="text-primary-600 font-medium">Quick response times</span>
            <p className="text-sm text-gray-500 mt-1">Usually within 24 hours</p>
          </div>
        </div>

        {/* Form + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Send us a message */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Send us a message</h2>
            <p className="text-gray-500 mb-6">Fill out the form below and we'll get back to you shortly.</p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all duration-200 shadow-md"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Why choose AI Datasphere */}
          <div className="bg-gradient-to-br from-indigo-800 to-blue-900 rounded-xl p-8 text-white h-fit">
            <h2 className="text-xl font-bold mb-6">Why choose AI Datasphere?</h2>
            <ul className="space-y-4">
              {[
                'Personalized job recommendations',
                'AI-powered resume optimization',
                'Mock interview practice with feedback',
                'Daily curated job alerts',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
