import { SCHOOL_MEDIA } from './media';

export interface DpsDimension {
  id: string;
  anchor: string;
  number: string;
  title: string;
  progression: string;
  steps: string[];
  description: string;
  purpose: string;
  learningApproach: string;
  developmentalJourney: string;
  accentHex: string;
  surfaceClass: string;
  iconName: 'heart' | 'cpu' | 'message' | 'compass';
  imageSrc: string;
  imageAlt: string;
}

export const DPS_DIMENSIONS: DpsDimension[] = [
  {
    id: 'holistic-development',
    anchor: 'holistic-development',
    number: '01',
    title: 'Holistic Development',
    progression: 'Character → Curiosity → Creativity → Confidence.',
    steps: ['Character', 'Curiosity', 'Creativity', 'Confidence'],
    description:
      'Nurturing emotional balance, curiosity, ethical judgment, and self-assurance alongside academic growth.',
    purpose:
      'To ensure every learner grows as a grounded, principled human being rather than measuring education by marks alone.',
    learningApproach:
      'Morning reflection, respectful classroom norms, attentive teacher mentorship, and regular creative expression.',
    developmentalJourney:
      'From building comfort and emotional safety in early years to demonstrating integrity and self-confidence in senior school.',
    accentHex: '#174B78',
    surfaceClass: 'bg-[#EAF3F8]',
    iconName: 'heart',
    imageSrc: SCHOOL_MEDIA.teachersStudents.src,
    imageAlt: SCHOOL_MEDIA.teachersStudents.alt,
  },
  {
    id: 'academic-future-ready',
    anchor: 'academic-learning',
    number: '02',
    title: 'Academic & Future-Ready Learning',
    progression: 'Discover → Question → Create → Apply.',
    steps: ['Discover', 'Question', 'Create', 'Apply'],
    description:
      'Building deep conceptual understanding, inquiry habits, and digital fluency that prepare learners for a changing world.',
    purpose:
      'To replace passive memorisation with durable understanding, critical inquiry, and thoughtful use of modern tools.',
    learningApproach:
      'Concept-first instruction, science laboratory experiments, smart classroom visuals, and structured project inquiry.',
    developmentalJourney:
      'Progressing from concrete exploration and number sense to independent analysis, synthesis, and real-world application.',
    accentHex: '#2E8B57',
    surfaceClass: 'bg-[#EDF5EA]',
    iconName: 'cpu',
    imageSrc: SCHOOL_MEDIA.scienceDiscovery.src,
    imageAlt: SCHOOL_MEDIA.scienceDiscovery.alt,
  },
  {
    id: 'effective-communication',
    anchor: 'effective-communication',
    number: '03',
    title: 'Effective Communication',
    progression: 'Listen → Speak → Express → Connect.',
    steps: ['Listen', 'Speak', 'Express', 'Connect'],
    description:
      'Developing attentive listening, fluent English, strong Tamil, and respectful expression in speech and writing.',
    purpose:
      'To empower children to articulate ideas clearly, listen with empathy, and engage confidently across cultures.',
    learningApproach:
      'Daily reading circles, bilingual cultural grounding in English and Tamil, storytelling, presentations, and writing practice.',
    developmentalJourney:
      'Moving from early vocabulary and conversation to persuasive essays, formal speaking, and collaborative dialogue.',
    accentHex: '#174B78',
    surfaceClass: 'bg-[#FFF9EF]',
    iconName: 'message',
    imageSrc: SCHOOL_MEDIA.schoolLibrary.src,
    imageAlt: SCHOOL_MEDIA.schoolLibrary.alt,
  },
  {
    id: 'learning-beyond-classroom',
    anchor: 'beyond-classroom',
    number: '04',
    title: 'Learning Beyond the Classroom',
    progression: 'Explore → Participate → Own → Contribute.',
    steps: ['Explore', 'Participate', 'Own', 'Contribute'],
    description:
      'Extending growth through sports, arts, music, yoga, clubs, and shared community responsibility.',
    purpose:
      'To help every student discover personal strengths, build physical vitality, and learn to contribute meaningfully to others.',
    learningApproach:
      'Structured outdoor sports, visual arts and music studio time, yoga, student clubs, and school-wide celebrations.',
    developmentalJourney:
      'Transitioning from curious participation in activities to taking ownership and serving as student role models.',
    accentHex: '#E07A28',
    surfaceClass: 'bg-[#FFF3E8]',
    iconName: 'compass',
    imageSrc: SCHOOL_MEDIA.artsStudio.src,
    imageAlt: SCHOOL_MEDIA.artsStudio.alt,
  },
];
