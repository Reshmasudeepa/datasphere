import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { HowItWorks } from '../components/services/HowItWorks';
import {
    Brain,
    TrendingUp,
    Building,
    Users,
    FileText,
    Target,
    ArrowRight,
    Check,
    Sparkles,
    Video,
    Mic,
    BarChart2,
    Award,
    Clock,
    Star,
    Zap,
    PlayCircle
} from 'lucide-react';
const avatars = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
];
export function InterviewPrepPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-sky-50/50 to-blue-50/30">
            <Header />

            <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.5); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
        }
      `}</style>

            {/* Hero Section - Modern Split Layout with Glassmorphism */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-sky-200/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200/25 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-sky-100/40 rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Content */}
                        <div className="space-y-8">
                            {/* Badge with Glassmorphism */}
                            <div className="inline-flex items-center gap-3 px-5 py-2.5 glass-card rounded-full shadow-lg">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                    AI-Powered Interview Coach
                                </span>
                            </div>

                            {/* Bold Typography Trend */}
                            <div>
                                <h1 className="text-6xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-6">
                                    Ace Your
                                    <span className="block mt-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                        Dream Interview
                                    </span>
                                </h1>
                                <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                                    Practice with AI, get real-time feedback, and walk into your interview with unshakeable confidence. Your success story starts here.
                                </p>
                            </div>

                            {/* CTA Buttons with Micro-interactions */}
                            <div className="flex flex-wrap gap-4">
                                <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                                    <span className="relative z-10 flex items-center gap-2">
                                        Start Free Practice
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </button>
                                <button className="flex items-center gap-2 px-8 py-4 glass-card text-gray-900 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all">
                                    <PlayCircle className="w-5 h-5 text-blue-600" />
                                    Watch Demo
                                </button>
                            </div>

                            {/* Stats with Modern Card UI */}
                            <div className="grid grid-cols-3 gap-4 pt-6">
                                {[
                                    { value: '50K+', label: 'Users' },
                                    { value: '98%', label: 'Success' },
                                    { value: '500+', label: 'Questions' }
                                ].map((stat, i) => (
                                    <div key={i} className="glass-card p-4 rounded-2xl text-center">
                                        <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-gray-600 font-medium mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - 3D Card Stack with Floating Animation */}
                        <div className="relative h-[600px] hidden lg:block">
                            {/* Card 1 - Video Interview */}
                            <div className="absolute top-0 right-0 w-80 glass-card p-6 rounded-3xl shadow-2xl float-animation">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                                        <Video className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900">Video Practice</div>
                                        <div className="text-xs text-gray-500">In Progress</div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="h-full w-[75%] bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-600">
                                        <span>15/20 Questions</span>
                                        <span>75% Complete</span>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 - AI Feedback */}
                            <div className="absolute top-32 left-0 w-72 glass-card p-6 rounded-3xl shadow-2xl" style={{ animationDelay: '0.5s' }}>
                                <div className="flex items-center gap-2 mb-4">
                                    <Sparkles className="w-5 h-5 text-yellow-500" />
                                    <span className="text-sm font-bold text-gray-900">AI Feedback</span>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { label: 'Clarity', score: 92, color: 'from-green-500 to-emerald-600' },
                                        { label: 'Confidence', score: 88, color: 'from-blue-500 to-cyan-600' },
                                        { label: 'Structure', score: 95, color: 'from-purple-500 to-pink-600' }
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between text-xs font-medium text-gray-700 mb-1">
                                                <span>{item.label}</span>
                                                <span>{item.score}%</span>
                                            </div>
                                            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                                                    style={{ width: `${item.score}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Card 3 - Achievement */}
                            <div className="absolute bottom-0 right-10 w-64 glass-card p-5 rounded-3xl shadow-2xl" style={{ animationDelay: '1s' }}>
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Award className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="font-black text-2xl text-gray-900">5 Day Streak! 🔥</div>
                                    <div className="text-sm text-gray-600 mt-1">Keep practicing daily</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Card UI Trend */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 relative bg-white/40">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header with Bold Typography */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-4">
                            <Zap className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-bold text-blue-600">POWERFUL FEATURES</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
                            Everything You Need to
                            <span className="block mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Crush Your Interview
                            </span>
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            From AI-powered mock interviews to real-time feedback, we've got your back
                        </p>
                    </div>

                    {/* Bento Grid Layout */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Large Feature Card */}
                        <div className="lg:col-span-2 lg:row-span-2 glass-card p-8 rounded-3xl card-hover shadow-xl">
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4">
                                        <Brain className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 mb-3">AI Mock Interviews</h3>
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        Practice with our advanced AI interviewer that adapts to your industry, role, and experience level. Get realistic interview scenarios tailored just for you.
                                    </p>
                                </div>
                            </div>

                            {/* Mini Feature Pills */}
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { icon: Video, label: 'Video Recording' },
                                    { icon: Mic, label: 'Voice Analysis' },
                                    { icon: BarChart2, label: 'Performance Metrics' },
                                    { icon: Target, label: 'Custom Questions' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-white/80 rounded-xl border border-gray-100">
                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <item.icon className="w-4 h-4 text-blue-600" />
                                        </div>
                                        <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Medium Cards */}
                        <div className="glass-card p-6 rounded-3xl card-hover shadow-xl">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-4">
                                <Users className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">Expert Tips</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Learn from industry experts and top performers
                            </p>
                            <div className="flex -space-x-2">
                                {avatars.map((avatar, i) => (
                                    <img
                                        key={i}
                                        src={avatar}
                                        alt={`Expert ${i + 1}`}
                                        className="w-8 h-8 rounded-full border-2 border-white object-cover"
                                    />
                                ))}
                                <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                                    <span className="text-xs font-bold text-gray-600">+50</span>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-6 rounded-3xl card-hover shadow-xl">
                            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4">
                                <FileText className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">500+ Questions</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Behavioral, technical, and case study questions
                            </p>
                            <div className="flex items-center gap-2">
                                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="h-full w-[85%] bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"></div>
                                </div>
                                <span className="text-xs font-bold text-gray-600">85%</span>
                            </div>
                        </div>

                        <div className="lg:col-span-2 glass-card p-6 rounded-3xl card-hover shadow-xl">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center">
                                        <Clock className="w-7 h-7 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-gray-900">Save 20+ Hours</h3>
                                        <p className="text-sm text-gray-600">Structured prep saves time and boosts confidence</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-4xl font-black text-gray-900">10x</div>
                                    <div className="text-sm text-gray-600">Faster</div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-6 rounded-3xl card-hover shadow-xl">
                            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                                <Building className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">FAANG Ready</h3>
                            <p className="text-sm text-gray-600 mb-3">
                                Specific prep for top companies
                            </p>
                            <div className="flex flex-wrap gap-1">
                                {['Google', 'Meta', 'Amazon'].map((company, i) => (
                                    <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-lg">
                                        {company}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            {/* <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
                <HowItWorks
                    steps={[
                        {
                            title: 'Choose Your Path',
                            description: 'Select your target role, company, and interview type. We customize everything for you.',
                            iconKey: 'step1'
                        },
                        {
                            title: 'Practice with AI',
                            description: 'Answer questions in a realistic video interview environment. Our AI evaluates in real-time.',
                            iconKey: 'step2'
                        },
                        {
                            title: 'Get Smart Feedback',
                            description: 'Receive detailed analysis on your answers, body language, and areas to improve.',
                            iconKey: 'step3'
                        },
                        {
                            title: 'Master & Succeed',
                            description: 'Track progress, refine your skills, and walk into your real interview with confidence.',
                            iconKey: 'step4'
                        },
                    ]}
                />
            </section> */}

            {/* Social Proof Section with Modern Cards */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-sky-50/30">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-black text-gray-900 mb-4">
                            Trusted by <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">50,000+</span> Professionals
                        </h2>
                        <p className="text-lg text-gray-600">Join thousands who've landed their dream jobs</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { name: 'Michael Torres', role: 'Product Manager @ Amazon', quote: 'The AI feedback was incredibly accurate and helpful.', rating: 5, avatar: avatars[1] },
                            { name: 'Emily Roberts', role: 'Data Scientist @ Meta', quote: 'Best interview prep platform I\'ve ever used. Period.', rating: 5, avatar: avatars[2] },
                            { name: 'John Doe', role: 'Software Engineer @ Facebook', quote: 'The AI feedback was incredibly accurate and helpful.', rating: 5, avatar: avatars[3] }
                        ].map((testimonial, i) => (
                            <div key={i} className="glass-card p-6 rounded-3xl shadow-lg">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, j) => (
                                        <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4 font-medium">{testimonial.quote}</p>
                                <div className="flex items-center gap-3">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                                    />
                                    <div>
                                        <div className="font-bold text-gray-900">{testimonial.name}</div>
                                        <div className="text-sm text-gray-600">{testimonial.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section with Glassmorphism */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="relative overflow-hidden rounded-[3rem] p-12 md:p-16 text-center">
                        {/* Gradient Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-500"></div>

                        {/* Pattern Overlay */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute inset-0" style={{
                                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                            }}></div>
                        </div>

                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                                <Sparkles className="w-4 h-4 text-white" />
                                <span className="text-sm font-bold text-white">Limited Time Offer</span>
                            </div>

                            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                                Start Practicing
                                <span className="block mt-2">Today for Free</span>
                            </h2>
                            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                                No credit card required. Get instant access to all features.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                                <button className="px-10 py-5 bg-white text-blue-700 font-black text-lg rounded-2xl shadow-2xl hover:scale-105 transition-transform">
                                    Start Free Trial
                                </button>
                                <button className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-black text-lg rounded-2xl border-2 border-white/30 hover:bg-white/20 transition-all">
                                    Schedule Demo
                                </button>
                            </div>

                            <div className="flex flex-wrap justify-center gap-8 text-white/90">
                                {[
                                    { icon: Check, text: '7-day free trial' },
                                    { icon: Check, text: 'No credit card' },
                                    { icon: Check, text: 'Cancel anytime' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <item.icon className="w-5 h-5" />
                                        <span className="font-semibold">{item.text}</span>
                                    </div>
                                ))}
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