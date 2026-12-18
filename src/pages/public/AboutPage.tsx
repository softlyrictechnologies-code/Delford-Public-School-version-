import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AnchorBar, type AnchorBarItem } from '../../components/layout/AnchorBar';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { OfficeConfirmNote } from '../../components/school/OfficeConfirmNote';
import { Card } from '../../components/ui/Card';
import { SCHOOL_MEDIA } from '../../data/media';
import {
  APPROACH_PILLARS,
  PROMISE_VALUES,
  SCHOOL_INFO,
  type PromiseValue,
} from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const ABOUT_ANCHORS: AnchorBarItem[] = [
  { id: 'story', label: 'Our Story' },
  { id: 'vision', label: 'Vision & Belief' },
  { id: 'promise', label: 'Our Promise' },
  { id: 'ambition', label: 'Five-Year Ambition' },
  { id: 'approach', label: 'Teach → Lead → Grow' },
];

const AMBITION_TIMELINE = [
  {
    year: 'Year 01',
    title: 'Foundations & Culture',
    summary:
      'Strengthening calm classroom routines, conceptual clarity, and warm parent communication across every grade.',
  },
  {
    year: 'Year 02',
    title: 'Bilingual Confidence',
    summary:
      'Deepening daily reading, speaking, and writing fluency in both English and Tamil from early years upward.',
  },
  {
    year: 'Year 03',
    title: 'Inquiry & Discovery',
    summary:
      'Expanding hands-on laboratory observation, library engagement, and student-led inquiry across stages.',
  },
  {
    year: 'Year 04',
    title: 'Everyday Leadership',
    summary:
      'Growing peer mentoring, clubs, and shared campus ownership so students practise responsibility daily.',
  },
  {
    year: 'Year 05',
    title: 'Role Models in Action',
    summary:
      'Sustaining graduates and learners who combine academic readiness with character, service, and composure.',
  },
];

