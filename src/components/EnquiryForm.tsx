import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, MessageCircle, X } from 'lucide-react';
import { BUDGET_RANGES, BUSINESS } from '../data/business';
import { ALL_26_SERVICES } from '../data/services';
import {
  buildWhatsAppUrl,
  formatEnquiryMessage,
  openWhatsAppDirect,
  validateEnquiryForm,
  type EnquiryPayload,
} from '../utils/seo';
import { saveEnquiry, type SavedEnquiry } from '../utils/storage';

interface EnquiryFormProps {
  presetPackage?: string;
  presetService?: string;
  onSuccess?: (saved: SavedEnquiry) => void;
  idPrefix?: string;
}

const SERVICE_OPTIONS = ALL_26_SERVICES.map((s) => s.name);

export function EnquiryForm({
  presetPackage,
  presetService,
  onSuccess,
  idPrefix = 'enq',
}: EnquiryFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [weddingLocation, setWeddingLocation] = useState('');
  const [requiredServices, setRequiredServices] = useState<string[]>(
    presetService ? [presetService] : ['Wedding Photography'],
  );
  const [eventDetails, setEventDetails] = useState(
    presetPackage ? `Interested in the ${presetPackage} package custom quotation.` : '',
  );
  const [budgetRange, setBudgetRange] = useState<string>(
    presetPackage
      ? presetPackage === 'Bronze'
        ? 'Intimate / Bronze Scope'
        : presetPackage === 'Silver'
          ? 'Signature Multi-Day / Silver Scope'
          : 'Luxury / Destination / Premium Scope'
      : BUDGET_RANGES[0],
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);
  const [servicePickerOpen, setServicePickerOpen] = useState(false);

  useEffect(() => {
    if (presetPackage) {
      setEventDetails(`Interested in the ${presetPackage} package custom quotation.`);
      setBudgetRange(
        presetPackage === 'Bronze'
          ? 'Intimate / Bronze Scope'
          : presetPackage === 'Silver'
            ? 'Signature Multi-Day / Silver Scope'
            : 'Luxury / Destination / Premium Scope',
      );
    }
  }, [presetPackage]);

  useEffect(() => {
    if (presetService && !requiredServices.includes(presetService)) {
      const matched = SERVICE_OPTIONS.find((s) => s.toLowerCase().includes(presetService.toLowerCase()));
      if (matched) {
        setRequiredServices((prev) => (prev.includes(matched) ? prev : [...prev, matched]));
      }
    }
  }, [presetService]);

  const toggleService = (name: string) => {
    setRequiredServices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: EnquiryPayload = {
      customerName,
      mobileNumber,
      weddingDate,
      weddingLocation,
      requiredServices,
      eventDetails,
      budgetRange,
      selectedPackage: presetPackage,
    };

    const validation = validateEnquiryForm(payload);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const saved = saveEnquiry(payload);
    setSubmitted(saved);
    openWhatsAppDirect(formatEnquiryMessage(saved));
    onSuccess?.(saved);
  };

  if (submitted) {
    const waHref = buildWhatsAppUrl(formatEnquiryMessage(submitted));
    return (
      <div className="bg-[#12100E] border border-[#C9A45C]/40 rounded-lg p-6 sm:p-8 text-center space-y-5">
        <CheckCircle2 className="w-10 h-10 text-[#C9A45C] mx-auto" aria-hidden="true" />
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">Opening WhatsApp</p>
          <h3 className="font-display text-3xl font-semibold text-[#F5F0E6] mt-1">
            Thank you, {submitted.customerName}
          </h3>
          <p className="text-sm text-[#B5AC9E] mt-2 max-w-md mx-auto">
            Reference <span className="text-[#E0C383] tabular-nums">{submitted.id}</span> has been saved
            and directed to WhatsApp ({BUSINESS.phoneDisplay}). Tap below if WhatsApp did not open
            automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C9A45C] text-[#0A0908] text-sm font-semibold rounded-md hover:bg-[#E0C383] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Send Enquiry on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setCustomerName('');
              setMobileNumber('');
              setWeddingDate('');
              setWeddingLocation('');
              setEventDetails('');
            }}
            className="px-5 py-3 border border-[#2A241C] text-sm text-[#F5F0E6] rounded-md hover:border-[#C9A45C]/50 transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {presetPackage && (
        <p className="text-xs text-[#E0C383] tracking-wide">
          Custom quotation request for the <strong className="font-semibold">{presetPackage}</strong>{' '}
          package (pricing tailored after reviewing your schedule).
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium text-[#B5AC9E] mb-1.5"
          >
            Customer Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g. Rutuja Deshmukh"
            className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] placeholder:text-[#6B6256] focus:border-[#C9A45C] outline-none"
          />
          {errors.customerName && <p className="text-xs text-[#E58A7B] mt-1">{errors.customerName}</p>}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-medium text-[#B5AC9E] mb-1.5"
          >
            Mobile Number *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="e.g. 9049663755"
            className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] placeholder:text-[#6B6256] focus:border-[#C9A45C] outline-none tabular-nums"
          />
          {errors.mobileNumber && <p className="text-xs text-[#E58A7B] mt-1">{errors.mobileNumber}</p>}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="block text-xs font-medium text-[#B5AC9E] mb-1.5"
          >
            Wedding Date *
          </label>
          <input
            id={`${idPrefix}-date`}
            type="date"
            required
            value={weddingDate}
            onChange={(e) => setWeddingDate(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none [color-scheme:dark]"
          />
          {errors.weddingDate && <p className="text-xs text-[#E58A7B] mt-1">{errors.weddingDate}</p>}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-location`}
            className="block text-xs font-medium text-[#B5AC9E] mb-1.5"
          >
            Wedding Location *
          </label>
          <input
            id={`${idPrefix}-location`}
            type="text"
            required
            value={weddingLocation}
            onChange={(e) => setWeddingLocation(e.target.value)}
            placeholder="e.g. Civil Lines, Nagpur"
            className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] placeholder:text-[#6B6256] focus:border-[#C9A45C] outline-none"
          />
          {errors.weddingLocation && (
            <p className="text-xs text-[#E58A7B] mt-1">{errors.weddingLocation}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-budget`}
          className="block text-xs font-medium text-[#B5AC9E] mb-1.5"
        >
          Budget Range
        </label>
        <select
          id={`${idPrefix}-budget`}
          value={budgetRange}
          onChange={(e) => setBudgetRange(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2A241C] rounded-md text-sm text-[#F5F0E6] focus:border-[#C9A45C] outline-none"
        >
          {BUDGET_RANGES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <legend className="text-xs font-medium text-[#B5AC9E]">
            Required Services ({requiredServices.length} selected)
          </legend>
          <button
            type="button"
            data-card-media="true"
            onClick={() => setServicePickerOpen((open) => !open)}
            className="inline-flex items-center gap-1 py-1 px-1 text-xs font-medium text-[#E8B865] hover:text-[#F8F4EC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {servicePickerOpen ? 'Done' : 'Choose Services'}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${servicePickerOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {requiredServices.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {requiredServices.map((service) => (
              <span
                key={service}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1C1610] border border-[#D99F44]/35 text-xs text-[#F8F4EC]"
              >
                {service}
                <button
                  type="button"
                  onClick={() => toggleService(service)}
                  aria-label={`Remove ${service}`}
                  className="text-[#C1B7A8] hover:text-[#E8B865] cursor-pointer"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        )}

        {servicePickerOpen ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 max-h-56 overflow-y-auto p-4 bg-[#0A0908] border border-[#2C251D] rounded-lg">
            {SERVICE_OPTIONS.map((service) => {
              const checked = requiredServices.includes(service);
              return (
                <label
                  key={service}
                  className="flex items-start gap-2.5 text-xs text-[#F5F0E6]/90 cursor-pointer hover:text-[#E0C383] leading-snug"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleService(service)}
                    className="accent-[#D99F44] mt-0.5 shrink-0"
                  />
                  <span>{service}</span>
                </label>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            data-card-media="true"
            onClick={() => setServicePickerOpen(true)}
            className="w-full rounded-lg bg-[#0A0908] text-left text-xs text-[#C1B7A8] transition-colors cursor-pointer"
          >
            <span className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2">
              <span>Add wedding, film, album, drone, or editing services...</span>
              <ChevronDown className="w-4 h-4 text-[#D99F44] shrink-0" aria-hidden="true" />
            </span>
          </button>
        )}
      </fieldset>

      <div>
        <label
          htmlFor={`${idPrefix}-details`}
          className="block text-xs font-medium text-[#B5AC9E] mb-1.5"
        >
          Event Details
        </label>
        <textarea
          id={`${idPrefix}-details`}
          rows={3}
          value={eventDetails}
          onChange={(e) => setEventDetails(e.target.value)}
          placeholder="Share ceremonies (Haldi, Mehendi, Sangeet, Wedding, Reception), guest estimate, or venue notes..."
          className="w-full px-3.5 py-2.5 bg-[#0A0908] border border-[#2C251D] rounded-lg text-sm text-[#F5F0E6] placeholder:text-[#6B6256] focus:border-[#D99F44] outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full px-7 py-3.5 bg-[#D99F44] text-[#0B0907] text-sm font-semibold rounded-full hover:bg-[#E8B865] transition-colors cursor-pointer shadow-[0_8px_24px_rgba(217,159,68,0.18)]"
      >
        {presetPackage ? `Request ${presetPackage} Quote on WhatsApp` : 'Send Enquiry on WhatsApp'}
      </button>
    </form>
  );
}
