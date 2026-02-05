import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import {
    ChevronDown,
    Check
} from 'lucide-react';
import { useState } from 'react';
import image from '../pages/image.png';
import image1 from '../pages/image1.png';
import get from '../pages/get1.png';
import get2 from '../pages/get2.png';
import make from '../pages/making.png';
import bundel from '../pages/bundle.png';
// import { section } from 'framer-motion/m';
export default function LiveInterviewAIAssistantPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            <Header />

            <style>{`
                .cyan-btn {
                    background-color: #00bcd4;
                }
                .cyan-btn:hover {
                    background-color: #00a8c4;
                }
                .text-cyan {
                    color: #00bcd4;
                }
                .bg-light-cyan {
                    background-color: #e0f7fa;
                }
                .divider-cyan {
                    border-top: 3px solid #00bcd4;
                }
            `}</style>

            {/* HERO SECTION */}
            <section className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                <span className="text-gray-900">Live Interview<br />AI Assistant</span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Get real-time AI support during any live interview—technical, HR, managerial, or virtual. Our AI assistant suggests answers, follow-up points, and guidance while your interview is happening, giving you live assistance, real-time intelligence, and the confidence to perform at your best.
                            </p>
                            <button className="cyan-btn text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-lg transition-all">
                                Try For Free
                            </button>
                        </div>

                        {/* Right Image */}
                        <div className="flex justify-center">
                            <img 
                                src={image}
                                alt="Live Interview AI Assistant" 
                                className="w-full max-w-md h-auto"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* PROFILE SECTION */}
            <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#e0f7fa' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Profile Image */}
                        <div>
                            <img src={image1} alt="Profile" className="w-96 h-92 object-cover" />
                        </div>

                        {/* Right Content */}
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">
                                <span className="text-gray-900">Nail The Interview,<br />Land The Dream Job</span>
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                Our AI assistant delivers real-time support during any live interview—whether technical, HR, managerial, or virtual. Get instant suggestions for answers, follow-up points, and guidance as your interview unfolds.
                            </p>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                With live assistance and real-time intelligence, you'll walk into every interview with the confidence to perform at your best.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* COMPANIES SECTION */}
          

            {/* WHAT YOU'LL GET */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">What You'll Get</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We offer Live Interview prep for technical, HR, managerial, and virtual interviews. And if you need to prep in a hurry, our Accelerated Live Interview packages guarantee a 48-hour turnaround.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Card 1 */}
                        <div className="bg-light-cyan rounded-3xl overflow-hidden">
                            <img 
                                src={get}
                                alt="Live Interview Prep" 
                                className="w-full h-64 object-cover"
                            />
                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">Live Interview Prep</h3>
                                <p className="text-gray-700 mb-6">
                                    Prepare for live interviews in investment banking, private equity, management consulting, and more—with real-time AI support when it matters most. This package includes:
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">Live coaching session</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">Help crafting a winning 2-minute personalized pitch</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">Mock interview</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">Access to 50-minute interview prep workshop</span>
                                    </li>
                                </ul>
                                <button className="cyan-btn text-white px-8 py-3 rounded-full font-bold w-full hover:shadow-lg transition-all">
                                    Get started →
                                </button>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-cyan-100 rounded-3xl overflow-hidden">
                            <img 
                                src={get2} 
                                alt="Technical Live Interview Prep" 
                                className="w-full h-64 object-cover"
                            />
                            <div className="p-8">
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">Technical Live Interview Prep</h3>
                                <p className="text-gray-700 mb-6">
                                    Get comprehensive prep for technical live interviews in investment banking, consulting, and investment management—with real-time AI guidance during your actual interview. This package includes:
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">2 mock interviews covering the spectrum of technical questions (easy-through advanced)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">Practice assessments to improve understanding in areas of weakness</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">Access to 50-minute interview prep workshop</span>
                                    </li>
                                </ul>
                                <button className="cyan-btn text-white px-8 py-3 rounded-full font-bold w-full hover:shadow-lg transition-all">
                                    Get started →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TURNAROUND SECTION */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        48-hour turnaround with our <br />
                        <span className="text-cyan-600">Accelerated Live Interview Prep Package</span>
                    </h2>
                    <Link to="#" className="text-cyan-600 font-semibold hover:underline">
                        Learn more →
                    </Link>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-light-cyan">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">Why Choose Us?</h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            {
                                img: '/why-choose-us/real-time-intelligence.png',
                                title: 'Real-Time Intelligence',
                                description: 'Live AI support for technical, HR, managerial, and virtual interviews'
                            },
                            {
                                img: '/why-choose-us/interview-confidence.png',
                                title: 'Interview Confidence',
                                description: 'Walk into every live interview with the confidence to perform at your best'
                            },
                            {
                                img: '/why-choose-us/live-assistance.png',
                                title: 'Live Assistance',
                                description: 'Get real-time suggestions, follow-up points, and guidance during your actual interview'
                            },
                            {
                                img: '/why-choose-us/truly-comprehensive.png',
                                title: 'Truly Comprehensive',
                                description: 'From behavioral to technical, we cover every angle to ensure your success'
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="text-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 flex-shrink-0 ring-2 ring-cyan-500/30">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-700">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MAKING AN IMPRESSION */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div>
                            <h3 className="text-cyan-600 font-bold text-lg mb-4">They Already Think You're Great.</h3>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8">
                                Making<br />An Impression
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed mb-6">
                                You've made it past the initial screening. Now it's time to make a lasting impression. In this phase, you need to demonstrate not just competency, but also cultural fit and enthusiasm.
                            </p>
                            <p className="text-gray-700 text-lg leading-relaxed mb-8">
                                Our Live Interview AI Assistant provides real-time support to help you craft compelling answers, suggest follow-up points, and navigate any question with confidence—whether technical, HR, managerial, or virtual.
                            </p>

                            {/* Quote Box */}
                            <div className="bg-cyan-600 text-white p-6 rounded-2xl">
                                <p className="italic">
                                    "We'll ensure you make the right impression, nail the interview, and land the job."
                                </p>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="flex justify-center">
                            <img src={make} alt="Making An Impression" className="w-80 h-96 object-cover rounded-2xl -ml-20 shadow-lg" />
                        </div>
                    </div>
                </div>
            </section>

            {/* BUNDLE SECTION */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-light-cyan text-black">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Image */}
                        <div className="flex justify-center">
                            <img 
                                src={bundel}
                                alt="Career Accelerator Bundle" 
                                className="w-full max-w-sm h-auto"
                            />
                        </div>
                        
                        {/* Right Content */}
                        <div className="text-left">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Career Accelerator Bundle</h2>
                            <p className="text-xl mb-12 text-black">
                                Get everything you need to accelerate your career with our comprehensive bundle. Resume review, interview prep, negotiation coaching, and more.
                            </p>
                            <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all">
                                Explore Bundle
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppFloat />
        </div>
    );
}