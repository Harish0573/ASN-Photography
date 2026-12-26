import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolio';
import { SmartImage } from './SmartImage';

interface LightboxProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onEnquire: (service: string) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex, onEnquire }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing ${item.title}`}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs text-[#B5AC9E] tabular-nums">
          {activeIndex + 1} / {items.length} · {item.category}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen gallery"
          className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#2A241C] text-[#F5F0E6] hover:border-[#C9A45C] hover:text-[#E0C383] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="absolute left-0 sm:left-2 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#0A0908]/80 border border-[#2A241C] text-[#F5F0E6] hover:border-[#C9A45C] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="max-h-[70vh] w-full flex items-center justify-center">
          <SmartImage
            src={item.image}
            alt={item.alt}
            loading="eager"
            className="max-h-[70vh] max-w-full object-contain rounded-lg"
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="absolute right-0 sm:right-2 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#0A0908]/80 border border-[#2A241C] text-[#F5F0E6] hover:border-[#C9A45C] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      <div
        className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#2A241C] pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-display text-2xl text-[#F5F0E6]">{item.title}</h3>
          <p className="text-xs text-[#B5AC9E] mt-1">
            {[item.couple, item.location, item.year, item.lensNote].filter(Boolean).join(' · ') || item.category}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onClose();
            onEnquire(`${item.category} Photography`);
          }}
          className="px-5 py-2.5 bg-[#C9A45C] text-[#0A0908] text-xs font-semibold rounded-md hover:bg-[#E0C383] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Book Similar Style
        </button>
      </div>
    </div>
  );
}
