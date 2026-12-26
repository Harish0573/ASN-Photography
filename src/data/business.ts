export const BUSINESS = {
  name: 'ASN Photography Memories',
  shortName: 'ASN Photography',
  founder: 'Amar Nehare',
  tagline: 'Capturing Your Precious Moments.',
  address: 'Rajat Sankul 2, Ganeshpeth, Nagpur, Maharashtra, India',
  streetAddress: 'Rajat Sankul 2, Ganeshpeth',
  city: 'Nagpur',
  state: 'Maharashtra',
  country: 'India',
  phoneDisplay: '+91 9049663755',
  phoneHref: 'tel:+919049663755',
  whatsappNumber: '919049663755',
  whatsappUrl: 'https://wa.me/919049663755',
  website: 'https://www.asnphotographymemorise.com',
  instagramHandle: '@asn_photography_memorise',
  instagramUrl: 'https://www.instagram.com/asn_photography_memorise/',
  facebookUrl: 'https://www.facebook.com/search/top?q=ASN%20Photography%20Memories%20Nagpur',
  xUrl: 'https://x.com/search?q=ASN%20Photography%20Memories%20Nagpur',
  linkedinUrl:
    'https://www.linkedin.com/search/results/all/?keywords=ASN%20Photography%20Memories%20Nagpur',
  youtubeUrl: 'https://www.youtube.com/results?search_query=ASN+Photography+Memories+Nagpur',
  googleBusinessUrl:
    'https://www.google.com/maps/search/?api=1&query=Rajat+Sankul+2+Ganeshpeth+Nagpur+Maharashtra+India',
  hours: 'Mon – Sun · 10:00 AM – 8:30 PM',
} as const;

export const LOCAL_AREAS = [
  'Ganeshpeth',
  'Sadar',
  'Dharampeth',
  'Mahal',
  'Sitabuldi',
  'Civil Lines',
  'Manish Nagar',
  'Wardhaman Nagar',
  'Narendra Nagar',
  'Pratap Nagar',
  'Khamla',
  'Hingna',
  'Besa',
  'Manewada',
  'Kamptee',
  'Wadi',
  'Amravati Road',
] as const;

export interface WeddingPackage {
  id: 'bronze' | 'silver' | 'premium';
  name: 'Bronze' | 'Silver' | 'Premium';
  subtitle: string;
  featured?: boolean;
  idealFor: string;
  highlights: string[];
}

export const WEDDING_PACKAGES: WeddingPackage[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    subtitle: 'Intimate weddings & single-day events',
    idealFor: 'Engagements and close family celebrations.',
    highlights: [
      'Candid & traditional coverage',
      'Edited HD gallery',
      'Full ceremony film',
      'Private online gallery',
      'Planning consultation',
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    subtitle: 'Full multi-day wedding celebrations',
    featured: true,
    idealFor: 'Haldi, Mehendi, Wedding & Reception.',
    highlights: [
      'Photo & cinema team',
      'Highlight film & teaser',
      'Vertical wedding reels',
      'Drone aerial coverage',
      'Handcrafted printed album',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Grand & destination productions',
    idealFor: 'Nagpur or destination venues across India.',
    highlights: [
      'Directed by Amar Nehare',
      'Pre-wedding shoot included',
      '4K films & same-day reels',
      'Multi-camera & drone unit',
      'Heirloom album & frames',
    ],
  },
];

export interface ClientReview {
  id: string;
  couple: string;
  eventType: 'Wedding' | 'Pre-Wedding' | 'Engagement' | 'Destination' | 'Reception';
  location: string;
  quote: string;
  date: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    couple: 'Rutuja & Sanket Deshmukh',
    eventType: 'Wedding',
    location: 'Civil Lines, Nagpur',
    quote: 'Every quiet glance and emotional ritual was turned into a timeless film we treasure.',
    date: 'February 2026',
  },
  {
    id: 'rev-2',
    couple: 'Pooja & Harshvardhan Kulkarni',
    eventType: 'Pre-Wedding',
    location: 'Ambazari & Pench Forest',
    quote: 'Effortless direction at golden hour—every frame felt natural, warm, and cinematic.',
    date: 'January 2026',
  },
  {
    id: 'rev-3',
    couple: 'Sneha & Rohan Meshram',
    eventType: 'Destination',
    location: 'Udaipur & Nagpur Reception',
    quote: 'Seamless destination coverage and a handcrafted album worthy of a luxury magazine.',
    date: 'December 2025',
  },
  {
    id: 'rev-4',
    couple: 'Anjali & Nikhil Tiwari',
    eventType: 'Engagement',
    location: 'Wardhaman Nagar, Nagpur',
    quote: 'Discreet presence, crisp colour grading, and every candid moment delivered on time.',
    date: 'November 2025',
  },
  {
    id: 'rev-5',
    couple: 'Meera & Pranav Joshi',
    eventType: 'Reception',
    location: 'Manish Nagar, Nagpur',
    quote: 'Flattering evening lighting and royal portraits—unmatched artistry in Nagpur.',
    date: 'October 2025',
  },
  {
    id: 'rev-6',
    couple: 'Komal & Aditya Patle',
    eventType: 'Wedding',
    location: 'Pratap Nagar, Nagpur',
    quote: 'From vibrant Haldi frames to grand pheras, our story feels deeply authentic.',
    date: 'August 2025',
  },
];

