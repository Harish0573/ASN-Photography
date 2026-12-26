import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '../data/business';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface FaqPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onGetQuote: () => void;
}

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Booking',
  'Services',
  'Delivery',
  'Destination',
  'Academy',
];

export function FaqPage({ breadcrumbs, onNavigate, onGetQuote }: FaqPageProps) {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visible =
    category === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <div>
      <section className="py-12 sm:py-16 bg-[#0A0908] border-b border-[#2A241C]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#F5F0E6] mt-2">
            Frequently Asked Questions
          </h1>

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#C9A45C] text-[#0A0908] font-semibold'
                    : 'bg-[#15120F] border border-[#2A241C] text-[#B5AC9E] hover:text-[#F5F0E6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0E0C0A]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="divide-y divide-[#2A241C] border-t border-b border-[#2A241C]">
            {visible.map((faq) => {
              const expanded = openId === faq.id;
              return (
                <div key={faq.id} className="py-6">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenId(expanded ? '' : faq.id)}
                    className="w-full flex items-start justify-between gap-6 text-left cursor-pointer"
                  >
                    <div>
                      <p className="text-xs text-[#C9A45C] mb-1">{faq.category}</p>
                      <h2 className="font-display text-2xl font-semibold text-[#F5F0E6]">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C9A45C] mt-2 shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <p className="text-sm sm:text-base text-[#B5AC9E] mt-3 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 rounded-xl bg-[#12100E] border border-[#2A241C] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F0E6]">
                Planning your wedding?
              </h2>
              <p className="text-sm text-[#B5AC9E] mt-1">
                Request a custom quote tailored to your dates.
              </p>
            </div>
            <button
              type="button"
              onClick={onGetQuote}
              className="px-6 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] whitespace-nowrap cursor-pointer"
            >
              Get Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
