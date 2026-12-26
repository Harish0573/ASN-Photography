import type { GalleryCategory } from './portfolio';

export interface ServiceCardItem {
  id: string;
  name: string;
  category:
    | 'Weddings'
    | 'Pre-Wedding & Couple'
    | 'Films & Reels'
    | 'Ceremonies & Events'
    | 'Albums & Post-Production'
    | 'Aerial';
  description: string;
  pagePath: string;
  image?: string;
  objectPosition?: string;
}

export const ALL_26_SERVICES: ServiceCardItem[] = [
  {
    id: 'svc-1',
    name: 'Wedding Photography',
    category: 'Weddings',
    description: 'Timeless heritage & modern wedding storytelling.',
    pagePath: '/wedding-photography',
    image: '/assets/aistudio/weddingphotography_414cb105.jpg',
    objectPosition: '50% 65%',
  },
  {
    id: 'svc-2',
    name: 'Candid Wedding Photography',
    category: 'Weddings',
    description: 'Unscripted laughter, quiet vows & genuine emotion.',
    pagePath: '/candid-photography',
    image: '/assets/aistudio/candidweddingphotograph_23fbdb07.jpg',
  },
  {
    id: 'svc-3',
    name: 'Traditional Wedding Photography',
    category: 'Weddings',
    description: 'Refined archival coverage of every ritual & portrait.',
    pagePath: '/traditional-photography-videography',
    image: '/assets/aistudio/traditionalwedding_upright.png',
  },
  {
    id: 'svc-4',
    name: 'Luxury Wedding Photography',
    category: 'Weddings',
    description: 'Editorial direction crafted for grand celebrations.',
    pagePath: '/wedding-photography',
    image: '/assets/aistudio/luxurywedd_9088af25.jpg',
  },
  {
    id: 'svc-5',
    name: 'Destination Wedding Photography',
    category: 'Weddings',
    description: 'Travel-ready crews across India’s finest venues.',
    pagePath: '/destination-weddings',
    image: '/assets/aistudio/destinitionwedd_ea42ebe2.jpg',
  },
  {
    id: 'svc-6',
    name: 'Couple Photography',
    category: 'Pre-Wedding & Couple',
    description: 'Effortless portraits framed in golden-hour light.',
    pagePath: '/pre-wedding-photography',
    image: '/assets/images/photo-1591604466107-ec97de577aff-3840.webp',
  },
  {
    id: 'svc-7',
    name: 'Bridal Photography',
    category: 'Pre-Wedding & Couple',
    description: 'Regal bridal portraits honouring grace & detail.',
    pagePath: '/candid-photography',
    image: '/assets/aistudio/Bridel_d31ddbb0.jpg',
  },
  {
    id: 'svc-8',
    name: 'Pre-Wedding Photoshoot',
    category: 'Pre-Wedding & Couple',
    description: 'Bespoke couple sessions styled for timeless stories.',
    pagePath: '/pre-wedding-photography',
    image: '/assets/aistudio/pre-wedding_23f73ec6.jpg',
    objectPosition: '50% 62%',
  },
  {
    id: 'svc-9',
    name: 'Cinematic Pre-Wedding Shoot',
    category: 'Pre-Wedding & Couple',
    description: 'Film-grade love stories with rich cinema colour.',
    pagePath: '/pre-wedding-photography',
    image: '/assets/images/photo-1606800052052-a08af7148866-3840.webp',
  },
  {
    id: 'svc-10',
    name: 'Outdoor Pre-Wedding',
    category: 'Pre-Wedding & Couple',
    description: 'Scenic sunrise & sunset stories in open landscapes.',
    pagePath: '/pre-wedding-photography',
    image: '/assets/aistudio/outdoor-prewedding_dcef068b.jpg',
  },
  {
    id: 'svc-11',
    name: 'Cinematic Wedding Films',
    category: 'Films & Reels',
    description: 'Narrative 4K films with crisp ritual soundscapes.',
    pagePath: '/cinematic-wedding-films',
    image: '/assets/images/photo-1511285560929-80b456fea0bc-3840.webp',
  },
  {
    id: 'svc-12',
    name: 'Wedding Highlight Videos',
    category: 'Films & Reels',
    description: 'Signature 3–5 minute cuts built to rewatch forever.',
    pagePath: '/cinematic-wedding-films',
    image: '/assets/images/photo-1522673607200-164d1b6ce486-3840.webp',
  },
  {
    id: 'svc-13',
    name: 'Wedding Teaser Videos',
    category: 'Films & Reels',
    description: 'Evocative 60–90 second teasers delivered early.',
    pagePath: '/cinematic-wedding-films',
    image: '/assets/aistudio/wed4_9516f83c.jpg',
  },
  {
    id: 'svc-14',
    name: 'Wedding Reels Creation',
    category: 'Films & Reels',
    description: 'Editorial vertical reels tailored for instant sharing.',
    pagePath: '/wedding-reels',
    image: '/assets/images/photo-1595407753234-0882f1e77954-3840.webp',
  },
  {
    id: 'svc-15',
    name: 'Engagement Photography',
    category: 'Ceremonies & Events',
    description: 'Elegant ring-exchange frames & family portraits.',
    pagePath: '/engagement-photography',
    image: '/assets/images/photo-1515934751635-c81c6bc9a2d8-3840.webp',
  },
  {
    id: 'svc-16',
    name: 'Haldi Photography',
    category: 'Ceremonies & Events',
    description: 'Sunlit marigold showers & joyful festive warmth.',
    pagePath: '/haldi-mehendi-photography',
    image: '/assets/images/photo-1597157639073-69284dc0fdaf-3840.webp',
  },
  {
    id: 'svc-17',
    name: 'Mehendi Photography',
    category: 'Ceremonies & Events',
    description: 'Intricate henna artistry & radiant candid joy.',
    pagePath: '/haldi-mehendi-photography',
    image: '/assets/images/photo-1617627143750-d86bc21e42bb-3840.webp',
  },
  {
    id: 'svc-18',
    name: 'Sangeet Photography',
    category: 'Ceremonies & Events',
    description: 'Crisp low-light coverage of stage & celebration.',
    pagePath: '/reception-photography',
    image: '/assets/images/photo-1529636798458-92182e662485-3840.webp',
  },
  {
    id: 'svc-19',
    name: 'Reception Photography',
    category: 'Ceremonies & Events',
    description: 'Balanced evening lighting & refined banquet portraits.',
    pagePath: '/reception-photography',
    image: '/assets/images/photo-1587271407850-8d438ca9fdf2-3840.webp',
  },
  {
    id: 'svc-20',
    name: 'Birthday Photography',
    category: 'Ceremonies & Events',
    description: 'Warm coverage for milestones & family gatherings.',
    pagePath: '/traditional-photography-videography',
    image: '/assets/images/photo-1519225421980-715cb0215aed-3840.webp',
  },
  {
    id: 'svc-21',
    name: 'Wedding Album Design',
    category: 'Albums & Post-Production',
    description: 'Minimalist editorial spreads with timeless flow.',
    pagePath: '/wedding-albums',
    image: '/assets/images/photo-1610030469983-98e550d6193c-3840.webp',
  },
  {
    id: 'svc-22',
    name: 'Premium Photobook Albums',
    category: 'Albums & Post-Production',
    description: 'Handcrafted lay-flat heirloom albums built to last.',
    pagePath: '/wedding-albums',
    image: '/assets/images/pexels-photo-38961893-3840.webp',
  },
  {
    id: 'svc-23',
    name: 'Photo Editing',
    category: 'Albums & Post-Production',
    description: 'Natural skin retouching & polished editorial tone.',
    pagePath: '/photo-video-editing',
    image: '/assets/images/photo-1542038784456-1ea8e935640e-3840.webp',
  },
  {
    id: 'svc-24',
    name: 'Video Editing',
    category: 'Albums & Post-Production',
    description: 'Precision multicam cuts & mastered 4K storytelling.',
    pagePath: '/photo-video-editing',
    image: '/assets/images/photo-1574717024653-61fd2cf4d44d-3840.webp',
  },
  {
    id: 'svc-25',
    name: 'Cinematic Colour Grading',
    category: 'Albums & Post-Production',
    description: 'Signature warm tones & faithful bridal colours.',
    pagePath: '/photo-video-editing',
    image: '/assets/images/photo-1519741497674-611481863552-3840.webp',
  },
  {
    id: 'svc-26',
    name: 'Drone Photography & Videography',
    category: 'Aerial',
    description: 'Sweeping aerial venues, entries & cinema vistas.',
    pagePath: '/drone-photography',
    image: '/assets/images/photo-1473968512647-3e447244af8f-3840.webp',
  },
];

