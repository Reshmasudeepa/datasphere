import { Link } from 'react-router-dom';
import { ArrowRight, Play, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-16 md:py-24">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 min-w-0 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-sm font-medium text-blue-700">AI-Powered Career Platform</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl leading-tight">
              Accelerate your Career with{' '}
              <span className="text-blue-600">AI-Powered Job Search</span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-gray-600 leading-relaxed">
              Transform your job search with personalized recommendations, intelligent resume
              optimization, and AI-driven interview preparation.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-4 justify-center lg:justify-start">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-blue-700"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50"
              >
                <Play className="w-4 h-4 text-blue-600 fill-blue-600" />
                Explore Platform
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
              {/* Avatar Stack + Professionals */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-500">+</span>
                  </div>
                </div>
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">10,000+</span> professionals
                </span>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${star <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-yellow-400 fill-yellow-400'}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-900">4.9</span>
                <span className="text-sm text-gray-500">rating</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-shrink-0 w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="https://thumbs.dreamstime.com/b/indian-business-woman-file-standing-meeting-room-indian-business-woman-holding-file-office-hallway-369423652.jpg"
                alt="Professional in office"
                className="w-full h-auto object-cover transition-transform duration-300 hover:scale-[1.02]"
                loading="lazy"
                width="420"
                height="280"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
