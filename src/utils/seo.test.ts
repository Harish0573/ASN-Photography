import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  formatEnquiryMessage,
  generateSitemapXml,
  getRouteMeta,
  isValidIndianPhone,
  normalizePath,
  validateAcademyForm,
  validateEnquiryForm,
  validateEventSchedule,
} from './seo';
import { CORE_22_ROUTES } from '../data/routes';
import { ALL_26_SERVICES } from '../data/services';
import { LOCAL_AREAS, WEDDING_PACKAGES } from '../data/business';
import { ACADEMY_COURSES } from '../data/academy';
import { BLOG_POSTS } from '../data/blog';
import { GALLERY_CATEGORIES } from '../data/portfolio';

test('site satisfies exact required inventory counts', () => {
  assert.equal(CORE_22_ROUTES.length, 22);
  assert.equal(ALL_26_SERVICES.length, 26);
  assert.equal(LOCAL_AREAS.length, 17);
  assert.equal(ACADEMY_COURSES.length, 11);
  assert.equal(BLOG_POSTS.length, 6);
  assert.equal(GALLERY_CATEGORIES.length, 10);
});

test('packages show strictly Bronze, Silver, and Premium with no fixed prices', () => {
  assert.deepEqual(
    WEDDING_PACKAGES.map((p) => p.name),
    ['Bronze', 'Silver', 'Premium'],
  );
  const serialized = JSON.stringify(WEDDING_PACKAGES);
  assert.equal(/[₹$€]\s?\d/.test(serialized), false, 'Packages must never contain fixed prices');
});

test('normalizePath handles trailing slashes and queries', () => {
  assert.equal(normalizePath('/wedding-photography/'), '/wedding-photography');
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath(''), '/');
  assert.equal(normalizePath('/blog?page=1#top'), '/blog');
});

test('getRouteMeta returns SEO titles, descriptions, and breadcrumbs for pages and blog posts', () => {
  const home = getRouteMeta('/');
  assert.equal(home.route.path, '/');
  assert.equal(home.breadcrumbs.length, 1);

  const blogSlug = BLOG_POSTS[0].slug;
  const article = getRouteMeta(`/blog/${blogSlug}`);
  assert.equal(article.blogSlug, blogSlug);
  assert.equal(article.breadcrumbs.length, 3);
  assert.ok(article.title.includes('Nagpur'));
});

test('phone validation accepts 10-digit and +91 Indian numbers', () => {
  assert.equal(isValidIndianPhone('9049663755'), true);
  assert.equal(isValidIndianPhone('+91 9049663755'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5049663755'), false);
});

test('WhatsApp URL encodes custom enquiry details safely', () => {
  const msg = formatEnquiryMessage({
    customerName: 'Aarav Joshi',
    mobileNumber: '9049663755',
    weddingDate: '2027-01-20',
    weddingLocation: 'Civil Lines, Nagpur',
    requiredServices: ['Wedding Photography', 'Cinematic Wedding Films'],
    eventDetails: 'Two day wedding with Haldi and Reception',
    budgetRange: 'Signature Multi-Day / Silver Scope',
    selectedPackage: 'Silver',
  });
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/919049663755?text='));
  assert.ok(url.includes(encodeURIComponent('Silver')));
  assert.ok(url.includes(encodeURIComponent('Aarav Joshi')));
});

test('validateEnquiryForm catches missing required fields and accepts valid data', () => {
  const bad = validateEnquiryForm({
    customerName: '',
    mobileNumber: '123',
    weddingDate: '',
    weddingLocation: '',
    requiredServices: [],
    eventDetails: '',
    budgetRange: 'Not decided',
  });
  assert.ok(bad.customerName);
  assert.ok(bad.mobileNumber);
  assert.ok(bad.weddingDate);
  assert.ok(bad.weddingLocation);

  const ok = validateEnquiryForm({
    customerName: 'Sneha Deshmukh',
    mobileNumber: '9876543210',
    weddingDate: '2027-02-14',
    weddingLocation: 'Dharampeth, Nagpur',
    requiredServices: ['Candid Wedding Photography'],
    eventDetails: '',
    budgetRange: 'Custom Requirement',
  });
  assert.equal(Object.keys(ok).length, 0);
});

test('validateAcademyForm and validateEventSchedule enforce required inputs', () => {
  const badAcademy = validateAcademyForm({
    studentName: '',
    mobileNumber: '99',
    courseName: '',
    preferredBatch: 'Morning',
    experience: 'Beginner',
    message: '',
  });
  assert.ok(badAcademy.studentName);
  assert.ok(badAcademy.mobileNumber);
  assert.ok(badAcademy.courseName);

  const badSchedule = validateEventSchedule({
    brideName: '',
    brideMobile: '',
    brideEmail: '',
    groomName: '',
    groomMobile: '',
    groomEmail: '',
    familyContact: '',
    weddingDate: '',
    mainVenue: '',
    mainAddress: '',
    additionalInstructions: '',
    events: [],
  });
  assert.ok(badSchedule.brideName);
  assert.ok(badSchedule.groomName);
  assert.ok(badSchedule.contact);
  assert.ok(badSchedule.events);
});

test('generateSitemapXml includes all core pages and blog articles', () => {
  const xml = generateSitemapXml();
  assert.ok(xml.includes('https://www.asnphotographymemorise.com/wedding-photography'));
  assert.ok(xml.includes('https://www.asnphotographymemorise.com/photography-academy'));
  assert.ok(xml.includes(`/blog/${BLOG_POSTS[3].slug}`));
});
