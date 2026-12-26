import { originals } from './originals';
export type GalleryCategory =
  | 'Wedding'
  | 'Candid'
  | 'Pre-Wedding'
  | 'Haldi'
  | 'Mehendi'
  | 'Engagement'
  | 'Reception'
  | 'Cinematic Films'
  | 'Traditional'
  | 'Destination Weddings';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Wedding',
  'Candid',
  'Pre-Wedding',
  'Haldi',
  'Mehendi',
  'Engagement',
  'Reception',
  'Cinematic Films',
  'Traditional',
  'Destination Weddings',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  couple: string;
  year: string;
  image: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  lensNote: string;
}

const samples: PortfolioItem[] = [
  {
    id: 'pf-1',
    title: 'Royal Varmala Under Lanterns',
    category: 'Wedding',
    location: 'Civil Lines, Nagpur',
    couple: 'Rutuja & Sanket',
    year: '2026',
    image: '/assets/images/pexels-photo-38961893-3840.webp',
    alt: 'Best wedding photographer in Nagpur capturing royal wedding couple under warm evening lights',
    aspect: 'wide',
    lensNote: '35mm · f/1.4 · Warm tungsten grade',
  },
  {
    id: 'pf-2',
    title: 'First Glance Before the Pheras',
    category: 'Candid',
    location: 'Dharampeth, Nagpur',
    couple: 'Anjali & Nikhil',
    year: '2026',
    image: '/assets/images/pexels-photo-10565875-3840.webp',
    alt: 'Candid wedding photographer in Nagpur capturing quiet bridal emotion before ceremony',
    aspect: 'portrait',
    lensNote: '85mm · f/1.8 · Natural ambient light',
  },
  {
    id: 'pf-3',
    title: 'Crimson Heirloom Drape',
    category: 'Traditional',
    location: 'Mahal, Nagpur',
    couple: 'Komal & Aditya',
    year: '2025',
    image: '/assets/images/photo-1610030469983-98e550d6193c-3840.webp',
    alt: 'Traditional Indian bridal portrait photography in Nagpur featuring classic saree and gold jewellery',
    aspect: 'portrait',
    lensNote: '50mm · f/2.2 · Soft key light',
  },
  {
    id: 'pf-4',
    title: 'Golden Hour Promise',
    category: 'Pre-Wedding',
    location: 'Amravati Road, Nagpur',
    couple: 'Pooja & Harshvardhan',
    year: '2026',
    image: '/assets/images/photo-1519741497674-611481863552-3840.webp',
    alt: 'Pre wedding photographer in Nagpur framing romantic couple silhouette at sunset',
    aspect: 'landscape',
    lensNote: '24-70mm · f/2.8 · Sunset flare',
  },
  {
    id: 'pf-5',
    title: 'Courtyard Celebration in Gold',
    category: 'Destination Weddings',
    location: 'Udaipur, Rajasthan',
    couple: 'Sneha & Rohan',
    year: '2025',
    image: '/assets/images/photo-1583939003579-730e3918a45a-3840.webp',
    alt: 'Destination wedding photographer Nagpur capturing grand royal wedding courtyard rituals',
    aspect: 'landscape',
    lensNote: '24mm · f/2.0 · Cinema profile',
  },
  {
    id: 'pf-6',
    title: 'Laughter Amid Marigolds',
    category: 'Haldi',
    location: 'Pratap Nagar, Nagpur',
    couple: 'Neha & Mayur',
    year: '2026',
    image: '/assets/images/photo-1597157639073-69284dc0fdaf-3840.webp',
    alt: 'Haldi ceremony photography in Nagpur with joyful turmeric rituals and marigold decor',
    aspect: 'landscape',
    lensNote: '35mm · f/2.0 · High-speed shutter',
  },
  {
    id: 'pf-7',
    title: 'Henna Art & Folk Music',
    category: 'Mehendi',
    location: 'Wardhaman Nagar, Nagpur',
    couple: 'Shraddha & Vivek',
    year: '2025',
    image: '/assets/images/photo-1617627143750-d86bc21e42bb-3840.webp',
    alt: 'Mehendi photography in Nagpur capturing bridal henna elegance and festive smiles',
    aspect: 'portrait',
    lensNote: '50mm · f/1.4 · Warm bounce fill',
  },
  {
    id: 'pf-8',
    title: 'The Ring Exchange',
    category: 'Engagement',
    location: 'Sadar, Nagpur',
    couple: 'Priya & Abhishek',
    year: '2026',
    image: '/assets/images/photo-1515934751635-c81c6bc9a2d8-3840.webp',
    alt: 'Engagement photographer in Nagpur close-up of wedding rings and couple hands',
    aspect: 'landscape',
    lensNote: '90mm Macro · f/2.8 · Soft bokeh',
  },
  {
    id: 'pf-9',
    title: 'Midnight Gala Under Chandeliers',
    category: 'Reception',
    location: 'Manish Nagar, Nagpur',
    couple: 'Meera & Pranav',
    year: '2025',
    image: '/assets/images/photo-1587271407850-8d438ca9fdf2-3840.webp',
    alt: 'Reception photography in Nagpur showcasing illuminated luxury banquet and stage portraits',
    aspect: 'wide',
    lensNote: '28mm · f/2.0 · Balanced strobe',
  },
  {
    id: 'pf-10',
    title: 'Frames from the Cinema Reel',
    category: 'Cinematic Films',
    location: 'Kamptee & Nagpur',
    couple: 'Rhea & Siddharth',
    year: '2026',
    image: '/assets/images/photo-1511285560929-80b456fea0bc-3840.webp',
    alt: 'Cinematic wedding photographer Nagpur dramatic wide frame film still',
    aspect: 'landscape',
    lensNote: '4K Log · 24fps · DaVinci Grade',
  },
  {
    id: 'pf-11',
    title: 'Twilight Walk by the Lake',
    category: 'Pre-Wedding',
    location: 'Futala & Pench',
    couple: 'Tanvi & Karan',
    year: '2025',
    image: '/assets/images/photo-1606800052052-a08af7148866-3840.webp',
    alt: 'Outdoor pre-wedding couple photoshoot around Nagpur lakeside at twilight',
    aspect: 'landscape',
    lensNote: '50mm · f/1.4 · Pastel dusk grade',
  },
  {
    id: 'pf-12',
    title: 'Fairy Lights & First Smiles',
    category: 'Candid',
    location: 'Narendra Nagar, Nagpur',
    couple: 'Aishwarya & Rohit',
    year: '2025',
    image: '/assets/images/pexels-photo-36248926-3840.webp',
    alt: 'Candid wedding storytelling capturing smiling Indian bride and groom under warm fairy lights in Nagpur',
    aspect: 'portrait',
    lensNote: '35mm · f/1.8 · Documentary capture',
  },
  {
    id: 'pf-13',
    title: 'Evening Toast & Sparklers',
    category: 'Reception',
    location: 'Besa, Nagpur',
    couple: 'Divya & Akshay',
    year: '2026',
    image: '/assets/images/photo-1519225421980-715cb0215aed-3840.webp',
    alt: 'Luxury wedding reception table ambience and warm candlelight decor in Nagpur',
    aspect: 'landscape',
    lensNote: '35mm · f/1.4 · Ambient exposure',
  },
  {
    id: 'pf-14',
    title: 'Palace Courtyard Vows',
    category: 'Destination Weddings',
    location: 'Jaipur, Rajasthan',
    couple: 'Ishita & Vedant',
    year: '2025',
    image: '/assets/images/photo-1522673607200-164d1b6ce486-3840.webp',
    alt: 'Destination wedding couple portrait in historic palace setting captured by Nagpur studio',
    aspect: 'landscape',
    lensNote: '85mm · f/1.8 · Editorial contrast',
  },
  {
    id: 'pf-15',
    title: 'Quiet Vows in Monochrome',
    category: 'Cinematic Films',
    location: 'Sitabuldi, Nagpur',
    couple: 'Gauri & Sagar',
    year: '2026',
    image: '/assets/images/photo-1591604466107-ec97de577aff-3840.webp',
    alt: 'Wedding videographer in Nagpur romantic cinematic film sequence frame',
    aspect: 'landscape',
    lensNote: '35mm Anamorphic · 60fps slow-mo',
  },
  {
    id: 'pf-16',
    title: 'Sacred Floral Altar',
    category: 'Wedding',
    location: 'Hingna, Nagpur',
    couple: 'Pallavi & Omkar',
    year: '2026',
    image: '/assets/images/photo-1469371670807-013ccf25f16a-3840.webp',
    alt: 'Wedding ceremony floral stage and mandap styling captured by ASN Photography Memories',
    aspect: 'landscape',
    lensNote: '24mm · f/2.8 · True-to-life tone',
  },
  {
    id: 'pf-17',
    title: 'Yellow Petals & Morning Sun',
    category: 'Haldi',
    location: 'Khamla, Nagpur',
    couple: 'Rashi & Kunal',
    year: '2025',
    image: '/assets/images/photo-1544078751-58fee2d8a03b-3840.webp',
    alt: 'Joyful sunlit morning Haldi ritual captured outdoors in Nagpur',
    aspect: 'landscape',
    lensNote: '50mm · f/2.0 · Bright airy grade',
  },
  {
    id: 'pf-18',
    title: 'Blessings of the Family',
    category: 'Traditional',
    location: 'Wadi, Nagpur',
    couple: 'Sonali & Rajesh',
    year: '2025',
    image: '/assets/images/photo-1532712938310-34cb3982ef74-3840.webp',
    alt: 'Traditional family wedding celebration portrait with classic golden lighting',
    aspect: 'landscape',
    lensNote: '24-70mm · f/4 · Full depth clarity',
  },
  {
    id: 'pf-19',
    title: 'Intimate Ring Ceremony Toast',
    category: 'Engagement',
    location: 'Manewada, Nagpur',
    couple: 'Vaishnavi & Tejas',
    year: '2026',
    image: '/assets/images/photo-1529636798458-92182e662485-3840.webp',
    alt: 'Couple holding hands during engagement ceremony photoshoot in Nagpur',
    aspect: 'landscape',
    lensNote: '50mm · f/1.4 · Warm dusk tone',
  },
  {
    id: 'pf-20',
    title: 'Intricate Hands & Bangles',
    category: 'Mehendi',
    location: 'Ganeshpeth, Nagpur',
    couple: 'Bhavna & Amit',
    year: '2025',
    image: '/assets/images/photo-1595407753234-0882f1e77954-3840.webp',
    alt: 'Close-up editorial photograph of Indian bridal ornaments and festive attire',
    aspect: 'portrait',
    lensNote: '85mm · f/2.0 · Detail focus',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = samples.map((sample, index) => {
  const id = String(index + 1).padStart(2, '0');
  const image = originals[id];
  if (!image) return sample;
  const title = sample.category + ' · ' + id;
  return { ...sample, image, title, alt: title, location: '', year: '', couple: '', lensNote: '' };
});
