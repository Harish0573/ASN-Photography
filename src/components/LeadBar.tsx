import { Calendar, FileText, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/seo';

interface LeadBarProps {
  contextLabel?: string;
  onBookDate: (presetService?: string) => void;
  onGetQuote: (presetPackage?: string, presetService?: string) => void;
}

export function LeadBar({ contextLabel, onBookDate, onGetQuote }: LeadBarProps) {
  const waHref = buildWhatsAppUrl(
    contextLabel
      ? `Hello ${BUSINESS.name}, I would like to enquire about ${contextLabel}.`
      : `Hello ${BUSINESS.name}, I would like to check availability for my wedding.`,
  );

  return (
    <section aria-label="Quick booking and enquiry actions" className="no-print bg-[#0F0C09]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-md shrink-0">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#E0A64B]">
            Reservations Open · Nagpur &amp; Across India
          </p>
          <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-1">
            {contextLabel ? `Plan Your ${contextLabel}` : 'Reserve Your Wedding Dates'}
          </h2>
          <p className="text-body-fluid text-[#C1B7A8] mt-1">
            Speak with Amar Nehare on{' '}
            <a
              href={BUSINESS.phoneHref}
              className="text-[#E8B865] hover:underline tabular-nums whitespace-nowrap"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap xl:flex-nowrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => onBookDate(contextLabel)}
            className="text-btn-fluid inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#D99F44] text-[#0B0907] font-semibold rounded-full hover:bg-[#E8B865] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            Book Your Date
          </button>

          <button
            type="button"
            onClick={() => onGetQuote(undefined, contextLabel)}
            className="text-btn-fluid inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1C1610] text-[#F8F4EC] font-medium rounded-full hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            Get Quotation
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-btn-fluid inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1C1610] text-[#F8F4EC] font-medium rounded-full hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            WhatsApp
          </a>

          <a
            href={BUSINESS.phoneHref}
            className="text-btn-fluid inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1C1610] text-[#F8F4EC] font-medium rounded-full hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
