import { useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_PACKAGES } from '../data/business';

interface PackagesSectionProps {
  onGetQuote: (packageName: string) => void;
}

const TIER_NOTES: Record<'bronze' | 'silver' | 'premium', string> = {
  bronze: 'Intimate Coverage',
  silver: 'Most Requested',
  premium: 'Complete Production',
};

export function PackagesSection({ onGetQuote }: PackagesSectionProps) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function showPackage(index: number) {
    const strip = rail.current;
    if (!strip) return;
    strip.scrollTo({
      left: index * strip.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section
      id="packages"
      className="scroll-mt-14 lg:scroll-mt-[88px] py-9 lg:py-[80px] flex flex-col justify-center bg-[#090807]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-4 pb-3 lg:pb-3 min-[1400px]:pb-4">
          <div className="max-w-2xl">
            <p className="text-label-fluid text-[#C8A86B]">Wedding Collections</p>
            <h2 className="font-display text-section-fluid max-lg:text-[27px]! max-lg:leading-tight! font-light text-[#F5F1EA] mt-1.5 text-balance tracking-[-0.01em]">
              Simple Packages, Custom Pricing
            </h2>
          </div>
          <p className="text-[13px] lg:text-sm text-[#A79E90] max-w-sm leading-relaxed">
            Tailored coverage. Custom quotes for your dates.
          </p>
        </div>

        <div className="h-px w-full bg-[#F5F1EA]/12" aria-hidden="true" />


        <div className="relative flex lg:hidden" role="group" aria-label="Choose a wedding package">
          {WEDDING_PACKAGES.map((pkg, index) => (
            <button
              type="button"
              key={pkg.id}
              data-card-media="true"
              aria-pressed={active === index}
              aria-controls="package-list"
              onClick={() => showPackage(index)}
              className={`flex-1 min-h-11 cursor-pointer text-[13px] font-medium transition-colors focus-visible:outline-[#E8B865] ${active === index ? 'text-[#F1CA86]' : 'text-[#B5AC9E]'}`}
            >
              {pkg.name}
            </button>
          ))}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-0.5 bg-[#E8B865] transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ width: `${100 / WEDDING_PACKAGES.length}%`, transform: `translateX(${active * 100}%)` }}
          />
        </div>

        <div
          id="package-list"
          ref={rail}
          onScroll={({ currentTarget: strip }) => {
            if (strip.clientWidth && strip.scrollWidth > strip.clientWidth) {
              setActive(Math.max(0, Math.min(WEDDING_PACKAGES.length - 1, Math.round(strip.scrollLeft / strip.clientWidth))));
            }
          }}
          className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none"
        >
          {WEDDING_PACKAGES.map((pkg, idx) => {
            const isMiddle = idx === 1;
            return (
              <article
                key={pkg.id}
                aria-label={pkg.name}
                className={`flex min-w-0 shrink-0 basis-full snap-start snap-always flex-col justify-between max-lg:bg-linear-to-b max-lg:from-[#211A11] max-lg:to-[#0D0B09] max-lg:px-4 sm:max-lg:px-7 py-5 lg:py-5 min-[1400px]:py-9 ${
                  idx === 0
                    ? 'lg:pr-10 min-[1400px]:pr-12'
                    : idx === 1
                      ? 'lg:px-10 min-[1400px]:px-12 shadow-[inset_0_1px_0_rgba(245,241,234,0.1)] lg:shadow-[inset_1px_0_0_rgba(245,241,234,0.1),inset_-1px_0_0_rgba(245,241,234,0.1)] bg-[#0E0C0A]/70'
                      : 'lg:pl-10 min-[1400px]:pl-12 shadow-[inset_0_1px_0_rgba(245,241,234,0.1)] lg:shadow-none'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#9C9385] tabular-nums">
                    <span className={pkg.featured ? 'text-[#D8BA80]' : 'text-[#7D756A]'}>
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={pkg.featured ? 'text-[#D8BA80]' : 'text-[#A79E90]'}>
                      {TIER_NOTES[pkg.id]}
                    </span>
                  </div>

                  <h3
                    data-editorial-title="true"
                    className="font-display text-[32px] lg:text-[36px] min-[1400px]:text-[46px] font-light text-[#F5F1EA] mt-2 lg:mt-3 min-[1400px]:mt-3.5 leading-none tracking-[-0.01em]"
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`max-lg:text-[13px] text-sm mt-2 min-[1400px]:mt-2.5 leading-relaxed ${
                      pkg.featured ? 'text-[#D8BA80]' : 'text-[#C8BEB0]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                  <p className="max-lg:text-[13px] text-sm text-[#ACA294] lg:text-[#9C9385] mt-1 min-[1400px]:mt-1.5 leading-relaxed max-w-xs">
                    {pkg.idealFor}
                  </p>

                  <ul className="mt-4 min-[1400px]:mt-6">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 py-2 max-lg:text-[13px] lg:py-2 min-[1400px]:py-3 text-sm text-[#E8E2D7] shadow-[inset_0_1px_0_rgba(245,241,234,0.08)]"
                      >
                        <span
                          aria-hidden="true"
                          className={`hidden lg:block w-2.5 h-px shrink-0 ${isMiddle ? 'bg-[#D8BA80]' : 'bg-[#7D756A]'}`}
                        />
                        <Check className="size-3.5 shrink-0 text-[#E8B865] lg:hidden" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 min-[1400px]:mt-6 pt-1">
                  <button
                    type="button"
                    data-card-media="true"
                    onClick={() => onGetQuote(pkg.name)}
                    className={`group w-full rounded-[2px] max-lg:bg-[#E6BB73] max-lg:text-[#171109] max-lg:rounded-md transition-colors duration-200 cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#F5F1EA] text-[#090807] hover:bg-[#D8BA80]'
                        : 'bg-transparent text-[#F5F1EA] shadow-[inset_0_0_0_1px_rgba(245,241,234,0.22)] hover:bg-[#F5F1EA] hover:text-[#090807]'
                    }`}
                  >
                    <span className="w-full max-lg:min-h-11 flex items-center justify-between px-5 py-3 min-[1400px]:py-3.5 text-xs font-medium tracking-[0.1em] uppercase">
                      <span>Get a Quote</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="flex items-center justify-between lg:hidden">
          <button type="button" data-card-media="true" aria-label="Previous package"
            disabled={active === 0} onClick={() => showPackage(active - 1)}
            className="grid size-11 place-items-center text-[#E8B865] disabled:opacity-30 cursor-pointer">
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <span aria-live="polite" className="text-[11px] tracking-widest text-[#C9B79D] tabular-nums">
            {active + 1} / {WEDDING_PACKAGES.length}
          </span>
          <button type="button" data-card-media="true" aria-label="Next package"
            disabled={active === WEDDING_PACKAGES.length - 1} onClick={() => showPackage(active + 1)}
            className="grid size-11 place-items-center text-[#E8B865] disabled:opacity-30 cursor-pointer">
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="h-px w-full bg-[#F5F1EA]/12" aria-hidden="true" />
        <p className="text-xs text-[#8E8578] mt-3 min-[1400px]:mt-4 tracking-[0.02em]">
          Custom pricing
          <span className="mx-2 text-[#C8A86B]/70" aria-hidden="true">
            ·
          </span>
          Based on dates, venue &amp; functions.
        </p>
      </div>
    </section>
  );
}