export interface YoutubeFilm {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  location: string;
  thumbnail: string;
  embedId: string;
}

export const YOUTUBE_FILMS: YoutubeFilm[] = [
  {
    id: 'film-1',
    title: 'Royal Nagpur Wedding Film — Highlight Cut',
    subtitle: 'Candid rituals, bridal entry & live varmala soundscape',
    duration: '04:18',
    location: 'Civil Lines, Nagpur',
    thumbnail: '/assets/images/pexels-photo-38961893-3840.webp',
    embedId: 'dQw4w9WgXcQ',
  },
  {
    id: 'film-2',
    title: 'Golden Hour Pre-Wedding Cinema Story',
    subtitle: 'Aerial drone sequences & slow-motion couple frames',
    duration: '03:05',
    location: 'Amravati Road & Pench',
    thumbnail: '/assets/images/photo-1519741497674-611481863552-3840.webp',
    embedId: 'ScMzIvxBSi4',
  },
  {
    id: 'film-3',
    title: 'Haldi, Mehendi & Sangeet Energy Teaser',
    subtitle: 'Fast-paced teaser crafted for instant family sharing',
    duration: '01:42',
    location: 'Dharampeth, Nagpur',
    thumbnail: '/assets/images/photo-1583939003579-730e3918a45a-3840.webp',
    embedId: 'aqz-KE-bpKQ',
  },
];

export interface FaqItem {
  id: string;
  category: 'Booking' | 'Services' | 'Delivery' | 'Destination' | 'Academy';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Booking',
    question: 'How early should we book our wedding date?',
    answer: 'Peak dates fill fast—we recommend reserving 4 to 8 months in advance.',
  },
  {
    id: 'faq-2',
    category: 'Booking',
    question: 'Why are package prices custom?',
    answer:
      'Every celebration varies in days, venues, and crew. Quotes are tailored transparently to your schedule.',
  },
  {
    id: 'faq-3',
    category: 'Services',
    question: 'Candid vs. traditional photography?',
    answer:
      'Candid captures unscripted emotion; traditional preserves every ritual and family portrait. Most couples pair both.',
  },
  {
    id: 'faq-4',
    category: 'Services',
    question: 'Do you provide drone coverage and wedding reels?',
    answer:
      'Yes—licensed 4K aerial coverage and vertical Instagram reels, with same-day edits on Premium bookings.',
  },
  {
    id: 'faq-5',
    category: 'Delivery',
    question: 'When do we receive our photos and films?',
    answer: 'Teasers arrive in 5–10 days. Full galleries and 4K films deliver in 4–6 weeks.',
  },
];

export const INSTAGRAM_FEED = [
  {
    id: 'ig-1',
    image: '/assets/images/pexels-photo-10565875-3840.webp',
    alt: 'Bridal portrait in warm golden light by ASN Photography Memories Nagpur',
    caption: 'Quiet bridal moments before the varmala · Nagpur',
  },
  {
    id: 'ig-2',
    image: '/assets/images/pexels-photo-36248926-3840.webp',
    alt: 'Luxury wedding couple story captured by ASN Photography Memories',
    caption: 'Golden hour shadows & heirloom weaves · Civil Lines',
  },
  {
    id: 'ig-3',
    image: '/assets/images/photo-1610030469983-98e550d6193c-3840.webp',
    alt: 'Traditional Indian bridal attire captured in editorial style',
    caption: 'Crimson silk & royal gold detailing · Dharampeth',
  },
  {
    id: 'ig-4',
    image: '/assets/images/photo-1597157639073-69284dc0fdaf-3840.webp',
    alt: 'Intimate Indian wedding ceremony ritual moment',
    caption: 'Promises written in marigold & firelight',
  },
  {
    id: 'ig-5',
    image: '/assets/images/photo-1587271407850-8d438ca9fdf2-3840.webp',
    alt: 'Vibrant wedding mandap and floral stage styling in Nagpur',
    caption: 'Evening reception grandeur · Wardhaman Nagar',
  },
  {
    id: 'ig-6',
    image: '/assets/images/photo-1617627143750-d86bc21e42bb-3840.webp',
    alt: 'Graceful bride portrait in festive jewellery',
    caption: 'Classic elegance · Ganeshpeth Studio Archive',
  },
] as const;

export const BUDGET_RANGES = [
  'Not decided yet (Recommend scope)',
  'Intimate / Bronze Scope',
  'Signature Multi-Day / Silver Scope',
  'Luxury / Destination / Premium Scope',
  'Custom Requirement',
] as const;
