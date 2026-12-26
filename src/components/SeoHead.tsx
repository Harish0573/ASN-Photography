import { useEffect } from 'react';
import { BUSINESS, FAQ_ITEMS } from '../data/business';
import { getRouteMeta } from '../utils/seo';
import { SERVICE_PAGES } from '../data/services';

interface SeoHeadProps {
  path: string;
}

export function SeoHead({ path }: SeoHeadProps) {
  useEffect(() => {
    const meta = getRouteMeta(path);
    document.title = meta.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta(
      'meta[property="og:url"]',
      'property',
      'og:url',
      `${BUSINESS.website}${meta.route.path === '/' ? '/' : path}`,
    );
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${BUSINESS.website}${path === '/' ? '/' : path}`;

    const existing = document.getElementById('asn-dynamic-schema');
    if (existing) existing.remove();

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.label,
          item: `${BUSINESS.website}${crumb.path}`,
        })),
      },
    ];

    const servicePage = SERVICE_PAGES[meta.route.path];
    if (servicePage) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `${servicePage.title} – ${BUSINESS.name}`,
        description: servicePage.lead,
        provider: {
          '@type': 'LocalBusiness',
          name: BUSINESS.name,
          telephone: BUSINESS.phoneDisplay,
          address: BUSINESS.address,
        },
        areaServed: 'Nagpur, Maharashtra, India',
      });
    }

    if (meta.route.path === '/faq' || meta.route.path === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'asn-dynamic-schema';
    script.textContent = JSON.stringify(schemas);
    document.head.appendChild(script);
  }, [path]);

  return null;
}