function PromiseIcon({ name }: { name: PromiseValue['iconName'] }) {
  const props = { className: 'h-5 w-5', strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (name) {
    case 'book':
      return <BookOpen {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'message':
      return <MessageCircle {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

export function AboutPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'About Us | DELFORD Public School, Pattukkottai',
    description:
      'Discover DELFORD Public School (formerly Arunodhaya) in Pattukkottai, Tamil Nadu — our story, vision, belief, promise, five-year ambition, and TEACH -> LEAD -> GROW culture.',
    path: '/about',
  });

  return (
    <>
      <PageBanner
        eyebrow="ABOUT DELFORD"
        title="Together, We Inspire Role Models!"
        description={`${SCHOOL_INFO.name} (formerly ${SCHOOL_INFO.previousName}) serves families in ${SCHOOL_INFO.location} from Pre-KG to Class 12 with the conviction that we develop children, not just students.`}
        breadcrumbs={[{ label: 'About Us' }]}
        surface="cream"
      />

      <AnchorBar items={ABOUT_ANCHORS} ariaLabel="About Us sections" />

      {/* Section 1: Our Story (white, photo right) */}
      <Section id="story" bg="white" ariaLabelledBy="about-story-heading">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="dps-eyebrow text-[#2E8B57]">OUR STORY</p>
              <h2 id="about-story-heading" className="dps-h2 mt-2 text-[#174B78]">
                From {SCHOOL_INFO.previousName} to DELFORD Public School
              </h2>
              <p className="dps-prose-measure mt-4 text-base leading-[1.7] text-[#4B5563]">
                Rooted in {SCHOOL_INFO.location}, {SCHOOL_INFO.name} carries forward the
                educational trust established under its earlier name,{' '}
                {SCHOOL_INFO.previousName}, while stepping forward with a renewed
                commitment to modern, human, and rooted schooling across{' '}
                {SCHOOL_INFO.educationLevels}.
              </p>
              <p className="dps-prose-measure mt-4 text-base leading-[1.7] text-[#4B5563]">
                Every aspect of school life—from early childhood classrooms to higher
                secondary mentorship—is structured to honour local cultural values while
                preparing young learners to think clearly, speak fluently, and act with
                integrity.
              </p>
              <div className="mt-6">
                <Link
                  to="/people"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#174B78]/20 bg-[#FAFBFD] px-5 py-2.5 text-sm font-semibold text-[#174B78] transition-colors hover:border-[#174B78] hover:bg-[#FFF9EF] whitespace-nowrap shrink-0"
                >
                  <span>Meet School Leadership &amp; People</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
                <MediaFrame
                  src={SCHOOL_MEDIA.campusCommunity.src}
                  alt={SCHOOL_MEDIA.campusCommunity.alt}
                  fallbackTitle="DELFORD Public School Community"
                  width={1200}
                  height={750}
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 2: Vision & Belief (cream) */}
      <Section id="vision" bg="cream" ariaLabelledBy="about-vision-heading">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Card size="lg" className="p-7 sm:p-9 lg:col-span-6">
              <p className="dps-eyebrow text-[#2E8B57]">OUR VISION</p>
              <h2 id="about-vision-heading" className="dps-h3 mt-2 text-[#174B78]">
                {SCHOOL_INFO.tagline}
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#4B5563]">
                To build a welcoming, intellectually grounded school community in
                Pattukkottai where every child develops strong academic mastery, moral
                courage, clear communication, and the confidence to contribute positively
                to society.
              </p>
            </Card>

            <Card size="lg" className="p-7 sm:p-9 lg:col-span-6">
              <p className="dps-eyebrow text-[#E07A28]">OUR BELIEF</p>
              <h2 className="dps-h3 mt-2 text-[#174B78]">
                {SCHOOL_INFO.coreMessage}
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#4B5563]">
                A child is never merely a roll number or an exam score. We see each
                learner&apos;s curiosity, emotional safety, character, and personal voice
                as essential to lasting academic and life success.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Section 3: Our Promise (white, 3x2 grid) */}
      <Section id="promise" bg="white" ariaLabelledBy="about-promise-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">OUR PROMISE</p>
            <h2 id="about-promise-heading" className="dps-h2 mt-2 text-[#174B78]">
              What Families Can Expect at DELFORD
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              Six daily commitments guiding how teachers, mentors, and students work
              together across every grade.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROMISE_VALUES.map((item) => (
              <Card key={item.id} size="sm" hoverable className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3F8] text-[#174B78]">
                  <PromiseIcon name={item.iconName} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#174B78]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 4: Five-Year Ambition (green-soft, horizontal 5-step timeline) */}
      <Section id="ambition" bg="green-soft" ariaLabelledBy="about-ambition-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">FIVE-YEAR AMBITION</p>
            <h2 id="about-ambition-heading" className="dps-h2 mt-2 text-[#174B78]">
              Steady Institutional Growth Across Five Years
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              A deliberate progression deepening inquiry classrooms, bilingual clarity,
              educator mentorship, and student leadership.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {AMBITION_TIMELINE.map((step) => (
              <Card key={step.year} size="sm" className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2E8B57] tabular-nums">
                  {step.year}
                </p>
                <h3 className="mt-2 text-base font-bold text-[#174B78]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                  {step.summary}
                </p>
              </Card>
            ))}
          </div>

          <OfficeConfirmNote
            detail="Detailed annual academic milestones and five-year campus expansion specifics are shared directly by school leadership."
            className="mt-6"
          />
        </Container>
      </Section>

      {/* Section 5: Teach -> Lead -> Grow (white) */}
      <Section id="approach" bg="white" ariaLabelledBy="about-approach-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">EDUCATIONAL CULTURE</p>
            <h2 id="about-approach-heading" className="dps-h2 mt-2 text-[#174B78]">
              TEACH → LEAD → GROW
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              A continuous cycle connecting attentive instruction, student responsibility,
              and mature personal outcomes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-4">
            {APPROACH_PILLARS.map((pillar, idx) => (
              <div key={pillar.id} className="contents">
                <article
                  className={`flex h-full flex-col rounded-3xl p-7 ${
                    pillar.featured
                      ? 'border border-[#E07A28]/35 shadow-[0_24px_60px_-24px_rgba(224,122,40,0.24)]'
                      : 'border border-[#174B78]/10 shadow-[0_24px_60px_-28px_rgba(23,75,120,0.18)]'
                  }`}
                  style={{ backgroundColor: pillar.softBgHex }}
                >
                  <p
                    className="text-xl font-extrabold tracking-wide"
                    style={{ color: pillar.accentHex }}
                  >
                    {pillar.label}
                  </p>
                  <h3 className="mt-3 text-base font-bold text-[#12263A]">
                    {pillar.summary}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {pillar.description}
                  </p>
                </article>

                {idx < APPROACH_PILLARS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center text-[#174B78]/40"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <ClosingCtaBand bg="cream" onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
