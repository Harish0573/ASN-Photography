export interface AcademyCourse {
  id: string;
  title: string;
  duration: string;
  level: 'Beginner to Pro' | 'Intermediate' | 'Hands-On Specialty';
  summary: string;
  topics: string[];
}

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'ac-1',
    title: 'Professional Photography Training',
    duration: '30 Days Intensive',
    level: 'Beginner to Pro',
    summary: 'Complete foundation in lighting, shoots, wedding workflow & portfolio.',
    topics: [
      'Exposure triangle',
      'Natural & studio light',
      'Live outdoor assignments',
      'Portfolio review',
    ],
  },
  {
    id: 'ac-2',
    title: 'Camera Handling',
    duration: '5 Days Practical',
    level: 'Beginner to Pro',
    summary: 'Master DSLR, mirrorless, lenses, manual focus & stabilizers.',
    topics: ['Manual mode mastery', 'Lens pairing guide', 'Autofocus tracking', 'Gimbal & tripod setup'],
  },
  {
    id: 'ac-3',
    title: 'Wedding Photography Techniques',
    duration: '12 Days Workshop',
    level: 'Hands-On Specialty',
    summary: 'Real-world Indian wedding coverage from Haldi daylight to mandaps.',
    topics: [
      'Candid anticipation',
      'Ritual shot lists',
      'Bridal & couple posing',
      'Flash bounce control',
    ],
  },
  {
    id: 'ac-4',
    title: 'Wedding Cinematography',
    duration: '15 Days Production',
    level: 'Intermediate',
    summary: 'Story-driven filmmaking, gimbal movement, audio & multicam direction.',
    topics: [
      'Gimbal movement grammar',
      '24fps & 60fps planning',
      'Ambient audio capture',
      'Teaser pacing',
    ],
  },
  {
    id: 'ac-5',
    title: 'Video Editing',
    duration: '14 Days Studio Lab',
    level: 'Intermediate',
    summary: 'Craft teasers, full films & reels with seamless music edits.',
    topics: ['Ingest & proxy workflow', 'Beat-synced cuts', 'Multicam sync', 'Export standards'],
  },
  {
    id: 'ac-6',
    title: 'Photo Editing',
    duration: '10 Days Studio Lab',
    level: 'Beginner to Pro',
    summary: 'Fast culling, consistent skin tones & print-ready batch delivery.',
    topics: [
      'Fast wedding culling',
      'Consistent skin tones',
      'Exposure recovery',
      'Print-ready exports',
    ],
  },
  {
    id: 'ac-7',
    title: 'Lightroom',
    duration: '7 Days Focused',
    level: 'Beginner to Pro',
    summary: 'Custom presets, masking workflows & consistent colour across venues.',
    topics: ['Catalog & ratings', 'Tone curve & HSL', 'Custom presets', 'Batch synchronization'],
  },
  {
    id: 'ac-8',
    title: 'Photoshop',
    duration: '10 Days Focused',
    level: 'Intermediate',
    summary: 'Editorial retouching, cleanup & jewellery polish for luxury frames.',
    topics: ['Natural skin retouch', 'Layers & masking', 'Object cleanup', 'Editorial tone polish'],
  },
  {
    id: 'ac-9',
    title: 'Premiere Pro',
    duration: '12 Days Focused',
    level: 'Intermediate',
    summary: 'Timelines, speed ramps, motion graphics & crisp audio mixing.',
    topics: ['Timeline shortcuts', 'Dynamic speed ramps', 'Audio sweetening', '4K delivery presets'],
  },
  {
    id: 'ac-10',
    title: 'Colour Grading',
    duration: '8 Days Specialty',
    level: 'Hands-On Specialty',
    summary: 'Build rich cinema palettes with faithful Indian bridal tones.',
    topics: ['Log & RAW profiles', 'Vectorscope skin line', 'LUT building', 'Consistent film looks'],
  },
  {
    id: 'ac-11',
    title: 'Album Design',
    duration: '7 Days Studio Lab',
    level: 'Hands-On Specialty',
    summary: 'Minimalist album spreads mastering rhythm, margins & print proofs.',
    topics: [
      'Story spread pacing',
      'Whitespace balance',
      'Cover & foil specs',
      'Press-ready CMYK export',
    ],
  },
];

export const STUDENT_PORTFOLIO = [
  {
    id: 'st-1',
    student: 'Karan Bhalerao',
    batch: '30 Days Professional Batch',
    project: 'Bridal Golden Hour Editorial',
    image: '/assets/images/photo-1542038784456-1ea8e935640e-3840.webp',
    alt: 'ASN Photography Academy student outdoor portrait photography exercise in Nagpur',
  },
  {
    id: 'st-2',
    student: 'Neha Waghmare',
    batch: 'Wedding Cinematography Lab',
    project: 'Handheld Cinema Sequence Study',
    image: '/assets/images/photo-1492691527719-9d1e07e534b4-3840.webp',
    alt: 'Student photographer practicing natural light framing during Nagpur workshop',
  },
  {
    id: 'st-3',
    student: 'Omkar Jadhav',
    batch: 'Colour Grading & Editing Module',
    project: 'Evening Ceremony Tone Study',
    image: '/assets/images/photo-1574717024653-61fd2cf4d44d-3840.webp',
    alt: 'Video editing and colour grading studio desk training at ASN Photography Academy',
  },
  {
    id: 'st-4',
    student: 'Prachi Deshpande',
    batch: 'Camera Handling & Portraits',
    project: 'Classic Prime Lens Study',
    image: '/assets/images/photo-1516035069371-29a1b244cc32-3840.webp',
    alt: 'Professional camera equipment used during hands-on training in Ganeshpeth Nagpur',
  },
];

export const UPCOMING_BATCHES = [
  {
    id: 'batch-1',
    course: '30 Days Professional Photography Training',
    schedule: 'Morning Batch · 7:30 AM – 9:30 AM',
    mode: 'Offline Studio + Outdoor Practicals (Ganeshpeth, Nagpur)',
    seats: 'Limited to 12 Students',
  },
  {
    id: 'batch-2',
    course: 'Video Editing, Premiere Pro & Colour Grading',
    schedule: 'Evening Lab · 6:00 PM – 8:00 PM',
    mode: 'In-Studio Editing Suite (Rajat Sankul 2, Nagpur)',
    seats: 'Limited to 10 Students',
  },
  {
    id: 'batch-3',
    course: 'Lightroom, Photoshop & Album Design',
    schedule: 'Weekend Intensive · Sat & Sun',
    mode: 'Hands-on Post-Production Workshop',
    seats: 'Limited to 10 Students',
  },
];
