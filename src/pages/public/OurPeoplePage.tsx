import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import { AnchorBar, type AnchorBarItem } from '../../components/layout/AnchorBar';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { PersonDetailModal } from '../../components/PersonDetailModal';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { OfficeConfirmNote } from '../../components/school/OfficeConfirmNote';
import { Card } from '../../components/ui/Card';
import { SCHOOL_MEDIA } from '../../data/media';
import {
  PEOPLE_FILTER_TABS,
  SCHOOL_PEOPLE,
  type LeadershipCategory,
  type SchoolPerson,
} from '../../data/people';
import { SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const PEOPLE_ANCHORS: AnchorBarItem[] = [
  { id: 'leadership', label: 'School Leadership' },
  { id: 'directory', label: 'People Directory' },
  { id: 'teachers', label: 'Our Teachers' },
  { id: 'culture', label: 'Learning Culture' },
  { id: 'careers-link', label: 'Careers' },
];

const CULTURE_VALUES = [
  {
    index: '01',
    title: 'Safe to Ask Questions',
    description:
      'Classrooms encourage genuine questions, respectful dialogue, and steady improvement without fear of making mistakes.',
  },
  {
    index: '02',
    title: 'Continuous Educator Growth',
    description:
      'Educators regularly review lesson clarity, formative feedback practices, and age-appropriate student engagement together.',
  },
  {
    index: '03',
    title: 'Transparent Parent Partnership',
    description:
      'Constructive, respectful communication with families keeps every child’s academic and personal well-being supported.',
  },
];

export function OurPeoplePage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [activeCategory, setActiveCategory] = useState<LeadershipCategory>('all');
  const [selectedPerson, setSelectedPerson] = useState<SchoolPerson | null>(null);

  usePageSeo({
    title: 'People & School Leadership | DELFORD Public School, Pattukkottai',
    description:
      'Meet the school leadership, academic coordinators, and dedicated educators shaping learning, character, and student mentorship at DELFORD Public School.',
    path: '/people',
  });

  const featuredLeaders = useMemo(
    () => SCHOOL_PEOPLE.filter((person) => person.featured),
    []
  );

  const filteredPeople = useMemo(() => {
    if (activeCategory === 'all') return SCHOOL_PEOPLE;
    return SCHOOL_PEOPLE.filter((person) => person.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <PageBanner
        eyebrow="ABOUT DELFORD · PEOPLE"
        title="Leadership & Educators Who Inspire Everyday Role Models"
        description={`At ${SCHOOL_INFO.name}, experienced school leaders and attentive mentors guide every child's academic clarity, emotional safety, and character across ${SCHOOL_INFO.educationLevels}.`}
        breadcrumbs={[
          { label: 'About Us', to: '/about' },
          { label: 'People' },
        ]}
        surface="cream"
      />

      <AnchorBar items={PEOPLE_ANCHORS} ariaLabel="People and Leadership sections" />

      {/* 1. School Leadership Spotlight (white, featured 2-column individual leader cards) */}
      <Section id="leadership" bg="white" ariaLabelledBy="leadership-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">SCHOOL LEADERSHIP</p>
            <h2 id="leadership-heading" className="dps-h2 mt-2 text-[#174B78]">
              Stewardship Grounded in Purpose &amp; Care
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              Get to know the leaders guiding DELFORD Public School’s daily standards,
              faculty mentorship, and long-term educational commitment in Pattukkottai.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {featuredLeaders.map((leader, idx) => {
              const imageRight = idx % 2 === 1;
              return (
                <article
                  key={leader.id}
                  className="overflow-hidden rounded-3xl border border-[#174B78]/12 bg-[#FAFBFD] shadow-[0_24px_60px_-32px_rgba(23,75,120,0.16)]"
                >
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div
                      className={`lg:col-span-5 ${
                        imageRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      {leader.portraitSrc ? (
                        <MediaFrame
                          src={leader.portraitSrc}
                          alt={leader.portraitAlt}
                          fallbackTitle={leader.name}
                          width={600}
                          height={800}
                          imgClassName={leader.portraitImgClassName}
                          className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[380px]"
                        />
                      ) : null}
                    </div>

                    <div
                      className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 lg:p-10 ${
                        imageRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B7280]">
                          <span className="font-semibold text-[#2E8B57]">
                            {leader.department}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{leader.stagesCovered}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {leader.experienceSummary}
                          </span>
                        </div>

                        <h3 className="mt-3 text-2xl font-bold text-[#174B78] sm:text-[1.75rem]">
                          {leader.name}
                        </h3>
                        <p className="mt-1 text-base font-semibold text-[#12263A]">
                          {leader.role}
                        </p>

                        <p className="mt-4 text-base leading-[1.7] text-[#4B5563]">
                          {leader.shortBio}
                        </p>

                        <blockquote className="mt-6 border-y border-[#174B78]/10 py-4">
                          <div className="flex items-start gap-3">
                            <Quote
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A28]"
                              aria-hidden="true"
                            />
                            <p className="text-sm italic leading-relaxed text-[#174B78]">
                              &ldquo;{leader.messageQuote}&rdquo;
                            </p>
                          </div>
                        </blockquote>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-[#6B7280]">
                          {leader.educationSummary}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedPerson(leader)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10375A] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>About {leader.name.split(' ').slice(-1)[0]}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 2. Key People Directory (cream, interactive role filters + individual person cards) */}
      <Section id="directory" bg="cream" ariaLabelledBy="directory-heading">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="dps-eyebrow text-[#B96B45]">KEY PEOPLE &amp; HEADS</p>
              <h2 id="directory-heading" className="dps-h2 mt-2 text-[#174B78]">
                Specific People Guiding Each Stage
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
                Select any profile to read more about the educator, their academic
                background, and the responsibilities they steward on campus.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="group"
              aria-label="Filter people by leadership role"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#174B78]/12 bg-white p-1.5 self-start lg:self-auto"
            >
              {PEOPLE_FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#174B78] text-white shadow-sm'
                        : 'text-[#4B5563] hover:bg-[#FFF9EF] hover:text-[#174B78]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPeople.map((person) => (
              <Card
                key={person.id}
                size="lg"
                hoverable
                className="flex h-full flex-col overflow-hidden"
              >
                {person.portraitSrc ? (
                  <MediaFrame
                    src={person.portraitSrc}
                    alt={person.portraitAlt}
                    fallbackTitle={person.name}
                    width={600}
                    height={750}
                    imgClassName={person.portraitImgClassName}
                    className="aspect-[4/3] w-full border-b border-[#174B78]/10"
                  />
                ) : (
                  <div
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-[#174B78]/10 bg-gradient-to-br from-[#FAFBFD] via-[#EAF3F8] to-[#EDF5EA] p-6 text-center"
                    aria-label={person.portraitAlt}
                  >
                    <div
                      className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#174B78]/15 bg-white text-2xl font-bold tracking-tight shadow-sm"
                      style={{ color: person.accentColor }}
                    >
                      {person.initials}
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#4B5563]">
                      {person.department}
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280]">
                    <span className="font-semibold text-[#2E8B57]">
                      {person.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{person.stagesCovered}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#12263A]">
                    {person.role}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {person.shortBio}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#174B78]/10 pt-4">
                    <span className="text-xs text-[#6B7280] tabular-nums">
                      {person.experienceSummary}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPerson(person)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] transition-colors hover:text-[#2E8B57] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Read Profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <OfficeConfirmNote
            detail="Leadership portraits, office meeting timings, and individual updates are maintained directly by the DELFORD Public School office."
            className="mt-8"
          />
        </Container>
      </Section>

      {/* 3. Our Teachers (white, split image left / text right) */}
      <Section id="teachers" bg="white" ariaLabelledBy="teachers-heading">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
                <MediaFrame
                  src={SCHOOL_MEDIA.teachersStudents.src}
                  alt={SCHOOL_MEDIA.teachersStudents.alt}
                  fallbackTitle="DELFORD Teachers & Students"
                  width={1200}
                  height={750}
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="dps-eyebrow text-[#B96B45]">OUR TEACHERS</p>
              <h2 id="teachers-heading" className="dps-h2 mt-2 text-[#174B78]">
                Mentors Shaping Learning, Character &amp; Expression
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#4B5563]">
                Teachers at DELFORD model the courtesy, patience, and intellectual
                curiosity we cultivate in every child. Classroom planning centres on
                clear conceptual explanation, attentive listening, and steady guidance.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#174B78]/10 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold text-[#174B78]">
                    Individual Attention
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    Observing how each child learns and offering timely encouragement.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#174B78]">
                    Parent Collaboration
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    Constructive conversations with families about progress and habits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Learning Culture & Development (cream, 3-up values) */}
      <Section id="culture" bg="cream" ariaLabelledBy="culture-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">LEARNING CULTURE &amp; DEVELOPMENT</p>
            <h2 id="culture-heading" className="dps-h2 mt-2 text-[#174B78]">
              How Our Faculty Works Together
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CULTURE_VALUES.map((item) => (
              <Card key={item.index} size="lg" className="p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2E8B57] tabular-nums">
                  {item.index}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#174B78]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Careers Link Card (green-soft) */}
      <Section id="careers-link" bg="green-soft" ariaLabelledBy="people-careers-heading">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#2E8B57]/20 bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <p className="dps-eyebrow text-[#2E8B57]">CAREERS AT DELFORD</p>
              <h2 id="people-careers-heading" className="dps-h3 mt-2 text-[#174B78]">
                Interested in Teaching or Joining Our School Office?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Educators and administrative staff who share our commitment to student
                care and conceptual clarity can find application guidance on our Careers page.
              </p>
            </div>
            <Link
              to="/careers"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#174B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10375A] whitespace-nowrap shrink-0"
            >
              <span>View Careers</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>

      <ClosingCtaBand bg="cream" onOpenEnquiry={() => openEnquiry()} />

      <PersonDetailModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </>
  );
}
