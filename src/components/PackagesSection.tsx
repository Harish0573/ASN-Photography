import { ArrowRight } from 'lucide-react';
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
  return (
    <section
      id="packages"
      className="scroll-mt-14 lg:scroll-mt-[88px] py-[50px] lg:py-[80px] flex flex-col justify-center bg-[#090807]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 lg:pb-3 min-[1400px]:pb-4">
          <div className="max-w-2xl">
            <p className="text-label-fluid text-[#C8A86B]">Wedding Collections</p>
            <h2 className="font-display text-section-fluid font-light text-[#F5F1EA] mt-1.5 text-balance tracking-[-0.01em]">
              Simple Packages, Custom Pricing
            </h2>
          </div>
          <p className="text-sm text-[#A79E90] max-w-sm leading-relaxed">
            Tailored coverage. Custom quotes for your dates.
          </p>
        </div>

        <div className="h-px w-full bg-[#F5F1EA]/12" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-3">
          {WEDDING_PACKAGES.map((pkg, idx) => {
            const isMiddle = idx === 1;
            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between py-8 lg:py-5 min-[1400px]:py-9 ${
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
                    className="font-display text-4xl lg:text-[36px] min-[1400px]:text-[46px] font-light text-[#F5F1EA] mt-3 min-[1400px]:mt-3.5 leading-none tracking-[-0.01em]"
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-sm mt-2 min-[1400px]:mt-2.5 leading-relaxed ${
                      pkg.featured ? 'text-[#D8BA80]' : 'text-[#C8BEB0]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                  <p className="text-sm text-[#9C9385] mt-1 min-[1400px]:mt-1.5 leading-relaxed max-w-xs">
                    {pkg.idealFor}
                  </p>

                  <ul className="mt-4 min-[1400px]:mt-6">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 py-2.5 lg:py-2 min-[1400px]:py-3 text-sm text-[#E8E2D7] shadow-[inset_0_1px_0_rgba(245,241,234,0.08)]"
                      >
                        <span
                          aria-hidden="true"
                          className={`w-2.5 h-px shrink-0 ${isMiddle ? 'bg-[#D8BA80]' : 'bg-[#7D756A]'}`}
                        />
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
                    className={`group w-full rounded-[2px] transition-colors duration-200 cursor-pointer ${
                      pkg.featured
                        ? 'bg-[#F5F1EA] text-[#090807] hover:bg-[#D8BA80]'
                        : 'bg-transparent text-[#F5F1EA] shadow-[inset_0_0_0_1px_rgba(245,241,234,0.22)] hover:bg-[#F5F1EA] hover:text-[#090807]'
                    }`}
                  >
                    <span className="w-full flex items-center justify-between px-5 py-3 min-[1400px]:py-3.5 text-xs font-medium tracking-[0.1em] uppercase">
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
