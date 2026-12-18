import { SCHOOL_MEDIA } from './media';

export interface EducationStage {
  id: string;
  slug: string;
  anchor: string;
  index: string;
  title: string;
  classInfo: string;
  confirmationNote: string;
  description: string;
  environmentSummary: string;
  academicFocus: string;
  communicationFocus: string;
  beyondClassroomFocus: string;
  focusHighlights: string[];
  imageSrc: string;
  imageAlt: string;
  defaultEnquiryClass: string;
  nextStageTitle?: string;
}

export const EDUCATION_STAGES: EducationStage[] = [
  {
    id: 'early-learning-centre',
    slug: 'early-learning',
    anchor: 'early-learning',
    index: '01',
    title: 'Early Learning Centre',
    classInfo: 'Ages 2–6 (Pre-KG, LKG, UKG)',
    confirmationNote:
      'Age cut-offs and exact Early Learning class placement are confirmed by the DELFORD school office.',
    description:
      'A warm, unhurried beginning to school life built around sensory play, stories, rhythm, joyful communication, and gentle social confidence.',
    environmentSummary:
      'Low-stress, sunlit early childhood classrooms with tactile wooden materials and attentive care.',
    academicFocus:
      'Early phonics awareness, concrete number sense, observation of nature, and curiosity through guided play.',
    communicationFocus:
      'Listening attentively, speaking in full thoughts, rhymes, storytelling in English and Tamil.',
    beyondClassroomFocus:
      'Outdoor movement, sand and tactile art, music, and learning to share warmly with peers.',
    focusHighlights: [
      'Safe, joyful transition from home into a structured classroom routine',
      'Tactile literacy and numeracy readiness without rote pressure',
      'Fine and gross motor development through play, music, and movement',
    ],
    imageSrc: SCHOOL_MEDIA.promiseDesk.src,
    imageAlt: SCHOOL_MEDIA.promiseDesk.alt,
    defaultEnquiryClass: 'Pre-KG (Early Learning Centre)',
    nextStageTitle: 'Primary School',
  },
  {
    id: 'primary-school',
    slug: 'primary',
    anchor: 'primary',
    index: '02',
    title: 'Primary School',
    classInfo: 'Classes 1–5',
    confirmationNote:
      'Class 1–5 wing grouping and curriculum board details are confirmed directly with the DELFORD school office.',
    description:
      'Establishing confident reading, clear mathematical reasoning, environmental curiosity, and steady everyday study habits.',
    environmentSummary:
      'Interactive primary classrooms combining small-group table work with hands-on visual learning.',
    academicFocus:
      'Deep comprehension in languages, conceptual arithmetic, and inquiry-led environmental studies.',
    communicationFocus:
      'Fluent English reading and writing, expressive Tamil, and confident classroom sharing.',
    beyondClassroomFocus:
      'Visual arts, morning games, music, gardening, and collaborative group projects.',
    focusHighlights: [
      'Strong reading fluency and structured writing across English and Tamil',
      'Concept-first mathematics using visual models and practical problems',
      'Active participation in arts, sports, and team activities',
    ],
    imageSrc: SCHOOL_MEDIA.teachersStudents.src,
    imageAlt: SCHOOL_MEDIA.teachersStudents.alt,
    defaultEnquiryClass: 'Class 1',
    nextStageTitle: 'Middle School',
  },
  {
    id: 'middle-school',
    slug: 'middle',
    anchor: 'middle',
    index: '03',
    title: 'Middle School',
    classInfo: 'Classes 6–8',
    confirmationNote:
      'Curriculum pathway and subject choices are confirmed directly with the DELFORD school office.',
    description:
      'Bridging foundational skills into analytical reasoning, laboratory discovery, structured expression, and independent responsibility.',
    environmentSummary:
      'Subject classrooms, science discovery lab, library reading hours, and collaborative team spaces.',
    academicFocus:
      'Scientific method, mathematical problem-solving, historical thinking, and digital literacy.',
    communicationFocus:
      'Structured presentations, debate, attentive listening, and clear written argument.',
    beyondClassroomFocus:
      'Student clubs, house leadership, team athletics, science projects, and community initiatives.',
    focusHighlights: [
      'Transition from guided recall to independent analytical thinking',
      'Hands-on laboratory observation and interdisciplinary projects',
      'Growing student ownership in teamwork and campus responsibilities',
    ],
    imageSrc: SCHOOL_MEDIA.scienceDiscovery.src,
    imageAlt: SCHOOL_MEDIA.scienceDiscovery.alt,
    defaultEnquiryClass: 'Class 6',
    nextStageTitle: 'High School',
  },
  {
    id: 'high-school',
    slug: 'high',
    anchor: 'high',
    index: '04',
    title: 'High School',
    classInfo: 'Classes 9–10',
    confirmationNote:
      'Board affiliation and examination structure are confirmed officially by the DELFORD school office.',
    description:
      'Focused academic depth, disciplined preparation, and practical clarity supporting confident board examination readiness and balanced growth.',
    environmentSummary:
      'Focused senior classrooms supported by library research, science labs, and regular mentor check-ins.',
    academicFocus:
      'Rigorous conceptual depth across sciences, mathematics, languages, and social sciences.',
    communicationFocus:
      'Precision in academic writing, clear articulation of ideas, and reflective listening.',
    beyondClassroomFocus:
      'Mentoring younger peers, inter-school competitions, athletics, and mindful wellness.',
    focusHighlights: [
      'Thorough conceptual mastery paired with regular formative feedback',
      'Balanced exam readiness that respects student well-being',
      'Practical investigations, critical reasoning, and time discipline',
    ],
    imageSrc: SCHOOL_MEDIA.smartClassroom.src,
    imageAlt: SCHOOL_MEDIA.smartClassroom.alt,
    defaultEnquiryClass: 'Class 9',
    nextStageTitle: 'Higher Secondary',
  },
  {
    id: 'higher-secondary',
    slug: 'higher-secondary',
    anchor: 'higher-secondary',
    index: '05',
    title: 'Higher Secondary',
    classInfo: 'Classes 11–12',
    confirmationNote:
      'Available subject groups, streams, and board details are confirmed directly with the DELFORD school office.',
    description:
      'Preparing young adults with specialised academic rigour, ethical maturity, and purposeful direction for university and life beyond school.',
    environmentSummary:
      'Dedicated senior academic wing with quiet library study resources and close faculty mentorship.',
    academicFocus:
      'In-depth subject mastery, analytical problem solving, and independent research habits.',
    communicationFocus:
      'Articulate scholarly writing, seminar discussion, and mature interpersonal communication.',
    beyondClassroomFocus:
      'School leadership roles, community contribution, career orientation, and sports.',
    focusHighlights: [
      'Focused stream guidance and consistent faculty mentorship',
      'Self-directed study discipline and university readiness',
      'Leadership by example as role models for the school community',
    ],
    imageSrc: SCHOOL_MEDIA.schoolLibrary.src,
    imageAlt: SCHOOL_MEDIA.schoolLibrary.alt,
    defaultEnquiryClass: 'Class 11',
  },
];
