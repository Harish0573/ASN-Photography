import { originals } from '../data/originals';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import { BUSINESS, CLIENT_REVIEWS, FAQ_ITEMS } from '../data/business';
import { BLOG_POSTS } from '../data/blog';
import { ACADEMY_COURSES } from '../data/academy';
import { SmartImage } from '../components/SmartImage';
import { FeaturedCategoryStrip } from '../components/EditorialGalleryShowcase';
import { ServicesCinematicSlider } from '../components/ServicesCinematicSlider';
import { PackagesSection } from '../components/PackagesSection';
import { MediaShowcaseSection } from '../components/MediaShowcaseSection';
import { LocalAreasSection } from '../components/LocalAreasSection';
import { EnquiryForm } from '../components/EnquiryForm';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onBookDate: (presetService?: string) => void;
  onGetQuote: (presetPackage?: string, presetService?: string) => void;
  onOpenLightbox: (index: number) => void;
}

export function HomePage({ onNavigate, onBookDate, onGetQuote, onOpenLightbox }: HomePageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div>
      <div className="opening-view">
        <section className="relative asn-cover flex flex-col justify-center items-center overflow-hidden bg-[#0B0907]">
          <div className="absolute inset-0">
            <SmartImage
              src={originals.hero || originals['01'] || '/assets/images/pexels-photo-38961893-3840.webp'}
              alt="Best wedding photographer in Nagpur capturing royal wedding celebration by ASN Photography Memories"
              loading="eager"
              className="w-full h-full object-cover object-center animate-ken-burns opacity-75"
            />

            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,9,7,0.45)_0%,rgba(11,9,7,0.62)_62%,rgba(11,9,7,0.88)_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0907]/55 via-[#0B0907]/20 to-[#0B0907]/95" />
          </div>

          <div className="relative z-10 max-w-[1200px] w-[92%] mx-auto pt-28 pb-20 text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F4EC]/15 backdrop-blur-md text-[#F8F4EC] text-[9px] sm:text-[9.5px] font-medium uppercase tracking-[0.11em] leading-none mb-3">
              <span className="w-1 h-1 rounded-full bg-[#E8B865] shrink-0" aria-hidden="true" />
              Serving Nagpur &amp; Destination Venues
            </div>

            <h1 className="font-display text-hero-fluid font-light tracking-tight text-balance max-w-3xl mx-auto">
              <span className="block text-[#F8F4EC]">Capturing Your</span>
              <span className="block text-[#E0A64B] mt-1">Precious Moments.</span>
            </h1>

            <p className="text-hero-sub-fluid text-[#E6DED2]/95 mt-4 max-w-xl mx-auto text-balance">
              Timeless Indian wedding photography, candid storytelling, and 4K cinematic films by{' '}
              <a
                href="/about-amar-nehare"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about-amar-nehare');
                }}
                className="text-[#E8B865] hover:underline"
              >
                {BUSINESS.founder}
              </a>{' '}
              across Nagpur and destination venues.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onBookDate()}
                className="text-btn-fluid inline-flex items-center justify-center gap-2 px-7 bg-[#D99F44] text-[#0B0907] font-semibold uppercase tracking-[0.08em] rounded-full hover:bg-[#E8B865] transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Your Date
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="group text-btn-fluid inline-flex items-center justify-center gap-2.5 bg-[#1B1611]/75 backdrop-blur-md text-[#F8F4EC] font-normal rounded-full hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone
                  className="w-4 h-4 text-[#E8B865] group-hover:text-[#0B0907] transition-colors"
                  aria-hidden="true"
                />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          <a
            href="#highlights"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
            }}
            aria-label="Scroll to studio highlights"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-[#E8B865]/85 hover:text-[#F8F4EC] transition-colors p-2 animate-gentle-bounce"
          >
            <ChevronDown className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </section>

        <section id="highlights" className="scroll-mt-24 bg-[#0B0907]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E0C383] tabular-nums">
                26
              </p>
              <p className="text-xs text-[#B5AC9E] mt-1">Wedding &amp; Post-Production Services</p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E0C383] tabular-nums">
                10
              </p>
              <p className="text-xs text-[#B5AC9E] mt-1">Curated Portfolio Galleries</p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E0C383] tabular-nums">
                11
              </p>
              <p className="text-xs text-[#B5AC9E] mt-1">Hands-On Academy Modules</p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#E0C383] tabular-nums">
                17
              </p>
              <p className="text-xs text-[#B5AC9E] mt-1">Nagpur Localities &amp; All India</p>
            </div>
          </div>
        </section>
      </div>
      <div className="overflow-hidden bg-[#0B0907] py-4 select-none" aria-hidden="true">
        <div className="flex w-max animate-marquee text-xs tracking-[0.26em] uppercase text-[#8F723C]">
          <span className="whitespace-nowrap px-8">
            Wedding Photography · Candid Stories · Pre-Wedding Shoots · Cinematic Films · Drone Aerials ·
            Luxury Albums · Photography Academy
          </span>
          <span className="whitespace-nowrap px-8">
            Wedding Photography · Candid Stories · Pre-Wedding Shoots · Cinematic Films · Drone Aerials ·
            Luxury Albums · Photography Academy
          </span>
        </div>
      </div>

      <FeaturedCategoryStrip onNavigate={onNavigate} onOpenLightbox={onOpenLightbox} />

      <section className="py-10 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-body-fluid text-[#B5AC9E]">
            Explore full multi-frame wedding spreads, intimate bridal filmstrips, and heirloom album
            stories in our dedicated gallery.
          </p>
          <a
            href="/client-gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/client-gallery');
            }}
            className="text-btn-fluid inline-flex items-center gap-2 px-6 py-2.5 bg-[#D99F44] text-[#0B0907] font-semibold rounded-full hover:bg-[#E8B865] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Open Client Gallery
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <ServicesCinematicSlider onNavigate={onNavigate} onGetQuote={onGetQuote} />

      <section className="py-16 sm:py-24 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 rounded-xl overflow-hidden bg-[#12100E] aspect-[4/5] max-h-[500px] w-full">
            <SmartImage
              src="/assets/aistudio/owner_amar_clean.jpg"
              alt="Amar Nehare founder and lead wedding photographer at ASN Photography Memories Nagpur"
              className="w-full h-full object-cover object-[50%_30%]"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">
              Founder & Creative Director
            </p>
            <h2 className="font-display text-section-fluid font-semibold text-[#F5F0E6] mt-2">
              {BUSINESS.founder}
            </h2>
            <p className="text-body-fluid text-[#B5AC9E] mt-5 max-w-2xl">
              Founded in Ganeshpeth, Nagpur, ASN Photography Memories was built on a quiet promise: every
              wedding holds once-in-a-lifetime glances that deserve cinema-grade light, honest emotion,
              and patient hospitality for both families.
            </p>
            <p className="text-body-fluid text-[#B5AC9E] mt-4 max-w-2xl">
              Beyond leading luxury and destination wedding units across India, Amar mentors emerging
              visual artists through the ASN Photography Academy—teaching camera craft, wedding
              storytelling, and refined post-production.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/about-amar-nehare"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about-amar-nehare');
                }}
                className="text-btn-fluid px-6 py-3 bg-[#C9A45C] text-[#0A0908] font-semibold rounded-full hover:bg-[#E0C383] transition-colors"
              >
                Read Amar Nehare’s Story
              </a>
              <a
                href="/event-details"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/event-details');
                }}
                className="text-btn-fluid px-6 py-3 bg-[#1A1612] text-[#F5F0E6] rounded-full hover:bg-[#2A221A] hover:text-[#E0C383] transition-colors"
              >
                Client Event Details Form
              </a>
            </div>
          </div>
        </div>
      </section>

      <PackagesSection onGetQuote={(pkg) => onGetQuote(pkg)} />

      <MediaShowcaseSection />

      <section
        id="academy-spotlight"
        className="scroll-mt-14 lg:scroll-mt-[88px] py-[50px] lg:py-[80px] flex flex-col justify-center bg-[#090807]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div className="h-px w-full bg-[#F5F1EA]/12 mb-10 lg:mb-12" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-label-fluid text-[#C8A86B]">ASN Photography Academy</p>
                <h2 className="font-display text-section-fluid font-light text-[#F5F1EA] mt-2.5 text-balance tracking-[-0.01em]">
                  Learn. Shoot. Create.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#B5AC9E] mt-4 leading-relaxed max-w-md">
                  Hands-on studio and outdoor mentorship in Nagpur led by {BUSINESS.founder}. Explore the
                  full curriculum, batch schedules, and student work on the academy page.
                </p>

                <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] tracking-[0.04em] text-[#A79E90] tabular-nums">
                  <span>{ACADEMY_COURSES.length} Courses</span>
                  <span className="text-[#C8A86B]/70" aria-hidden="true">
                    ·
                  </span>
                  <span>Studio &amp; Outdoor</span>
                  <span className="text-[#C8A86B]/70" aria-hidden="true">
                    ·
                  </span>
                  <span>Nagpur</span>
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="/photography-academy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/photography-academy');
                  }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#F5F1EA] text-[#090807] text-xs font-medium tracking-[0.1em] uppercase rounded-[2px] hover:bg-[#D8BA80] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Explore Academy</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 pb-3 shadow-[inset_0_-1px_0_rgba(245,241,234,0.14)]">
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#C8A86B]">Key Tracks</p>
                <p className="text-xs text-[#9C9385] tabular-nums">
                  Showing 4 of {ACADEMY_COURSES.length} modules
                </p>
              </div>

              <div>
                {[ACADEMY_COURSES[0], ACADEMY_COURSES[2], ACADEMY_COURSES[3], ACADEMY_COURSES[4]].map(
                  (course, idx) => (
                    <a
                      key={course.id}
                      href="/photography-academy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/photography-academy');
                      }}
                      className="group block w-full py-5 sm:py-6 shadow-[inset_0_-1px_0_rgba(245,241,234,0.09)] hover:shadow-[inset_0_-1px_0_rgba(200,168,107,0.55)] transition-colors duration-200"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                          <span className="text-[11px] tracking-[0.08em] text-[#7D756A] group-hover:text-[#D8BA80] tabular-nums transition-colors duration-200 shrink-0">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display text-2xl sm:text-[26px] font-light text-[#F5F1EA] group-hover:text-white leading-tight transition-colors duration-200">
                              {course.title}
                            </h3>
                            <p className="text-xs text-[#9C9385] mt-1 tracking-[0.03em]">
                              {course.duration}
                              <span className="mx-2 text-[#C8A86B]/60" aria-hidden="true">
                                ·
                              </span>
                              {course.level}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#7D756A] group-hover:text-[#D8BA80] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-200"
                          aria-hidden="true"
                        />
                      </div>
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-[#F5F1EA]/12 mt-10 lg:mt-12" aria-hidden="true" />
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">Client Words</p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F5F0E6] mt-2">
                Loved by Nagpur Families
              </h2>
            </div>
            <a
              href="/client-reviews"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/client-reviews');
              }}
              className="inline-flex items-center gap-2 text-sm text-[#E0C383] hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
            >
              Read All Reviews
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {CLIENT_REVIEWS.slice(0, 3).map((review) => (
              <blockquote
                key={review.id}
                className="p-7 rounded-xl bg-[#12100E] flex flex-col justify-between"
              >
                <p className="text-body-fluid text-[#F5F0E6]/90">“{review.quote}”</p>
                <footer className="mt-6 pt-4">
                  <p className="font-display text-xl text-[#E0C383]">{review.couple}</p>
                  <p className="text-xs text-[#B5AC9E] mt-0.5">
                    {review.eventType} · {review.location} · {review.date}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">Wedding Journal</p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F5F0E6] mt-2">
                Guides for Nagpur Couples
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="inline-flex items-center gap-2 text-sm text-[#E0C383] hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
            >
              Read All 6 Articles
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="group bg-[#12100E] rounded-xl overflow-hidden flex flex-col transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#191612]">
                  <SmartImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 lg:p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#C9A45C]">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="font-display text-[length:var(--font-card-title)] font-semibold text-[#F5F0E6] group-hover:text-[#E0C383] transition-colors mt-2">
                    {post.title}
                  </h3>
                  <p className="text-[length:var(--font-card-text)] text-[#B5AC9E] mt-2">
                    {post.excerpt}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LocalAreasSection onEnquireArea={(area) => onBookDate(area)} />

      <section
        id="faq-home"
        className="scroll-mt-14 lg:scroll-mt-[88px] py-[50px] lg:py-[80px] flex flex-col justify-center bg-[#090807]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 min-[1400px]:pb-7">
            <div className="max-w-2xl">
              <p className="text-label-fluid text-[#C8A86B]">Common Questions</p>
              <h2 className="font-display text-section-fluid font-light text-[#F5F1EA] mt-2 text-balance tracking-[-0.01em]">
                Frequently Asked Questions
              </h2>
            </div>

            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/faq');
              }}
              className="group inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#D8BA80] hover:text-[#F5F1EA] transition-colors duration-200 whitespace-nowrap self-start sm:self-end"
            >
              <span>View Complete FAQ</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="h-px w-full bg-[#F5F1EA]/12" aria-hidden="true" />

          <div className="max-w-4xl lg:max-w-none">
            {FAQ_ITEMS.slice(0, 5).map((faq, idx) => {
              const expanded = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="shadow-[inset_0_-1px_0_rgba(245,241,234,0.09)] transition-colors duration-200"
                >
                  <button
                    type="button"
                    data-card-media="true"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaqId(expanded ? '' : faq.id)}
                    className="group w-full text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A86B]"
                  >
                    <span className="flex items-center justify-between gap-6 py-4 lg:py-[15px] min-[1400px]:py-5 px-1">
                      <span className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                        <span
                          className={`text-[11px] tracking-[0.08em] tabular-nums shrink-0 transition-colors duration-200 ${
                            expanded ? 'text-[#D8BA80]' : 'text-[#7D756A] group-hover:text-[#D8BA80]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-[21px] sm:text-[24px] lg:text-[25px] font-light leading-snug transition-colors duration-200 ${
                            expanded ? 'text-[#F5F1EA]' : 'text-[#DED8CD] group-hover:text-[#F5F1EA]'
                          }`}
                        >
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          expanded
                            ? 'rotate-180 text-[#D8BA80]'
                            : 'text-[#8E8578] group-hover:text-[#D8BA80]'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm sm:text-[15px] text-[#B5AC9E] leading-relaxed pl-8 sm:pl-12 pr-6 pb-4 min-[1400px]:pb-5 max-w-3xl">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:hidden mt-12 w-full max-w-[600px] mx-auto bg-[#14100C] rounded-2xl p-5">
            <p className="text-label-fluid text-[#C8A86B]">Start Planning</p>
            <h2 className="font-display text-section-fluid font-light text-[#F5F1EA] mt-1.5 mb-2">
              Wedding Booking Enquiry
            </h2>
            <p className="text-body-fluid text-[#B5AC9E] mb-6 leading-relaxed">
              Share your wedding date and location to receive availability confirmation and a custom
              quotation.
            </p>
            <EnquiryForm idPrefix="home-enq" />
          </div>
        </div>
      </section>
    </div>
  );
}
