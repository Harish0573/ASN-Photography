import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  PORTFOLIO_ITEMS,
  type GalleryCategory,
  type PortfolioItem,
} from '../data/portfolio';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { EditorialHeritageSpread, EditorialMeantToBeSpread } from '../components/EditorialStorySpreads';
import { MediaShowcaseSection } from '../components/MediaShowcaseSection';

interface PortfolioPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onOpenLightbox: (index: number) => void;
  onGetQuote: (pkg?: string, service?: string) => void;
}

function getPortfolioIndex(id: string): number {
  const idx = PORTFOLIO_ITEMS.findIndex((p) => p.id === id);
  return idx >= 0 ? idx : 0;
}

const EDITORIAL_SPANS = [
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-5',
  'md:col-span-7',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-6',
  'md:col-span-6',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
];

function StoryCard({
  item,
  spanClass,
  tall = false,
  onOpenLightbox,
}: {
  item: PortfolioItem;
  spanClass: string;
  tall?: boolean;
  onOpenLightbox: (index: number) => void;
}) {
  const globalIdx = getPortfolioIndex(item.id);
  return (
    <button
      type="button"
      data-card-media="true"
      onClick={() => onOpenLightbox(globalIdx)}
      className={`group relative h-[280px] lg:h-[380px] w-full ${spanClass} overflow-hidden rounded-xl bg-[#14100C] p-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]`}
    >
      <SmartImage
        src={item.image}
        alt={item.alt}
        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-[#0B0907]/20 to-transparent flex flex-col justify-end p-5 sm:p-6">
        <p className="text-label-fluid text-[#E8B865]">
          {item.category} · {item.location} · {item.year}
        </p>
        <h3 className="font-display text-[clamp(18px,1.8vw,20px)] font-light text-[#F8F4EC] mt-1 leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-[#C1B7A8] mt-1">{item.couple}</p>
      </div>
    </button>
  );
}

export function PortfolioPage({
  breadcrumbs,
  onNavigate,
  onOpenLightbox,
  onGetQuote,
}: PortfolioPageProps) {
  const [selected, setSelected] = useState<'All' | GalleryCategory>('All');

  const filtered =
    selected === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === selected);

  const soulPortrait = PORTFOLIO_ITEMS[getPortfolioIndex('pf-12')];
  const floatLeftTop = PORTFOLIO_ITEMS[getPortfolioIndex('pf-4')];
  const floatLeftBottom = PORTFOLIO_ITEMS[getPortfolioIndex('pf-2')];
  const floatCenter = PORTFOLIO_ITEMS[getPortfolioIndex('pf-15')];
  const floatRightTop = PORTFOLIO_ITEMS[getPortfolioIndex('pf-7')];
  const floatRightBottom = PORTFOLIO_ITEMS[getPortfolioIndex('pf-5')];

  return (
    <div className="bg-[#0B0907]">
      <section className="py-12 sm:py-16 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-display text-hero-fluid font-semibold text-[#F8F4EC] mt-2">
              Wedding Photography Portfolio
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio galleries"
            className="mt-10 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'All'}
              onClick={() => setSelected('All')}
              className={`px-4 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                selected === 'All'
                  ? 'bg-[#D99F44] text-[#0B0907] font-semibold'
                  : 'bg-[#14100C] border border-[#2C251D] text-[#C1B7A8] hover:text-[#F8F4EC] hover:border-[#D99F44]/45'
              }`}
            >
              All ({PORTFOLIO_ITEMS.length})
            </button>
            {GALLERY_CATEGORIES.map((category) => {
              const active = selected === category;
              const count = PORTFOLIO_ITEMS.filter((i) => i.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#D99F44] text-[#0B0907] font-semibold'
                      : 'bg-[#14100C] border border-[#2C251D] text-[#C1B7A8] hover:text-[#F8F4EC] hover:border-[#D99F44]/45'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {selected === 'All' && (
        <>
          <section className="py-16 sm:py-20 bg-[#0F0C09] border-b border-[#2C251D]">
            <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-10 md:gap-12 text-center md:text-left">
              <p className="font-display text-sm sm:text-base tracking-[0.16em] uppercase text-[#F8F4EC] leading-relaxed md:text-right">
                Capturing organic, nostalgic, timeless &amp; raw moments of your special day.
              </p>

              <div className="flex items-center justify-center md:px-10 md:border-x md:border-[#2C251D]">
                <div className="w-16 h-16 rounded-full border border-[#D99F44]/60 flex flex-col items-center justify-center bg-[#14100C]">
                  <span className="font-display text-lg tracking-[0.14em] text-[#E8B865] leading-none">
                    ASN
                  </span>
                  <span className="text-[8px] tracking-[0.26em] uppercase text-[#C1B7A8] mt-1">
                    Studio
                  </span>
                </div>
              </div>

              <p className="font-display italic text-sm sm:text-base text-[#C1B7A8] leading-relaxed">
                Soulful storytelling preserving honest smiles and quiet vows.
              </p>
            </div>
          </section>

          <section className="py-20 sm:py-28 bg-[#0B0907] border-b border-[#2C251D] overflow-hidden">
            <div className="max-w-5xl mx-auto px-5 sm:px-8">
              <div className="relative flex flex-col md:flex-row md:items-center">
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(getPortfolioIndex('pf-12'))}
                  className="group relative w-full md:w-[58%] shrink-0 aspect-[4/5] md:max-h-[560px] rounded-sm overflow-hidden bg-[#14100C] p-0 cursor-pointer shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
                >
                  <SmartImage
                    src={soulPortrait.image}
                    alt={soulPortrait.alt}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </button>

                <div className="relative md:w-[50%] shrink-0 md:-ml-20 -mt-10 md:mt-0 mx-4 md:mx-0 z-10 bg-[#231B13] border border-[#D99F44]/40 px-8 py-12 sm:px-12 sm:py-14 text-center shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  <p className="font-display italic text-xs sm:text-sm text-[#E8B865]/90 leading-relaxed max-w-xs mx-auto">
                    Relive all of the beautiful, touching, &amp; emotional moments of your wedding day
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[0.06em] uppercase text-[#F8F4EC] mt-5 leading-tight">
                    Love From
                    <span className="block text-[#E8B865]">The Soul</span>
                  </h2>
                  <a
                    href="/cinematic-wedding-films"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/cinematic-wedding-films');
                    }}
                    className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8B865] hover:text-[#F8F4EC] border-b border-[#D99F44]/50 pb-1 transition-colors"
                  >
                    Explore Films
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 sm:py-28 bg-[#0F0C09] border-b border-[#2C251D]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
              <div className="text-center max-w-lg mx-auto mb-14">
                <p className="font-display italic text-xs sm:text-sm text-[#C1B7A8] leading-relaxed">
                  Timeless cinema crafted with quiet detail that
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-medium tracking-[0.08em] uppercase text-[#F8F4EC] mt-3 leading-snug">
                  Reflects The Essence
                  <span className="block text-[#E0A64B]">Of Your Love</span>
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-6 items-center">
                <div className="md:col-span-3 flex flex-col gap-6">
                  <button
                    type="button"
                    data-card-media="true"
                    onClick={() => onOpenLightbox(getPortfolioIndex('pf-4'))}
                    className="group relative aspect-[4/5] w-full md:w-[82%] overflow-hidden rounded-sm bg-[#14100C] p-0 cursor-pointer"
                  >
                    <SmartImage
                      src={floatLeftTop.image}
                      alt={floatLeftTop.alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                  <button
                    type="button"
                    data-card-media="true"
                    onClick={() => onOpenLightbox(getPortfolioIndex('pf-2'))}
                    className="group relative aspect-[4/5] w-full md:w-[78%] md:ml-auto overflow-hidden rounded-sm bg-[#14100C] p-0 cursor-pointer"
                  >
                    <SmartImage
                      src={floatLeftBottom.image}
                      alt={floatLeftBottom.alt}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                </div>

                <div className="col-span-2 md:col-span-6 order-first md:order-none flex justify-center">
                  <button
                    type="button"
                    data-card-media="true"
                    onClick={() => onOpenLightbox(getPortfolioIndex('pf-15'))}
                    className="group relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-sm bg-[#14100C] p-0 cursor-pointer shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
                  >
                    <SmartImage
                      src={floatCenter.image}
                      alt={floatCenter.alt}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/80 via-transparent to-transparent flex items-end justify-center pb-5 px-4">
                      <span className="font-display italic text-lg text-[#F8F4EC]">
                        {floatCenter.couple}
                      </span>
                    </div>
                  </button>
                </div>

                <div className="md:col-span-3 flex flex-col gap-6">
                  <button
                    type="button"
                    data-card-media="true"
                    onClick={() => onOpenLightbox(getPortfolioIndex('pf-7'))}
                    className="group relative aspect-[4/5] w-full md:w-[78%] md:ml-auto overflow-hidden rounded-sm bg-[#14100C] p-0 cursor-pointer"
                  >
                    <SmartImage
                      src={floatRightTop.image}
                      alt={floatRightTop.alt}
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                  <button
                    type="button"
                    data-card-media="true"
                    onClick={() => onOpenLightbox(getPortfolioIndex('pf-5'))}
                    className="group relative aspect-[4/5] w-full md:w-[82%] overflow-hidden rounded-sm bg-[#14100C] p-0 cursor-pointer"
                  >
                    <SmartImage
                      src={floatRightBottom.image}
                      alt={floatRightBottom.alt}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <EditorialMeantToBeSpread onOpenLightbox={onOpenLightbox} bgClass="bg-[#0B0907]" />
          <EditorialHeritageSpread onOpenLightbox={onOpenLightbox} bgClass="bg-[#0F0C09]" />
        </>
      )}

      <section className="py-16 sm:py-20 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#E0A64B]">Complete Archive</p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-1">
                {selected === 'All' ? 'All 20 Wedding Stories' : `${selected} Collection`}
              </h2>
              <p className="text-xs text-[#C1B7A8] mt-1 tabular-nums">
                Showing {filtered.length} {filtered.length === 1 ? 'story' : 'stories'} in{' '}
                <span className="text-[#E8B865]">{selected}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onGetQuote(
                  undefined,
                  selected === 'All' ? 'Wedding Photography' : `${selected} Photography`,
                )
              }
              className="self-start sm:self-auto px-5 py-2.5 border border-[#D99F44]/60 text-xs font-semibold text-[#E8B865] rounded-full hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors cursor-pointer whitespace-nowrap"
            >
              Get Quote
            </button>
          </div>

          {selected === 'All' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {filtered.map((item, idx) => (
                <StoryCard
                  key={item.id}
                  item={item}
                  spanClass={EDITORIAL_SPANS[idx] ?? 'md:col-span-4'}
                  tall={
                    EDITORIAL_SPANS[idx] === 'md:col-span-7' || EDITORIAL_SPANS[idx] === 'md:col-span-5'
                  }
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filtered.map((item) => (
                <StoryCard key={item.id} item={item} spanClass="" tall onOpenLightbox={onOpenLightbox} />
              ))}
            </div>
          )}
        </div>
      </section>

      <MediaShowcaseSection />
    </div>
  );
}
