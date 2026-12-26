import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, type GalleryCategory, type PortfolioItem } from '../data/portfolio';
import { SmartImage } from './SmartImage';

function getItemById(id: string): { item: PortfolioItem; index: number } {
  const index = PORTFOLIO_ITEMS.findIndex((p) => p.id === id);
  const safeIndex = index >= 0 ? index : 0;
  return { item: PORTFOLIO_ITEMS[safeIndex], index: safeIndex };
}

interface FeaturedCategoryStripProps {
  onNavigate: (path: string) => void;
  onOpenLightbox: (index: number) => void;
}

const FEATURED_STRIP_CATEGORIES: Array<{
  category: GalleryCategory;
  label: string;
  itemId: string;
  objectPos?: string;
}> = [
  { category: 'Wedding', label: 'Weddings', itemId: 'pf-1', objectPos: 'object-center' },
  { category: 'Candid', label: 'Candid', itemId: 'pf-2', objectPos: 'object-top' },
  { category: 'Pre-Wedding', label: 'Pre-Wedding', itemId: 'pf-4', objectPos: 'object-center' },
  { category: 'Haldi', label: 'Haldi', itemId: 'pf-6', objectPos: 'object-center' },
  {
    category: 'Destination Weddings',
    label: 'Destination',
    itemId: 'pf-5',
    objectPos: 'object-center',
  },
];

