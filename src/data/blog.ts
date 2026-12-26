export interface BlogSection {
  heading: string;
  body: string[];
  tips?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  relatedServicePath: string;
  relatedServiceLabel: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-choose-best-wedding-photographer-in-nagpur',
    title: 'How to Choose Best Wedding Photographer in Nagpur',
    metaTitle: 'How to Choose Best Wedding Photographer in Nagpur | ASN Guide',
    metaDescription:
      'Practical checklist to choose the best wedding photographer in Nagpur—portfolio depth, lighting skill, contract clarity, candid storytelling, and delivery timeline.',
    category: 'Planning Guide',
    readTime: '6 min read',
    publishedDate: 'March 2026',
    author: 'Amar Nehare',
    coverImage: '/assets/images/pexels-photo-38961893-3840.webp',
    coverAlt: 'Choosing the best wedding photographer in Nagpur for luxury celebrations',
    excerpt:
      'Look past a single highlight image. Here is how Nagpur families evaluate complete wedding galleries, lighting mastery, and team reliability before booking.',
    relatedServicePath: '/wedding-photography',
    relatedServiceLabel: 'Explore Wedding Photography',
    sections: [
      {
        heading: 'Ask to View Full Wedding Galleries, Not Only Instagram Reels',
        body: [
          'Short reels look glamorous, yet they show only thirty seconds of a three-day celebration. Ask any photographer in Nagpur to walk you through two complete wedding galleries from start to finish—including morning Haldi sunlight, crowded stage portraits, and low-light pheras.',
          'Consistent skin tones, sharp focus during fast rituals, and thoughtful framing of elders indicate genuine mastery under real venue conditions.',
        ],
      },
      {
        heading: 'Match Their Storytelling Style to Your Family',
        body: [
          'Some couples want dramatic editorial frames with moody gold tones; others prefer bright, documentary warmth. At ASN Photography Memories, we balance timeless traditional group coverage with quiet candid moments so neither grandparents nor friends feel left out.',
        ],
        tips: [
          'Confirm who will actually lead your wedding day—founder-led shoots ensure artistic consistency.',
          'Ask about backup cameras, dual memory card recording, and off-site backups.',
          'Review clear turnaround timelines for teasers, reels, full galleries, and printed albums.',
        ],
      },
    ],
  },
  {
    slug: 'candid-vs-traditional-wedding-photography',
    title: 'Candid vs Traditional Wedding Photography',
    metaTitle: 'Candid vs Traditional Wedding Photography | Nagpur Guide',
    metaDescription:
      'Understand the exact difference between candid and traditional wedding photography so you can build the ideal coverage crew for your Nagpur wedding.',
    category: 'Photography Craft',
    readTime: '5 min read',
    publishedDate: 'February 2026',
    author: 'Amar Nehare',
    coverImage: '/assets/images/pexels-photo-10565875-3840.webp',
    coverAlt: 'Candid vs traditional wedding photography comparison in Nagpur',
    excerpt:
      'Do you need one style or both? Learn how candid storytelling and traditional coverage work side-by-side to preserve every emotion and every guest.',
    relatedServicePath: '/candid-photography',
    relatedServiceLabel: 'Explore Candid Photography',
    sections: [
      {
        heading: 'What Traditional Photography Protects',
        body: [
          'Traditional wedding photography is the archival backbone of every Indian wedding. It documents complete ritual sequences, formal stage photos with every relative, and crisp well-lit portraits for family keepsake albums.',
        ],
      },
      {
        heading: 'What Candid Photography Brings to Life',
        body: [
          'Candid photographers stay unobtrusive with fast prime lenses, reading rooms before moments happen—your mother wiping away a tear, laughter during varmala, or your friends rushing the dance floor.',
        ],
        tips: [
          'Pair at least one dedicated candid photographer with one traditional photographer on main wedding days.',
          'Brief your crew on VIP family members so important portraits happen smoothly without delays.',
        ],
      },
    ],
  },
  {
    slug: 'why-cinematic-wedding-films-are-important',
    title: 'Why Cinematic Wedding Films Are Important',
    metaTitle: 'Why Cinematic Wedding Films Are Important | ASN Films',
    metaDescription:
      'Discover why cinematic wedding films with clean audio, colour grading, and storytelling outlast raw event videos for Nagpur couples.',
    category: 'Cinematography',
    readTime: '5 min read',
    publishedDate: 'January 2026',
    author: 'Amar Nehare',
    coverImage: '/assets/images/photo-1511285560929-80b456fea0bc-3840.webp',
    coverAlt: 'Cinematic wedding film still showing dramatic couple storytelling',
    excerpt:
      'Photographs freeze a breath; a well-crafted wedding film preserves voices, vows, dhol rhythms, and the energy of the people you love most.',
    relatedServicePath: '/cinematic-wedding-films',
    relatedServiceLabel: 'Explore Cinematic Films',
    sections: [
      {
        heading: 'Sound and Movement Carry Memory Differently',
        body: [
          'Years after the wedding, hearing your father’s blessing, your friends’ laughter during sangeet, and the evening music brings the entire celebration rushing back instantly. Cinematic wedding films weave ambient audio, intentional camera movement, and balanced colour grading into a story people genuinely want to rewatch.',
        ],
      },
      {
        heading: 'Three Cuts That Serve Every Audience',
        body: [
          'Modern couples receive a quick teaser for WhatsApp and Instagram, a 3 to 5 minute cinematic highlight film capturing the emotional arc, and a complete traditional ceremony archive for parents and extended family.',
        ],
      },
    ],
  },
  {
    slug: 'best-pre-wedding-photoshoot-locations-around-nagpur',
    title: 'Best Pre-Wedding Photoshoot Locations Around Nagpur',
    metaTitle: 'Best Pre-Wedding Shoot Locations Around Nagpur | ASN',
    metaDescription:
      'Top scenic pre-wedding photoshoot locations in and around Nagpur including heritage spots, lakeside sunsets, forest roads, and Amravati Road resorts.',
    category: 'Locations',
    readTime: '7 min read',
    publishedDate: 'December 2025',
    author: 'Amar Nehare',
    coverImage: '/assets/images/photo-1519741497674-611481863552-3840.webp',
    coverAlt: 'Pre-wedding photoshoot couple posing at scenic location near Nagpur',
    excerpt:
      'From misty sunrise drives toward Pench to heritage architecture and luxury resorts on Amravati Road, discover backdrops tailored to your outfits and vibe.',
    relatedServicePath: '/pre-wedding-photography',
    relatedServiceLabel: 'Explore Pre-Wedding Shoots',
    sections: [
      {
        heading: 'Nature & Forest Backdrops Within Easy Drive',
        body: [
          'Couples seeking timeless golden-hour warmth often choose tree-lined drives along Amravati Road, open meadows near Hingna, and tranquil resort properties bordering Pench. Morning shoots between 6:15 AM and 8:30 AM give crisp skies and soft shadows.',
        ],
      },
      {
        heading: 'Heritage, Luxury Resorts & Urban Elegance',
        body: [
          'For royal lehengas, tuxedos, or evening gown portraits, Nagpur’s boutique heritage lawns around Civil Lines and Sitabuldi pair beautifully with controlled evening lighting and drone establishing shots.',
        ],
        tips: [
          'Plan 2 to 3 distinct outfits that contrast cleanly with greenery or stone architecture.',
          'Check venue permissions in advance whenever drone cinematography is scheduled.',
        ],
      },
    ],
  },
  {
    slug: 'wedding-photography-checklist',
    title: 'Wedding Photography Checklist',
    metaTitle: 'Complete Indian Wedding Photography Checklist | Nagpur',
    metaDescription:
      'A step-by-step Indian wedding photography checklist covering Haldi, Mehendi, Sangeet, bridal details, rituals, and family portrait planning.',
    category: 'Checklist',
    readTime: '6 min read',
    publishedDate: 'November 2025',
    author: 'Amar Nehare',
    coverImage: '/assets/images/photo-1515934751635-c81c6bc9a2d8-3840.webp',
    coverAlt: 'Wedding photography checklist featuring bridal rings and ceremony details',
    excerpt:
      'Never miss a meaningful heirloom or family grouping. Use this calm timeline checklist before your wedding week begins.',
    relatedServicePath: '/event-details',
    relatedServiceLabel: 'Open Wedding Event Details Form',
    sections: [
      {
        heading: 'Two Weeks Before the Wedding',
        body: [
          'Share exact start times, venue addresses, and lighting conditions for each ceremony. Assign one family coordinator who knows both sides’ elders so formal portraits wrap up swiftly.',
        ],
        tips: [
          'Keep invitation card, rings, bangles, footwear, and heirloom jewellery ready in one box for flat-lay shoots.',
          'Schedule 25 minutes of uninterrupted bridal & couple portraits before stepping onto the reception stage.',
          'Keep phone screens clean and ask close family not to block the main ceremony aisle.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-wedding-photography-budget',
    title: 'How to Plan Wedding Photography Budget',
    metaTitle: 'How to Plan Wedding Photography Budget | Nagpur Guide',
    metaDescription:
      'Smart framework to plan your wedding photography budget by prioritizing core ceremonies, album craftsmanship, and team expertise with zero surprises.',
    category: 'Budgeting',
    readTime: '5 min read',
    publishedDate: 'October 2025',
    author: 'Amar Nehare',
    coverImage: '/assets/images/photo-1519225421980-715cb0215aed-3840.webp',
    coverAlt: 'Planning your luxury wedding photography budget in Nagpur',
    excerpt:
      'Flowers fade and catering ends in a night—your photographs and films remain for generations. Here is how to structure your custom quotation wisely.',
    relatedServicePath: '/contact',
    relatedServiceLabel: 'Request Custom Quotation',
    sections: [
      {
        heading: 'Allocate Based on Function Count & Deliverables',
        body: [
          'Instead of chasing generic fixed-price templates, build your scope around what truly matters to your family: number of days, candid vs traditional crew size, cinematic film length, drone coverage, and heirloom photobook albums.',
        ],
      },
      {
        heading: 'Choosing Between Bronze, Silver & Premium Scope',
        body: [
          'Bronze fits intimate single-day gatherings cleanly. Silver suits multi-day weddings seeking both candid stories and cinematic reels. Premium is crafted for grand Nagpur weddings and destination celebrations requiring founder-led production and luxury albums.',
        ],
      },
    ],
  },
];
