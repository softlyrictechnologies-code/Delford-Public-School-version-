import { SCHOOL_MEDIA } from './media';

export type LeadershipCategory =
  | 'all'
  | 'executive'
  | 'academic'
  | 'student-care';

export interface SchoolPerson {
  id: string;
  slug: string;
  name: string;
  role: string;
  department: string;
  category: Exclude<LeadershipCategory, 'all'>;
  stagesCovered: string;
  experienceSummary: string;
  educationSummary: string;
  shortBio: string;
  fullBio: string[];
  messageQuote: string;
  focusAreas: string[];
  featured?: boolean;
  portraitSrc?: string;
  portraitAlt: string;
  portraitImgClassName?: string;
  initials: string;
  accentColor: string;
}

export const PEOPLE_FILTER_TABS: Array<{
  id: LeadershipCategory;
  label: string;
}> = [
  { id: 'all', label: 'All People' },
  { id: 'executive', label: 'Executive Leadership' },
  { id: 'academic', label: 'Academic Heads' },
  { id: 'student-care', label: 'Mentorship & Care' },
];

export const SCHOOL_PEOPLE: SchoolPerson[] = [
  {
    id: 'correspondent',
    slug: 'dr-k-balasubramanian',
    name: 'Dr. K. Balasubramanian',
    role: 'Correspondent & Managing Trustee',
    department: 'Institutional Stewardship',
    category: 'executive',
    stagesCovered: 'Pre-KG to Class 12',
    experienceSummary: '28+ Years in Educational Leadership',
    educationSummary: 'M.A., M.Ed., Ph.D. in Educational Administration',
    shortBio:
      'Guides DELFORD Public School’s long-term vision—carrying forward the Arunodhaya educational legacy with a deep commitment to community trust in Pattukkottai.',
    fullBio: [
      'Dr. K. Balasubramanian has devoted nearly three decades to building grounded, accessible schooling for families across Pattukkottai and surrounding communities. Having nurtured the school from its foundational Arunodhaya years into DELFORD Public School, he leads institutional governance with a steady focus on integrity and student dignity.',
      'His stewardship balances warm human relationships with clear academic standards—ensuring every classroom, library, and campus space remains welcoming, calm, and purposeful for children from Pre-KG through Class 12.',
    ],
    messageQuote:
      'A school succeeds when every child walks onto campus feeling respected, safe to ask questions, and encouraged to become a dependable role model for others.',
    focusAreas: [
      'Five-year institutional vision and campus development',
      'Faculty mentorship, ethical governance, and parent trust',
      'Accessible, rooted schooling serving Pattukkottai families',
    ],
    featured: true,
    portraitSrc: SCHOOL_MEDIA.leaderCorrespondent.src,
    portraitAlt: SCHOOL_MEDIA.leaderCorrespondent.alt,
    portraitImgClassName: 'scale-[1.34] object-[52%_64%] origin-[52%_66%]',
    initials: 'KB',
    accentColor: '#174B78',
  },
  {
    id: 'principal',
    slug: 'mrs-meenakshi-sundaram',
    name: 'Mrs. Meenakshi Sundaram',
    role: 'Principal',
    department: 'School & Academic Leadership',
    category: 'executive',
    stagesCovered: 'Pre-KG to Class 12',
    experienceSummary: '22+ Years in School Teaching & Leadership',
    educationSummary: 'M.Sc., M.Ed. · Curriculum & Instructional Leadership',
    shortBio:
      'Leads daily academics, faculty collaboration, and school culture—championing concept-first learning, bilingual fluency in English and Tamil, and attentive student care.',
    fullBio: [
      'Mrs. Meenakshi Sundaram oversees academic quality, classroom pedagogy, and daily campus life across all five developmental stages at DELFORD Public School. She works closely with subject teachers to replace mechanical rote study with clear conceptual understanding and thoughtful classroom dialogue.',
      'Known by students and parents for calm, attentive listening, she champions the school’s TEACH → LEAD → GROW culture so learners develop both academic readiness and everyday composure.',
    ],
    messageQuote:
      'We develop children, not just students—listening closely to how each learner thinks so clarity, confidence, and character grow side by side.',
    focusAreas: [
      'Concept-first teaching and formative classroom review',
      'Bilingual confidence across English and Tamil every day',
      'Constructive, transparent parent-teacher partnerships',
    ],
    featured: true,
    portraitSrc: SCHOOL_MEDIA.leaderPrincipal.src,
    portraitAlt: SCHOOL_MEDIA.leaderPrincipal.alt,
    portraitImgClassName: 'object-[50%_18%]',
    initials: 'MS',
    accentColor: '#2E8B57',
  },
  {
    id: 'vice-principal',
    slug: 'mr-r-karthikeyan',
    name: 'Mr. R. Karthikeyan',
    role: 'Vice Principal & Academic Coordinator',
    department: 'Middle, High & Higher Secondary',
    category: 'academic',
    stagesCovered: 'Classes 6 to 12',
    experienceSummary: '16+ Years in Secondary Education',
    educationSummary: 'M.Sc. Physics, B.Ed. · Academic Assessment & Labs',
    shortBio:
      'Coordinates subject progression, laboratory inquiry, and board readiness across Classes 6 to 12 while mentoring senior students in disciplined study habits.',
    fullBio: [
      'Mr. R. Karthikeyan guides curriculum pacing, science laboratory integration, and academic mentoring for middle, high, and higher secondary students. He designs structured study schedules that help adolescents connect theoretical concepts with hands-on observation.',
      'Working alongside senior department teachers, he supports individual academic tracking and thoughtful career and higher-education orientation for Class 10 and Class 12 learners.',
    ],
    messageQuote:
      'When teenagers understand why an idea works—not merely how to repeat a definition—their confidence in examinations and life rises naturally.',
    focusAreas: [
      'Middle-to-higher-secondary academic progression',
      'Hands-on science laboratory inquiry and projects',
      'Structured study habits and board readiness guidance',
    ],
    portraitSrc: SCHOOL_MEDIA.leaderAcademicHead.src,
    portraitAlt: SCHOOL_MEDIA.leaderAcademicHead.alt,
    portraitImgClassName: 'object-[50%_16%]',
    initials: 'RK',
    accentColor: '#174B78',
  },
  {
    id: 'primary-head',
    slug: 'ms-s-pavithra',
    name: 'Ms. S. Pavithra',
    role: 'Head of Early Learning & Primary',
    department: 'Foundational Years',
    category: 'academic',
    stagesCovered: 'Pre-KG to Class 5',
    experienceSummary: '13+ Years in Early & Primary Pedagogy',
    educationSummary: 'M.A. English, B.Ed., Montessori & Foundational Literacy',
    shortBio:
      'Shapes joyful early classrooms where phonics, bilingual storytelling, numeracy blocks, and gentle daily routines help young children love coming to school.',
    fullBio: [
      'Ms. S. Pavithra leads the Early Learning Centre and Primary Wing, crafting calm, tactile classrooms built around curiosity, reading circles, and concrete numeracy. She guides teachers in observing each young learner’s emerging language and social comfort.',
      'Her focus on unhurried foundational literacy ensures children transition smoothly from Pre-KG play and sensory discovery into confident reading and expressive writing by Class 5.',
    ],
    messageQuote:
      'Early childhood is where a lifelong love of learning begins—through patient voices, stories in English and Tamil, and joyful hands-on discovery.',
    focusAreas: [
      'Gentle school-home transition in Pre-KG, LKG & UKG',
      'Phonics, reading circles, and bilingual Tamil-English expression',
      'Tactile numeracy and observant classroom care',
    ],
    portraitSrc: SCHOOL_MEDIA.leaderPrimaryHead.src,
    portraitAlt: SCHOOL_MEDIA.leaderPrimaryHead.alt,
    portraitImgClassName: 'object-[50%_18%]',
    initials: 'SP',
    accentColor: '#B96B45',
  },
  {
    id: 'campus-life-head',
    slug: 'mr-v-aravindhan',
    name: 'Mr. V. Aravindhan',
    role: 'Coordinator, Student Leadership & Campus Life',
    department: 'Co-Curricular & Wellness',
    category: 'student-care',
    stagesCovered: 'Classes 1 to 12',
    experienceSummary: '14+ Years in Athletics & Student Activities',
    educationSummary: 'M.P.Ed. · Youth Athletics, Yoga & House Mentorship',
    shortBio:
      'Leads morning wellness, outdoor sports, student clubs, and house leadership—cultivating teamwork, resilience, and everyday civic responsibility across campus.',
    fullBio: [
      'Mr. V. Aravindhan coordinates athletics, morning yoga routines, inter-house activities, and student council responsibilities at DELFORD. He believes physical stamina, fair play, and shared campus care are indispensable partners to classroom study.',
      'By giving students real roles in assemblies, sports meets, and peer teams, he helps learners practise responsibility, courtesy, and poise in everyday situations.',
    ],
    messageQuote:
      'Leadership is not a title worn once a year—it is how a student encourages a teammate, keeps a corridor tidy, and stands up with kindness.',
    focusAreas: [
      'Morning wellness, yoga, and structured outdoor athletics',
      'Student house leadership, clubs, and assembly coordination',
      'Teamwork, sportsmanship, and shared campus stewardship',
    ],
    portraitAlt: 'Monogram profile for Mr. V. Aravindhan',
    initials: 'VA',
    accentColor: '#2E8B57',
  },
  {
    id: 'student-wellbeing-head',
    slug: 'mrs-t-karpagam',
    name: 'Mrs. T. Karpagam',
    role: 'Head of Student Well-Being & Parent Partnership',
    department: 'Counselling & Family Liaison',
    category: 'student-care',
    stagesCovered: 'Pre-KG to Class 12',
    experienceSummary: '15+ Years in Student Counselling & Family Care',
    educationSummary: 'M.Sc. Applied Psychology, PGDGC · Adolescent & Child Care',
    shortBio:
      'Supports emotional safety, inclusive learning conversations, and warm school-family communication so every child feels known and supported through each stage.',
    fullBio: [
      'Mrs. T. Karpagam works alongside class teachers and families to ensure that academic growth is always anchored in emotional safety and personal well-being. She conducts quiet check-ins, study-skill workshops, and parent orientation dialogues.',
      'Her role strengthens the bridge between home and school—helping parents and educators share observations early, calmly, and constructively.',
    ],
    messageQuote:
      'When parents and teachers listen together with empathy, every child gains the steady reassurance needed to grow at their best.',
    focusAreas: [
      'Emotional safety and attentive student check-ins',
      'Inclusive study support and adolescent guidance',
      'Warm, structured parent-school communication',
    ],
    portraitAlt: 'Monogram profile for Mrs. T. Karpagam',
    initials: 'TK',
    accentColor: '#E07A28',
  },
];
