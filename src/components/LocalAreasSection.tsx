import { useState } from 'react';
import { GoogleMark } from '../components/GoogleMark';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { BUSINESS, LOCAL_AREAS } from '../data/business';
import venueCourtyardImg from '../assets/images/nagpur_heritage_courtyard_1798022673271.jpg';

interface LocalAreasSectionProps {
  onEnquireArea: (area: string) => void;
}

export function LocalAreasSection({ onEnquireArea }: LocalAreasSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const locations = [...LOCAL_AREAS, 'Outside Nagpur · Destination'];
  const visibleLocations = expanded ? locations : locations.slice(0, 5);

  return (
    <section
      id="areas-served"
      className="scroll-mt-14 lg:scroll-mt-[88px] py-8 lg:py-12 flex flex-col justify-center bg-[#090807]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 lg:pb-3 min-[1400px]:pb-4">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A86B]">Locations &amp; Atelier</p>
            <h2 className="font-display text-[24px] sm:text-[28px] lg:text-[32px] leading-tight font-light text-[#F5F1EA] mt-1.5 text-balance tracking-[-0.01em]">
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

        <div className="h-px w-full bg-[#F5F1EA]/12 mb-4" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-[1400px]:gap-12 items-stretch">
          <div className="lg:col-span-5 relative overflow-hidden rounded-[2px] bg-[#100E0C] min-h-[320px] lg:min-h-[300px] flex flex-col justify-end">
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

            <div className="relative z-10 p-5">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#D8BA80]">Ganeshpeth Studio</p>
              <h3 className="font-display text-2xl lg:text-[26px] font-light text-[#F5F1EA] mt-1 leading-tight">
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

          <div className="lg:col-span-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A86B]">Service Directory</p>
              <p className="text-xs text-[#B5AC9E]">Select a locality to enquire</p>
            </div>

            <div id="service-locations" className={expanded ? 'grid sm:grid-cols-2 gap-x-8' : 'grid'}>
              {visibleLocations.map((area, index) => {
                const destination = index === LOCAL_AREAS.length;
                return (
                  <button
                    key={area}
                    type="button"
                    data-card-media="true"
                    onClick={() => onEnquireArea(destination
                      ? 'Destination Wedding Photography'
                      : `Wedding Photography in ${area}, Nagpur`)}
                    className="group flex items-center gap-3 min-h-11 py-2 px-1 border-b border-white/[0.07] text-left cursor-pointer text-[#EDE7DC] hover:text-[#D8BA80] focus-visible:outline-[#D8BA80]"
                  >
                    <span aria-hidden="true" className="text-[10px] tabular-nums text-[#A99B84]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[17px] sm:text-[18px] leading-tight">{area}</span>
                    <ArrowUpRight className="ml-auto size-3.5 shrink-0 text-[#A99B84] group-hover:text-[#D8BA80]" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {locations.length > 5 && (
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="service-locations"
                data-card-media="true"
                onClick={() => setExpanded(value => !value)}
                className="ml-auto flex min-h-11 items-center gap-1 px-1 text-[13px] text-[#D8BA80] hover:text-white cursor-pointer focus-visible:outline-[#D8BA80]"
              >
                {expanded ? 'Less' : 'More'}
                <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
