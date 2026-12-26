import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  EditorialCollageSpread,
  SignatureFilmstripShowcase,
} from '../components/EditorialGalleryShowcase';
import { EditorialGraceSpread, EditorialHeritageSpread } from '../components/EditorialStorySpreads';

interface ClientGalleryPageProps {
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onBookDate: (presetService?: string) => void;
  onOpenLightbox: (index: number) => void;
}

export function ClientGalleryPage({
  breadcrumbs,
  onNavigate,
  onBookDate,
  onOpenLightbox,
}: ClientGalleryPageProps) {
  return (
    <div className="bg-[#0B0907]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-8">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <div className="mt-6 max-w-3xl">
          <h1 className="font-display text-hero-fluid font-semibold text-[#F8F4EC] mt-2">
            Client Gallery
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href="#editorial-collage"
              className="text-btn-fluid px-4 py-2 rounded-full bg-[#1A1612] text-[#E6DED2] hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors"
            >
              Multi-Frame Moments
            </a>
            <a
              href="#intimate-details"
              className="text-btn-fluid px-4 py-2 rounded-full bg-[#1A1612] text-[#E6DED2] hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors"
            >
              Intimate Details
            </a>
            <a
              href="#heritage-spread"
              className="text-btn-fluid px-4 py-2 rounded-full bg-[#1A1612] text-[#E6DED2] hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors"
            >
              Wedding Books
            </a>
            <a
              href="#grace-spread"
              className="text-btn-fluid px-4 py-2 rounded-full bg-[#1A1612] text-[#E6DED2] hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors"
            >
              Editorial Portraits
            </a>
          </div>
        </div>
      </section>

      <div id="editorial-collage" className="scroll-mt-24">
        <EditorialCollageSpread onOpenLightbox={onOpenLightbox} />
      </div>

      <div id="intimate-details" className="scroll-mt-24">
        <SignatureFilmstripShowcase onNavigate={onNavigate} onBookDate={() => onBookDate()} />
      </div>

      <div id="heritage-spread" className="scroll-mt-24">
        <EditorialHeritageSpread onOpenLightbox={onOpenLightbox} bgClass="bg-[#0F0C09]" />
      </div>

      <div id="grace-spread" className="scroll-mt-24">
        <EditorialGraceSpread onOpenLightbox={onOpenLightbox} bgClass="bg-[#0B0907]" />
      </div>

      <section className="py-14 bg-[#0F0C09]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC]">
              Want Your Wedding Featured Next?
            </h2>
            <p className="text-body-fluid text-[#B5AC9E] mt-2">
              Check your wedding date directly with our studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="text-btn-fluid inline-flex items-center gap-2 px-5 py-2.5 bg-[#1A1612] text-[#F8F4EC] font-medium rounded-full hover:bg-[#2A221A] hover:text-[#E8B865] transition-colors"
            >
              Full Portfolio
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onBookDate()}
              className="text-btn-fluid inline-flex items-center gap-2 px-6 py-2.5 bg-[#D99F44] text-[#0B0907] font-semibold rounded-full hover:bg-[#E8B865] transition-colors cursor-pointer"
            >
              Book Your Date
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
