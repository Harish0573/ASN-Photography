import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';

interface BlogPageProps {
  slug?: string;
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onBookDate: () => void;
}

export function BlogPage({ slug, breadcrumbs, onNavigate, onBookDate }: BlogPageProps) {
  const activePost = slug ? BLOG_POSTS.find((p) => p.slug === slug) : undefined;

  if (activePost) {
    return (
      <article className="py-12 sm:py-16 bg-[#0A0908]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#E0C383] hover:text-[#F5F0E6]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to all articles
          </a>

          <p className="text-xs text-[#C9A45C] mt-6">
            {activePost.category} · {activePost.readTime} · {activePost.publishedDate} · By{' '}
            {activePost.author}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F0E6] mt-2 leading-tight text-balance">
            {activePost.title}
          </h1>
          <p className="text-base sm:text-lg text-[#B5AC9E] mt-4 leading-relaxed">
            {activePost.excerpt}
          </p>

          <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden border border-[#2A241C] bg-[#12100E]">
            <SmartImage
              src={activePost.coverImage}
              alt={activePost.coverAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            {activePost.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-3xl font-semibold text-[#E0C383]">{section.heading}</h2>
                <div className="mt-3 space-y-4 text-base text-[#F5F0E6]/88 leading-relaxed">
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
                {section.tips && (
                  <ul className="mt-5 p-6 rounded-xl bg-[#12100E] border border-[#2A241C] space-y-2.5 text-sm text-[#B5AC9E]">
                    {section.tips.map((tip) => (
                      <li key={tip} className="text-[#F5F0E6]/90">
                        · {tip}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#2A241C] flex flex-wrap items-center justify-between gap-4">
            <a
              href={activePost.relatedServicePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(activePost.relatedServicePath);
              }}
              className="inline-flex items-center gap-1.5 text-sm text-[#E0C383] hover:text-[#F5F0E6]"
            >
              {activePost.relatedServiceLabel}
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onBookDate}
              className="px-6 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] cursor-pointer"
            >
              Book Your Date
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div>
      <section className="py-12 sm:py-16 bg-[#0A0908] border-b border-[#2A241C]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F0E6] mt-2">
              Blog & Guides
            </h1>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
              className="group bg-[#12100E] border border-[#2A241C] hover:border-[#C9A45C]/60 rounded-xl overflow-hidden flex flex-col transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SmartImage
                  src={post.coverImage}
                  alt={post.coverAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#C9A45C]">
                  {post.category} · {post.readTime} · {post.publishedDate}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#F5F0E6] group-hover:text-[#E0C383] transition-colors mt-2">
                  {post.title}
                </h2>
                <p className="text-sm text-[#B5AC9E] mt-2.5 leading-relaxed flex-1">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#E0C383]">
                  Read Article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
