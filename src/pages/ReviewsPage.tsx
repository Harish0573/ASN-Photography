import { GoogleStudioLink } from '../components/GoogleMark';
import { useState } from 'react';
import { CLIENT_REVIEWS, type ClientReview } from '../data/business';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface ReviewsPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onBookDate: () => void;
}

const FILTERS: Array<'All' | ClientReview['eventType']> = [
  'All',
  'Wedding',
  'Pre-Wedding',
  'Engagement',
  'Destination',
  'Reception',
];

export function ReviewsPage({ breadcrumbs, onNavigate, onBookDate }: ReviewsPageProps) {
  const [filter, setFilter] = useState<'All' | ClientReview['eventType']>('All');

  const visible =
    filter === 'All' ? CLIENT_REVIEWS : CLIENT_REVIEWS.filter((r) => r.eventType === filter);

  return (
    <div>
      <section className="py-12 sm:py-16 bg-[#0A0908] border-b border-[#2A241C]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F0E6] mt-2">
              Client Reviews
            </h1>
              <GoogleStudioLink />
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  filter === item
                    ? 'bg-[#C9A45C] text-[#0A0908] font-semibold'
                    : 'bg-[#15120F] border border-[#2A241C] text-[#B5AC9E] hover:text-[#F5F0E6]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((review) => (
              <blockquote
                key={review.id}
                className="p-7 rounded-xl bg-[#12100E] border border-[#2A241C] flex flex-col justify-between"
              >
                <p className="text-sm text-[#F5F0E6]/90 leading-relaxed">“{review.quote}”</p>
                <footer className="mt-6 pt-4 border-t border-[#2A241C]">
                  <p className="font-display text-2xl text-[#E0C383]">{review.couple}</p>
                  <p className="text-xs text-[#B5AC9E] mt-0.5">
                    {review.eventType} · {review.location} · {review.date}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={onBookDate}
              className="px-7 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] transition-colors cursor-pointer"
            >
              Check Availability for Your Wedding Date
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
