import { useEffect } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

interface EnquiryModalProps {
  onExplore: (target: string) => void;
  open: boolean;
  mode: 'booking' | 'quotation';
  presetPackage?: string;
  presetService?: string;
  onClose: () => void;
}

export function EnquiryModal({
  onExplore,
  open,
  mode,
  presetPackage,
  presetService,
  onClose,
}: EnquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-[92%] max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#12100E] rounded-xl p-5 lg:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry dialog"
          className="absolute top-4 right-4 lg:top-5 lg:right-5 w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#1C1610] text-[#B5AC9E] hover:text-[#F5F0E6] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">
          ASN Photography Memories · Nagpur
        </p>
        <h2
          id="enquiry-modal-title"
          className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6] mt-1 mb-2 pr-10"
        >
          {mode === 'quotation'
            ? presetPackage
              ? `Get Custom Quotation — ${presetPackage}`
              : 'Get Custom Quotation'
            : 'Book Your Date'}
        </h2>
        <div className="flex flex-wrap gap-4 my-4 text-[#E8B865]">
          <button onClick={() => onExplore('/customize')}>Customize package →</button>
        </div>

        <EnquiryForm idPrefix="modal-enq" presetPackage={presetPackage} presetService={presetService} />
      </div>
    </div>
  );
}