export interface ServicePageContent {
  path: string;
  title: string;
  kicker: string;
  headline: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  storyHeading: string;
  storyParagraphs: string[];
  deliverables: string[];
  galleryCategories: GalleryCategory[];
  featuredServiceIds: string[];
  relatedPaths: { label: string; path: string }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  '/wedding-photography': {
    path: '/wedding-photography',
    title: 'Wedding Photography',
    kicker: 'Signature Service · Nagpur',
    headline: 'Timeless Wedding Photography',
    lead: 'Every ritual and promise, crafted in editorial light.',
    heroImage: '/assets/images/pexels-photo-38961893-3840.webp',
    heroAlt: 'Best wedding photographer in Nagpur capturing grand wedding ceremony moments',
    storyHeading: 'Heritage Meets Modern Artistry',
    storyParagraphs: [
      'Led by Amar Nehare, we blend quiet candid moments with refined traditional lighting—timeless, regal, and deeply personal.',
    ],
    deliverables: [
      'Founder-guided multi-day photography direction',
      'Balanced candid & traditional crew pairing',
      'High-resolution colour-graded digital gallery',
      'Handcrafted bridal & family portrait sessions',
      'Optional drone aerials & heirloom photobook albums',
    ],
    galleryCategories: ['Wedding', 'Candid', 'Traditional'],
    featuredServiceIds: ['svc-1', 'svc-2', 'svc-3', 'svc-4'],
    relatedPaths: [
      { label: 'Candid Photography', path: '/candid-photography' },
      { label: 'Cinematic Wedding Films', path: '/cinematic-wedding-films' },
      { label: 'Wedding Albums', path: '/wedding-albums' },
      { label: 'Destination Weddings', path: '/destination-weddings' },
    ],
    faqs: [
      {
        question: 'How many photographers cover a main Nagpur wedding day?',
        answer:
          'Crew size scales with your guest count and ceremony venues—typically combining candid, traditional, and cinema specialists inside Bronze, Silver, or Premium scopes.',
      },
      {
        question: 'Do you cover Maharashtrian, Marwari, Punjabi, and Sindhi weddings?',
        answer:
          'Yes. Our team has extensive experience anticipating key rituals across every cultural tradition celebrated in Nagpur and Vidarbha.',
      },
    ],
  },
  '/candid-photography': {
    path: '/candid-photography',
    title: 'Candid Photography',
    kicker: 'Documentary Storytelling',
    headline: 'Authentic Candid Moments',
    lead: 'Unposed laughter, quiet vows, and honest emotion.',
    heroImage: '/assets/images/pexels-photo-10565875-3840.webp',
    heroAlt: 'Candid wedding photographer in Nagpur capturing genuine bridal emotion',
    storyHeading: 'Quiet Lenses, Honest Emotion',
    storyParagraphs: [
      'Discreet storytelling with fast prime lenses and signature warm grading—every frame reads like a timeless film still.',
    ],
    deliverables: [
      'Dedicated unobtrusive candid storytelling team',
      'Bridal getting-ready & jewellery editorial portraits',
      'Natural-light couple moments between ceremonies',
      'Rich colour grading preserving authentic skin tones',
    ],
    galleryCategories: ['Candid', 'Wedding'],
    featuredServiceIds: ['svc-2', 'svc-7', 'svc-6', 'svc-23'],
    relatedPaths: [
      { label: 'Wedding Photography', path: '/wedding-photography' },
      { label: 'Haldi & Mehendi', path: '/haldi-mehendi-photography' },
      { label: 'Wedding Reels', path: '/wedding-reels' },
    ],
    faqs: [
      {
        question: 'Will you also guide us for couple portraits?',
        answer:
          'Yes. We keep posing calm and natural—simple prompts and movement create effortless editorial portraits even if you are camera-shy.',
      },
    ],
  },
  '/pre-wedding-photography': {
    path: '/pre-wedding-photography',
    title: 'Pre-Wedding Photography',
    kicker: 'Couple Stories & Outdoor Shoots',
    headline: 'Cinematic Pre-Wedding Stories',
    lead: 'Golden-hour portraits and films crafted around your chemistry.',
    heroImage: '/assets/images/photo-1519741497674-611481863552-3840.webp',
    heroAlt: 'Pre wedding photographer in Nagpur capturing romantic outdoor couple portrait',
    storyHeading: 'Effortless Direction, Iconic Locations',
    storyParagraphs: [
      'Curated locations, styling guidance, and relaxed posing—turning your session into timeless stills and a teaser film.',
    ],
    deliverables: [
      'Location scouting & outfit colour coordination guide',
      'Golden-hour outdoor still photography session',
      'Cinematic pre-wedding film & save-the-date teaser',
      'Optional drone establishing shots where permitted',
    ],
    galleryCategories: ['Pre-Wedding', 'Destination Weddings'],
    featuredServiceIds: ['svc-6', 'svc-8', 'svc-9', 'svc-10'],
    relatedPaths: [
      {
        label: 'Best Locations Blog',
        path: '/blog/best-pre-wedding-photoshoot-locations-around-nagpur',
      },
      { label: 'Drone Photography', path: '/drone-photography' },
      { label: 'Engagement Photography', path: '/engagement-photography' },
    ],
    faqs: [
      {
        question: 'How long does a pre-wedding shoot usually take?',
        answer:
          'Most Nagpur sessions run across a morning golden-hour block and an evening sunset slot, allowing 2 to 3 comfortable outfit changes.',
      },
    ],
  },
  '/cinematic-wedding-films': {
    path: '/cinematic-wedding-films',
    title: 'Cinematic Wedding Films',
    kicker: 'Motion & Sound Storytelling',
    headline: 'Cinematic 4K Wedding Films',
    lead: 'Crisp ritual audio, graceful motion, and theatrical colour.',
    heroImage: '/assets/images/photo-1511285560929-80b456fea0bc-3840.webp',
    heroAlt: 'Cinematic wedding photographer and videographer in Nagpur capturing dramatic film frame',
    storyHeading: 'Filmmaking Over Montage',
    storyParagraphs: [
      'Vows, laughter, and ceremony soundscapes—graded in-house into a heartfelt short feature film.',
    ],
    deliverables: [
      '60–90 second cinematic wedding teaser',
      '3 to 5 minute signature wedding highlight film',
      'Clean lapel & ambient audio recording for key rituals',
      '4K colour-graded master delivery',
    ],
    galleryCategories: ['Cinematic Films', 'Wedding', 'Pre-Wedding'],
    featuredServiceIds: ['svc-11', 'svc-12', 'svc-13', 'svc-25'],
    relatedPaths: [
      { label: 'Wedding Reels', path: '/wedding-reels' },
      { label: 'Drone Photography', path: '/drone-photography' },
      { label: 'Photo & Video Editing', path: '/photo-video-editing' },
    ],
    faqs: [
      {
        question: 'Do we receive a full ceremony video alongside the highlight film?',
        answer:
          'Yes, full traditional ritual coverage can be paired cleanly with cinematic teasers and highlights inside your custom quotation.',
      },
    ],
  },
  '/traditional-photography-videography': {
    path: '/traditional-photography-videography',
    title: 'Traditional Photography & Videography',
    kicker: 'Complete Archival Coverage',
    headline: 'Traditional Wedding Coverage',
    lead: 'Clean stage portraits and complete archival ceremony records.',
    heroImage: '/assets/images/photo-1532712938310-34cb3982ef74-3840.webp',
    heroAlt: 'Traditional wedding photography and videography covering Indian family celebration',
    storyHeading: 'Honouring Every Ritual',
    storyParagraphs: [
      'Balanced lighting and patient coordination so every guest and family blessing is preserved clearly.',
    ],
    deliverables: [
      'Full ritual-to-ritual still photo archive',
      'Crisp stage & extended family group portraits',
      'Full-length HD/4K traditional ceremony videography',
      'Coverage for birthdays, anniversaries & naming ceremonies',
    ],
    galleryCategories: ['Traditional', 'Wedding'],
    featuredServiceIds: ['svc-3', 'svc-20', 'svc-21', 'svc-22'],
    relatedPaths: [
      { label: 'Candid Photography', path: '/candid-photography' },
      { label: 'Wedding Albums', path: '/wedding-albums' },
      { label: 'Reception Photography', path: '/reception-photography' },
    ],
    faqs: [
      {
        question: 'Can we book traditional coverage for birthdays or family poojas?',
        answer:
          'Yes, we happily cover milestone birthdays, anniversaries, naming ceremonies, and intimate home rituals across Nagpur.',
      },
    ],
  },
  '/destination-weddings': {
    path: '/destination-weddings',
    title: 'Destination Weddings',
    kicker: 'Nagpur · Maharashtra · All India',
    headline: 'Destination Weddings Across India',
    lead: 'One cohesive crew for palace, beach, and forest celebrations.',
    heroImage: '/assets/images/photo-1583939003579-730e3918a45a-3840.webp',
    heroAlt: 'Destination wedding photographer Nagpur covering grand palace celebration',
    storyHeading: 'Craft That Travels Seamlessly',
    storyParagraphs: [
      'From Udaipur and Jaipur to Goa and Pench, our lighting, cinema, and aerial team travels ready for every venue.',
    ],
    deliverables: [
      'Advance venue lighting & sunrise/sunset timeline plan',
      'Full candid, traditional, cinema & drone travel team',
      'Daily curated highlight preview frames for guests',
      'Redundant on-site encrypted backup storage',
    ],
    galleryCategories: ['Destination Weddings', 'Wedding', 'Pre-Wedding'],
    featuredServiceIds: ['svc-5', 'svc-11', 'svc-26', 'svc-22'],
    relatedPaths: [
      { label: 'Wedding Photography', path: '/wedding-photography' },
      { label: 'Cinematic Wedding Films', path: '/cinematic-wedding-films' },
      { label: 'Portfolio', path: '/portfolio' },
    ],
    faqs: [
      {
        question: 'How are travel and stay arranged for destination bookings?',
        answer:
          'We outline simple, transparent travel and accommodation requirements clearly inside your custom quotation before confirmation.',
      },
    ],
  },
  '/haldi-mehendi-photography': {
    path: '/haldi-mehendi-photography',
    title: 'Haldi & Mehendi Photography',
    kicker: 'Pre-Wedding Rituals',
    headline: 'Vibrant Haldi & Mehendi',
    lead: 'Marigold showers, turmeric laughter, and intricate henna artistry.',
    heroImage: '/assets/images/photo-1597157639073-69284dc0fdaf-3840.webp',
    heroAlt: 'Haldi and Mehendi photography in Nagpur capturing bright marigold wedding celebration',
    storyHeading: 'Colour & Unfiltered Joy',
    storyParagraphs: [
      'Fast shutters and faithful festive colour preserving every petal shower, song, and radiant smile.',
    ],
    deliverables: [
      'Macro bridal henna & floral jewellery photography',
      'High-shutter action frames during turmeric & petal showers',
      'Vibrant colour-balanced digital delivery',
      'Optional upbeat Instagram reel from the ceremony',
    ],
    galleryCategories: ['Haldi', 'Mehendi', 'Candid'],
    featuredServiceIds: ['svc-16', 'svc-17', 'svc-14', 'svc-2'],
    relatedPaths: [
      { label: 'Wedding Reels', path: '/wedding-reels' },
      { label: 'Engagement Photography', path: '/engagement-photography' },
      { label: 'Wedding Photography', path: '/wedding-photography' },
    ],
    faqs: [
      {
        question: 'Do you cover morning Haldi and afternoon Mehendi on the same day?',
        answer:
          'Yes, our crew coordinates seamlessly across dual home or lawn venues in Nagpur with zero rush.',
      },
    ],
  },
  '/engagement-photography': {
    path: '/engagement-photography',
    title: 'Engagement Photography',
    kicker: 'Ring Ceremony Coverage',
    headline: 'Elegant Engagement Photography',
    lead: 'Sharp ring-exchange frames, couple portraits, and luminous warmth.',
    heroImage: '/assets/images/photo-1515934751635-c81c6bc9a2d8-3840.webp',
    heroAlt: 'Engagement photographer in Nagpur capturing ring exchange ceremony',
    storyHeading: 'Your First Chapter Framed',
    storyParagraphs: [
      'Macro ring details, warm stage greetings, and styled couple portraits captured across Nagpur’s finest venues.',
    ],
    deliverables: [
      'Macro ring exchange & platter detail photography',
      'Pre-event styled couple & solo portraits',
      'Complete family stage & candid guest moments',
      'Quick teaser photos ideal for wedding invitations',
    ],
    galleryCategories: ['Engagement', 'Candid', 'Reception'],
    featuredServiceIds: ['svc-15', 'svc-6', 'svc-13', 'svc-14'],
    relatedPaths: [
      { label: 'Pre-Wedding Photography', path: '/pre-wedding-photography' },
      { label: 'Wedding Photography', path: '/wedding-photography' },
      { label: 'Reception Photography', path: '/reception-photography' },
    ],
    faqs: [
      {
        question: 'How soon do we get a few engagement pictures to share?',
        answer:
          'We share a curated teaser set within 48 to 72 hours so you can announce your engagement immediately.',
      },
    ],
  },
  '/reception-photography': {
    path: '/reception-photography',
    title: 'Reception Photography',
    kicker: 'Evening Galas & Sangeet',
    headline: 'Luxury Reception & Sangeet',
    lead: 'Dramatic evening lighting, dance-floor energy, and polished portraits.',
    heroImage: '/assets/images/photo-1587271407850-8d438ca9fdf2-3840.webp',
    heroAlt: 'Reception and sangeet photography in Nagpur featuring luxury banquet lighting',
    storyHeading: 'Mastered Evening Light',
    storyParagraphs: [
      'Balanced off-camera lighting preserving glittering chandeliers, couture details, and flattering skin tones.',
    ],
    deliverables: [
      'Balanced off-camera lighting for flattering stage portraits',
      'Fast-shutter Sangeet choreography & DJ floor action',
      'Couple grand entry, toast & cake-cutting coverage',
      'Architectural decor & ambience frame set',
    ],
    galleryCategories: ['Reception', 'Cinematic Films'],
    featuredServiceIds: ['svc-19', 'svc-18', 'svc-14', 'svc-26'],
    relatedPaths: [
      { label: 'Cinematic Wedding Films', path: '/cinematic-wedding-films' },
      { label: 'Wedding Reels', path: '/wedding-reels' },
      { label: 'Wedding Albums', path: '/wedding-albums' },
    ],
    faqs: [
      {
        question: 'Do you coordinate with our DJ and decorator for lighting?',
        answer:
          'Yes, our crew arrives early to align with stage lighting technicians and ensure crisp, flattering exposure on every frame.',
      },
    ],
  },
  '/wedding-albums': {
    path: '/wedding-albums',
    title: 'Wedding Albums',
    kicker: 'Heirloom Print Editions',
    headline: 'Heirloom Wedding Albums',
    lead: 'Minimalist editorial layouts bound in velvet, silk, and acrylic.',
    heroImage: '/assets/images/photo-1519225421980-715cb0215aed-3840.webp',
    heroAlt: 'Premium wedding album design and luxury photobook printing in Nagpur',
    storyHeading: 'Fine Art Monograph Finish',
    storyParagraphs: [
      'Designed in-house with calm visual pacing and digital proofing before archival press printing.',
    ],
    deliverables: [
      'Bespoke minimalist spread design & story sequencing',
      'Thick lay-flat archival pages with matte/metallic finish',
      'Premium velvet, linen, wood, or acrylic presentation boxes',
      'Digital approval proofing before press printing',
    ],
    galleryCategories: ['Wedding', 'Traditional', 'Candid'],
    featuredServiceIds: ['svc-21', 'svc-22', 'svc-23'],
    relatedPaths: [
      { label: 'Photo & Video Editing', path: '/photo-video-editing' },
      { label: 'Traditional Coverage', path: '/traditional-photography-videography' },
      { label: 'Contact Studio', path: '/contact' },
    ],
    faqs: [
      {
        question: 'Can we request changes to the album layout before printing?',
        answer:
          'Yes. We share a digital proof copy so you can swap photographs or refine spreads before we send the album to print.',
      },
    ],
  },
  '/drone-photography': {
    path: '/drone-photography',
    title: 'Drone Photography',
    kicker: 'Aerial Cinema & Stills',
    headline: 'Aerial Drone Cinema',
    lead: 'Sweeping baraat entries, grand venue reveals, and 4K vistas.',
    heroImage: '/assets/images/photo-1473968512647-3e447244af8f-3840.webp',
    heroAlt: 'Drone photography and aerial wedding videography over Nagpur venues',
    storyHeading: 'Elevated Perspective',
    storyParagraphs: [
      'Seamless 4K aerial sequences that bring cinematic scale to every wedding lawn and destination estate.',
    ],
    deliverables: [
      '4K stabilized aerial video sequences',
      'High-resolution top-down venue & couple stills',
      'Safety-first flight planning aligned with venue rules',
      'Seamless colour matching with ground cinema cameras',
    ],
    galleryCategories: ['Cinematic Films', 'Destination Weddings', 'Pre-Wedding'],
    featuredServiceIds: ['svc-26', 'svc-11', 'svc-9'],
    relatedPaths: [
      { label: 'Cinematic Wedding Films', path: '/cinematic-wedding-films' },
      { label: 'Destination Weddings', path: '/destination-weddings' },
      { label: 'Pre-Wedding Shoots', path: '/pre-wedding-photography' },
    ],
    faqs: [
      {
        question: 'Can drones fly at every venue in Nagpur?',
        answer:
          'Drone flights depend on local aviation guidelines and venue permission. We verify feasibility ahead of your event date.',
      },
    ],
  },
  '/wedding-reels': {
    path: '/wedding-reels',
    title: 'Wedding Reels',
    kicker: 'Vertical Social Storytelling',
    headline: 'Editorial Wedding Reels',
    lead: 'Crisp vertical 9:16 cuts crafted for instant sharing.',
    heroImage: '/assets/images/photo-1591604466107-ec97de577aff-3840.webp',
    heroAlt: 'Wedding reels creation and vertical cinematography in Nagpur',
    storyHeading: 'Fast Turnaround, Cinema Polish',
    storyParagraphs: [
      'Native vertical filming and beat-synced edits graded with refined warmth—zero gimmicks.',
    ],
    deliverables: [
      'Dedicated vertical 9:16 frame composition on-site',
      'Fast post-event reel turnaround options',
      'Music-synced edits optimized for Instagram clarity',
      'Optional same-day edit reel for Premium scopes',
    ],
    galleryCategories: ['Cinematic Films', 'Haldi', 'Reception'],
    featuredServiceIds: ['svc-14', 'svc-13', 'svc-24'],
    relatedPaths: [
      { label: 'Cinematic Wedding Films', path: '/cinematic-wedding-films' },
      { label: 'Haldi & Mehendi', path: '/haldi-mehendi-photography' },
      { label: 'Portfolio', path: '/portfolio' },
    ],
    faqs: [
      {
        question: 'Do you shoot reels natively in vertical format?',
        answer:
          'Yes, alongside horizontal cinema cameras so your Instagram reels stay razor sharp with zero awkward cropping.',
      },
    ],
  },
  '/photo-video-editing': {
    path: '/photo-video-editing',
    title: 'Photo & Video Editing',
    kicker: 'Ganeshpeth Post-Production Suite',
    headline: 'Photo, Video & Colour Suite',
    lead: 'In-house retouching, multicam edits, and cinema colour grading.',
    heroImage: '/assets/images/photo-1574717024653-61fd2cf4d44d-3840.webp',
    heroAlt: 'Professional photo editing, video editing and colour grading suite in Nagpur',
    storyHeading: 'Precision Post-Production',
    storyParagraphs: [
      'Refined skin tones, emotional film pacing, and cohesive signature grading crafted inside our Ganeshpeth lab.',
    ],
    deliverables: [
      'Natural skin retouching & distraction removal',
      'Full-length wedding & teaser multicam editing',
      'DaVinci & Premiere cinematic colour grading',
      'Outsourced post-production support for fellow studios',
    ],
    galleryCategories: ['Cinematic Films', 'Candid', 'Wedding'],
    featuredServiceIds: ['svc-23', 'svc-24', 'svc-25', 'svc-21'],
    relatedPaths: [
      { label: 'Photography Academy', path: '/photography-academy' },
      { label: 'Wedding Albums', path: '/wedding-albums' },
      { label: 'Cinematic Wedding Films', path: '/cinematic-wedding-films' },
    ],
    faqs: [
      {
        question: 'Can we join your academy to learn photo & video editing directly?',
        answer:
          'Yes! Our Photography Academy offers hands-on lab modules in Lightroom, Photoshop, Premiere Pro, Colour Grading, and Album Design.',
      },
    ],
  },
};
