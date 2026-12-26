import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/portfolio';
import { SmartImage } from './SmartImage';

function findPortfolio(id: string): { item: PortfolioItem; index: number } {
  const idx = PORTFOLIO_ITEMS.findIndex((p) => p.id === id);
  const safeIdx = idx >= 0 ? idx : 0;
  return { item: PORTFOLIO_ITEMS[safeIdx], index: safeIdx };
}

function resolveItem(
  item: PortfolioItem | undefined,
  fallbackId: string,
): {
  item: PortfolioItem;
  index: number;
} {
  if (!item) return findPortfolio(fallbackId);
  const idx = PORTFOLIO_ITEMS.findIndex((p) => p.id === item.id);
  return { item, index: idx >= 0 ? idx : 0 };
}

interface EditorialGraceSpreadProps {
  verticalLabel?: string;

  heading?: string;

  kicker?: string;

  storyText?: string;

  insetItem?: PortfolioItem;
  featureItem?: PortfolioItem;
  onOpenLightbox: (index: number) => void;
  bgClass?: string;
}

export function EditorialGraceSpread({
  verticalLabel = 'TIMELESS',
  heading = 'Grace In Every Frame',
  kicker = 'Editorial Story Spread',
  storyText = 'Unscripted glances and timeless warmth, framed as heirloom memories.',
  insetItem,
  featureItem,
  onOpenLightbox,
  bgClass = 'bg-[#0B0907]',
}: EditorialGraceSpreadProps) {
  const inset = resolveItem(insetItem, 'pf-7');
  const feature = resolveItem(featureItem, 'pf-5');

  return (
    <section className="pt-14 pb-10 sm:pt-20 sm:pb-14 bg-[#0B0907]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E0A64B]">
              {kicker}
            </p>
            <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2">
              {heading}
            </h2>
          </div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#C1B7A8]">
            Select any frame to expand
          </p>
        </div>

        <div className="relative bg-[#0B0907] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative bg-[#1A140F] flex items-center justify-center p-6 sm:p-10 lg:py-16 lg:pr-0">
            <div className="flex items-stretch gap-4 sm:gap-5 w-full max-w-md lg:max-w-none lg:-mr-14 relative z-10">
              <div className="w-14 sm:w-16 shrink-0 bg-[#231B13] border border-[#D99F44]/35 flex items-center justify-center py-6 select-none">
                <span className="font-display text-sm sm:text-base tracking-[0.36em] uppercase text-[#E8B865] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                  {verticalLabel}
                </span>
              </div>

              <button
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(inset.index)}
                className="group relative flex-1 aspect-[4/5] overflow-hidden bg-[#0B0907] p-0 cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
              >
                <SmartImage
                  src={inset.item.image}
                  alt={inset.item.alt}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/75 via-transparent to-transparent flex items-end p-3.5">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#E8B865]">
                    {inset.item.couple}
                  </span>
                </div>
              </button>
            </div>
          </div>

          <button
            type="button"
            data-card-media="true"
            onClick={() => onOpenLightbox(feature.index)}
            className="group relative lg:col-span-7 flex flex-col justify-start min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] overflow-hidden bg-[#0B0907] p-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
          >
            <SmartImage
              src={feature.item.image}
              alt={feature.item.alt}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0907]/90 via-[#0B0907]/30 to-[#0B0907]/45" />

            <div className="relative z-10 p-6 sm:p-10 lg:pl-20 lg:pr-12 pt-8 sm:pt-10 max-w-xl">
              <p className="font-display italic text-sm sm:text-base text-[#F8F4EC]/95 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                {storyText}
              </p>
              <span className="mt-3.5 inline-block text-[10px] tracking-[0.26em] uppercase text-[#E8B865] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                {[feature.item.category, feature.item.location].filter(Boolean).join(' · ')}
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

interface EditorialHeritageSpreadProps {
  onOpenLightbox: (index: number) => void;
  bgClass?: string;
}

export function EditorialHeritageSpread({
  onOpenLightbox,
  bgClass = 'bg-[#0F0C09]',
}: EditorialHeritageSpreadProps) {
  const wideCenter = findPortfolio('pf-1');
  const rightTop = findPortfolio('pf-2');
  const rightMono = findPortfolio('pf-12');
  const rightBottom = findPortfolio('pf-5');

  return (
    <section className="py-16 sm:py-24 bg-[#0B0907]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E0A64B]">
              Signature Wedding Book
            </p>
            <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2">
              Two Souls, One Promise
            </h2>
          </div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#C1B7A8]">
            Handcrafted album storytelling
          </p>
        </div>

        <div className="bg-[#0B0907] p-0 sm:p-2 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5 lg:gap-6">
            <div className="flex-1 min-h-[150px] bg-[#1D130E] border border-[#D99F44]/20 px-7 py-9 sm:px-10 flex items-center justify-center text-center">
              <p className="font-display italic text-base sm:text-lg text-[#F8F4EC]/90 leading-relaxed max-w-md">
                Two souls bound by love, tradition, and a timeless promise.
              </p>
            </div>

            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(wideCenter.index)}
              className="group relative aspect-[16/9] w-full overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={wideCenter.item.image}
                alt={wideCenter.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/75 via-transparent to-transparent flex items-end justify-between p-4 sm:p-5">
                <span className="font-display italic text-lg text-[#F8F4EC]">
                  {wideCenter.item.couple}
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#E8B865]">
                  {wideCenter.item.location}
                </span>
              </div>
            </button>

            <div className="flex-1 min-h-[150px] bg-[#1D130E] border border-[#D99F44]/20 px-7 py-9 sm:px-10 flex items-center justify-center text-center">
              <p className="font-display italic text-sm sm:text-base text-[#C1B7A8] leading-relaxed max-w-md">
                Quiet space between laughter and forever.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-5 lg:gap-6">
            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(rightTop.index)}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={rightTop.item.image}
                alt={rightTop.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </button>

            <div className="bg-[#1D130E] p-6 sm:p-8 flex items-center justify-center">
              <button
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(rightMono.index)}
                className="group relative w-full max-w-[240px] aspect-square overflow-hidden bg-[#0B0907] p-0 cursor-pointer shadow-[0_14px_40px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
              >
                <SmartImage
                  src={rightMono.item.image}
                  alt={rightMono.item.alt}
                  className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </div>

            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(rightBottom.index)}
              className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={rightBottom.item.image}
                alt={rightBottom.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface EditorialMeantToBeSpreadProps {
  onOpenLightbox: (index: number) => void;
  bgClass?: string;
}

export function EditorialMeantToBeSpread({
  onOpenLightbox,
  bgClass = 'bg-[#0B0907]',
}: EditorialMeantToBeSpreadProps) {
  const venueWide = findPortfolio('pf-9');
  const detailMatte = findPortfolio('pf-8');
  const tallCouple = findPortfolio('pf-12');
  const monoClose = findPortfolio('pf-4');

  return (
    <section className="py-16 sm:py-24 bg-[#0B0907]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="bg-[#0B0907] p-0 sm:p-2 space-y-6 lg:space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(venueWide.index)}
              className="group relative md:col-span-7 min-h-[280px] sm:min-h-[340px] overflow-hidden bg-[#0B0907] p-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={venueWide.item.image}
                alt={venueWide.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/75 via-transparent to-transparent flex items-end p-5">
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#E8B865]">
                  {[venueWide.item.location, venueWide.item.category].filter(Boolean).join(' · ')}
                </p>
              </div>
            </button>

            <div className="md:col-span-5 bg-[#1C1610] p-6 sm:p-8 flex items-center justify-center">
              <button
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(detailMatte.index)}
                className="group relative w-full max-w-[290px] aspect-[4/5] overflow-hidden bg-[#0B0907] p-0 cursor-pointer shadow-[0_14px_38px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
              >
                <SmartImage
                  src={detailMatte.item.image}
                  alt={detailMatte.item.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            <div className="md:col-span-5 flex flex-col gap-5 lg:gap-6">
              <div className="bg-[#1C1610] border border-[#D99F44]/25 px-6 py-10 sm:py-12 flex flex-col items-center justify-center text-center">
                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[0.28em] uppercase text-[#E8B865]">
                  Meant To Be
                </h3>
                <span className="w-12 h-px bg-[#D99F44]/50 mt-4" aria-hidden="true" />
              </div>

              <button
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(tallCouple.index)}
                className="group relative flex-1 min-h-[340px] sm:min-h-[400px] overflow-hidden bg-[#0B0907] p-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
              >
                <SmartImage
                  src={tallCouple.item.image}
                  alt={tallCouple.item.alt}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/80 via-transparent to-transparent flex items-end p-5">
                  <span className="font-display italic text-xl text-[#F8F4EC]">
                    {tallCouple.item.couple}
                  </span>
                </div>
              </button>
            </div>

            <div className="md:col-span-7 flex flex-col gap-5 lg:gap-6">
              <div className="bg-[#1C1610] p-5 sm:p-8 flex items-center justify-center">
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(monoClose.index)}
                  className="group relative w-full aspect-[16/10] overflow-hidden bg-[#0B0907] p-0 cursor-pointer shadow-[0_14px_38px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
                >
                  <SmartImage
                    src={monoClose.item.image}
                    alt={monoClose.item.alt}
                    className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              </div>

              <div className="flex-1 bg-[#1C1610] border border-[#D99F44]/25 px-7 py-9 sm:px-10 sm:py-12 flex flex-col justify-center">
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#E0A64B] mb-3">
                  ASN Photography Memories · Nagpur
                </p>
                <p className="font-display text-sm sm:text-base text-[#E6DED2] leading-[1.8] max-w-xl">
                  Two hearts, golden light, and quiet vows framed to live for generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
