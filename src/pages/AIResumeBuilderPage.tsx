import { FileText, CheckCircle, Search, Users, ThumbsUp, Building2, Plus, Leaf } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';

export function AIResumeBuilderPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section - Renders immediately, no async or animation delay */}
      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              {/* Badge - matches Home page "AI Powered Career Platform" style */}
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 mb-6 border border-blue-100 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-sm font-medium text-blue-700">Resume That Gets You Interviews</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Get Shortlisted with a Resume That Lands You Interviews
              </h1>
              
              <p className="text-gray-700 mb-8 text-lg">
                We create, optimize, and market your resume to match the job and get you noticed.
              </p>

              <div className="flex gap-4 flex-wrap">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                  Start Now
                </button>
                <button className="bg-blue-400 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-500 transition">
                  Book Expert Demo
                </button>
              </div>
            </div>

            {/* Right Image - eager load to avoid perceived delay */}
            <div className="flex justify-center lg:justify-end">
              <img 
                src="https://d2j76ywntvtg3n.cloudfront.net/edubot/Artboard3.png" 
                alt="Resume Review" 
                className="rounded-2xl w-full max-w-md h-auto object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Generic vs Precision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Image */}
            <div>
              <img 
                src="https://d2j76ywntvtg3n.cloudfront.net/edubot/resume1.png" 
                alt="Resume Work" 
                className="rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>

            {/* Right Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Generic Resumes Get Ignored. Precision Gets Interviews.
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                Most resumes don't match recruiter needs. <span className="font-semibold">AI Resume Builder</span> creates <span className="font-semibold">ATS-ready, job-specific</span> resumes that boost your chances of getting shortlisted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            How It Works
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/blue-bg-notes.png" 
                  alt="Step 1" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Step 1</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Understands role requirements, skills, and keywords.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/ai-search.png" 
                  alt="Step 2" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Step 2</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Get a professional resume aligned with your skills and the role.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/purple-bg-notes.png" 
                  alt="Step 3" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Step 3</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Structured to ensure ATS compatibility and easy recruiter review.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/thumsup1.png" 
                  alt="Step 4" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Step 4</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Get tips to maximize resume visibility and application success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            What You'll Get
          </h2>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Left Column */}
            <div>
              <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 text-lg">JD-Based Resume Creation</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Resume generated to match the job description</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Customized with the right skills, responsibilities, and terminology</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 text-lg">ATS Optimization</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Checks and enhances formatting for system compatibility</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Flags missing keywords or content gaps</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - From Resume to Apply in One Click (no logo, clean layout) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-700 to-indigo-700 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            From Resume to Apply in One Click
          </h2>
          <p className="text-lg mb-8 opacity-90">
            We build your resume quickly so you can apply instantly.
          </p>
          <button className="bg-blue-400 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-500 transition shadow-lg">
            Register Now
          </button>
        </div>
      </section>

      {/* Tailored Just for You */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Tailored Just for You
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/iconman.png" 
                  alt="Role-Specific" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-xl">Role-Specific</h3>
              <p className="text-gray-600 text-sm">
                Mock interviews designed for your job role.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/companyman.png" 
                  alt="Company-Specific" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-xl">Company-Specific</h3>
              <p className="text-gray-600 text-sm">
                Practice aligned with company culture & process.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-6">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/ats.png" 
                  alt="JD-Based" 
                  className="w-24 h-24 mx-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-gray-900 mb-3 text-xl">JD-Based</h3>
              <p className="text-gray-600 text-sm">
                Tailored to the exact job description.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get with AI Resume Builder */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 lg:mb-16">
            What You Get with the AI Resume Builder
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Feature list */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">Tailored Resumes:</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Creates resumes customized to specific job descriptions, matching skills and experience perfectly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">ATS-Friendly:</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Ensures resumes pass Applicant Tracking Systems by fixing formatting and content issues.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">Keyword Optimization:</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Detects and adds missing job-relevant keywords to improve ATS ranking.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">AI Assistance:</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Offers real-time suggestions to strengthen and align resumes with job requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Illustration */}
            <div className="flex justify-center lg:justify-end items-center">
              <img
                src="/resume-builder-illustration.png"
                alt="Professional resume guidance and interview preparation"
                className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Logos - Infinite horizontal marquee */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Get Hired by Leading Companies
          </h2>

          {(() => {
            const COMPANY_LOGOS = [
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/adobe.png', alt: 'Adobe' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/amazon.png', alt: 'Amazon' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/google.png', alt: 'Google' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/microsoft.png', alt: 'Microsoft' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/linkedin.png', alt: 'LinkedIn' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/coinbase.png', alt: 'Coinbase' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/Goldmansachs.png', alt: 'Goldman Sachs' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/Intuit_Logo.svg.png', alt: 'Intuit' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/flipkart.png', alt: 'Flipkart' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/Qualcomm-Logo.svg.png', alt: 'Qualcomm' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/oracle.png', alt: 'Oracle' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/asana.png', alt: 'Asana' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/atlassian.png', alt: 'Atlassian' },
              { src: 'https://d2j76ywntvtg3n.cloudfront.net/edubot/zomato.png', alt: 'Zomato' },
            ];
            const mid = Math.ceil(COMPANY_LOGOS.length / 2);
            const ROW_1_LOGOS = COMPANY_LOGOS.slice(0, mid);
            const ROW_2_LOGOS = COMPANY_LOGOS.slice(mid);
            const LogosRow = ({
              logos,
              prefix,
              animClass,
            }: {
              logos: typeof COMPANY_LOGOS;
              prefix: string;
              animClass: string;
            }) => (
              <div
                className="flex overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
                aria-label="Company logos"
              >
                <div
                  className={`flex ${animClass}`}
                  style={{
                    width: 'max-content',
                    animation: 'companyLogosMarquee 45s linear infinite',
                  }}
                >
                  <div className="flex items-center gap-12 sm:gap-16 shrink-0 px-4">
                    {logos.map((logo) => (
                      <img
                        key={`${prefix}-a-${logo.alt}`}
                        src={logo.src}
                        alt={logo.alt}
                        className="h-8 sm:h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-12 sm:gap-16 shrink-0 px-4">
                    {logos.map((logo) => (
                      <img
                        key={`${prefix}-b-${logo.alt}`}
                        src={logo.src}
                        alt={logo.alt}
                        className="h-8 sm:h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
            return (
              <>
                <div className="flex flex-col gap-8 md:gap-10">
                  <LogosRow logos={ROW_1_LOGOS} prefix="row1" animClass="company-logos-marquee-track" />
                  <LogosRow logos={ROW_2_LOGOS} prefix="row2" animClass="company-logos-marquee-track" />
                </div>
                <style>{`
                  .company-logos-marquee-track { will-change: transform; }
                  .company-logos-marquee-track:hover,
                  .company-logos-marquee-track:focus-within { animation-play-state: paused !important; }
                  @keyframes companyLogosMarquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                  }
                `}</style>
              </>
            );
          })()}
        </div>
      </section>

      {/* How the AI Resume Builder Helps */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-4 border-blue-400 rounded-3xl p-8 md:p-12 lg:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2B3A8F] mb-8">
              How the AI Resume Builder Helps You Create Job-Ready, ATS-Friendly Resumes
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed text-justify">
              <p>
                The AI Resume Builder is a smart tool designed to help job seekers create professional and job-ready resumes that are tailored specifically to the roles they are applying for. It works by carefully analyzing the job description and automatically generating a resume that highlights the exact skills, experience, and responsibilities employers want to see. This means you do not have to spend hours figuring out what to include because the tool does the hard work for you.
              </p>
              <p>
                One of the biggest challenges in today's job market is making sure your resume gets noticed by Applicant Tracking Systems also known as ATS. These systems are used by many companies to filter out resumes before a human even sees them. The AI Resume Builder addresses this by checking your resume for any formatting or content issues that might cause it to be rejected by ATS software. It makes sure your resume is clean, well-structured, and easy for these systems to read.
              </p>
              <p>
                Another important feature is the AI chatbot assistance. This chatbot scans your resume against the job description to find any missing keywords that are important for the role. It does more than just highlight gaps, it also suggests improvements and can automatically insert the necessary keywords in a natural and professional way. This helps your resume pass through ATS filters more effectively while still sounding genuine and polished.
              </p>
              <p>
                Beyond just keyword optimization the AI Resume Builder ensures your resume is strategically aligned with the job requirements making it much more likely to catch the attention of recruiters and hiring managers. The combination of tailored content, ATS compatibility, and AI-powered feedback gives users a real advantage in the hiring process. Whether you are applying for your first job or looking to advance your career this tool helps you create a resume that stands out and gets you noticed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            Frequently Asked Questions <span className="text-blue-600">About AI Resume Builder</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* FAQ 1 - Blue */}
            <div className="bg-[#5B6FB5] text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg text-blue-300">
                  What makes the AI Resume Builder different from traditional resume tools?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 2 - Light Blue */}
            <div className="bg-blue-400 text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-white flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">
                  How does the AI Resume Builder ensure my resume is ATS-friendly?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 3 - Light Blue */}
            <div className="bg-blue-400 text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-white flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">
                  Can the AI Resume Builder help if I'm applying to different types of jobs?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 4 - Blue */}
            <div className="bg-[#5B6FB5] text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg text-blue-300">
                  How does the AI chatbot assist me in improving my resume?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 5 - Blue */}
            <div className="bg-[#5B6FB5] text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg text-blue-300">
                  Will I be able to apply to jobs immediately after using the AI Resume Builder?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 6 - Light Blue */}
            <div className="bg-blue-400 text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-white flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">
                  What is the success ratio of resumes getting shortlisted using the AI Resume Builder?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 7 - Light Blue */}
            <div className="bg-blue-400 text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-white flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">
                  What does AI Resume Builder offer to help me get a job abroad?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>

            {/* FAQ 8 - Blue */}
            <div className="bg-[#5B6FB5] text-white rounded-3xl p-6 flex items-start gap-4">
              <Leaf className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-lg text-blue-300">
                  What does AI Resume Builder offer to help prepare for FAANG+ interviews?
                </h3>
              </div>
              <Plus className="w-6 h-6 flex-shrink-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA with Image */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-4 border-blue-400 rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Image */}
              <div className="flex justify-center lg:justify-start">
                <img 
                  src="https://d2j76ywntvtg3n.cloudfront.net/edubot/girl.png" 
                  alt="Professional woman" 
                  className="w-full max-w-md h-auto object-contain"
                />
              </div>

              {/* Right Content - Form */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#2B3A8F] mb-4 text-right">
                  Get Resume That Highlights Your Work and Impact Clearly
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed text-right">
                  The AI Resume Builder crafts structured, professional resumes that showcase your projects and achievements, helping you stand out to employers and pass ATS screenings.
                </p>

                {/* Contact Form */}
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Enter Your Name (e.g., John Doe)"
                    className="w-full px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400"
                  />
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="w-full px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400"
                  />
                  <textarea
                    placeholder="Enter Your Message"
                    rows={5}
                    className="w-full px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400 resize-none"
                  ></textarea>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-[#5B6FB5] text-white px-12 py-3 rounded-full font-semibold hover:bg-[#4A5E9E] transition shadow-lg"
                    >
                      Send
                    </button>
                  </div>
                </form>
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