export function FeaturedCategoryStrip({ onNavigate, onOpenLightbox }: FeaturedCategoryStripProps) {
  return (
    <section className="py-20 sm:py-24 bg-[#0B0907]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E0A64B]">
              Featured Work
            </p>
            <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2.5 text-balance">
              Every Picture Tells A Beautiful Story
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4 max-w-sm">
            <p className="text-sm text-[#C1B7A8] leading-relaxed lg:text-right">
              Signature wedding frames across Nagpur &amp; destination venues.
            </p>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#D99F44] text-[#0B0907] text-xs font-semibold tracking-[0.14em] uppercase rounded-sm hover:bg-[#E8B865] transition-colors whitespace-nowrap"
            >
              View Full Portfolio
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {FEATURED_STRIP_CATEGORIES.map(({ category, label, itemId, objectPos }) => {
            const { item, index } = getItemById(itemId);
            const storyCount = PORTFOLIO_ITEMS.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(index)}
                className="group relative h-[280px] lg:h-[380px] w-full overflow-hidden rounded-lg bg-[#14100C] p-0 text-left cursor-pointer focus:outline-none"
              >
                <SmartImage
                  src={item.image}
                  alt={item.alt}
                  className={`absolute inset-0 w-full h-full object-cover ${objectPos} transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-[#0B0907]/15 to-transparent flex flex-col justify-end p-4 sm:p-5">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F8F4EC] group-hover:text-[#E8B865] transition-colors">
                    {label}
                  </p>
                  <p className="text-[11px] text-[#C1B7A8] mt-0.5 tabular-nums">
                    {storyCount} {storyCount === 1 ? 'Story' : 'Stories'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface EditorialCollageSpreadProps {
  onOpenLightbox: (index: number) => void;
  showHeading?: boolean;
}

export function EditorialCollageSpread({
  onOpenLightbox,
  showHeading = true,
}: EditorialCollageSpreadProps) {
  const heroCouple = getItemById('pf-12');
  const joyHands = getItemById('pf-6');
  const joyfulBrideRight = getItemById('pf-2');
  const diptychLeft = getItemById('pf-3');
  const diptychRight = getItemById('pf-7');
  const miniOne = getItemById('pf-4');
  const miniTwo = getItemById('pf-5');
  const miniThree = getItemById('pf-14');
  const intimateBottomLeft = getItemById('pf-10');
  const framedCenterPortrait = getItemById('pf-20');
  const macroDetailRight = getItemById('pf-8');

  return (
    <section className="py-16 sm:py-24 bg-[#0B0907]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {showHeading && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E0A64B]">
                Editorial Stories
              </p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2">
                Curated Multi-Frame Moments
              </h2>
            </div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#C1B7A8]">
              Select any frame to view full story
            </p>
          </div>
        )}

        <div className="bg-[#0B0907] p-0 sm:p-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(heroCouple.index)}
              className="group relative aspect-[3/4] overflow-hidden bg-[#0B0907] p-0 cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={heroCouple.item.image}
                alt={heroCouple.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-[#0B0907]/25 to-transparent flex flex-col items-center justify-end pb-7 px-6">
                <span className="font-display italic text-3xl sm:text-[2.1rem] font-semibold leading-[0.95] text-[#F8F4EC] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                  Aishwarya
                  <span className="block not-italic text-2xl sm:text-[1.7rem] tracking-wide text-[#E8B865] mt-0.5">
                    &amp; Rohit
                  </span>
                </span>
                <span className="text-[10px] tracking-[0.26em] uppercase text-[#F8F4EC]/85 mt-2.5">
                  Narendra Nagar, Nagpur
                </span>
              </div>
            </button>

            <div className="flex flex-col bg-[#19140F]">
              <button
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(joyHands.index)}
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
              >
                <SmartImage
                  src={joyHands.item.image}
                  alt={joyHands.item.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <div className="flex-1 flex flex-col justify-center px-6 py-7 sm:px-7">
                <h3 className="font-display text-base sm:text-[17px] tracking-[0.11em] uppercase text-[#E8B865] leading-snug">
                  A Moment of Joy and Love
                </h3>
                <p className="text-xs text-[#C1B7A8] mt-3 leading-relaxed">
                  Sunlit laughter and quiet glances, preserved naturally.
                </p>
              </div>
            </div>

            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(joyfulBrideRight.index)}
              className="group relative aspect-[3/4] overflow-hidden bg-[#0B0907] p-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={joyfulBrideRight.item.image}
                alt={joyfulBrideRight.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-[#0B0907]/15 to-transparent flex flex-col justify-end p-5 opacity-95 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8B865]">Bridal Grace</p>
                <p className="font-display text-xl text-[#F8F4EC] mt-0.5">
                  {joyfulBrideRight.item.couple}
                </p>
              </div>
            </button>

            <div className="bg-[#19140F] p-4 sm:p-5 flex flex-col justify-center">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(diptychLeft.index)}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
                >
                  <SmartImage
                    src={diptychLeft.item.image}
                    alt={diptychLeft.item.alt}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(diptychRight.index)}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
                >
                  <SmartImage
                    src={diptychRight.item.image}
                    alt={diptychRight.item.alt}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              </div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C1B7A8]/80 text-center mt-3.5">
                Bridal Heritage Series
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center py-10 px-6 bg-[#14100C]">
              <span className="w-10 h-px bg-[#D99F44]/60 mb-5" aria-hidden="true" />
              <p className="font-display text-xs sm:text-[13px] tracking-[0.3em] uppercase text-[#C1B7A8]">
                Stories By
              </p>
              <p className="font-display text-lg sm:text-xl tracking-[0.22em] uppercase text-[#E8B865] mt-2 leading-relaxed">
                ASN Photography
                <span className="block text-[#F8F4EC]">Memories</span>
              </p>
              <span className="w-10 h-px bg-[#D99F44]/60 mt-5" aria-hidden="true" />
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C1B7A8]/70 mt-4">
                Ganeshpeth, Nagpur
              </p>
            </div>

            <div className="bg-[#19140F] p-4 sm:p-5 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1.5 w-full">
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(miniOne.index)}
                  className="group relative aspect-square overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
                >
                  <SmartImage
                    src={miniOne.item.image}
                    alt={miniOne.item.alt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(miniTwo.index)}
                  className="group relative aspect-square overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
                >
                  <SmartImage
                    src={miniTwo.item.image}
                    alt={miniTwo.item.alt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(miniThree.index)}
                  className="group relative aspect-square overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
                >
                  <SmartImage
                    src={miniThree.item.image}
                    alt={miniThree.item.alt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
                <div className="aspect-square flex items-center justify-center bg-[#0F0C09] select-none">
                  <span className="font-display text-3xl sm:text-4xl font-medium tracking-[0.14em] text-[#E0A64B]/85">
                    ASN
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(intimateBottomLeft.index)}
              className="group relative aspect-[4/5] overflow-hidden bg-[#0B0907] p-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={intimateBottomLeft.item.image}
                alt={intimateBottomLeft.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-[#0B0907]/25 to-transparent flex flex-col justify-end p-5">
                <p className="font-display italic text-xl text-[#F8F4EC]">
                  {intimateBottomLeft.item.couple}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#E8B865] mt-0.5">
                  {intimateBottomLeft.item.category}
                </p>
              </div>
            </button>

            <div className="bg-[#19140F] p-6 sm:p-8 flex items-center justify-center">
              <button
                type="button"
                data-card-media="true"
                onClick={() => onOpenLightbox(framedCenterPortrait.index)}
                className="group relative w-full max-w-[260px] aspect-[3/4] overflow-hidden bg-[#0B0907] p-0 cursor-pointer shadow-[0_12px_36px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
              >
                <SmartImage
                  src={framedCenterPortrait.item.image}
                  alt={framedCenterPortrait.item.alt}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            </div>

            <button
              type="button"
              data-card-media="true"
              onClick={() => onOpenLightbox(macroDetailRight.index)}
              className="group relative aspect-[4/5] overflow-hidden bg-[#0B0907] p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D99F44]"
            >
              <SmartImage
                src={macroDetailRight.item.image}
                alt={macroDetailRight.item.alt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/85 via-transparent to-transparent flex flex-col justify-end items-center pb-6 px-4">
                <p className="font-display italic text-xl sm:text-2xl text-[#E8B865] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                  when hearts skipped a beat
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SignatureFilmstripShowcaseProps {
  onNavigate: (path: string) => void;
  onBookDate: () => void;
}

export function SignatureFilmstripShowcase({ onNavigate, onBookDate }: SignatureFilmstripShowcaseProps) {
  return (
    <section className="py-16 sm:py-24 bg-[#0B0907]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden bg-[#0B0907]">
              <img
                src="/assets/aistudio/wed3_7c71338a.jpg"
                alt="Intimate bridal eyes, monochrome smile, lipstick close-up, and nath detail filmstrip by ASN Photography Memories"
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E0A64B]">
                Fine-Art Wedding Storytelling
              </p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2.5 text-balance">
                Intimate Details, <span className="italic text-[#E0A64B]">Cinematic Soul</span>
              </h2>
              <p className="text-body-fluid text-[#C1B7A8] mt-4">
                Bridal heirloom details &amp; quiet glances framed like timeless cinema stills.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="/portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/portfolio');
                  }}
                  className="text-btn-fluid inline-flex items-center gap-2 px-6 py-3 bg-[#D99F44] text-[#0B0907] font-semibold tracking-[0.06em] rounded-full hover:bg-[#E8B865] transition-colors whitespace-nowrap"
                >
                  Explore Gallery
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onBookDate}
                  className="text-btn-fluid inline-flex items-center gap-2 px-6 py-3 bg-[#1A1612] text-[#F8F4EC] font-medium tracking-[0.06em] rounded-full hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Your Date
                </button>
              </div>
            </div>

            <div className="group relative w-full max-w-lg rounded-xl overflow-hidden bg-[#0B0907]">
              <img
                src="/assets/aistudio/wed4_9516f83c.jpg"
                alt="Smiling Indian bride and groom framed through a glowing golden wedding ring by ASN Photography Memories"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0907]/85 via-[#0B0907]/30 to-transparent flex items-end p-5 sm:p-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#E8B865] whitespace-nowrap">
                  Signature Ring Portrait · Nagpur
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
