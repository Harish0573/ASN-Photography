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
    title: 'A Forehead Kiss',
    category: 'Wedding',
    location: '',
    couple: 'Vaishnavi & Shriram',
    year: '',
    image: '/assets/asn/a-forehead-kiss.webp',
    alt: 'Groom kissing the bride in a pink embroidered veil',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-2',
    title: 'A Shared Smile',
    category: 'Candid',
    location: '',
    couple: 'Shreya & Vallabh',
    year: '',
    image: '/assets/asn/a-shared-smile.webp',
    alt: 'Bride in teal and groom in ivory smiling at each other',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-3',
    title: 'Jasmine and Silk',
    category: 'Traditional',
    location: '',
    couple: 'Vaishnavi & Shriram',
    year: '',
    image: '/assets/asn/jasmine-and-silk.webp',
    alt: 'Bridal portrait with a jasmine braid and pink lehenga',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-4',
    title: 'Hand in Hand',
    category: 'Pre-Wedding',
    location: '',
    couple: '',
    year: '',
    image: '/assets/asn/hand-in-hand.webp',
    alt: 'Couple holding hands in a green meadow',
    aspect: 'portrait',
    lensNote: '',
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
    title: 'Bridal Details',
    category: 'Traditional',
    location: '',
    couple: 'Vaishnavi & Shriram',
    year: '',
    image: '/assets/asn/bridal-details.webp',
    alt: 'Four bridal portraits showing jewellery, flowers and henna',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-8',
    title: 'Ivory in the Garden',
    category: 'Engagement',
    location: '',
    couple: 'Tejashri & Akshay',
    year: '',
    image: '/assets/asn/ivory-in-the-garden.webp',
    alt: 'Couple walking arm in arm in matching ivory outfits',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-9',
    title: 'An Evening Portrait',
    category: 'Reception',
    location: '',
    couple: 'Ashish & Anjali',
    year: '',
    image: '/assets/asn/an-evening-portrait.webp',
    alt: 'Couple in black and gold under warm lights',
    aspect: 'portrait',
    lensNote: '',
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
    title: 'Cheek to Cheek',
    category: 'Pre-Wedding',
    location: '',
    couple: '',
    year: '',
    image: '/assets/asn/cheek-to-cheek.webp',
    alt: 'Close portrait of a couple in pale blue',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-12',
    title: 'A Garden Twirl',
    category: 'Candid',
    location: '',
    couple: 'Tejashri & Akshay',
    year: '',
    image: '/assets/asn/a-garden-twirl.webp',
    alt: 'Couple dancing beside a garden fence',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-13',
    title: 'Forever in Love',
    category: 'Pre-Wedding',
    location: '',
    couple: '',
    year: '',
    image: '/assets/asn/forever-in-love.webp',
    alt: 'Colour and monochrome portraits in a meadow',
    aspect: 'portrait',
    lensNote: '',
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
    title: 'A Quiet Moment',
    category: 'Wedding',
    location: '',
    couple: 'Vaishnavi & Shriram',
    year: '2026',
    image: '/assets/asn/a-quiet-moment.webp',
    alt: 'Wedding album page in burgundy with a couple leaning together',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-17',
    title: 'In the Hills',
    category: 'Pre-Wedding',
    location: '',
    couple: '',
    year: '',
    image: '/assets/asn/in-the-hills.webp',
    alt: 'Couple embracing in a misty landscape',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-18',
    title: 'Teal and Ivory',
    category: 'Traditional',
    location: '',
    couple: 'Shreya & Vallabh',
    year: '',
    image: '/assets/asn/teal-and-ivory.webp',
    alt: 'Newlyweds touching foreheads beneath the trees',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-19',
    title: 'A Wedding Diptych',
    category: 'Wedding',
    location: '',
    couple: 'Shreya & Vallabh',
    year: '',
    image: '/assets/asn/a-wedding-diptych.webp',
    alt: 'Two portraits of the newlyweds in a wedding album layout',
    aspect: 'portrait',
    lensNote: '',
  },
  {
    id: 'pf-20',
    title: 'Henna and Green Bangles',
    category: 'Mehendi',
    location: '',
    couple: 'Shreya & Vallabh',
    year: '',
    image: '/assets/asn/henna-and-green-bangles.webp',
    alt: 'Bride showing her mehendi beside the groom',
    aspect: 'portrait',
    lensNote: '',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = samples.map((sample, index) => {
  const id = String(index + 1).padStart(2, '0');
  const image = originals[id];
  if (!image) return sample;
  const title = sample.category + ' · ' + id;
  return { ...sample, image, title, alt: title, location: '', year: '', couple: '', lensNote: '' };
});
