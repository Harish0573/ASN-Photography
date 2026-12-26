export type RouteCategory = 'Studio' | 'Wedding Services' | 'Specialty & Post-Production' | 'Explore';

export interface RouteDefinition {
  path: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  category: RouteCategory;
  priority: string;
  isCore22: boolean;
}

export const SITE_ROUTES: RouteDefinition[] = [
  {
    path: '/',
    label: 'Home',
    metaTitle: 'ASN Photography Memories – Best Wedding Photographer Nagpur',
    metaDescription:
      'ASN Photography Memories by Amar Nehare offers luxury wedding photography, candid shoots, pre-wedding films, and academy training in Ganeshpeth, Nagpur.',
    keywords:
      'Best Wedding Photographer in Nagpur, Wedding Photographer in Nagpur, Candid Wedding Photographer in Nagpur',
    category: 'Studio',
    priority: '1.0',
    isCore22: true,
  },
  {
    path: '/about',
    label: 'About ASN Photography',
    metaTitle: 'About ASN Photography Memories | Luxury Studio in Nagpur',
    metaDescription:
      'Learn about ASN Photography Memories in Ganeshpeth, Nagpur—our cinematic storytelling craft, wedding team, equipment, and commitment to every family.',
    keywords: 'ASN Photography Memories, Wedding Photography Studio Nagpur, Ganeshpeth Photographer',
    category: 'Studio',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/about-amar-nehare',
    label: 'About Founder - Amar Nehare',
    metaTitle: 'Amar Nehare – Founder & Wedding Photographer in Nagpur',
    metaDescription:
      'Meet Amar Nehare, founder of ASN Photography Memories and mentor at ASN Academy, capturing timeless Indian weddings and cinematic films in Nagpur.',
    keywords: 'Amar Nehare Photographer Nagpur, ASN Photography Founder, Wedding Mentor Nagpur',
    category: 'Studio',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/wedding-photography',
    label: 'Wedding Photography',
    metaTitle: 'Wedding Photography in Nagpur | ASN Photography Memories',
    metaDescription:
      'Book luxury and candid wedding photography in Nagpur with Amar Nehare. Custom Bronze, Silver & Premium coverage for rituals, portraits, and albums.',
    keywords:
      'Wedding Photographer in Nagpur, Best Wedding Photographer in Nagpur, Luxury Wedding Photography Nagpur',
    category: 'Wedding Services',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/candid-photography',
    label: 'Candid Photography',
    metaTitle: 'Candid Wedding Photographer in Nagpur | ASN Memories',
    metaDescription:
      'Natural, unscripted candid wedding photography in Nagpur capturing genuine tears, smiles, and bridal artistry with warm editorial colour grading.',
    keywords:
      'Candid Wedding Photographer in Nagpur, Candid Photography Nagpur, Bridal Portraits Nagpur',
    category: 'Wedding Services',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/pre-wedding-photography',
    label: 'Pre-Wedding Photography',
    metaTitle: 'Pre Wedding Photographer in Nagpur | Outdoor Couple Shoots',
    metaDescription:
      'Cinematic pre-wedding photoshoot and outdoor couple stories around Nagpur, Amravati Road, and Pench. Request your custom quotation today.',
    keywords: 'Pre Wedding Photographer in Nagpur, Outdoor Pre-Wedding Nagpur, Couple Photoshoot Nagpur',
    category: 'Wedding Services',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/cinematic-wedding-films',
    label: 'Cinematic Wedding Films',
    metaTitle: 'Cinematic Wedding Photographer & Films Nagpur | ASN',
    metaDescription:
      '4K cinematic wedding films, highlight videos, and emotional teasers crafted with crisp audio and cinema colour grading in Nagpur.',
    keywords:
      'Cinematic Wedding Photographer Nagpur, Wedding Videographer in Nagpur, Wedding Films Nagpur',
    category: 'Wedding Services',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/traditional-photography-videography',
    label: 'Traditional Photography & Videography',
    metaTitle: 'Traditional Wedding Photography & Video Nagpur | ASN',
    metaDescription:
      'Complete traditional wedding photography and videography covering rituals, family stage portraits, and milestone celebrations across Nagpur.',
    keywords:
      'Traditional Wedding Photographer Nagpur, Wedding Videographer in Nagpur, Family Portraits Nagpur',
    category: 'Wedding Services',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/destination-weddings',
    label: 'Destination Weddings',
    metaTitle: 'Destination Wedding Photographer Nagpur & India | ASN',
    metaDescription:
      'Travel-ready destination wedding photographers and filmmakers from Nagpur covering Udaipur, Jaipur, Goa, Pench, and Tadoba celebrations.',
    keywords: 'Destination Wedding Photographer Nagpur, Luxury Destination Weddings India',
    category: 'Wedding Services',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/haldi-mehendi-photography',
    label: 'Haldi & Mehendi Photography',
    metaTitle: 'Haldi & Mehendi Photography in Nagpur | ASN Memories',
    metaDescription:
      'Vibrant Haldi and Mehendi photography in Nagpur capturing marigold showers, turmeric joy, and intricate bridal henna artistry.',
    keywords: 'Haldi Photography Nagpur, Mehendi Photographer Nagpur, Pre-Wedding Rituals Photography',
    category: 'Wedding Services',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/engagement-photography',
    label: 'Engagement Photography',
    metaTitle: 'Engagement Photographer in Nagpur | Ring Ceremony Shoots',
    metaDescription:
      'Elegant engagement and ring ceremony photography in Nagpur with couple portraits, macro ring shots, and crisp family frames.',
    keywords: 'Engagement Photographer in Nagpur, Ring Ceremony Photography Nagpur',
    category: 'Wedding Services',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/reception-photography',
    label: 'Reception Photography',
    metaTitle: 'Reception & Sangeet Photography in Nagpur | ASN',
    metaDescription:
      'Balanced evening lighting for wedding receptions and sangeet nights in Nagpur. Request a custom Bronze, Silver, or Premium quotation.',
    keywords: 'Reception Photography Nagpur, Sangeet Photographer Nagpur, Evening Wedding Shoots',
    category: 'Wedding Services',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/wedding-albums',
    label: 'Wedding Albums',
    metaTitle: 'Wedding Albums & Premium Photobooks Nagpur | ASN',
    metaDescription:
      'Minimalist wedding album design and handcrafted lay-flat photobooks crafted in Ganeshpeth, Nagpur with digital proofing before print.',
    keywords: 'Wedding Album Design Nagpur, Premium Photobook Albums, Wedding Prints Nagpur',
    category: 'Specialty & Post-Production',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/drone-photography',
    label: 'Drone Photography',
    metaTitle: 'Drone Wedding Photography & Videography Nagpur | ASN',
    metaDescription:
      '4K aerial drone photography and videography for baraat entries, luxury venues, and scenic pre-wedding shoots across Nagpur and India.',
    keywords: 'Drone Photography Nagpur, Aerial Wedding Videography Nagpur',
    category: 'Specialty & Post-Production',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/wedding-reels',
    label: 'Wedding Reels',
    metaTitle: 'Wedding Reels Creation in Nagpur | Instagram Highlights',
    metaDescription:
      'Vertical 9:16 wedding reels crafted with beat-synced cuts and cinema colour grading for instant Instagram and WhatsApp sharing.',
    keywords: 'Wedding Reels Nagpur, Bridal Entry Reels, Same Day Wedding Reels',
    category: 'Specialty & Post-Production',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/photo-video-editing',
    label: 'Photo & Video Editing',
    metaTitle: 'Photo Editing, Video Editing & Colour Grading Nagpur',
    metaDescription:
      'Professional photo editing, wedding video editing, and cinematic colour grading services at our Ganeshpeth, Nagpur post-production suite.',
    keywords: 'Photo Editing Nagpur, Video Editing Nagpur, Cinematic Colour Grading',
    category: 'Specialty & Post-Production',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/photography-academy',
    label: 'Photography Academy',
    metaTitle: 'ASN Photography Academy Nagpur | 30 Days Training',
    metaDescription:
      'Learn camera handling, wedding photography, cinematography, Lightroom, Photoshop, Premiere Pro, colour grading & album design in Nagpur.',
    keywords: 'Photography Academy Nagpur, Photography Course Nagpur, Video Editing Classes Nagpur',
    category: 'Specialty & Post-Production',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/portfolio',
    label: 'Portfolio',
    metaTitle: 'Wedding Photography Portfolio Nagpur | ASN Memories',
    metaDescription:
      'Explore 10 curated galleries covering Wedding, Candid, Pre-Wedding, Haldi, Mehendi, Engagement, Reception, Films, Traditional & Destination.',
    keywords: 'Wedding Portfolio Nagpur, Candid Wedding Gallery, Pre-Wedding Photos Nagpur',
    category: 'Explore',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/client-reviews',
    label: 'Client Reviews',
    metaTitle: 'Client Reviews | Best Wedding Photographer in Nagpur',
    metaDescription:
      'Read verified stories and reviews from Nagpur couples and families who trusted ASN Photography Memories with their wedding celebrations.',
    keywords: 'ASN Photography Memories Reviews, Best Wedding Photographer Nagpur Reviews',
    category: 'Explore',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/contact',
    label: 'Contact Us',
    metaTitle: 'Contact ASN Photography Memories | Ganeshpeth, Nagpur',
    metaDescription:
      'Visit Rajat Sankul 2, Ganeshpeth, Nagpur or call +91 9049663755 to check wedding date availability and request a custom photography quotation.',
    keywords: 'Contact ASN Photography Memories, Wedding Photographer Ganeshpeth Nagpur',
    category: 'Explore',
    priority: '0.9',
    isCore22: true,
  },
  {
    path: '/blog',
    label: 'Blog',
    metaTitle: 'Wedding Photography Blog & Guides Nagpur | ASN',
    metaDescription:
      'Expert wedding planning tips, candid vs traditional guides, pre-wedding locations around Nagpur, checklists, and budgeting advice.',
    keywords: 'Wedding Photography Blog Nagpur, Pre-Wedding Locations Nagpur, Wedding Checklist',
    category: 'Explore',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/faq',
    label: 'FAQ',
    metaTitle: 'Wedding Photography FAQ Nagpur | ASN Photography',
    metaDescription:
      'Answers to common questions about booking timelines, Bronze/Silver/Premium custom quotes, drone coverage, delivery schedules, and academy.',
    keywords: 'Wedding Photographer FAQ Nagpur, Booking Questions ASN Photography',
    category: 'Explore',
    priority: '0.8',
    isCore22: true,
  },
  {
    path: '/client-gallery',
    label: 'Client Gallery',
    metaTitle: 'Client Wedding Gallery & Editorial Stories | ASN Photography',
    metaDescription:
      'Browse curated multi-frame wedding stories, intimate bridal filmstrips, heirloom album spreads, and destination portraits by ASN Photography Memories.',
    keywords: 'Client Gallery Nagpur, Editorial Wedding Photos Nagpur, Bridal Portraits ASN',
    category: 'Explore',
    priority: '0.85',
    isCore22: false,
  },
  {
    path: '/event-details',
    label: 'Wedding Event Details Form',
    metaTitle: 'Client Wedding Event Details Schedule | ASN Photography',
    metaDescription:
      'Submit your bride and groom details and complete ceremony schedule with timings and venues for your ASN Photography Memories crew.',
    keywords: 'Wedding Event Details Form, ASN Client Schedule',
    category: 'Explore',
    priority: '0.6',
    isCore22: false,
  },
];

export const CORE_22_ROUTES = SITE_ROUTES.filter((r) => r.isCore22);
