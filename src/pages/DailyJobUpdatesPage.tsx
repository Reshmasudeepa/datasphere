import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import {
    Monitor,
    TrendingUp,
    Bell,
    Target,
    Zap,
    Clock,
    ArrowRight,
    Check,
    Sparkles,
    Users,
    Award,
    BarChart
} from 'lucide-react';

const avatars = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
];

export function DailyJobUpdatesPage() {
    return (
        <div className="min-h-screen bg-[#F8F9FB]">
            <Header />

            {/* Split Hero Section - Asymmetric Design */}
            <section className="relative pt-20 pb-0 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-5 gap-0 min-h-[600px]">
                        {/* Left Side - Content (3/5) - Soft English Lavender/Blue Gradient */}
                        <div className="lg:col-span-3 bg-gradient-to-br from-[#EEF2FF] via-[#F5F3FF] to-[#F0F9FF] rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none p-12 flex flex-col justify-center relative overflow-hidden border border-white/50">
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>

                            <div className="relative z-10">
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-blue-100 mb-8 shadow-sm">
                                    <Sparkles className="w-4 h-4 text-blue-500" />
                                    <span className="text-sm font-bold text-slate-600">Smart Job Matching</span>
                                </div>

                                <h1 className="text-5xl md:text-6xl font-black text-slate-800 mb-6 leading-tight">
                                    Your Dream Job,
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600">
                                        Delivered Daily
                                    </span>
                                </h1>

                                <p className="text-xl text-slate-500 mb-8 leading-relaxed max-w-xl">
                                    Stop wasting hours scrolling job boards. Get AI-curated opportunities that actually match your skills, delivered every morning.
                                </p>

                                <div className="flex flex-wrap gap-4 mb-10">
                                    <button className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5">
                                        Start Free Trial
                                        <ArrowRight className="inline-block w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <button className="px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-white transition-all">
                                        See How It Works
                                    </button>
                                </div>

                                {/* Social Proof */}
                                <div className="flex items-center gap-8">
                                    <div className="flex -space-x-3">
                                        {avatars.map((src, i) => (
                                            <img
                                                key={i}
                                                src={`${src}?w=100&h=100&fit=crop&crop=faces`}
                                                alt="User avatar"
                                                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                                            />
                                        ))}
                                    </div>

                                    <div className="text-slate-500">
                                        <div className="font-bold text-slate-800">12,000+</div>
                                        <div className="text-sm">Professionals trust us</div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Right Side - Visual (2/5) - Muted Teal/Cyan Gradient */}
                        <div className="lg:col-span-2 bg-gradient-to-br from-[#E0F2FE] to-[#ECFDF5] rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none p-8 flex items-center justify-center relative overflow-hidden border border-white/50">
                            {/* Animated Background */}
                            <div className="absolute inset-0 opacity-40">
                                <div className="absolute top-10 left-10 w-32 h-32 border-2 border-blue-200 rounded-2xl rotate-12"></div>
                                <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-emerald-200 rounded-full"></div>
                                <div className="absolute top-1/2 left-1/3 w-16 h-16 border-2 border-indigo-200 rounded-lg -rotate-12"></div>
                            </div>

                            {/* Stats Cards Stack */}
                            <div className="relative w-full max-w-xs space-y-4">
                                {/* Card 1 */}
                                <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl shadow-slate-200/50 transform rotate-2 hover:rotate-0 transition-transform">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm font-semibold text-slate-500">Today's Matches</span>
                                        <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                                            <Check className="w-5 h-5 text-emerald-500" />
                                        </div>
                                    </div>
                                    <div className="text-4xl font-black text-slate-800">47</div>
                                    <div className="text-sm text-emerald-600 font-semibold mt-2">↑ 23% from yesterday</div>
                                </div>

                                {/* Card 2 */}
                                <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl shadow-slate-200/50 transform -rotate-2 hover:rotate-0 transition-transform ml-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm font-semibold text-slate-500">Success Rate</span>
                                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                                            <Award className="w-5 h-5 text-blue-500" />
                                        </div>
                                    </div>
                                    <div className="text-4xl font-black text-slate-800">94%</div>
                                    <div className="h-2 bg-slate-100 rounded-full mt-3 overflow-hidden">
                                        <div className="h-full w-[94%] bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"></div>
                                    </div>
                                </div>

                                {/* Card 3 */}
                                <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl shadow-slate-200/50 transform rotate-1 hover:rotate-0 transition-transform mr-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm font-semibold text-slate-500">Active Now</span>
                                        <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                                            <Users className="w-5 h-5 text-orange-400" />
                                        </div>
                                    </div>
                                    <div className="text-4xl font-black text-slate-800">2.3K</div>
                                    <div className="text-sm text-slate-400 mt-2">Users searching now</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works - Timeline Design */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50 to-white">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-sky-50 to-blue-50 border border-slate-100 rounded-full mb-4">
                            <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
                            <span className="text-sm font-bold text-slate-500">HOW IT WORKS</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">
                            From Profile to Hire in
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                                {' '}4 Simple Steps
                            </span>
                        </h2>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                            Our streamlined process takes you from setup to your dream job faster than traditional job hunting
                        </p>
                    </div>

                    {/* Horizontal Timeline */}
                    <div className="relative">

                        {/* Line */}
                        <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-100 via-slate-100 to-cyan-100"></div>

                        <div className="grid md:grid-cols-4 gap-10 relative">

                            {/* STEP 1 */}
                            <div className="text-center relative">
                                <div className="mx-auto w-14 h-14 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full flex items-center justify-center text-white font-black text-xl shadow-sm">
                                    1
                                </div>
                                <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                    <h3 className="text-xl font-black text-slate-800 mb-2">
                                        Create Your Profile
                                    </h3>
                                    <p className="text-slate-500 text-sm">
                                        Tell us about your skills, experience, and career goals in just 5 minutes.
                                    </p>
                                </div>
                            </div>

                            {/* STEP 2 */}
                            <div className="text-center relative">
                                <div className="mx-auto w-14 h-14 bg-gradient-to-br from-cyan-300 to-blue-300 rounded-full flex items-center justify-center text-white font-black text-xl shadow-sm">
                                    2
                                </div>
                                <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                    <h3 className="text-xl font-black text-slate-800 mb-2">
                                        AI Matches Jobs
                                    </h3>
                                    <p className="text-slate-500 text-sm">
                                        Our AI scans thousands of jobs daily to find the best matches for you.
                                    </p>
                                </div>
                            </div>

                            {/* STEP 3 */}
                            <div className="text-center relative">
                                <div className="mx-auto w-14 h-14 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-full flex items-center justify-center text-white font-black text-xl shadow-sm">
                                    3
                                </div>
                                <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                    <h3 className="text-xl font-black text-slate-800 mb-2">
                                        Get Daily Updates
                                    </h3>
                                    <p className="text-slate-500 text-sm">
                                        Receive curated job opportunities directly in your inbox every day.
                                    </p>
                                </div>
                            </div>

                            {/* STEP 4 */}
                            <div className="text-center relative">
                                <div className="mx-auto w-14 h-14 bg-gradient-to-br from-emerald-300 to-teal-300 rounded-full flex items-center justify-center text-white font-black text-xl shadow-sm">
                                    4
                                </div>
                                <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                    <h3 className="text-xl font-black text-slate-800 mb-2">
                                        Apply & Track
                                    </h3>
                                    <p className="text-slate-500 text-sm">
                                        Apply in one click and track your progress in real time.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>



            {/* Features Grid - Bento Box Style - Soft Pastels */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F8FAFF] to-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">
                            Everything You Need to
                            <span className="text-blue-500"> Win Your Job Search</span>
                        </h2>
                        <p className="text-lg text-slate-500">
                            Powerful features designed to give you an advantage
                        </p>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Large Card */}
                        <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-3xl overflow-hidden shadow-xl shadow-blue-100 relative">
                            <img
                                src="https://images.unsplash.com/photo-1552529220-460eec1fd555?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHJlYW0lMjBqb2J8ZW58MHx8MHx8fDA%3D"
                                alt="Feature preview"
                                className="w-full h-full object-cover"
                            />
                        </div>


                        {/* Medium Card - Lavender */}
                        <div className="bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] rounded-3xl p-8 border border-purple-100 group hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                                <Bell className="w-6 h-6 text-purple-500" />
                            </div>
                            <h3 className="text-2xl font-black mb-3 text-slate-800">Smart Alerts</h3>
                            <p className="text-slate-500">Get notified instantly when a perfect match appears</p>
                        </div>

                        {/* Medium Card - Sage */}
                        <div className="bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] rounded-3xl p-8 border border-emerald-100 group hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                                <Target className="w-6 h-6 text-emerald-500" />
                            </div>
                            <h3 className="text-2xl font-black mb-3 text-slate-800">Precision Targeting</h3>
                            <p className="text-slate-500">Jobs matched to your exact skills and experience</p>
                        </div>

                        {/* Medium Card - Soft Blue */}
                        {/* <div className="bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] rounded-3xl p-8 border border-blue-100 group hover:shadow-lg transition-shadow">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                                <BarChart className="w-6 h-6 text-blue-500" />
                            </div>
                            <h3 className="text-2xl font-black mb-3 text-slate-800">Track Progress</h3>
                            <p className="text-slate-500">Real-time analytics on all your applications</p>
                        </div> */}

                        {/* Wide Card - Graphite Slate */}
                        {/* <div className="md:col-span-2 bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute inset-0" style={{
                                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,.1) 20px, rgba(255,255,255,.1) 40px)'
                                }}></div>
                            </div>
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-black mb-2">Save 10+ Hours Per Week</h3>
                                    <p className="text-slate-400">Let AI do the heavy lifting while you focus on preparing for interviews</p>
                                </div>
                                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                                    <Clock className="w-10 h-10 text-white" />
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>

            {/* CTA Section - Clean Professional Slate */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                                Ready to Transform Your Job Search?
                            </h2>
                            <p className="text-xl text-slate-600 mb-8">
                                Join 12,000+ professionals who found their dream jobs using our platform.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-700 font-medium">Free 7-day trial</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-700 font-medium">No credit card required</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                                    </div>
                                    <span className="text-slate-700 font-medium">Cancel anytime</span>
                                </div>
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
                            <div className="absolute inset-0 bg-blue-200/40 blur-[100px] rounded-full"></div>
                            <div className="relative bg-white border border-slate-200 p-8 rounded-3xl shadow-xl">
                                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-200">
                                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl font-black text-white">"</div>
                                    <p className="text-slate-600 italic text-lg leading-relaxed">
                                        "This platform changed my life. I went from applying blindly to 3 high-quality interviews in just one week."
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <img
                                        src={avatars[1]}
                                        alt="User"
                                        className="w-12 h-12 rounded-full border-2 border-slate-300"
                                    />
                                    <div>
                                        <div className="text-slate-900 font-bold">Sarah Jenkins</div>
                                        <div className="text-slate-500 text-sm">Product Manager at Google</div>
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