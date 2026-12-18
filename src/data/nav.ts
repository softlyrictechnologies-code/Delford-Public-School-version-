export interface NavChildItem {
  id: string;
  label: string;
  to: string;
  description: string;
}

export interface PrimaryNavItem {
  id: string;
  label: string;
  to?: string;
  children?: NavChildItem[];
}

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  {
    id: 'about',
    label: 'About Us',
    to: '/about',
    children: [
      {
        id: 'about-overview',
        label: 'About DELFORD',
        to: '/about',
        description: 'Our story, vision, promise & five-year ambition',
      },
      {
        id: 'people',
        label: 'People',
        to: '/people',
        description: 'School leadership, key people & educator profiles',
      },
    ],
  },
  { id: 'academics', label: 'Academics', to: '/academics' },
  {
    id: 'campus',
    label: 'Campus',
    to: '/facilities',
    children: [
      {
        id: 'facilities',
        label: 'Facilities',
        to: '/facilities',
        description: 'Sunlit classrooms, smart labs, library & safety',
      },
      {
        id: 'activities',
        label: 'Activities',
        to: '/activities',
        description: 'Sports, yoga, arts, music & student clubs',
      },
      {
        id: 'gallery',
        label: 'Gallery',
        to: '/gallery',
        description: 'Campus photography & activity highlights',
      },
    ],
  },
  {
    id: 'updates',
    label: 'Updates',
    to: '/events',
    children: [
      {
        id: 'events',
        label: 'Events',
        to: '/events',
        description: 'Upcoming and completed school community events',
      },
      {
        id: 'achievements',
        label: 'Achievements',
        to: '/achievements',
        description: 'Verified academic, sports & cultural honours',
      },
      {
        id: 'news',
        label: 'News & Notices',
        to: '/news',
        description: 'Official school circulars and announcements',
      },
      {
        id: 'results',
        label: 'Results',
        to: '/results',
        description: 'Approved institutional academic summaries',
      },
    ],
  },
  { id: 'admissions', label: 'Admissions', to: '/admissions' },
  { id: 'contact', label: 'Contact Us', to: '/contact' },
];

export const FOOTER_ABOUT_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'People', to: '/people' },
  { label: 'Academics', to: '/academics' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Activities', to: '/activities' },
  { label: 'Gallery', to: '/gallery' },
];

export const FOOTER_UPDATES_LINKS = [
  { label: 'Events', to: '/events' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'News & Notices', to: '/news' },
  { label: 'Results', to: '/results' },
  { label: 'Careers', to: '/careers' },
];

export const FOOTER_STAGE_LINKS = [
  { label: 'Early Learning Centre', to: '/academics#early-learning' },
  { label: 'Primary School', to: '/academics#primary' },
  { label: 'Middle School', to: '/academics#middle' },
  { label: 'High School', to: '/academics#high' },
  { label: 'Higher Secondary', to: '/academics#higher-secondary' },
];

export const FOOTER_ADMISSIONS_LINKS = [
  { label: 'Admissions Overview', to: '/admissions' },
  { label: 'Eligibility & Stages', to: '/admissions#eligibility' },
  { label: 'Admissions Process', to: '/admissions#process' },
  { label: 'Fees & FAQs', to: '/admissions#faqs' },
  { label: 'Contact & Visit', to: '/contact' },
];
