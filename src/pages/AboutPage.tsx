import { GoogleMark } from '../components/GoogleMark';
import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { LocalAreasSection } from '../components/LocalAreasSection';

interface AboutPageProps {
  mode: 'studio' | 'founder';
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onBookDate: (preset?: string) => void;
}

export function AboutPage({ mode, breadcrumbs, onNavigate, onBookDate }: AboutPageProps) {
  const isFounder = mode === 'founder';

  if (isFounder) {
    return (
      <div className="bg-[#0B0907]">
        <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 bg-[#0B0907]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

            <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden bg-[#14100C] aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
                  <SmartImage
                    src="/assets/aistudio/owner_amar_clean.jpg"
                    alt="Amar Nehare, founder and lead wedding photographer of ASN Photography Memories Nagpur"
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover object-[50%_38%]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <h1 className="font-display text-hero-fluid font-light text-[#F8F4EC] mt-3">
                  {BUSINESS.founder}
                </h1>
                <p className="font-display italic text-xl sm:text-2xl text-[#E8B865] mt-2">
                  {BUSINESS.tagline}
                </p>

                <div className="mt-6 space-y-4 text-body-fluid text-[#C1B7A8] leading-relaxed max-w-2xl">
                  <p>
                    Amar Nehare founded {BUSINESS.name} in Ganeshpeth, Nagpur. He photographs weddings
                    and pre-wedding sessions, combining natural light with candid portraits.
                  </p>
                  <p>
                    At the studio, Amar oversees editing, colour grading and album design. He also
                    mentors students at ASN Photography Academy.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onBookDate()}
                    className="text-btn-fluid inline-flex items-center justify-center rounded-full bg-[#D99F44] text-[#0B0907] font-semibold hover:bg-[#E8B865] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book Your Date
                  </button>
                  <a
                    href={`${BUSINESS.whatsappUrl}?text=${encodeURIComponent('Hello Amar Nehare, I would like to enquire about ASN Photography Memories.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-btn-fluid inline-flex items-center gap-2 rounded-full bg-[#1A1612] text-[#F8F4EC] font-medium hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E0A64B]" aria-hidden="true" />
                    WhatsApp Studio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-[#0B0907]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="rounded-2xl bg-[#13100D] p-3 sm:p-10 lg:p-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#E0A64B]">
                    Studio Information
                  </p>
                  <h2 className="font-display text-section-fluid font-light text-[#F8F4EC] mt-2">
                    {BUSINESS.name}
                  </h2>
                </div>
                <p className="text-sm text-[#C1B7A8]">Nagpur &amp; Destination Weddings Across India</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className="flex items-start gap-2 sm:gap-4 rounded-xl bg-[#1A1612]/70 p-3 sm:p-6">
                  <span className="w-10 h-10 rounded-full bg-[#D99F44]/15 text-[#E0A64B] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#E0A64B]">
                      Studio Address
                    </p>
                    <p className="text-sm sm:text-base text-[#F8F4EC] mt-1.5 leading-relaxed">
                      {BUSINESS.address}
                    </p>
                    <a
                      href={BUSINESS.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#E8B865] hover:text-[#F8F4EC] mt-2.5 transition-colors"
                    >
                      <GoogleMark />
                      Open in Google Maps
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2 sm:gap-4 rounded-xl bg-[#1A1612]/70 p-3 sm:p-6">
                  <span className="w-10 h-10 rounded-full bg-[#D99F44]/15 text-[#E0A64B] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#E0A64B]">
                      Direct Contact
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="block text-base sm:text-lg text-[#F8F4EC] hover:text-[#E8B865] mt-1.5 transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#C1B7A8] mt-1.5">
                      Call or WhatsApp for wedding dates, studio visits &amp; custom quotations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 sm:gap-4 rounded-xl bg-[#1A1612]/70 p-3 sm:p-6">
                  <span className="w-10 h-10 rounded-full bg-[#D99F44]/15 text-[#E0A64B] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#E0A64B]">Studio Hours</p>
                    <p className="text-sm sm:text-base text-[#F8F4EC] mt-1.5 leading-relaxed">
                      {BUSINESS.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 sm:gap-4 rounded-xl bg-[#1A1612]/70 p-3 sm:p-6">
                  <span className="w-10 h-10 rounded-full bg-[#D99F44]/15 text-[#E0A64B] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#E0A64B]">Instagram</p>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full [overflow-wrap:anywhere] items-center gap-1.5 text-sm sm:text-base text-[#F8F4EC] hover:text-[#E8B865] mt-1.5 transition-colors"
                    >
                      {BUSINESS.instagramHandle}
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#E0A64B]" aria-hidden="true" />
                    </a>
                    <p className="text-xs text-[#C1B7A8] mt-1.5">
                      Recent wedding frames, candid portraits &amp; cinematic reels.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0907]">
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 bg-[#0A0908]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden bg-[#12100E] aspect-[4/5] max-h-[520px] w-full">
              <SmartImage
                src="/assets/images/photo-1492691527719-9d1e07e534b4-3840.webp"
                alt="ASN Photography Memories luxury wedding photography team in Nagpur"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <h1 className="font-display text-hero-fluid font-light text-[#F5F0E6] mt-3">
                {BUSINESS.name}
              </h1>
              <p className="font-display italic text-xl text-[#E0C383] mt-2">{BUSINESS.tagline}</p>

              <div className="mt-6 space-y-4 text-body-fluid text-[#B5AC9E] leading-relaxed">
                <p>
                  We photograph weddings in Nagpur and across India. Our team also makes wedding films,
                  designs albums and teaches photography at our Ganeshpeth studio.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onBookDate()}
                  className="text-btn-fluid rounded-full bg-[#C9A45C] text-[#0A0908] font-semibold hover:bg-[#E0C383] transition-colors cursor-pointer"
                >
                  Schedule a Studio Meeting
                </button>
                <a
                  href="/about-amar-nehare"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about-amar-nehare');
                  }}
                  className="text-btn-fluid rounded-full bg-[#1A1612] text-[#F5F0E6] hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors"
                >
                  Meet Founder Amar Nehare
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-7 rounded-xl bg-[#12100E]">
            <h2 className="font-display text-2xl font-light text-[#F5F0E6] mt-2">
              Cinema-Grade Cameras &amp; Lighting
            </h2>
            <p className="text-sm text-[#B5AC9E] mt-2 leading-relaxed">
              Full-frame mirrorless bodies, fast prime lenses, off-camera lighting, stabilized gimbals,
              and dual-slot recording protect every irreplaceable moment.
            </p>
          </article>
          <article className="p-7 rounded-xl bg-[#12100E]">
            <h2 className="font-display text-2xl font-light text-[#F5F0E6] mt-2">
              Respectful Presence Around Family
            </h2>
            <p className="text-sm text-[#B5AC9E] mt-2 leading-relaxed">
              We collaborate calmly with priests, elders, makeup artists, and decorators so your
              ceremonies flow gracefully without interruption.
            </p>
          </article>
          <article className="p-7 rounded-xl bg-[#12100E]">
            <h2 className="font-display text-2xl font-light text-[#F5F0E6] mt-2">
              In-House Grading &amp; Heirloom Albums
            </h2>
            <p className="text-sm text-[#B5AC9E] mt-2 leading-relaxed">
              Every frame and wedding film is polished at our Ganeshpeth editing lab before being
              archived digitally and printed into museum-grade photobooks.
            </p>
          </article>
        </div>
      </section>

      <LocalAreasSection onEnquireArea={(area) => onBookDate(area)} />
    </div>
  );
}
