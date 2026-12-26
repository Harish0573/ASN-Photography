import { BUSINESS } from '../data/business';
import { BLOG_POSTS } from '../data/blog';
import { SITE_ROUTES, type RouteDefinition } from '../data/routes';

export interface EnquiryPayload {
  customerName: string;
  mobileNumber: string;
  weddingDate: string;
  weddingLocation: string;
  requiredServices: string[];
  eventDetails: string;
  budgetRange: string;
  selectedPackage?: string;
}

export interface AcademyEnquiryPayload {
  studentName: string;
  mobileNumber: string;
  courseName: string;
  preferredBatch: string;
  experience: string;
  message: string;
}

export interface EventScheduleItem {
  id: string;
  eventName: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  notes: string;
}

export interface EventSchedulePayload {
  brideName: string;
  brideMobile: string;
  brideEmail: string;
  groomName: string;
  groomMobile: string;
  groomEmail: string;
  familyContact: string;
  weddingDate: string;
  mainVenue: string;
  mainAddress: string;
  additionalInstructions: string;
  events: EventScheduleItem[];
}

export function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function getRouteMeta(rawPath: string): {
  route: RouteDefinition;
  blogSlug?: string;
  title: string;
  description: string;
  keywords: string;
  breadcrumbs: { label: string; path: string }[];
} {
  const path = normalizePath(rawPath);

  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    const blogRoute = SITE_ROUTES.find((r) => r.path === '/blog')!;
    if (post) {
      return {
        route: blogRoute,
        blogSlug: post.slug,
        title: post.metaTitle,
        description: post.metaDescription,
        keywords: `${post.category}, Nagpur Wedding Photography, ${post.title}`,
        breadcrumbs: [
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/blog' },
          { label: post.title, path: `/blog/${post.slug}` },
        ],
      };
    }
  }

  const matched = SITE_ROUTES.find((r) => r.path === path) || SITE_ROUTES[0];
  const breadcrumbs =
    matched.path === '/'
      ? [{ label: 'Home', path: '/' }]
      : [
          { label: 'Home', path: '/' },
          { label: matched.label, path: matched.path },
        ];

  return {
    route: matched,
    title: matched.metaTitle,
    description: matched.metaDescription,
    keywords: matched.keywords,
    breadcrumbs,
  };
}

export function buildWhatsAppUrl(message?: string): string {
  const base = BUSINESS.whatsappUrl;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function formatEnquiryMessage(payload: EnquiryPayload): string {
  const lines = [
    `Hello ${BUSINESS.name},`,
    payload.selectedPackage
      ? `I would like a Custom Quotation for the *${payload.selectedPackage}* package.`
      : 'I would like to enquire about booking your photography team.',
    `Name: ${payload.customerName}`,
    `Mobile: ${payload.mobileNumber}`,
    `Wedding Date: ${payload.weddingDate || 'To be decided'}`,
    `Location: ${payload.weddingLocation || 'Nagpur'}`,
    `Required Services: ${payload.requiredServices.length ? payload.requiredServices.join(', ') : 'General Wedding Coverage'}`,
    `Budget Preference: ${payload.budgetRange}`,
  ];
  if (payload.eventDetails.trim()) {
    lines.push(`Event Details: ${payload.eventDetails.trim()}`);
  }
  return lines.join('\n');
}

export function formatAcademyMessage(payload: AcademyEnquiryPayload): string {
  return [
    `Hello ${BUSINESS.name} Academy,`,
    `I would like admission details for: *${payload.courseName}*`,
    `Student Name: ${payload.studentName}`,
    `Mobile: ${payload.mobileNumber}`,
    `Preferred Batch: ${payload.preferredBatch}`,
    `Experience Level: ${payload.experience}`,
    payload.message.trim() ? `Notes: ${payload.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatEventScheduleMessage(payload: EventSchedulePayload, referenceId?: string): string {
  const lines = [
    `Hello ${BUSINESS.name},`,
    `Wedding Event Details Schedule${referenceId ? ` (${referenceId})` : ''}`,
    `Bride: ${payload.brideName}${payload.brideMobile ? ` (${payload.brideMobile})` : ''}${payload.brideEmail ? ` · ${payload.brideEmail}` : ''}`,
    `Groom: ${payload.groomName}${payload.groomMobile ? ` (${payload.groomMobile})` : ''}${payload.groomEmail ? ` · ${payload.groomEmail}` : ''}`,
    payload.familyContact.trim() ? `Family Contact: ${payload.familyContact.trim()}` : '',
    `Main Wedding Date: ${payload.weddingDate}`,
    payload.mainVenue.trim() ? `Main Venue: ${payload.mainVenue.trim()}` : '',
    payload.mainAddress.trim() ? `Venue Address: ${payload.mainAddress.trim()}` : '',
    payload.additionalInstructions.trim()
      ? `Instructions: ${payload.additionalInstructions.trim()}`
      : '',
    `Functions (${payload.events.length}):`,
    ...payload.events.map((ev, i) => {
      const parts = [
        `${i + 1}. ${ev.eventName || 'Ceremony'}`,
        ev.eventDate,
        ev.startTime || ev.endTime ? `${ev.startTime || ''}-${ev.endTime || ''}` : '',
        ev.venue ? `@ ${ev.venue}` : '',
        ev.notes ? `(${ev.notes})` : '',
      ].filter(Boolean);
      return parts.join(' · ');
    }),
  ];
  return lines.filter(Boolean).join('\n');
}

export function openWhatsAppDirect(message: string): string {
  const url = buildWhatsAppUrl(message);
  if (typeof document !== 'undefined') {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  return url;
}

export function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith('91')) return /^91[6-9]\d{9}$/.test(digits);
  return false;
}

export function validateEnquiryForm(payload: EnquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!payload.customerName.trim() || payload.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }
  if (!isValidIndianPhone(payload.mobileNumber)) {
    errors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!payload.weddingDate.trim()) {
    errors.weddingDate = 'Please select your wedding or event date.';
  }
  if (!payload.weddingLocation.trim()) {
    errors.weddingLocation = 'Please enter your wedding venue or city.';
  }
  return errors;
}

export function validateAcademyForm(payload: AcademyEnquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!payload.studentName.trim() || payload.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student name.';
  }
  if (!isValidIndianPhone(payload.mobileNumber)) {
    errors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!payload.courseName.trim()) {
    errors.courseName = 'Please select a course.';
  }
  return errors;
}

export function validateEventSchedule(payload: EventSchedulePayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!payload.brideName.trim()) errors.brideName = 'Bride name is required.';
  if (!payload.groomName.trim()) errors.groomName = 'Groom name is required.';
  if (!isValidIndianPhone(payload.brideMobile) && !isValidIndianPhone(payload.groomMobile)) {
    errors.contact = 'Provide at least one valid 10-digit mobile number for Bride or Groom.';
  }
  if (!payload.weddingDate.trim()) errors.weddingDate = 'Main wedding date is required.';
  if (payload.events.length === 0 || !payload.events.some((e) => e.eventName.trim())) {
    errors.events = 'Please add at least one wedding function.';
  }
  return errors;
}

export function generateSitemapXml(): string {
  const base = BUSINESS.website.replace(/\/+$/, '');
  const urls = SITE_ROUTES.map(
    (route) => `  <url><loc>${base}${route.path}</loc><priority>${route.priority}</priority></url>`,
  );
  const blogUrls = BLOG_POSTS.map(
    (post) => `  <url><loc>${base}/blog/${post.slug}</loc><priority>0.7</priority></url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[
    ...urls,
    ...blogUrls,
  ].join('\n')}\n</urlset>`;
}
