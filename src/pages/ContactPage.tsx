import { GoogleMark } from '../components/GoogleMark';
import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EnquiryForm } from '../components/EnquiryForm';
import { LocalAreasSection } from '../components/LocalAreasSection';
import { SmartImage } from '../components/SmartImage';
import { buildWhatsAppUrl } from '../utils/seo';
import { getSavedEnquiries, type SavedEnquiry } from '../utils/storage';

interface ContactPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onBookDate: (preset?: string) => void;
}

function getPortfolioImage(id: string) {
  return PORTFOLIO_ITEMS.find((p) => p.id === id) ?? PORTFOLIO_ITEMS[0];
}

export function ContactPage({ breadcrumbs, onNavigate, onBookDate }: ContactPageProps) {
  const [recent, setRecent] = useState<SavedEnquiry[]>(() => getSavedEnquiries());

  const quoteStripPhoto = getPortfolioImage('pf-12');

  return (
    <div className="bg-[#0B0907]">
      <section className="relative py-12 sm:py-20 bg-[#0B0907] border-b border-[#2C251D] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,159,68,0.12)_0%,transparent_62%)]"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-8 sm:mt-10 max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full border border-[#D99F44]/35 bg-[#D99F44]/10 text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-[#E8B865]">
              Contact ASN Photography Memories
            </span>

            <h1 className="font-display text-hero-fluid font-semibold text-[#F8F4EC] mt-5 text-balance">
              Let&apos;s frame <span className="italic font-medium text-[#E0A64B]">your story.</span>
            </h1>
          </div>

          <div className="max-w-6xl mx-auto mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            <div className="bg-[#14100C] rounded-2xl p-6 lg:p-7 transition-colors shadow-[0_14px_40px_rgba(0,0,0,0.35)] flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-[#D99F44]/12 flex items-center justify-center text-[#E8B865]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>

              <h2 className="mt-6 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E0A64B]">
                Studio Location
              </h2>

              <div className="mt-4 space-y-4 flex-1">
                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Ganeshpeth, Nagpur
                  </p>
                  <p className="text-sm text-[#F8F4EC]/90 mt-2.5 leading-relaxed">{BUSINESS.address}</p>
                </div>

                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Service Areas
                  </p>
                  <p className="text-sm text-[#C1B7A8] mt-2.5 leading-relaxed">
                    Nagpur &amp; Destination Weddings Across India
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 pt-4 border-t border-[#2C251D] inline-flex items-center gap-1.5 text-xs font-medium text-[#E8B865] hover:text-[#F8F4EC] transition-colors"
              >
                <GoogleMark />
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-[#14100C] rounded-2xl p-6 lg:p-7 transition-colors shadow-[0_14px_40px_rgba(0,0,0,0.35)] flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-[#D99F44]/12 flex items-center justify-center text-[#E8B865]">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>

              <h2 className="mt-6 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E0A64B]">
                Get In Touch
              </h2>

              <div className="mt-4 space-y-4 flex-1">
                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Call / WhatsApp
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="block text-base font-medium text-[#F8F4EC] hover:text-[#E8B865] transition-colors mt-2.5 tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Founder &amp; Creative Director
                  </p>
                  <p className="text-sm text-[#C1B7A8] mt-2.5">{BUSINESS.founder}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2C251D] space-y-2.5 text-xs text-[#C1B7A8]">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#E8B865] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D99F44]" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#E8B865] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#D99F44]" aria-hidden="true" />
                  {BUSINESS.instagramHandle}
                </a>
                <a
                  href={BUSINESS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#E8B865] transition-colors truncate"
                >
                  <Globe className="w-3.5 h-3.5 text-[#D99F44] shrink-0" aria-hidden="true" />
                  asnphotographymemorise.com
                </a>
              </div>
            </div>

            <div className="bg-[#14100C] rounded-2xl p-6 lg:p-7 transition-colors shadow-[0_14px_40px_rgba(0,0,0,0.35)] flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-[#D99F44]/12 flex items-center justify-center text-[#E8B865]">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>

              <h2 className="mt-6 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E0A64B]">
                Studio Hours
              </h2>

              <div className="mt-4 space-y-4 flex-1">
                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Studio Visits
                  </p>
                  <p className="text-sm text-[#F8F4EC]/90 mt-2.5">10:00 AM – 8:30 PM (Mon–Sun)</p>
                </div>

                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Wedding &amp; Pre-Wedding Shoots
                  </p>
                  <p className="text-sm text-[#C1B7A8] mt-2.5">By Appointment Only</p>
                </div>

                <div>
                  <p className="px-3 py-1.5 rounded-md bg-[#1C1610] text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8B865]">
                    Photography Academy
                  </p>
                  <p className="text-sm text-[#E8B865] mt-2.5">Weekday &amp; Weekend Batches</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0B0907]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E0A64B]">
              Find Us
            </p>
            <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2 text-balance">
              Visit Our Studio in Ganeshpeth
            </h2>
          </div>

          <div className="rounded-2xl overflow-hidden bg-[#14100C] shadow-[0_18px_50px_rgba(0,0,0,0.4)]">
            <div className="px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#D99F44]/12 flex items-center justify-center text-[#E8B865] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#F8F4EC] leading-tight">
                    Rajat Sankul 2
                  </p>
                  <p className="text-xs text-[#C1B7A8]">Ganeshpeth, Nagpur</p>
                </div>
              </div>
              <a
                href={BUSINESS.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D99F44]/55 text-xs font-medium text-[#E8B865] rounded-full hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors whitespace-nowrap shrink-0"
              >
                <GoogleMark />
                Directions
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full bg-[#1C1610] relative">
              <iframe
                title="ASN Photography Memories location map at Rajat Sankul 2, Ganeshpeth, Nagpur"
                src="https://www.google.com/maps?q=Rajat+Sankul+2,+Ganeshpeth,+Nagpur,+Maharashtra,+India&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale-[20%] contrast-[1.04] brightness-[0.92]"
              />
            </div>
          </div>
        </div>

        <div className="w-[92%] max-w-[600px] mx-auto mt-14 sm:mt-16 bg-[#14100C] rounded-2xl p-5 lg:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.42)]">
          <div className="text-center mb-8">
            <h3 className="font-display text-section-fluid font-semibold text-[#F8F4EC]">
              Send us a message
            </h3>
            <p className="text-body-fluid text-[#C1B7A8] mt-2">
              Availability &amp; custom quote within 24 hours.
            </p>
          </div>
          <EnquiryForm idPrefix="contact-enq" onSuccess={() => setRecent(getSavedEnquiries())} />
        </div>

        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="max-w-[600px] mx-auto mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs text-[#C1B7A8] text-center">
            <span>Already booked your wedding with us?</span>
            <a
              href="/event-details"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/event-details');
              }}
              className="inline-flex items-center gap-1.5 text-[#E8B865] hover:text-[#F8F4EC] font-medium transition-colors"
            >
              Open Wedding Event Details Form
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {recent.length > 0 && (
            <div className="max-w-[600px] mx-auto mt-8 p-5 lg:p-8 rounded-2xl bg-[#14100C]">
              <h3 className="font-display text-xl font-semibold text-[#F8F4EC] mb-3">
                Your Recent Saved Enquiries ({recent.length})
              </h3>
              <ul className="space-y-3 divide-y divide-[#2C251D]/70 text-xs">
                {recent.slice(0, 4).map((item) => (
                  <li key={item.id} className="pt-2.5 first:pt-0">
                    <p className="text-[#E8B865] font-medium tabular-nums">
                      {item.id} · {item.customerName}
                    </p>
                    <p className="text-[#C1B7A8]">
                      {item.weddingDate} · {item.weddingLocation}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#090706] border-b border-[#2C251D]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-14 sm:py-20 bg-gradient-to-r from-[#0B0907] via-[#191613] to-[#110E0B]">
            <blockquote className="font-display italic text-2xl sm:text-3xl text-[#F8F4EC]/95 leading-snug max-w-xl">
              “Timeless frames turn fleeting laughter into heirloom memories.”
            </blockquote>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#E0A64B] mt-6">
              — {BUSINESS.founder}, {BUSINESS.name}
            </p>
          </div>
          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[340px] overflow-hidden bg-[#0B0907]">
            <SmartImage
              src={quoteStripPhoto.image}
              alt={quoteStripPhoto.alt}
              className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-[1.08]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#110E0B]/60 via-transparent to-transparent md:block hidden" />
          </div>
        </div>
      </section>

      <LocalAreasSection onEnquireArea={(area) => onBookDate(area)} />
    </div>
  );
}
