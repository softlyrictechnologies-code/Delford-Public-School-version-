export interface PromiseValue {
  id: string;
  title: string;
  description: string;
  accent: 'navy' | 'green' | 'orange' | 'gold';
  iconName: 'book' | 'heart' | 'message' | 'sparkles' | 'compass' | 'shield';
}

export interface ApproachPillar {
  id: string;
  label: string;
  summary: string;
  description: string;
  accentHex: string;
  softBgHex: string;
  featured?: boolean;
}

export interface LearningLifeItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  highlights: string[];
  mediaKey:
    | 'smartClassroom'
    | 'scienceDiscovery'
    | 'schoolLibrary'
    | 'admissionsCampus'
    | 'artsStudio'
    | 'campusCommunity';
  to: string;
}

export const SCHOOL_INFO = {
  name: 'DELFORD Public School',
  shortName: 'DELFORD',
  shortCode: 'DPS',
  previousName: 'Arunodhaya',
  tagline: 'Together, We Inspire Role Models!',
  coreMessage: 'We develop children, not just students.',
  brandDirection: 'MODERN. HUMAN. ROOTED.',
  motto: ['Learn', 'Lead', 'Grow'] as const,
  cycleText: 'TEACH → LEAD → GROW',
  educationLevels: 'Pre-KG to Class 12',
  location: 'Pattukkottai, Tamil Nadu, India',
  shortLocation: 'Pattukkottai, Tamil Nadu',
  addressConfirmationNote: 'Please confirm with the DELFORD school office.',
  phoneDisplay: '04373-226557',
  phoneHref: 'tel:+914373226557',
  email: 'DelfordSchool@gmail.com',
  emailHref: 'mailto:DelfordSchool@gmail.com',
  websiteDisplay: 'www.DelfordSchool.com',
  websiteHref: 'https://www.delfordschool.com',
  instagramHref: 'https://www.instagram.com/delford_public_school',
  youtubeHref: 'https://www.youtube.com/@DelfordPublicSchool',
  officialLogoSrc: '/brand/delford-logo.png',
} as const;

export const PROMISE_VALUES: PromiseValue[] = [
  {
    id: 'strong-foundations',
    title: 'Strong Academic Foundations',
    description:
      'Clear conceptual mastery in literacy, numeracy, and scientific inquiry built systematically from the earliest years.',
    accent: 'navy',
    iconName: 'book',
  },
  {
    id: 'caring-teachers',
    title: 'Attentive Teachers & Mentors',
    description:
      'Educators who know each child closely and guide learning with patience, high expectations, and personal warmth.',
    accent: 'green',
    iconName: 'heart',
  },
  {
    id: 'confident-communication',
    title: 'Fluent English & Strong Tamil',
    description:
      'Natural confidence in reading, listening, speaking, and writing across English and Tamil every school day.',
    accent: 'gold',
    iconName: 'message',
  },
  {
    id: 'student-ownership',
    title: 'Leadership & Everyday Ownership',
    description:
      'Children learn to ask thoughtful questions, take initiative in classrooms, and care for their shared school community.',
    accent: 'orange',
    iconName: 'sparkles',
  },
  {
    id: 'curiosity-creativity',
    title: 'Curiosity & Creative Discovery',
    description:
      'Hands-on exploration, laboratory observation, reading, and artistic expression integrated into daily learning.',
    accent: 'green',
    iconName: 'compass',
  },
  {
    id: 'character-values',
    title: 'Rooted Character & Values',
    description:
      'Everyday habits of kindness, honesty, discipline, and mutual respect that inspire children to become role models.',
    accent: 'navy',
    iconName: 'shield',
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    id: 'teach',
    label: 'TEACH',
    summary: 'Build the right culture for learning and development.',
    description:
      'Attentive educators establish warm, structured classrooms where conceptual clarity, curiosity, and mutual respect guide every lesson.',
    accentHex: '#174B78',
    softBgHex: '#EAF3F8',
  },
  {
    id: 'lead',
    label: 'LEAD',
    summary: 'Enable children to lead their learning, choices and actions.',
    description:
      'Students move from passive listeners to active participants—asking questions, taking responsibility, collaborating, and guiding peers.',
    accentHex: '#E07A28',
    softBgHex: '#FFF3E8',
    featured: true,
  },
  {
    id: 'grow',
    label: 'GROW',
    summary: 'Turn learning and development into meaningful outcomes.',
    description:
      'Sustained daily habits mature into academic readiness, articulate communication, grounded character, and lifelong confidence.',
    accentHex: '#2E8B57',
    softBgHex: '#EDF5EA',
  },
];

