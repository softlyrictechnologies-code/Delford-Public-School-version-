import { useOutletContext } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { AnchorBar, type AnchorBarItem } from '../../components/layout/AnchorBar';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { OfficeConfirmNote } from '../../components/school/OfficeConfirmNote';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DPS_DIMENSIONS } from '../../data/dimensions';
import { SCHOOL_INFO } from '../../data/school';
import { EDUCATION_STAGES } from '../../data/stages';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const ACADEMICS_ANCHORS: AnchorBarItem[] = [
  { id: 'dimensions', label: 'Four Dimensions' },
  { id: 'stages', label: 'All Stages' },
  ...EDUCATION_STAGES.map((stage) => ({
    id: stage.slug,
    label: stage.title,
  })),
];

export function AcademicsPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Academics & Five Stages | DELFORD Public School, Pattukkottai',
    description:
      'Explore Holistic Development, Academic & Future-Ready Learning, Effective Communication, Learning Beyond the Classroom, and the five educational stages at DELFORD Public School.',
    path: '/academics',
  });

  return (
    <>
      <PageBanner
        eyebrow="ACADEMICS · PRE-KG TO CLASS 12"
        title="Academic Excellence Across Five Developmental Stages"
        description={`From Early Learning Centre (Ages 2–6) through Higher Secondary (Classes 11–12), ${SCHOOL_INFO.name} pairs conceptual rigour with four integrated dimensions of child development.`}
        breadcrumbs={[{ label: 'Academics' }]}
        surface="light-blue"
      />

      <AnchorBar items={ACADEMICS_ANCHORS} ariaLabel="Academics sections" />

      {/* Part 1: Four Dimensions Deep-Dive (white, alternating splits) */}
      <Section id="dimensions" bg="white" ariaLabelledBy="dimensions-deep-heading">
        <Container>
          <div className="max-w-3xl">
            <p className="dps-eyebrow text-[#2E8B57]">THE DPS EXPERIENCE</p>
            <h2 id="dimensions-deep-heading" className="dps-h2 mt-2 text-[#174B78]">
              Four Integrated Dimensions Around Academic Excellence
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              Academic Excellence is strengthened by four balanced dimensions of human
              growth woven into daily classrooms and campus life.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {DPS_DIMENSIONS.map((dimension, index) => {
              const imageRight = index % 2 === 1;
              return (
                <Card
                  key={dimension.id}
                  size="lg"
                  className="overflow-hidden p-6 sm:p-8"
                >
                  <div
                    id={dimension.anchor}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 scroll-mt-[140px]"
                  >
                    <div
                      className={`lg:col-span-5 ${imageRight ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <MediaFrame
                        src={dimension.imageSrc}
                        alt={dimension.imageAlt}
                        fallbackTitle={dimension.title}
                        width={1200}
                        height={750}
                        className="aspect-[16/10] w-full rounded-2xl border border-[#174B78]/10"
                      />
                    </div>

                    <div
                      className={`lg:col-span-7 ${imageRight ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <p
                        className="text-xs font-bold uppercase tracking-[0.16em] tabular-nums"
                        style={{ color: dimension.accentHex }}
                      >
                        Dimension {dimension.number}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-[#174B78]">
                        {dimension.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#12263A]">
                        {dimension.steps.map((step, stepIdx) => (
                          <span key={step} className="inline-flex items-center gap-1.5">
                            <span className="rounded-lg border border-[#174B78]/12 bg-[#FAFBFD] px-2.5 py-1">
                              {step}
                            </span>
                            {stepIdx < dimension.steps.length - 1 && (
                              <span aria-hidden="true" className="text-[#2E8B57]">
                                →
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#174B78]/10 pt-5 sm:grid-cols-3">
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                            Purpose
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                            {dimension.purpose}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                            Learning Approach
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                            {dimension.learningApproach}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#B96B45]">
                            Developmental Journey
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                            {dimension.developmentalJourney}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Part 2: Five Stages (cream, alternating image sides) */}
      <Section id="stages" bg="cream" ariaLabelledBy="five-stages-heading">
        <Container>
          <div className="max-w-3xl">
            <p className="dps-eyebrow text-[#2E8B57]">THE DPS JOURNEY</p>
            <h2 id="five-stages-heading" className="dps-h2 mt-2 text-[#174B78]">
              Five Educational Stages (Pre-KG to Class 12)
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              Each stage builds deliberately on the previous one, balancing academic
              readiness, bilingual communication, and whole-child well-being.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {EDUCATION_STAGES.map((stage, idx) => {
              const imageRight = idx % 2 === 1;
              return (
                <article
                  key={stage.id}
                  id={stage.slug}
                  className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)] scroll-mt-[140px]"
                >
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div
                      className={`lg:col-span-5 ${imageRight ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <MediaFrame
                        src={stage.imageSrc}
                        alt={stage.imageAlt}
                        fallbackTitle={stage.title}
                        width={1200}
                        height={750}
                        className="aspect-[16/10] w-full lg:aspect-auto lg:h-full"
                      />
                    </div>

                    <div
                      className={`flex flex-col p-6 sm:p-8 lg:col-span-7 ${
                        imageRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums">
                        <span className="text-[#2E8B57]">Stage {stage.index}</span>
                        <span aria-hidden="true" className="text-[#9CA3AF]">
                          ·
                        </span>
                        <span className="text-[#B96B45]">{stage.classInfo}</span>
                      </div>

                      <h3 className="mt-1.5 text-2xl font-bold text-[#174B78]">
                        {stage.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.72] text-[#4B5563]">
                        {stage.description}
                      </p>

                      <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#174B78]/10 pt-5 sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                            Learning Environment
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                            {stage.environmentSummary}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                            Academic Excellence
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                            {stage.academicFocus}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                            Communication Development
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                            {stage.communicationFocus}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#E07A28]">
                            Beyond the Classroom
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                            {stage.beyondClassroomFocus}
                          </dd>
                        </div>
                      </dl>

                      <ul className="mt-5 space-y-1.5 border-t border-[#174B78]/10 pt-4 text-xs text-[#4B5563]">
                        {stage.focusHighlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E8B57]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <OfficeConfirmNote detail={stage.confirmationNote} className="mt-5" />

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#174B78]/10 pt-4">
                        <Button
                          variant="primary"
                          onClick={() => openEnquiry(stage.defaultEnquiryClass)}
                        >
                          <span>Enquire for {stage.title}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>

                        {stage.nextStageTitle ? (
                          <a
                            href={`#${
                              EDUCATION_STAGES.find(
                                (s) => s.title === stage.nextStageTitle
                              )?.slug ?? 'stages'
                            }`}
                            className="text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                          >
                            Next Stage: {stage.nextStageTitle} →
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <ClosingCtaBand bg="white" onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
