import { useParams, Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { getNewsPostById, PLACEHOLDER_IMG } from '../data/newsPosts';
import { ArrowLeft } from 'lucide-react';

function renderContent(text: string) {
  const paragraphs = text.split(/\n\n+/).filter(Boolean);
  return paragraphs.map((para, i) => {
    if (para.startsWith('**') && para.endsWith('**')) {
      return (
        <h3 key={i} className="text-lg font-bold text-slate-800 mt-6 mb-2">
          {para.replace(/\*\*/g, '')}
        </h3>
      );
    }
    const parts = para.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className="text-slate-600 leading-relaxed mb-4">
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={j} className="font-semibold text-slate-800">
              {part.slice(2, -2)}
            </strong>
          ) : (
            part
          )
        )}
      </p>
    );
  });
}

export function NewsDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const postId = id ? parseInt(id, 10) : NaN;
  const article = !isNaN(postId) ? getNewsPostById(postId) : undefined;

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-slate-800 mb-4">Article Not Found</h1>
            <p className="text-slate-600 mb-6">
              The news article you're looking for doesn't exist or may have been removed.
            </p>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to News
            </Link>
          </div>
        </section>
        <Footer />
        <WhatsAppFloat />
      </div>
    );
  }

  const fullContent = article.fullContent ?? article.summary;
  const imageUrl = article.imageUrl ?? PLACEHOLDER_IMG;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <article className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to News
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {article.category}
            </span>
            <time className="text-sm font-medium text-gray-500" dateTime={article.date}>
              {article.date}
            </time>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
            {article.title}
          </h1>

          <div className="aspect-video sm:aspect-[2/1] rounded-xl overflow-hidden bg-gray-100 mb-10">
            <img
              src={imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
              loading="eager"
              width="960"
              height="540"
            />
          </div>

          <div className="prose prose-slate max-w-none text-base">
            {renderContent(fullContent)}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to News
            </Link>
          </div>
        </div>
      </article>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
