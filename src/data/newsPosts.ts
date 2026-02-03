export type NewsPost = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  fullContent: string;
  date: string;
  category: string;
  imageUrl?: string;
};

export const PLACEHOLDER_IMG =
  'https://placehold.co/1200x675/eef2ff/1e3a8a?text=AI+Datasphere+News';

export const SAMPLE_POSTS: NewsPost[] = [
  {
    id: 1,
    slug: 'optimize-resume-ats-guide',
    title: 'How to Optimize Your Resume for ATS: A Practical Guide',
    summary: 'Applicant Tracking Systems filter out most resumes before a human ever sees them. Learn which keywords and formatting choices help your application get past the bots.',
    fullContent: `Applicant Tracking Systems (ATS) are used by most companies today to screen resumes before a human ever sees them. Unfortunately, this means that many qualified candidates get filtered out due to formatting issues or missing keywords—not because they lack the right experience.

In this practical guide, we'll walk you through the key strategies that can help your resume pass ATS screening and land in front of recruiters.

**Use the Right Keywords**

Most ATS systems scan for specific keywords related to the job description. Carefully read the job posting and incorporate relevant terms naturally into your resume. Avoid keyword stuffing, but make sure your skills and experience align with the language used in the posting.

**Keep Formatting Simple**

Complex layouts, tables, images, and unusual fonts can cause ATS systems to misinterpret or reject your resume. Stick to clean, simple formatting with standard section headers like "Work Experience," "Education," and "Skills." Use bullet points instead of columns where possible.

**Save as the Right File Type**

When applying online, PDF is often preferred, but some systems work better with .docx files. Check the application instructions and test your resume through an ATS checker if available.

**Include Relevant Sections**

Ensure you have clear contact information, a summary or objective, work history with dates, education, and skills. Missing or unclear sections can cause parsing errors that hurt your chances.

By following these steps, you'll significantly improve the likelihood that your resume makes it past the initial screening and into the hands of a hiring manager.`,
    date: 'Jan 20, 2025',
    category: 'Resume Tips',
    imageUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80',
  },
  {
    id: 2,
    slug: 'ai-mock-interviews-confidence',
    title: '5 Ways AI Mock Interviews Can Boost Your Confidence',
    summary: 'Practice makes perfect—and AI-powered mock interviews let you rehearse in a low-pressure environment. Discover how they improve clarity and reduce anxiety.',
    fullContent: `Practice makes perfect—and when it comes to interviews, AI-powered mock interviews let you rehearse in a low-pressure environment. Here are five ways they can boost your confidence and performance.

**1. Unlimited Practice Without Pressure**

Unlike scheduling with a human coach, you can practice anytime, anywhere. There's no judgment, no schedule conflicts, and no cost per session. This removes the anxiety of "wasting" an opportunity and lets you focus on improvement.

**2. Instant, Objective Feedback**

AI provides immediate feedback on your responses—tone, clarity, relevance, and structure. You learn what works and what doesn't in real time, without waiting for a human to review and respond.

**3. Role-Specific Scenarios**

Many AI mock interview tools let you choose your target role and industry. You get questions tailored to the job you're applying for, so your practice is relevant and effective.

**4. Track Progress Over Time**

See how your answers improve with each session. Metrics and history help you identify weak spots and celebrate growth, which builds long-term confidence.

**5. Reduce Anxiety Through Repetition**

The more you practice, the more familiar interview situations become. Repetition reduces anxiety and helps you articulate your strengths naturally when it counts.

By incorporating AI mock interviews into your prep routine, you'll walk into real interviews feeling prepared and confident.`,
    date: 'Jan 15, 2025',
    category: 'Interview Prep',
    imageUrl: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=1200&q=80',
  },
  {
    id: 3,
    slug: 'personalized-job-alerts-vs-scrolling',
    title: 'Why Personalized Daily Job Alerts Beat Manual Job Board Scrolling',
    summary: 'Spending hours on job boards is inefficient. Learn how targeted, daily job recommendations matched to your skills save time and surface better fits.',
    fullContent: `Spending hours scrolling through job boards is one of the most inefficient ways to search for a job. Here's why personalized daily job alerts are a smarter approach.

**The Problem with Manual Scrolling**

Job boards are flooded with listings—many irrelevant, outdated, or duplicate. Manually filtering through hundreds of posts takes hours, and you might still miss roles that match your skills. The fatigue of constant scrolling can lead to missed opportunities and burnout.

**How Personalized Alerts Work**

Instead of you hunting for jobs, the right jobs come to you. AI-powered platforms analyze your profile, skills, goals, and preferences to curate a short list of high-quality matches. You receive a daily digest that's already filtered and ranked for relevance.

**Time Savings**

What used to take 2–3 hours of scrolling can be reduced to 15–20 minutes of reviewing curated opportunities. You focus your energy on applying to the best fits rather than sifting through noise.

**Better Matches**

Algorithms consider factors humans might miss: company culture signals, growth trajectory, skill alignment, and salary expectations. The result is a higher ratio of roles you'd actually want to pursue.

**Stay Ahead in a Competitive Market**

New roles get filled quickly. Daily alerts ensure you're among the first to see and apply for opportunities that match your profile, giving you an edge over candidates who rely on sporadic checks.

If you're serious about finding the right role efficiently, switching to personalized job alerts is one of the best changes you can make.`,
    date: 'Jan 10, 2025',
    category: 'Job Search',
    imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80',
  },
];

export function getNewsPostById(id: number): NewsPost | undefined {
  const all = getAllNewsPosts();
  return all.find((p) => p.id === id);
}

export function getNewsPostBySlug(slug: string): NewsPost | undefined {
  const all = getAllNewsPosts();
  return all.find((p) => p.slug === slug);
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function normalizePost(p: Partial<NewsPost> & { id: number; title: string }): NewsPost {
  const summary = p.summary ?? '';
  return {
    id: p.id,
    slug: p.slug ?? `${slugify(p.title)}-${p.id}`,
    title: p.title,
    summary,
    fullContent: p.fullContent ?? summary,
    date: p.date ?? '',
    category: p.category ?? 'News',
    imageUrl: p.imageUrl,
  };
}

/** Merge sample posts with any posts from localStorage (e.g. from Blog Upload) */
export function getAllNewsPosts(): NewsPost[] {
  try {
    const storedRaw = typeof window !== 'undefined' ? window.localStorage.getItem('newsBlogs') : null;
    if (!storedRaw) return SAMPLE_POSTS;

    const stored = JSON.parse(storedRaw) as Partial<NewsPost>[];
    if (!Array.isArray(stored) || stored.length === 0) return SAMPLE_POSTS;

    const normalized = stored
      .filter((p) => p && typeof p.id === 'number' && p.title)
      .map((p) => normalizePost(p as Partial<NewsPost> & { id: number; title: string }));

    const merged = [...normalized];
    SAMPLE_POSTS.forEach((sample) => {
      if (!merged.some((p) => p.id === sample.id)) merged.push(sample);
    });
    return merged.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  } catch {
    return SAMPLE_POSTS;
  }
}
