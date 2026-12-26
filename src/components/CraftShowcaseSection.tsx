import { ArrowRight, Play } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SmartImage } from './SmartImage';

interface CraftShowcaseSectionProps {
  onNavigate: (path: string) => void;
}

function getPortfolioImage(id: string) {
  return PORTFOLIO_ITEMS.find((p) => p.id === id) ?? PORTFOLIO_ITEMS[0];
}

export function CraftShowcaseSection({ onNavigate }: CraftShowcaseSectionProps) {
  const studioHeroPhoto = getPortfolioImage('pf-1');
  const receptionWidePhoto = getPortfolioImage('pf-9');
  const bridalVerticalPhoto = getPortfolioImage('pf-3');
  const exploreBannerPhoto = getPortfolioImage('pf-5');

  return (
    <section className="py-16 sm:py-24 bg-[#0B0907] border-t border-[#2C251D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F8F4EC]">
            Craft &amp; <span className="text-[#E0A64B]">Real Celebrations</span>
          </h2>
          <p className="text-sm text-[#C1B7A8] mt-3">Studio craft, curated stories &amp; 4K films.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="group relative aspect-[16/10] md:h-[340px] md:aspect-auto rounded-2xl overflow-hidden border border-[#2C251D] bg-[#14100C]">
              <SmartImage
                src={studioHeroPhoto.image}
                alt={studioHeroPhoto.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/85 via-transparent to-transparent flex items-end p-5">
                <p className="text-xs sm:text-sm font-medium text-[#F8F4EC]">
                  Rajat Sankul 2 Studio · Ganeshpeth, Nagpur
                </p>
              </div>
            </div>

            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="group relative aspect-[16/7] md:h-[220px] md:aspect-auto rounded-2xl overflow-hidden border border-[#2C251D] bg-[#14100C] block"
            >
              <SmartImage
                src={exploreBannerPhoto.image}
                alt={exploreBannerPhoto.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B0907]/85 via-[#0B0907]/35 to-transparent flex items-end justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8B865]">
                    10 Curated Galleries
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F4EC] mt-0.5">
                    Explore Full Portfolio
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#D99F44] text-[#0B0907] group-hover:bg-[#E8B865] transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>

          <div className="md:col-span-5 flex flex-col gap-5">
            <div className="relative aspect-[16/8] md:h-[200px] md:aspect-auto rounded-2xl overflow-hidden border border-[#2C251D] bg-[#14100C] group">
              <SmartImage
                src={receptionWidePhoto.image}
                alt={receptionWidePhoto.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/85 via-transparent to-transparent flex items-end p-4">
                <p className="text-xs font-medium text-[#F8F4EC]">
                  Luxury Reception &amp; Destination Stories
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5 md:h-[360px]">
              <div className="flex flex-col gap-5 h-full">
                <div className="flex-1 rounded-2xl bg-[#14100C] border border-[#2C251D] flex flex-col items-center justify-center p-4 text-center">
                  <p className="font-display text-4xl font-semibold text-[#E0A64B] tabular-nums">26</p>
                  <p className="text-xs text-[#C1B7A8] mt-1 leading-snug">
                    Wedding &amp; Cinema Services
                  </p>
                </div>
                <div className="flex-1 rounded-2xl bg-[#14100C] border border-[#2C251D] flex flex-col items-center justify-center p-4 text-center">
                  <p className="font-display text-4xl font-semibold text-[#F8F4EC] tabular-nums">11</p>
                  <p className="text-xs text-[#C1B7A8] mt-1 leading-snug">Hands-On Academy Courses</p>
                </div>
              </div>

              <a
                href="/cinematic-wedding-films"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/cinematic-wedding-films');
                }}
                className="group relative rounded-2xl overflow-hidden border border-[#2C251D] bg-[#14100C] h-full min-h-[260px]"
              >
                <SmartImage
                  src={bridalVerticalPhoto.image}
                  alt={bridalVerticalPhoto.alt}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/85 via-[#0B0907]/15 to-transparent flex flex-col items-center justify-end pb-7 px-4">
                  <span className="w-11 h-11 rounded-full border border-[#F8F4EC]/80 bg-[#0B0907]/55 backdrop-blur-xs flex items-center justify-center text-[#F8F4EC] group-hover:border-[#E8B865] group-hover:text-[#E8B865] transition-colors">
                    <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#F8F4EC] mt-3 text-center">
                    Wedding Films
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
