import { ToolLinks } from '../studio/Links';
import { ArrowRight, Check } from 'lucide-react';
import { ALL_26_SERVICES, type ServicePageContent } from '../data/services';
import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SmartImage } from '../components/SmartImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PackagesSection } from '../components/PackagesSection';
import { LocalAreasSection } from '../components/LocalAreasSection';
import { EnquiryForm } from '../components/EnquiryForm';
import { CraftShowcaseSection } from '../components/CraftShowcaseSection';
import { ServicesCinematicSlider } from '../components/ServicesCinematicSlider';
import { EditorialGraceSpread, EditorialMeantToBeSpread } from '../components/EditorialStorySpreads';

interface ServicePageTemplateProps {
  content: ServicePageContent;
  breadcrumbs: { label: string; path: string }[];
  onNavigate: (path: string) => void;
  onBookDate: (service?: string) => void;
  onGetQuote: (pkg?: string, service?: string) => void;
  onOpenLightbox: (portfolioIndex: number) => void;
}

export function ServicePageTemplate({
  content,
  breadcrumbs,
  onNavigate,
  onBookDate,
  onGetQuote,
  onOpenLightbox,
}: ServicePageTemplateProps) {
  const matchedGallery = PORTFOLIO_ITEMS.filter((item) =>
    content.galleryCategories.includes(item.category),
  ).slice(0, 6);

  const featuredCards = ALL_26_SERVICES.filter((svc) => content.featuredServiceIds.includes(svc.id));

  return (
    <div>
      <ServicesCinematicSlider
        onNavigate={onNavigate}
        onGetQuote={onGetQuote}
        initialServicePath={content.path}
        variant="page-top"
      />

      <section
        id="service-intro"
        className="scroll-mt-14 lg:scroll-mt-[88px] pt-6 pb-10 sm:pt-10 sm:pb-14 lg:py-16 bg-[#090807] shadow-[inset_0_1px_0_rgba(245,241,234,0.08)]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

          <div className="mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C8A86B]">
                {content.kicker}
              </p>
              <h1 className="font-display text-[36px] sm:text-5xl lg:text-[3.4rem] font-light leading-[1.06] text-[#F5F1EA] mt-2 text-balance tracking-[-0.01em]">
                {content.headline}
              </h1>
              <p className="text-sm sm:text-base font-light text-[#B5AC9E] mt-3 leading-relaxed max-w-xl">
                {content.lead}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onBookDate(content.title)}
                  className="inline-flex items-center bg-[#F5F1EA] text-[#090807] text-[11px] sm:text-xs font-medium tracking-[0.07em] uppercase rounded-[2px] hover:bg-[#D8BA80] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="px-4 py-2.5 sm:px-5 sm:py-3">Book Your Date</span>
                </button>
                <button
                  type="button"
                  data-card-media="true"
                  onClick={() => onGetQuote(undefined, content.title)}
                  className="inline-flex items-center text-[11px] sm:text-xs font-medium tracking-[0.07em] uppercase text-[#F5F1EA] hover:text-[#D8BA80] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[inset_0_0_0_1px_rgba(245,241,234,0.2)] hover:shadow-[inset_0_0_0_1px_rgba(216,186,128,0.6)] rounded-[2px] transition-shadow">
                    Get Quote
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[4px] overflow-hidden bg-[#12100E] aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[400px]">
              <SmartImage
                src={content.heroImage}
                alt={content.heroAlt}
                loading="eager"
                className={content.heroImage.startsWith('/assets/asn/') ? 'w-full h-full object-cover object-[50%_25%]' : 'w-full h-full object-cover'}
              />
            </div>
          </div>
        </div>
      </section>
      <ToolLinks go={onNavigate} path={content.path} />

      <section className="py-16 sm:py-20 bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6]">
              {content.storyHeading}
            </h2>
            {content.storyParagraphs.slice(0, 2).map((paragraph, i) => (
              <p key={i} className="text-base text-[#B5AC9E] leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {content.relatedPaths.map((rel) => (
                <a
                  key={rel.path}
                  href={rel.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.path);
                  }}
                  className="inline-flex items-center gap-1.5 text-[#E0C383] hover:text-[#F5F0E6] transition-colors"
                >
                  {rel.label}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#12100E] border border-[#2A241C] rounded-xl p-7">
            <h3 className="font-display text-2xl font-semibold text-[#F5F0E6] mb-5">What You Receive</h3>
            <ul className="space-y-3.5 text-sm text-[#F5F0E6]/90">
              {content.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {featuredCards.length > 0 && (
        <section className="py-16 border-t border-[#2A241C] bg-[#0A0908]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6] mb-8">
              Included & Related Specialties
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredCards.map((card) => (
                <article
                  key={card.id}
                  className="p-6 rounded-xl bg-[#12100E] border border-[#2A241C] flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#C9A45C]">{card.category}</p>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F0E6] mt-1">
                      {card.name}
                    </h3>
                    <p className="text-xs text-[#B5AC9E] mt-2 leading-relaxed">{card.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onGetQuote(undefined, card.name)}
                    className="mt-5 text-left text-xs font-medium text-[#E0C383] hover:text-[#F5F0E6] cursor-pointer"
                  >
                    Get Quote
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 border-t border-[#2A241C] bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F0E6]">
              {content.title} Gallery
            </h2>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="text-sm text-[#E0C383] hover:text-[#F5F0E6] inline-flex items-center gap-1"
            >
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchedGallery.map((item) => {
              const globalIndex = PORTFOLIO_ITEMS.findIndex((p) => p.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-card-media="true"
                  onClick={() => onOpenLightbox(globalIndex >= 0 ? globalIndex : 0)}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#12100E] p-0 text-left cursor-pointer"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                    <p className="text-xs text-[#E0C383]">{item.location}</p>
                    <h3 className="font-display text-xl text-[#F5F0E6]">{item.title}</h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <EditorialGraceSpread
        verticalLabel={content.title.split(' ')[0].toUpperCase()}
        kicker={`${content.title} Story`}
        heading="Moments Crafted to Endure"
        storyText={`Timeless ${content.title.toLowerCase()} shaped with quiet patience, cinema light, and honest emotion.`}
        insetItem={matchedGallery[1] ?? matchedGallery[0]}
        featureItem={matchedGallery[0]}
        onOpenLightbox={onOpenLightbox}
        bgClass="bg-[#0B0907]"
      />

      <EditorialMeantToBeSpread onOpenLightbox={onOpenLightbox} bgClass="bg-[#0F0C09]" />

      <CraftShowcaseSection onNavigate={onNavigate} />

      <PackagesSection onGetQuote={(pkg) => onGetQuote(pkg, content.title)} />

      <section className="py-16 sm:py-20 border-t border-[#2A241C] bg-[#0A0908]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold text-[#F5F0E6] mb-6">
              {content.title} FAQs
            </h2>
            <div className="space-y-6">
              {content.faqs.map((faq) => (
                <div key={faq.question} className="pb-5 border-b border-[#2A241C]">
                  <h3 className="text-sm font-semibold text-[#E0C383]">{faq.question}</h3>
                  <p className="text-sm text-[#B5AC9E] mt-2 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 bg-[#12100E] border border-[#2A241C] rounded-xl p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#F5F0E6] mb-2">
              Enquire for {content.title}
            </h2>
            <p className="text-sm text-[#B5AC9E] mb-6">
              Share your event date and venue for a custom quote.
            </p>
            <EnquiryForm idPrefix={`svc-${content.path}`} presetService={content.title} />
          </div>
        </div>
      </section>

      <LocalAreasSection onEnquireArea={(area) => onBookDate(area)} />
    </div>
  );
}
