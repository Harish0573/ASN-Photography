import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getRouteMeta, normalizePath } from './utils/seo';
import { SERVICE_PAGES } from './data/services';
import { PORTFOLIO_ITEMS } from './data/portfolio';
import { SeoHead } from './components/SeoHead';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadBar } from './components/LeadBar';
import { EnquiryModal } from './components/EnquiryModal';
import { Lightbox } from './components/Lightbox';
import { FloatingQuickActions } from './components/FloatingQuickActions';
import { HomePage } from './pages/HomePage';
const ServicePageTemplate = lazy(() =>
  import('./pages/ServicePageTemplate').then((module) => ({ default: module.ServicePageTemplate })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })),
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((module) => ({ default: module.PortfolioPage })),
);
const AcademyPage = lazy(() =>
  import('./pages/AcademyPage').then((module) => ({ default: module.AcademyPage })),
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((module) => ({ default: module.ReviewsPage })),
);
const BlogPage = lazy(() => import('./pages/BlogPage').then((module) => ({ default: module.BlogPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then((module) => ({ default: module.FaqPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })),
);
const EventDetailsPage = lazy(() =>
  import('./pages/EventDetailsPage').then((module) => ({ default: module.EventDetailsPage })),
);
const ClientGalleryPage = lazy(() =>
  import('./pages/ClientGalleryPage').then((module) => ({ default: module.ClientGalleryPage })),
);

import { ToolLinks, tools } from './studio/Links';
const Workspace = lazy(() => import('./studio/Workspace'));
export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [enquiryState, setEnquiryState] = useState<{
    open: boolean;
    mode: 'booking' | 'quotation';
    presetPackage?: string;
    presetService?: string;
  }>({ open: false, mode: 'booking' });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((rawPath: string) => {
    const hashIdx = rawPath.indexOf('#');
    const pathPart = hashIdx >= 0 ? rawPath.slice(0, hashIdx) : rawPath;
    const hashId = hashIdx >= 0 ? rawPath.slice(hashIdx + 1) : '';
    const next = normalizePath(pathPart);
    const nextUrl = hashId ? `${next}#${hashId}` : next;
    const currentUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setCurrentPath(next);

    if (hashId) {
      const scrollToTarget = (attempt = 0) => {
        const target = document.getElementById(hashId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempt < 15) {
          window.setTimeout(() => scrollToTarget(attempt + 1), 60);
        }
      };
      window.setTimeout(() => scrollToTarget(0), 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openBookingModal = useCallback((presetService?: string) => {
    setEnquiryState({ open: true, mode: 'booking', presetService });
  }, []);

  const openQuotationModal = useCallback((presetPackage?: string, presetService?: string) => {
    setEnquiryState({ open: true, mode: 'quotation', presetPackage, presetService });
  }, []);

  const meta = getRouteMeta(currentPath);

  const tool = tools.find((x) => x.path === currentPath);
  const renderPage = () => {
    if (tool) return <Workspace tool={tool} go={navigate} />;
    const routePath = meta.blogSlug ? '/blog' : meta.route.path;

    if (routePath === '/') {
      return (
        <HomePage
          onNavigate={navigate}
          onBookDate={openBookingModal}
          onGetQuote={openQuotationModal}
          onOpenLightbox={setLightboxIndex}
        />
      );
    }

    if (routePath === '/about') {
      return (
        <AboutPage
          mode="studio"
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={openBookingModal}
        />
      );
    }

    if (routePath === '/about-amar-nehare') {
      return (
        <AboutPage
          mode="founder"
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={openBookingModal}
        />
      );
    }

    if (routePath === '/portfolio') {
      return (
        <PortfolioPage
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onOpenLightbox={setLightboxIndex}
          onGetQuote={openQuotationModal}
        />
      );
    }

    if (routePath === '/client-gallery') {
      return (
        <ClientGalleryPage
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={openBookingModal}
          onOpenLightbox={setLightboxIndex}
        />
      );
    }

    if (routePath === '/photography-academy') {
      return <AcademyPage breadcrumbs={meta.breadcrumbs} onNavigate={navigate} />;
    }

    if (routePath === '/client-reviews') {
      return (
        <ReviewsPage
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={() => openBookingModal()}
        />
      );
    }

    if (routePath === '/blog') {
      return (
        <BlogPage
          slug={meta.blogSlug}
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={() => openBookingModal()}
        />
      );
    }

    if (routePath === '/faq') {
      return (
        <FaqPage
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onGetQuote={() => openQuotationModal()}
        />
      );
    }

    if (routePath === '/contact') {
      return (
        <ContactPage
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={openBookingModal}
        />
      );
    }

    if (routePath === '/event-details') {
      return <EventDetailsPage breadcrumbs={meta.breadcrumbs} onNavigate={navigate} />;
    }

    const serviceContent = SERVICE_PAGES[routePath];
    if (serviceContent) {
      return (
        <ServicePageTemplate
          content={serviceContent}
          breadcrumbs={meta.breadcrumbs}
          onNavigate={navigate}
          onBookDate={openBookingModal}
          onGetQuote={openQuotationModal}
          onOpenLightbox={setLightboxIndex}
        />
      );
    }

    return (
      <HomePage
        onNavigate={navigate}
        onBookDate={openBookingModal}
        onGetQuote={openQuotationModal}
        onOpenLightbox={setLightboxIndex}
      />
    );
  };

  return (
    <div className="borderless-shell min-h-screen w-full flex flex-col bg-[#0B0907] text-[#F5F0E6]">
      <SeoHead path={currentPath} />

      <Header currentPath={currentPath} onNavigate={navigate} onBookDate={() => openBookingModal()} />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPath}
            className="page-transition-wrapper"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={
              prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <Suspense fallback={<div className="min-h-screen p-10">Opening…</div>}>
              {renderPage()}
              {currentPath !== '/' && !SERVICE_PAGES[currentPath] && (
                <ToolLinks go={navigate} path={currentPath} />
              )}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {!tool && meta.route.path !== '/about-amar-nehare' && (
        <LeadBar
          contextLabel={meta.route.path === '/' ? undefined : meta.route.label}
          onBookDate={openBookingModal}
          onGetQuote={openQuotationModal}
        />
      )}

      <Footer
        onNavigate={navigate}
        onGetQuote={() => openQuotationModal()}
        onBookDate={() => openBookingModal()}
      />

      <EnquiryModal
        onExplore={(target) => {
          if (target === '/customize' && enquiryState.presetPackage)
            sessionStorage.setItem('asn.preset', enquiryState.presetPackage);
          setEnquiryState((prev) => ({ ...prev, open: false }));
          navigate(target);
        }}
        open={enquiryState.open}
        mode={enquiryState.mode}
        presetPackage={enquiryState.presetPackage}
        presetService={enquiryState.presetService}
        onClose={() => setEnquiryState((prev) => ({ ...prev, open: false }))}
      />

      <Lightbox
        items={PORTFOLIO_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onEnquire={(svc) => openBookingModal(svc)}
      />

      {!tool && <FloatingQuickActions onBookDate={() => openBookingModal()} />}
    </div>
  );
}
