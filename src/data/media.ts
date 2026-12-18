export interface MediaAsset {
  src: string;
  alt: string;
}

export const SCHOOL_MEDIA = {
  logo: {
    src: '/brand/delford-logo.png',
    alt: 'DELFORD Public School official emblem',
  },
  campusReel: {
    src: '/media/delford_campus_reel.mp4',
    alt: 'DELFORD Public School campus learning spaces and student life reel',
  },
  teachersStudents: {
    src: '/src/assets/images/hero_teachers_students_1797404188635.jpg',
    alt: 'Attentive Indian school teacher guiding young primary students around a sunlit wooden classroom table with learning blocks and notebooks',
  },
  campusCommunity: {
    src: '/src/assets/images/campus_community_assembly_1797404187530.jpg',
    alt: 'Teachers and students walking together along the shaded verandah beside the green school courtyard',
  },
  heroClassroom: {
    src: '/src/assets/images/hero_delford_classroom_1796430600278.jpg',
    alt: 'Bright sunlit school classroom with wooden desks, bookshelves, and lush greenery outside open windows',
  },
  scienceDiscovery: {
    src: '/src/assets/images/hero_science_discovery_1797360151831.jpg',
    alt: 'Students exploring botanical specimens and microscopes inside a bright sunlit science discovery laboratory',
  },
  schoolLibrary: {
    src: '/src/assets/images/hero_school_library_1797360150670.jpg',
    alt: 'Warm sunlit school library with tall oak bookshelves, reading tables, and natural greenery outside',
  },
  promiseDesk: {
    src: '/src/assets/images/promise_learning_desk_1796430601275.jpg',
    alt: 'Hands-on primary learning materials including a wooden abacus, geometric blocks, open workbook, colored pencils, and a young sapling',
  },
  smartClassroom: {
    src: '/src/assets/images/life_smart_classroom_1796430602547.jpg',
    alt: 'Modern smart classroom with an interactive visual learning display and bright wooden study tables',
  },
  artsStudio: {
    src: '/src/assets/images/life_arts_music_studio_1796430603031.jpg',
    alt: 'Creative arts and music studio with watercolor easels, brushes, acoustic guitar, and percussion instruments',
  },
  admissionsCampus: {
    src: '/src/assets/images/life_sports_campus_lawn_1796430604704.jpg',
    alt: 'Sunlit green school campus lawn with running track, shade trees, and outdoor morning wellness environment',
  },
  leaderCorrespondent: {
    src: '/src/assets/images/leader_correspondent_portrait_1797486935063.jpg',
    alt: 'Portrait of school correspondent and managing trustee standing along a sunlit campus verandah',
  },
  leaderPrincipal: {
    src: '/src/assets/images/leader_principal_portrait_1797486933205.jpg',
    alt: 'Portrait of school principal standing inside the sunlit school library beside oak bookshelves',
  },
  leaderAcademicHead: {
    src: '/src/assets/images/leader_academic_head_portrait_1797486928511.jpg',
    alt: 'Portrait of vice principal and academic coordinator holding a notebook in a bright classroom',
  },
  leaderPrimaryHead: {
    src: '/src/assets/images/leader_primary_head_portrait_1797486929351.jpg',
    alt: 'Portrait of early learning and primary school head along a sunlit school corridor',
  },
} as const satisfies Record<string, MediaAsset>;

export type SchoolMediaKey = keyof typeof SCHOOL_MEDIA;

export interface HeroSlide {
  id: string;
  type: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'campus-reel',
    type: 'video',
    src: SCHOOL_MEDIA.campusReel.src,
    poster: SCHOOL_MEDIA.heroClassroom.src,
    alt: SCHOOL_MEDIA.campusReel.alt,
    caption: 'Campus Life & Guided Learning · Pattukkottai',
  },
  {
    id: 'sunlit-classroom',
    type: 'image',
    src: SCHOOL_MEDIA.heroClassroom.src,
    alt: SCHOOL_MEDIA.heroClassroom.alt,
    caption: 'Warm, Sunlit Classrooms · Pre-KG to Class 12',
  },
  {
    id: 'teacher-mentorship',
    type: 'image',
    src: SCHOOL_MEDIA.teachersStudents.src,
    alt: SCHOOL_MEDIA.teachersStudents.alt,
    caption: 'Attentive Teachers & Concept-First Foundations',
  },
  {
    id: 'science-discovery',
    type: 'image',
    src: SCHOOL_MEDIA.scienceDiscovery.src,
    alt: SCHOOL_MEDIA.scienceDiscovery.alt,
    caption: 'Hands-On Science & Discovery Inquiry',
  },
  {
    id: 'campus-lawn',
    type: 'image',
    src: SCHOOL_MEDIA.admissionsCampus.src,
    alt: SCHOOL_MEDIA.admissionsCampus.alt,
    caption: 'Green Campus & Balanced Student Growth',
  },
];
