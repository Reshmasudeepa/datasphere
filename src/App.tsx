import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { DailyJobUpdatesPage } from './pages/DailyJobUpdatesPage';
import { AIResumeBuilderPage } from './pages/AIResumeBuilderPage';
import AIMockInterviewPage from './pages/AIMockInterviewPage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import LiveInterviewAIAssistantPage from './pages/LiveInterviewAIAssistantPage';
import { InternshipPage } from './pages/InternshipPage';
import { JourneyPage } from './pages/JourneyPage';
import { KnowYourselfPage } from './pages/KnowYourselfPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { InterviewsPage } from './pages/InterviewsPage';
import { BlogsPage } from './pages/BlogsPage';
import { NewsDetailsPage } from './pages/NewsDetailsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ExplorePage } from './pages/ExplorePage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/daily-job-updates" element={<DailyJobUpdatesPage />} />
        <Route path="/services/ai-resume-builder" element={<AIResumeBuilderPage />} />
        <Route path="/services/ai-mock-interview" element={<AIMockInterviewPage />} />
        <Route path="/services/interview-prep" element={<InterviewPrepPage />} />
        <Route path="/services/live-interview-ai-assistant" element={<LiveInterviewAIAssistantPage   />} />
        <Route path="/internship" element={<InternshipPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/know-yourself" element={<KnowYourselfPage />} />
        <Route path="/interviews" element={<InterviewsPage />} />
        <Route path="/blog" element={<BlogsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/news/:id" element={<NewsDetailsPage />} />
        <Route path="/news" element={<BlogsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/explore" element={<ExplorePage />} />
      </Routes>
    </BrowserRouter>
  );
}
