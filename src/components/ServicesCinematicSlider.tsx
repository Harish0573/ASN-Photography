import sizes from '../data/sizes.json';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ALL_26_SERVICES, type ServiceCardItem } from '../data/services';

interface ServicesCinematicSliderProps {
  onNavigate: (path: string) => void;
  onGetQuote: (presetPackage?: string, presetService?: string) => void;
  initialServicePath?: string;
  variant?: 'home' | 'page-top';
}

const SERVICE_FILTERS: Array<'All' | ServiceCardItem['category']> = [
  'All',
  'Weddings',
  'Pre-Wedding & Couple',
  'Films & Reels',
  'Ceremonies & Events',
  'Albums & Post-Production',
  'Aerial',
];

const AUTO_ADVANCE_MS = 5000;

const PORTRAIT_SERVICE_IDS = new Set<string>([
  'svc-2',
  'svc-5',
  'svc-7',
  'svc-8',
  'svc-10',
  'svc-13',
  'svc-17',
  'svc-21',
]);

export function ServicesCinematicSlider({
  onNavigate,
  onGetQuote,
  initialServicePath,
  variant = 'home',
}: ServicesCinematicSliderProps) {
  const isPageTop = variant === 'page-top';
  const prefersReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressElapsedRef = useRef<number>(0);

  const initialIndex = useMemo(() => {
    try {
      const storedId = sessionStorage.getItem('asn_selected_service_id');
      if (storedId) {
        const byStored = ALL_26_SERVICES.findIndex(
          (svc) => svc.id === storedId && (!initialServicePath || svc.pagePath === initialServicePath),
        );
        if (byStored >= 0) return byStored;
      }
    } catch {}
    if (!initialServicePath) return 0;
    const found = ALL_26_SERVICES.findIndex((svc) => svc.pagePath === initialServicePath);
    return found >= 0 ? found : 0;
  }, [initialServicePath]);

  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCardItem['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const lastSyncedPathRef = useRef<string | undefined>(initialServicePath);

  useEffect(() => {
    if (!initialServicePath || initialServicePath === lastSyncedPathRef.current) return;
    lastSyncedPathRef.current = initialServicePath;
    setSelectedCategory('All');
    let nextIdx = -1;
    try {
      const storedId = sessionStorage.getItem('asn_selected_service_id');
      if (storedId) {
        nextIdx = ALL_26_SERVICES.findIndex(
          (svc) => svc.id === storedId && svc.pagePath === initialServicePath,
        );
        sessionStorage.removeItem('asn_selected_service_id');
      }
    } catch {}
    if (nextIdx < 0) {
      nextIdx = ALL_26_SERVICES.findIndex((svc) => svc.pagePath === initialServicePath);
    }
    setActiveIndex(nextIdx >= 0 ? nextIdx : 0);
    progressElapsedRef.current = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
  }, [initialServicePath]);

  const filteredServices = useMemo(
    () =>
      selectedCategory === 'All'
        ? ALL_26_SERVICES
        : ALL_26_SERVICES.filter((svc) => svc.category === selectedCategory),
    [selectedCategory],
  );

  const count = filteredServices.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeService = filteredServices[safeIndex] ?? ALL_26_SERVICES[0];
  const isSingle = count <= 1;

  const upcomingServices = useMemo(() => {
    if (count <= 1) return [];
    const maxVisible = Math.min(4, count - 1);
    const list: Array<{ service: ServiceCardItem; index: number }> = [];
    for (let step = 1; step <= maxVisible; step += 1) {
      const idx = (safeIndex + step) % count;
      list.push({ service: filteredServices[idx], index: idx });
    }
    return list;
  }, [count, filteredServices, safeIndex]);

  const setBarScale = useCallback((ratio: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
    }
  }, []);

  const resetProgress = useCallback(() => {
    progressElapsedRef.current = 0;
    setBarScale(0);
  }, [setBarScale]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
    resetProgress();
  }, [count, resetProgress]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
    resetProgress();
  }, [count, resetProgress]);

  const goToIndex = useCallback(
    (targetIdx: number) => {
      if (targetIdx === safeIndex || count <= 1) return;
      setActiveIndex(targetIdx);
      resetProgress();
    },
    [count, resetProgress, safeIndex],
  );

  const handleCategoryChange = useCallback(
    (cat: 'All' | ServiceCardItem['category']) => {
      setSelectedCategory(cat);
      setActiveIndex(0);
      resetProgress();
    },
    [resetProgress],
  );

  useEffect(() => {
    if (count <= 1) return;
    const nextIdx = (safeIndex + 1) % count;
    const nextTwoIdx = (safeIndex + 2) % count;
    [nextIdx, nextTwoIdx].forEach((idx) => {
      const url = filteredServices[idx]?.image;
      if (url && !failedImages[filteredServices[idx].id]) {
        const img = new Image();
        img.src = sizes[url] ? url.replace('-3840.webp', '-768.webp') : url;
      }
    });
  }, [count, failedImages, filteredServices, safeIndex]);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isAutoPaused =
    isTabHidden || !isInView || prefersReducedMotion || isSingle;

  useEffect(() => {
    if (isAutoPaused) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTs;
      lastTs = now;
      progressElapsedRef.current += delta;

      if (progressElapsedRef.current >= AUTO_ADVANCE_MS) {
        progressElapsedRef.current = 0;
        setBarScale(0);
        setActiveIndex((prev) => (prev + 1) % count);
        return;
      }

      setBarScale(progressElapsedRef.current / AUTO_ADVANCE_MS);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, isAutoPaused, safeIndex, setBarScale]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const activeImageOk = Boolean(activeService.image && !failedImages[activeService.id]);
  const totalNumber = String(count).padStart(2, '0');
  const isActivePortrait = PORTRAIT_SERVICE_IDS.has(activeService.id);

  const textTransition = prefersReducedMotion
    ? { duration: 0.2 }
    : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="services"
      ref={sectionRef}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="26 Wedding and Post-Production Services"
      onKeyDown={handleKeyDown}
      className="relative w-full scroll-mt-14 md:scroll-mt-[88px] flex flex-col justify-between overflow-hidden bg-[#090807] focus:outline-none min-h-[620px] sm:min-h-[660px] md:min-h-[680px] lg:min-h-[max(760px,calc(100svh-88px))] xl:min-h-[max(840px,calc(100svh-88px))]"
    >
      <LayoutGroup id={`asn-services-slider-${variant}`}>
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-8 pt-4 md:pt-5 lg:pt-5">
          <div className="flex flex-col gap-1.5 lg:gap-2">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-[#E4C78D] drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
                Complete Craft Inventory · {totalNumber} {count === 1 ? 'Service' : 'Services'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter wedding services by category"
              className="flex items-center gap-5 sm:gap-6 lg:gap-7 overflow-x-auto no-scrollbar shadow-[inset_0_-1px_0_rgba(245,241,234,0.16)]"
            >
              {SERVICE_FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative pb-2 pt-0.5 text-xs tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 cursor-pointer drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)] ${
                      active
                        ? 'text-[#FFFFFF] font-medium'
                        : 'text-[#ECE6DC]/95 hover:text-[#FFFFFF] font-normal'
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : `svc-active-tab-line-${variant}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C8A86B]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="absolute inset-0 z-0 w-full h-full overflow-hidden bg-[#0F0D0B]">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={activeService.id}
              layoutId={prefersReducedMotion ? undefined : `svc-media-${activeService.id}`}
              initial={prefersReducedMotion ? { opacity: 0.4 } : { opacity: 0.45 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0.2 } : { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
              }
              className="absolute inset-0 will-change-[transform,opacity]"
            >
              {activeImageOk ? (
                <img
                  src={activeService.image}
                  srcSet={sizes[activeService.image]}
                  sizes="100vw"
                  alt={`${activeService.name} — ${activeService.category} by ASN Photography Memories Nagpur`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="auto"
                  onError={() => markImageFailed(activeService.id)}
                  style={
                    activeService.objectPosition
                      ? { objectPosition: activeService.objectPosition }
                      : undefined
                  }
                  className={`w-full h-full object-cover ${
                    activeService.id === 'svc-1' ? 'scale-[1.09]' : ''
                  } ${
                    isActivePortrait
                      ? 'object-[50%_12%] md:object-[50%_14%]'
                      : 'object-[50%_20%] md:object-[50%_38%]'
                  }`}
                />
              ) : (
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_75%_30%,rgba(200,168,107,0.22),rgba(18,16,14,0.96)_60%,#090807_100%)]" />
              )}
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 md:h-24 bg-gradient-to-b from-[#090807]/76 via-[#090807]/32 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] sm:h-[44%] md:h-[34%] bg-gradient-to-t from-[#090807]/88 via-[#090807]/42 via-[46%] to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_44%_at_0%_100%,rgba(9,8,7,0.58)_0%,rgba(9,8,7,0.22)_52%,transparent_80%)] md:bg-[radial-gradient(ellipse_48%_40%_at_0%_100%,rgba(9,8,7,0.58)_0%,rgba(9,8,7,0.2)_48%,transparent_76%)]" />
        </div>

        <div className="relative z-20 w-[92%] lg:w-[90%] max-w-[1320px] mx-auto mt-auto p-5 lg:p-8 flex flex-col justify-end gap-4 lg:gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-6">
            <div className="lg:col-span-5 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedCategory}-${activeService.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.15 : 0.22 }}
                >
                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...textTransition, delay: prefersReducedMotion ? 0 : 0.04 }}
                    className="inline-flex items-center gap-2 text-label-fluid text-[#E4C78D] drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]"
                  >
                    <span className="w-4 h-px bg-[#E4C78D] shrink-0" aria-hidden="true" />
                    <span>{activeService.category}</span>
                  </motion.p>

                  <motion.h2
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...textTransition, delay: prefersReducedMotion ? 0 : 0.08 }}
                    className="font-display text-section-fluid leading-[1.12] font-light text-[#F5F1EA] mt-1.5 text-balance tracking-[-0.01em] drop-shadow-[0_2px_14px_rgba(0,0,0,0.88)]"
                  >
                    {activeService.name}
                  </motion.h2>

                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...textTransition, delay: prefersReducedMotion ? 0 : 0.12 }}
                    className="text-body-fluid leading-snug font-light text-[#F5F1EA]/95 mt-1.5 max-w-sm drop-shadow-[0_1px_8px_rgba(0,0,0,0.92)]"
                  >
                    {activeService.description}
                  </motion.p>

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...textTransition, delay: prefersReducedMotion ? 0 : 0.16 }}
                    className="mt-4 flex flex-nowrap items-center gap-3"
                  >
                    <a
                      href={`${activeService.pagePath}#service-intro`}
                      onClick={(e) => {
                        e.preventDefault();
                        resetProgress();
                        try {
                          sessionStorage.setItem('asn_selected_service_id', activeService.id);
                        } catch {}
                        if (isPageTop && activeService.pagePath === initialServicePath) {
                          const intro = document.getElementById('service-intro');
                          if (intro) {
                            intro.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            return;
                          }
                        }
                        onNavigate(`${activeService.pagePath}#service-intro`);
                      }}
                      className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[41px] lg:min-h-[46px] px-[22px] py-[12px] lg:px-[28px] lg:py-[14px] bg-[#FFFFFF] text-[#0A0908] text-[13px] lg:text-[14px] leading-none font-bold tracking-[0.04em] uppercase rounded-[6px] shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:bg-[#E9C46A] hover:scale-[1.03] transition-all duration-300 ease-out whitespace-nowrap"
                    >
                      <span>View Details</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      data-card-media="true"
                      onClick={() => onGetQuote(undefined, activeService.name)}
                      className="group/quote inline-flex items-center whitespace-nowrap cursor-pointer focus:outline-none"
                    >
                      <span className="inline-flex items-center justify-center min-h-[41px] lg:min-h-[46px] px-[22px] py-[12px] lg:px-[28px] lg:py-[14px] bg-[#090807]/58 sm:bg-[#090807]/40 backdrop-blur-[2px] text-[#F2D17B] sm:text-[#E4C26E] text-[13px] lg:text-[14px] leading-none font-bold tracking-[0.04em] uppercase rounded-[6px] shadow-[inset_0_0_0_1.5px_#C9A24B] group-hover/quote:bg-[#C9A24B] group-hover/quote:text-[#0A0908] group-hover/quote:shadow-[0_0_24px_rgba(201,162,75,0.45),inset_0_0_0_1.5px_#C9A24B] transition-all duration-300 ease-out">
                        Get Quote
                      </span>
                    </button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {!isSingle && (
              <div
                aria-label="Upcoming services"
                className="lg:col-span-7 min-w-0 grid grid-cols-4 items-stretch gap-1.5 sm:gap-2.5 lg:max-w-[580px] xl:max-w-[620px] lg:ml-auto w-full"
              >
                {upcomingServices.map(({ service, index }) => {
                  const hasPhoto = Boolean(service.image && !failedImages[service.id]);
                  return (
                    <motion.button
                      key={service.id}
                      layout={prefersReducedMotion ? false : 'position'}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.2 }
                          : { type: 'spring', stiffness: 260, damping: 30 }
                      }
                      type="button"
                      data-card-media="true"
                      onClick={() => goToIndex(index)}
                      aria-label={`View ${service.name} (${service.category})`}
                      className="group relative w-full aspect-[4/5] md:max-h-[144px] lg:max-h-[154px] xl:max-h-[164px] rounded-[4px] overflow-hidden bg-[#161310] text-left cursor-pointer shadow-[0_10px_26px_rgba(0,0,0,0.52)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.72)] transition-shadow focus:outline-none"
                    >
                      <motion.div
                        layoutId={prefersReducedMotion ? undefined : `svc-media-${service.id}`}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.2 }
                            : { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
                        }
                        className="absolute inset-0"
                      >
                        {hasPhoto ? (
                          <img
                            src={service.image}
                            srcSet={sizes[service.image]}
                            sizes="180px"
                            alt=""
                            loading="lazy"
                            onError={() => markImageFailed(service.id)}
                            className={`w-full h-full object-cover transition-transform duration-500 ${
                              service.id === 'svc-1'
                                ? 'object-center scale-[1.09] group-hover:scale-[1.13]'
                                : 'object-[50%_15%] group-hover:scale-105'
                            }`}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#2d2317] via-[#1b1713] to-[#110e0b]" />
                        )}
                      </motion.div>

                      <div className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/45 via-[44%] to-transparent flex flex-col justify-end p-1.5 sm:p-2.5 pointer-events-none">
                        <span className="text-[6.5px] sm:text-[7.5px] lg:text-[8px] tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#E4C78D] line-clamp-1">
                          {service.category}
                        </span>
                        <span className="font-display text-[10px] sm:text-[12.5px] lg:text-[14px] leading-[1.12] font-light text-[#F5F1EA] group-hover:text-[#E6C993] transition-colors mt-0.5 line-clamp-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.92)]">
                          {service.name}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 sm:gap-4 pt-0.5 pr-10 sm:pr-12 xl:pr-0">
            {!isSingle ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous service"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-[2px] bg-[#15120E]/75 backdrop-blur-xs text-[#F5F1EA] hover:text-[#D8BA80] flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next service"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-[2px] bg-[#15120E]/75 backdrop-blur-xs text-[#F5F1EA] hover:text-[#D8BA80] flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#C8A86B]">
                {activeService.category} Showcase
              </div>
            )}

            {!isSingle && (
              <div className="flex-1 flex items-center gap-3.5 min-w-0">
                <div aria-hidden="true" className="flex-1 h-px bg-[#F5F1EA]/20 overflow-hidden">
                  {!isAutoPaused && (
                    <div
                      ref={progressBarRef}
                      className="h-full w-full bg-[#C8A86B] origin-left"
                      style={{ transform: 'scaleX(0)' }}
                    />
                  )}
                </div>
                <span className="text-[10px] sm:text-[11px] tracking-[0.14em] text-[#E6DED2] drop-shadow-[0_1px_4px_rgba(0,0,0,0.88)] tabular-nums shrink-0">
                  {String(safeIndex + 1).padStart(2, '0')} / {totalNumber}
                </span>
              </div>
            )}
          </div>
        </div>
      </LayoutGroup>

      <div className="sr-only">
        <h2>All 26 Wedding &amp; Post-Production Services by ASN Photography Memories</h2>
        <ul>
          {ALL_26_SERVICES.map((svc) => (
            <li key={svc.id}>
              <a href={svc.pagePath}>{svc.name}</a> — {svc.category}: {svc.description}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
