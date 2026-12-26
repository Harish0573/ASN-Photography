import { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronDown, FileText, MessageCircle, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS } from '../data/business';
import { SITE_ROUTES } from '../data/routes';
import { buildWhatsAppUrl } from '../utils/seo';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onBookDate: () => void;
}

const INSIGHTS_ITEMS = [
  {
    label: 'Portfolio',
    path: '/portfolio',
    description: 'Curated wedding stories & signature frames',
  },
  {
    label: 'Client Gallery',
    path: '/client-gallery',
    description: 'Multi-frame spreads & bridal filmstrips',
  },
];

const PRIMARY_NAV_BEFORE = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/wedding-photography' },
];

const PRIMARY_NAV_AFTER = [
  { label: 'Academy', path: '/photography-academy' },
  { label: 'Contact', path: '/contact' },
];

export function Header({ currentPath, onNavigate, onBookDate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const insightsRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const isHome = currentPath === '/';
  const isInsightsActive = INSIGHTS_ITEMS.some((item) => item.path === currentPath);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileGroup(null);
    setInsightsOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !insightsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setInsightsOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (insightsOpen && insightsRef.current && !insightsRef.current.contains(e.target as Node)) {
        setInsightsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [mobileOpen, insightsOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openInsights = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!insightsOpen) {
      hoverOpenedAtRef.current = Date.now();
      setInsightsOpen(true);
    }
  };

  const handleInsightsClick = () => {
    const justOpenedByHover = Date.now() - hoverOpenedAtRef.current < 500;
    if (insightsOpen && justOpenedByHover) {
      hoverOpenedAtRef.current = 0;
      return;
    }
    hoverOpenedAtRef.current = 0;
    setInsightsOpen((prev) => !prev);
  };

  const scheduleCloseInsights = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      hoverOpenedAtRef.current = 0;
      setInsightsOpen(false);
    }, 150);
  };

  const grouped = {
    Studio: SITE_ROUTES.filter((r) => r.category === 'Studio'),
    'Wedding Services': SITE_ROUTES.filter((r) => r.category === 'Wedding Services'),
    'Specialty & Post-Production': SITE_ROUTES.filter(
      (r) => r.category === 'Specialty & Post-Production',
    ),
    Explore: SITE_ROUTES.filter((r) => r.category === 'Explore'),
  };

  const transparentTop = isHome && !scrolled;

  return (
    <>
      <header
        className={`no-print ${
          isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
        } z-[48] transition-[background-color,box-shadow] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen
            ? 'bg-[#0B0907]'
            : transparentTop
              ? 'bg-gradient-to-b from-[#0B0907]/85 via-[#0B0907]/45 to-transparent'
              : 'bg-[#0B0907]/95 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.4)]'
        }`}
      >
        <div
          className={`hidden md:block w-full transition-colors ${
            transparentTop ? 'bg-[#0B0907]/45 backdrop-blur-xs' : 'bg-[#080705]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4 text-[11px] sm:text-xs text-[#E6DED2]/90">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 hover:text-[#E8B865] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8B865] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline text-[#D8CFC2]">Booking & Enquiries</span>
              <span className="font-semibold text-[#F8F4EC] tabular-nums tracking-wide">
                {BUSINESS.phoneDisplay}
              </span>
            </a>

            <div className="hidden md:flex items-center gap-4 lg:gap-5 whitespace-nowrap">
              <a
                href="/event-details"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/event-details');
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#E8B865] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#E8B865]" aria-hidden="true" />
                Event Details
              </a>
              <span className="w-px h-3 bg-[#F8F4EC]/20" aria-hidden="true" />
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#E8B865] transition-colors"
              >
                <Star className="w-3.5 h-3.5 text-[#E8B865]" aria-hidden="true" />
                Wedding Journal
              </a>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden inline-flex items-center gap-1 text-[#E8B865] font-medium whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3 h-3" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="max-w-7xl h-12 lg:h-14 mx-auto flex items-center justify-between gap-3 lg:gap-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-display text-[clamp(16px,1.75vw,21px)] font-light tracking-wide text-[#F8F4EC] whitespace-nowrap shrink-0 hover:text-[#E8B865] transition-colors leading-none flex items-center"
          >
            ASN Photography <span className="text-[#E0A64B] ml-1">Memories</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-normal text-[#E6DED2]/90 leading-none"
          >
            {PRIMARY_NAV_BEFORE.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#F8F4EC] leading-none flex items-center ${
                    active ? 'text-[#F8F4EC] font-medium' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[#E0A64B]" />
                  )}
                </a>
              );
            })}

            <div
              ref={insightsRef}
              className="relative flex items-center"
              onMouseEnter={openInsights}
              onMouseLeave={scheduleCloseInsights}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={insightsOpen}
                onClick={handleInsightsClick}
                className={`relative py-2 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#F8F4EC] leading-none cursor-pointer ${
                  isInsightsActive || insightsOpen ? 'text-[#F8F4EC] font-medium' : ''
                }`}
              >
                Insights
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    insightsOpen ? 'rotate-180 text-[#E0A64B]' : ''
                  }`}
                  aria-hidden="true"
                />
                {isInsightsActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[#E0A64B]" />
                )}
              </button>

              <AnimatePresence>
                {insightsOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Insights menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50"
                  >
                    <div className="w-60 rounded-xl bg-[#16130F]/98 backdrop-blur-md p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.72)]">
                      {INSIGHTS_ITEMS.map((sub) => {
                        const subActive = currentPath === sub.path;
                        return (
                          <a
                            key={sub.path}
                            role="menuitem"
                            href={sub.path}
                            onClick={(e) => {
                              e.preventDefault();
                              setInsightsOpen(false);
                              onNavigate(sub.path);
                            }}
                            className={`flex flex-col items-start gap-1 rounded-lg px-3.5 py-2.5 transition-colors ${
                              subActive
                                ? 'bg-[#261F17] text-[#E8B865]'
                                : 'text-[#F5F0E6] hover:bg-[#221C15] hover:text-[#E8B865]'
                            }`}
                          >
                            <span className="text-[13px] font-medium leading-none">{sub.label}</span>
                            <span className="text-[11px] font-light text-[#B5AC9E] leading-snug">
                              {sub.description}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {PRIMARY_NAV_AFTER.map((item) => {
              const active =
                currentPath === item.path || (item.path === '/blog' && currentPath.startsWith('/blog/'));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#F8F4EC] leading-none flex items-center ${
                    active ? 'text-[#F8F4EC] font-medium' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[#E0A64B]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBookDate}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#D99F44] text-[#0B0907] text-[12px] font-medium tracking-wide rounded-full hover:bg-[#E8B865] transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-none"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Book Date
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close full site menu' : 'Open full site menu'}
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileOpen((prev) => {
                  if (prev) setOpenMobileGroup(null);
                  return !prev;
                });
              }}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1B1611]/75 text-[#F8F4EC] hover:text-[#E8B865] transition-colors lg:hidden cursor-pointer"
            >
              <span className="relative w-4 h-3.5 block" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 h-[1.5px] w-4 rounded-full bg-current transition-[transform,color] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                    mobileOpen ? 'translate-y-[6.25px] rotate-45 text-[#E8B865]' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6.25px] h-[1.5px] w-4 rounded-full bg-current transition-[opacity,transform] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-[1.5px] w-4 rounded-full bg-current transition-[transform,color] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                    mobileOpen ? '-translate-y-[6.25px] -rotate-45 text-[#E8B865]' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="no-print fixed inset-0 z-[45] bg-[#0B0907] overflow-y-auto pt-16 md:pt-24 pb-10"
            role="dialog"
            aria-modal="true"
            aria-label="Full website menu"
          >
            <div className="px-5 max-w-lg mx-auto">
              <div className="space-y-1">
                {Object.entries(grouped).map(([heading, routes], idx) => {
                  const isExpanded = openMobileGroup === heading;
                  const hasActiveChild = routes.some((r) => r.path === currentPath);
                  return (
                    <motion.div
                      key={heading}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.05 + idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {idx > 0 && (
                        <div className="h-px w-full bg-[#F8F4EC]/10 mb-1" aria-hidden="true" />
                      )}
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setOpenMobileGroup((prev) => (prev === heading ? null : heading))}
                        className="w-full py-4 px-1 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <span
                          className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                            isExpanded || hasActiveChild
                              ? 'text-[#E8B865] font-medium'
                              : 'text-[#C9A45C]'
                          }`}
                        >
                          {heading}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C9A45C] shrink-0 transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isExpanded ? 'rotate-180 text-[#E8B865]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pl-3 pb-3 flex flex-col">
                            {routes.map((route) => (
                              <a
                                key={route.path}
                                href={route.path}
                                tabIndex={isExpanded ? 0 : -1}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onNavigate(route.path);
                                }}
                                className={`py-2.5 text-sm transition-colors duration-200 ${
                                  currentPath === route.path
                                    ? 'text-[#E0C383] font-medium'
                                    : 'text-[#F5F0E6]/90 hover:text-[#E0C383]'
                                }`}
                              >
                                {route.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
