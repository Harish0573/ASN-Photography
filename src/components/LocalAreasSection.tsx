import { GoogleMark } from '../components/GoogleMark';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BUSINESS, LOCAL_AREAS } from '../data/business';
import venueCourtyardImg from '../assets/images/nagpur_heritage_courtyard_1798022673271.jpg';

interface LocalAreasSectionProps {
  onEnquireArea: (area: string) => void;
}

export function LocalAreasSection({ onEnquireArea }: LocalAreasSectionProps) {
  return (
    <section
      id="areas-served"
      className="scroll-mt-14 lg:scroll-mt-[88px] py-[50px] lg:py-[80px] flex flex-col justify-center bg-[#090807]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 lg:pb-3 min-[1400px]:pb-4">
          <div className="max-w-2xl">
            <p className="text-label-fluid text-[#C8A86B]">Locations &amp; Atelier</p>
            <h2 className="font-display text-section-fluid font-light text-[#F5F1EA] mt-1.5 text-balance tracking-[-0.01em]">
              Wedding Photographer Across Nagpur
            </h2>
          </div>

          <a
            href={BUSINESS.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.04em] text-[#B8AFA0] hover:text-[#F5F1EA] transition-colors duration-200 whitespace-nowrap self-start lg:self-end"
          >
            <GoogleMark />
            <span>Rajat Sankul 2, Ganeshpeth</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[#C8A86B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="h-px w-full bg-[#F5F1EA]/12 mb-7 lg:mb-4 min-[1400px]:mb-6" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-[1400px]:gap-12 items-stretch">
          <div className="lg:col-span-5 relative overflow-hidden rounded-[2px] bg-[#100E0C] min-h-[500px] sm:min-h-[540px] lg:min-h-0 flex flex-col justify-end">
            <img
              src={venueCourtyardImg}
              alt="Candlelit heritage Indian wedding courtyard photographed at dusk by ASN Photography Memories"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/82 via-[42%] to-[#090807]/10"
            />

            <div className="relative z-10 p-6 lg:p-5 min-[1400px]:p-7">
              <p className="text-label-fluid text-[#D8BA80]">Ganeshpeth Studio</p>
              <h3 className="font-display text-3xl lg:text-[28px] min-[1400px]:text-[34px] font-light text-[#F5F1EA] mt-1 leading-tight">
                Nagpur &amp; Destination
              </h3>
              <p className="text-sm lg:text-[13px] min-[1400px]:text-sm text-[#D6CEC2]/92 mt-1.5 leading-relaxed max-w-sm">
                {BUSINESS.address}. By appointment, daily.
              </p>

              <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] min-[1400px]:text-[12px] tracking-[0.04em] text-[#C8BEB0] tabular-nums">
                <span className="whitespace-nowrap">{LOCAL_AREAS.length} Nagpur Localities</span>
                <span className="text-[#C8A86B]/70" aria-hidden="true">
                  ·
                </span>
                <span className="whitespace-nowrap">All India Travel</span>
                <span className="text-[#C8A86B]/70" aria-hidden="true">
                  ·
                </span>
                <span className="whitespace-nowrap">Open Daily</span>
              </p>

              <div className="mt-4 min-[1400px]:mt-5 pt-3.5 min-[1400px]:pt-4 flex flex-wrap items-center gap-x-6 gap-y-3 shadow-[inset_0_1px_0_rgba(245,241,234,0.16)]">
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onEnquireArea('Wedding Photography in Nagpur')}
                  className="group bg-[#F5F1EA] text-[#090807] rounded-[2px] hover:bg-[#D8BA80] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-2.5 py-2.5 px-5 text-xs font-medium tracking-[0.08em] uppercase">
                    <span>Check Availability</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <a
                  href={BUSINESS.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 py-2 text-xs tracking-[0.06em] text-[#F5F1EA] hover:text-[#D8BA80] transition-colors duration-200 whitespace-nowrap"
                >
                  <GoogleMark />
                  <span>Directions</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#D8BA80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-2.5 min-[1400px]:pb-3 shadow-[inset_0_-1px_0_rgba(245,241,234,0.14)]">
              <p className="text-label-fluid text-[#C8A86B]">Service Directory</p>
              <p className="text-xs text-[#9C9385]">Select a locality to enquire</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 flex-1 content-start">
              {LOCAL_AREAS.map((area, index) => {
                const numeral = String(index + 1).padStart(2, '0');
                return (
                  <button
                    key={area}
                    type="button"
                    data-card-media="true"
                    onClick={() => onEnquireArea(`Wedding Photography in ${area}, Nagpur`)}
                    className="group w-full text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B] transition-colors duration-200 shadow-[inset_0_-1px_0_rgba(245,241,234,0.09)] hover:shadow-[inset_0_-1px_0_rgba(200,168,107,0.55)]"
                  >
                    <span className="flex items-center justify-between gap-3 py-3.5 lg:py-[10px] min-[1400px]:py-[14px] px-1">
                      <span className="flex items-baseline gap-3.5 min-w-0">
                        <span className="text-[11px] tracking-[0.08em] text-[#7D756A] group-hover:text-[#D8BA80] tabular-nums transition-colors duration-200 shrink-0">
                          {numeral}
                        </span>
                        <span className="font-display text-[20px] lg:text-[18px] min-[1400px]:text-[21px] font-light text-[#EDE7DC] group-hover:text-[#FFFFFF] leading-tight transition-colors duration-200">
                          {area}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#7D756A]/65 group-hover:text-[#D8BA80] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-200"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                data-card-media="true"
                onClick={() => onEnquireArea('Destination Wedding Photography')}
                className="group w-full text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B] transition-colors duration-200 shadow-[inset_0_-1px_0_rgba(200,168,107,0.38)] hover:shadow-[inset_0_-1px_0_rgba(216,186,128,0.85)]"
              >
                <span className="flex items-center justify-between gap-3 py-3.5 lg:py-[10px] min-[1400px]:py-[14px] px-1">
                  <span className="flex items-baseline gap-3.5 min-w-0">
                    <span className="text-[11px] tracking-[0.08em] text-[#C8A86B] tabular-nums shrink-0">
                      18
                    </span>
                    <span className="font-display text-[20px] lg:text-[18px] min-[1400px]:text-[21px] font-light italic text-[#D8BA80] group-hover:text-[#F5F1EA] leading-tight transition-colors duration-200">
                      Outside Nagpur &middot; Destination
                    </span>
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#D8BA80] group-hover:translate-x-1 shrink-0 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
