import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { ArrowRight } from 'lucide-react';

const ICON_SIZE = 36;

/** Coloured SVG icons – same style as Contact page & Services dropdown (stroke + currentColor) */
const ColoredIcon = ({ type, className = '' }: { type: string; className?: string }) => {
  const common = {
    width: ICON_SIZE,
    height: ICON_SIZE,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    xmlns: 'http://www.w3.org/2000/svg',
    className: `transition-colors duration-250 ease-in-out ${className}`,
  };
  switch (type) {
    case 'chat':
      return (
        <svg {...common}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'mic':
      return (
        <svg {...common}>
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <path d="M12 19v4" />
          <path d="M8 23h8" />
        </svg>
      );
    case 'video':
      return (
        <svg {...common}>
          <path d="m22 8-6 4 6 4V8Z" />
          <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...common}>
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          <path d="M5 3v4" />
          <path d="M3 5h4" />
          <path d="M19 17v4" />
          <path d="M17 19h4" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    default:
      return null;
  }
};

/** Custom 3D icon images - same pattern as video-call-icon */
const CUSTOM_ICONS: Record<string, { src: string; alt: string }> = {
  video: { src: '/icons/video-call-icon.png', alt: 'Video call' },
  mic: { src: '/icons/microphone-icon.png', alt: 'Microphone' },
  chat: { src: '/icons/message-icon.png', alt: 'Message' },
  sparkles: { src: '/icons/feedback-icon.png', alt: 'Feedback' },
  successRate: { src: '/icons/success-rate-icon.png', alt: '95% Success Rate' },
  industries: { src: '/icons/industries-icon.png', alt: '25+ Industries' },
};

const avatars = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
];