export const LEARNING_LIFE_ITEMS: LearningLifeItem[] = [
  {
    id: 'smart-classrooms',
    slug: 'smart-classrooms',
    title: 'Smart Classrooms',
    category: 'Interactive Learning',
    description:
      'Visual, interactive classroom sessions that strengthen conceptual understanding and active engagement.',
    highlights: [
      'Visual concept reinforcement paired with teacher-led discussion',
      'Age-appropriate digital demonstrations across subjects',
      'Calm, natural-light seating encouraging collaborative learning',
    ],
    mediaKey: 'smartClassroom',
    to: '/facilities#spaces',
  },
  {
    id: 'science-discovery',
    slug: 'science-and-inquiry',
    title: 'Science & Inquiry Labs',
    category: 'Discovery & Application',
    description:
      'Practical observation, guided experiments, and scientific reasoning that connect ideas to real life.',
    highlights: [
      'Structured observation with specimens, models, and microscopes',
      'Guided inquiry moving from question to hypothesis and reflection',
      'Safe laboratory habits taught early across developmental stages',
    ],
    mediaKey: 'scienceDiscovery',
    to: '/facilities#spaces',
  },
  {
    id: 'reading-library',
    slug: 'library-and-literacy',
    title: 'Library & Reading Corner',
    category: 'Fluent Literacy',
    description:
      'Quiet reading spaces encouraging curiosity, bilingual fluency, and independent exploration.',
    highlights: [
      'Balanced collection encouraging reading in English and Tamil',
      'Guided reading circles and quiet independent study hours',
      'Storytelling, reflection journals, and vocabulary building',
    ],
    mediaKey: 'schoolLibrary',
    to: '/facilities#spaces',
  },
  {
    id: 'sports-and-games',
    slug: 'sports-and-wellness',
    title: 'Sports & Morning Wellness',
    category: 'Active Campus',
    description:
      'Structured outdoor athletics, games, and yoga supporting physical stamina, teamwork, and discipline.',
    highlights: [
      'Daily outdoor movement, athletics, and age-appropriate games',
      'Mindful breathing, stretching, and yoga routines',
      'Fair play, sportsmanship, and team cooperation',
    ],
    mediaKey: 'admissionsCampus',
    to: '/activities/sports-and-wellness',
  },
  {
    id: 'arts-and-music',
    slug: 'arts-music-and-expression',
    title: 'Arts, Music & Expression',
    category: 'Creative Culture',
    description:
      'Studio practice in painting, craft, vocal music, and stage expression that cultivates poise and originality.',
    highlights: [
      'Drawing, painting, and tactile craft studios',
      'Vocal music, rhythm, and cultural expression',
      'Stage poise built through assemblies, recitations, and presentations',
    ],
    mediaKey: 'artsStudio',
    to: '/activities/arts-music-and-expression',
  },
  {
    id: 'community-verandah',
    slug: 'guided-community-life',
    title: 'Guided Community Life',
    category: 'Relationships & Values',
    description:
      'Respectful teacher-student bonds and shared campus routines that nurture belonging across all grades.',
    highlights: [
      'Mentor-guided classroom care and peer responsibility',
      'Everyday habits of courtesy, cleanliness, and mutual respect',
      'Parent partnership rooted in Pattukkottai community values',
    ],
    mediaKey: 'campusCommunity',
    to: '/people',
  },
];

export const CLASS_OPTIONS = [
  'Pre-KG (Early Learning Centre)',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
];
