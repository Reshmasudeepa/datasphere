import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppFloat } from '../components/layout/WhatsAppFloat';
import { getAllNewsPosts, PLACEHOLDER_IMG, type NewsPost } from '../data/newsPosts';

const SUMMARY_MAX_LENGTH = 120;

function truncateSummary(text: string, maxLen = SUMMARY_MAX_LENGTH): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trim() + '…';
}

export function BlogsPage() {
  const [posts, setPosts] = useState<NewsPost[]>(getAllNewsPosts());

  useEffect(() => {
    setPosts(getAllNewsPosts());
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
            <h1 className="text-4xl sm:text-5xl font-bold text-blue-900 mb-4">
              Career Insights News
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              Read the latest articles on job search strategies, career development, industry trends,
              and success stories from our community.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 ease-in-out focus-within:ring-2 focus-within:ring-indigo-200"
              >
                <div className="aspect-[2/1] bg-gray-50 overflow-hidden">
                  <img
                    src={post.imageUrl ?? PLACEHOLDER_IMG}
                    alt={post.title}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    width="480"
                    height="240"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                      {post.category}
                    </span>
                    <time className="text-xs font-medium text-gray-500" dateTime={post.date}>
                      {post.date}
                    </time>
                  </div>

                  <h2 className="text-lg font-bold text-gray-900 leading-snug mb-2">
                    {post.title}
                  </h2>

                  <p className="text-sm leading-6 text-gray-600">
                    {truncateSummary(post.summary)}
                  </p>

                  <div className="mt-5">
                    <Link
                      to={`/news/${post.id}`}
                      className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      Read More
                      <span className="ml-1" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