export default function AIMockInterviewPage() {
  return (
    <div className="min-h-screen bg-[#EFF6FF]">
      {/* Soft light blue gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50/90 via-sky-50/60 to-blue-50/40 pointer-events-none" />
      <Header />

      {/* Hero: Conversational style with chat bubbles */}
      <section className="relative pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-100 mb-6 group/badge">
                <img
                  src={CUSTOM_ICONS.mic.src}
                  alt={CUSTOM_ICONS.mic.alt}
                  className="w-5 h-5 object-contain flex-shrink-0"
                  loading="eager"
                />
                <span className="text-sm font-bold text-blue-700">AI Mock Interview Coach</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
                Practice Like the Real Thing—{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600">
                  Without the Pressure
                </span>
              </h1>

              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                Have real conversations with our AI interviewer. Get instant feedback on your answers, 
                tone, and clarity. Build confidence before your actual interview.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5 transition-all">
                  Start Practice Session
                  <ArrowRight className="inline-block w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white text-slate-700 font-bold rounded-xl border-2 border-slate-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all">
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex -space-x-3">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      src={`${src}?w=100&h=100&fit=crop&crop=faces`}
                      alt="User"
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                  ))}
                </div>
                <div className="text-slate-600">
                  <div className="font-bold text-slate-800">6,200+</div>
                  <div className="text-sm">Practice sessions this month</div>
                </div>
              </div>
            </div>

            {/* Chat-style conversation mockup */}
            <div className="relative">
              <div className="space-y-4">
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img
                        src={CUSTOM_ICONS.chat.src}
                        alt={CUSTOM_ICONS.chat.alt}
                        className="w-full h-full object-contain"
                        loading="eager"
                      />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-5 py-4 shadow-lg border border-blue-100">
                      <p className="text-slate-700 font-medium mb-1">AI Interviewer</p>
                      <p className="text-slate-600 text-sm">Tell me about a time when you led a challenging project. What was your approach?</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-blue-100 rounded-2xl rounded-tr-sm px-5 py-4 max-w-[85%] border border-blue-200">
                    <p className="text-slate-700 text-sm">I led a cross-functional team to launch a new feature. I started by aligning stakeholders on priorities...</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%]">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img
                        src={CUSTOM_ICONS.chat.src}
                        alt={CUSTOM_ICONS.chat.alt}
                        className="w-full h-full object-contain"
                        loading="eager"
                      />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-5 py-4 shadow-lg border border-blue-100">
                      <p className="text-slate-700 font-medium mb-1">AI Interviewer</p>
                      <p className="text-slate-600 text-sm">Great example. Follow-up: How did you handle disagreements within the team?</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 text-sm text-violet-600 group/feedback">
                <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                  <img
                    src={CUSTOM_ICONS.sparkles.src}
                    alt={CUSTOM_ICONS.sparkles.alt}
                    className="w-5 h-5 object-contain"
                    loading="eager"
                  />
                </span>
                <span>Real-time feedback on clarity & structure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow: How a session works - Step-by-step with visual cues */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white/70 backdrop-blur-sm border-y border-blue-100/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-3">
              How a Practice Session Flows
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From selecting your role to receiving feedback—here&apos;s what happens
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { iconKey: 'chat', title: 'Choose Role & Industry', desc: 'Pick your target position—we tailor questions to match.', step: '1', iconColor: 'text-teal-600', iconColorHover: 'group-hover:text-teal-700', iconBg: 'bg-teal-100', stepBg: 'bg-teal-500', cardHover: 'group-hover:bg-teal-500/5 group-hover:border-teal-200' },
              { iconKey: 'mic', title: 'Speak Your Answers', desc: 'Answer out loud as you would in a real interview.', step: '2', iconColor: 'text-blue-600', iconColorHover: 'group-hover:text-blue-700', iconBg: 'bg-blue-100', stepBg: 'bg-blue-500', cardHover: 'group-hover:bg-blue-500/5 group-hover:border-blue-200' },
              { iconKey: 'video', title: 'Review Recording', desc: 'Watch your responses and body language anytime.', step: '3', iconColor: 'text-sky-600', iconColorHover: 'group-hover:text-sky-700', iconBg: 'bg-sky-100', stepBg: 'bg-sky-500', cardHover: 'group-hover:bg-sky-500/5 group-hover:border-sky-200' },
              { iconKey: 'sparkles', title: 'Get Instant Feedback', desc: 'AI analyzes clarity, structure, and relevance.', step: '4', iconColor: 'text-violet-600', iconColorHover: 'group-hover:text-violet-700', iconBg: 'bg-violet-100', stepBg: 'bg-violet-500', cardHover: 'group-hover:bg-violet-500/5 group-hover:border-violet-200' },
            ].map((item, i) => (
              <div
                key={i}
                className={`relative bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-xl transition-all group ${item.cardHover}`}
              >
                <div className={`absolute -top-3 -left-3 w-8 h-8 rounded-full ${item.stepBg} text-white font-bold text-sm flex items-center justify-center`}>
                  {item.step}
                </div>
                <div className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform overflow-hidden`}>
                  {(item.iconKey in CUSTOM_ICONS) ? (
                    <img
                      src={CUSTOM_ICONS[item.iconKey as keyof typeof CUSTOM_ICONS].src}
                      alt={CUSTOM_ICONS[item.iconKey as keyof typeof CUSTOM_ICONS].alt}
                      className="w-9 h-9 object-contain"
                      loading="eager"
                    />
                  ) : (
                    <span className={`${item.iconColor} ${item.iconColorHover || ''}`}>
                      <ColoredIcon type={item.iconKey} />
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature highlights - Chat bubble style */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-3">
              Built for Real Conversations
            </h2>
            <p className="text-lg text-slate-600">
              Industry-specific questions, realistic pacing, and actionable feedback
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { iconKey: 'industries', title: '25+ Industries', desc: 'Behavioral and technical questions tailored to your target role', iconColor: 'text-teal-600', iconColorHover: 'group-hover:text-teal-700', iconBg: 'bg-teal-100' },
              { iconKey: 'video', title: 'Video Playback', desc: 'Review your delivery, eye contact, and confidence level', iconColor: 'text-sky-600', iconColorHover: 'group-hover:text-sky-700', iconBg: 'bg-sky-100' },
              { iconKey: 'successRate', title: '95% Success Rate', desc: 'Candidates who practice with us report acing their interviews', iconColor: 'text-emerald-600', iconColorHover: 'group-hover:text-emerald-700', iconBg: 'bg-emerald-100' },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${item.iconBg} mb-4 group-hover:scale-110 transition-transform overflow-hidden`}>
                  {(item.iconKey in CUSTOM_ICONS) ? (
                    <img
                      src={CUSTOM_ICONS[item.iconKey as keyof typeof CUSTOM_ICONS].src}
                      alt={CUSTOM_ICONS[item.iconKey as keyof typeof CUSTOM_ICONS].alt}
                      className="w-9 h-9 object-contain"
                      loading="eager"
                    />
                  ) : (
                    <span className={`${item.iconColor} ${item.iconColorHover || ''}`}>
                      <ColoredIcon type={item.iconKey} />
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                Stop Nerves. Start Confidence.
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                Join 6,200+ candidates who walked into their interviews feeling prepared and calm.
              </p>

              <div className="space-y-4 mb-8">
                {['Free 7-day trial', 'No credit card required', 'Cancel anytime'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group/check">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/check:bg-emerald-200 transition-colors">
                      <span className="text-emerald-600 group-hover/check:text-emerald-700 transition-colors">
                        <ColoredIcon type="check" className="!w-5 !h-5" />
                      </span>
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
                  Get Started Now
                </button>
                <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-xl border border-slate-300 hover:bg-slate-100 transition-all">
                  Contact Sales
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-blue-200/30 blur-[100px] rounded-full" />
              <div className="relative bg-white border border-slate-200 p-8 rounded-3xl shadow-xl">
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-200">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <span className="text-blue-600 text-3xl font-black">&quot;</span>
                  </div>
                  <p className="text-slate-600 italic text-lg leading-relaxed">
                    &quot;I was so nervous before. After 5 mock sessions, I walked in calm and got the offer.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src={`${avatars[2]}?w=100&h=100&fit=crop&crop=faces`}
                    alt="User"
                    className="w-12 h-12 rounded-full border-2 border-slate-300"
                  />
                  <div>
                    <div className="text-slate-900 font-bold">James Chen</div>
                    <div className="text-slate-500 text-sm">Software Engineer at Meta</div>
                  </div>
                </div>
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
