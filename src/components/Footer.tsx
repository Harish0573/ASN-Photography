import { GoogleMark } from '../components/GoogleMark';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS, LOCAL_AREAS } from '../data/business';
import { SITE_ROUTES } from '../data/routes';
import { buildWhatsAppUrl } from '../utils/seo';

interface FooterProps {
  onNavigate: (path: string) => void;
  onGetQuote: () => void;
  onBookDate?: () => void;
}

export function Footer({ onNavigate, onGetQuote, onBookDate }: FooterProps) {
  const studioLinks = SITE_ROUTES.filter((r) => r.category === 'Studio');
  const exploreLinks = SITE_ROUTES.filter((r) => r.category === 'Explore');
  const weddingLinks = SITE_ROUTES.filter((r) => r.category === 'Wedding Services');
  const specialtyLinks = SITE_ROUTES.filter(
    (r) => r.category === 'Specialty & Post-Production' && r.path !== '/photography-academy',
  );

  const labelMap: Record<string, string> = {
    '/about': 'About Us',
    '/about-amar-nehare': 'Amar Nehare',
    '/blog': 'Wedding Journal',
    '/faq': 'FAQs',
    '/contact': 'Contact',
    '/event-details': 'Event Details',
  };

  const navigateLinks = [
    ...studioLinks.map((r) => ({ label: labelMap[r.path] ?? r.label, path: r.path })),
    ...exploreLinks.map((r) => ({ label: labelMap[r.path] ?? r.label, path: r.path })),
    { label: 'Photography Academy', path: '/photography-academy' },
  ];

  const serviceLinks = [...weddingLinks, ...specialtyLinks];

  const navHandler = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleBookClick = () => {
    if (onBookDate) {
      onBookDate();
    } else {
      onGetQuote();
    }
  };

  return (
    <footer className="no-print bg-[#0B0907] text-[#F5F0E6]">
      <div className="h-px w-full bg-[#F8F4EC]/10" aria-hidden="true" />

      <div className="max-w-7xl py-12 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10">
          <div>
            <a
              href="/"
              onClick={navHandler('/')}
              className="font-display text-[clamp(26px,2.4vw,32px)] font-light tracking-wide text-[#F8F4EC] hover:text-[#E8B865] transition-colors inline-block leading-tight"
            >
              ASN Photography <span className="italic text-[#E0A64B]">Memories</span>
            </a>
            <p className="mt-1 text-[10px] tracking-[0.26em] uppercase text-[#B5AC9E]/80">
              {BUSINESS.city} · {BUSINESS.instagramHandle.replace('@', '')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#B5AC9E]/80 mr-1">
              Follow Us
            </span>

            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ASN Photography Memories on Instagram"
              title="Instagram"
              className="w-9 h-9 rounded-full bg-[#15120E] text-[#E6DED2] hover:text-[#E8B865] hover:bg-[#1E1913] flex items-center justify-center transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-none stroke-current"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
              </svg>
            </a>

            <a
              href={BUSINESS.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ASN Photography Memories on YouTube"
              title="YouTube"
              className="w-9 h-9 rounded-full bg-[#15120E] text-[#E6DED2] hover:text-[#E8B865] hover:bg-[#1E1913] flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
              </svg>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with ASN Photography Memories on WhatsApp"
              title="WhatsApp"
              className="w-9 h-9 rounded-full bg-[#15120E] text-[#E6DED2] hover:text-[#E8B865] hover:bg-[#1E1913] flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.08c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.31c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.55-3.7 8.17-8.24 8.17Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z" />
              </svg>
            </a>

            <button
              type="button"
              onClick={handleBookClick}
              className="ml-1 px-6 py-2.5 rounded-full bg-[#D99F44] text-[#0B0907] hover:bg-[#E8B865] transition-colors text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap cursor-pointer"
            >
              Book Date
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-[#F8F4EC]/10" aria-hidden="true" />

        <div className="py-12 lg:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#E0A64B]">
              About
            </h3>
            <div className="h-px w-full bg-[#F8F4EC]/12 mt-3 mb-5" aria-hidden="true" />
            <div className="space-y-4 text-[13px] text-[#C8BFB0] leading-relaxed font-light">
              <p>
                {BUSINESS.name} is a luxury wedding photography studio, film production house, and
                training academy founded by {BUSINESS.founder} in Ganeshpeth, Nagpur.
              </p>
              <p>
                Every celebration is documented with cinema-grade light, honest candid emotion, and
                patient hospitality for both families.
              </p>
              <p>
                From traditional ceremonies and pre-wedding stories to 4K films and handcrafted heirloom
                albums, we serve Nagpur and destination venues across India.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#E0A64B]">
              Navigate
            </h3>
            <div className="h-px w-full bg-[#F8F4EC]/12 mt-3 mb-2" aria-hidden="true" />
            <ul className="text-[13px] font-light text-[#E6DED2]">
              {navigateLinks.map((item, idx) => (
                <li key={item.path}>
                  {idx > 0 && <div className="h-px w-full bg-[#F8F4EC]/8" aria-hidden="true" />}
                  <a
                    href={item.path}
                    onClick={navHandler(item.path)}
                    className="block py-2.5 hover:text-[#E8B865] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#E0A64B]">
              Services
            </h3>
            <div className="h-px w-full bg-[#F8F4EC]/12 mt-3 mb-2" aria-hidden="true" />
            <ul className="text-[13px] font-light text-[#E6DED2]">
              {serviceLinks.map((route, idx) => (
                <li key={route.path}>
                  {idx > 0 && <div className="h-px w-full bg-[#F8F4EC]/8" aria-hidden="true" />}
                  <a
                    href={route.path}
                    onClick={navHandler(route.path)}
                    className="block py-2 hover:text-[#E8B865] transition-colors"
                  >
                    {route.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#E0A64B]">
              Find Us
            </h3>
            <div className="h-px w-full bg-[#F8F4EC]/12 mt-3 mb-5" aria-hidden="true" />

            <div className="space-y-4">
              <div className="rounded-xl bg-[#14110D] p-5 space-y-2.5">
                <p className="flex items-center gap-2 text-xs font-medium text-[#E0A64B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0A64B] shrink-0" aria-hidden="true" />
                  Ganeshpeth Studio
                </p>
                <p className="flex items-start gap-2.5 text-[13px] font-light text-[#D8CFC2] leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-[#E0A64B] mt-1 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.address}</span>
                </p>
                <p className="flex items-center gap-2.5 text-[13px] text-[#F8F4EC]">
                  <Phone className="w-3.5 h-3.5 text-[#E0A64B] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS.phoneHref}
                    className="hover:text-[#E8B865] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="rounded-xl bg-[#14110D] p-5 space-y-2.5">
                <p className="flex items-center gap-2 text-xs font-medium text-[#E0A64B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0A64B] shrink-0" aria-hidden="true" />
                  Hours & Destination Coverage
                </p>
                <p className="flex items-start gap-2.5 text-[13px] font-light text-[#D8CFC2] leading-relaxed">
                  <Clock className="w-3.5 h-3.5 text-[#E0A64B] mt-1 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.hours}</span>
                </p>
                <a
                  href={BUSINESS.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] text-[#E0A64B] hover:text-[#F8F4EC] transition-colors pt-0.5"
                >
                  <GoogleMark />
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <div className="h-px w-full bg-[#F8F4EC]/10 pt-0" aria-hidden="true" />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[12px] text-[#C8BFB0]">
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8B865] transition-colors"
                >
                  {BUSINESS.instagramHandle}
                </a>
                <button
                  type="button"
                  onClick={onGetQuote}
                  className="text-[#E0A64B] hover:text-[#F8F4EC] transition-colors cursor-pointer"
                >
                  Request Custom Quotation
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-8">
          <p className="text-[11px] text-[#B5AC9E]/80 leading-relaxed">
            <span className="text-[#E0A64B] font-medium mr-2">Areas Served:</span>
            {LOCAL_AREAS.join(' · ')}
          </p>
        </div>

        <div className="h-px w-full bg-[#F8F4EC]/10" aria-hidden="true" />

        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] text-[#B5AC9E]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#E6DED2]/90">
            <a
              href="/about"
              onClick={navHandler('/about')}
              className="hover:text-[#E8B865] transition-colors"
            >
              About
            </a>
            <a
              href="/faq"
              onClick={navHandler('/faq')}
              className="hover:text-[#E8B865] transition-colors"
            >
              FAQs
            </a>
            <a
              href="/contact"
              onClick={navHandler('/contact')}
              className="hover:text-[#E8B865] transition-colors"
            >
              Contact
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E8B865] transition-colors"
            >
              XML Sitemap
            </a>
          </div>

          <p>
            Founder: <span className="text-[#F8F4EC] font-medium">{BUSINESS.founder}</span> ·{' '}
            {BUSINESS.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
