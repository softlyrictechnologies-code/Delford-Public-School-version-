import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { OfficeConfirmNote } from '../../components/school/OfficeConfirmNote';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SCHOOL_MEDIA } from '../../data/media';
import { LEARNING_LIFE_ITEMS, SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const CARE_SAFETY_BULLETS = [
  'Attentive adult supervision during morning arrival, breaks, and dispersal',
  'Clean drinking water stations and hygienic campus washroom maintenance',
  'Calm, ventilated classrooms with natural daylight across all learning wings',
  'School transport route coordination handled directly through the school office',
];

export function CampusPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Facilities | DELFORD Public School, Pattukkottai',
    description:
      'Explore classrooms, smart learning spaces, science discovery labs, library, arts studio, outdoor sports lawns, and campus safety at DELFORD Public School.',
    path: '/facilities',
  });

  return (
    <>
      <PageBanner
        eyebrow="CAMPUS FACILITIES"
        title="Spaces Designed to Support Attentive Learning"
        description={`Every space at ${SCHOOL_INFO.name} in ${SCHOOL_INFO.location} is maintained as a calm, safe, and active learning environment from Pre-KG to Class 12.`}
        breadcrumbs={[
          { label: 'Campus', to: '/facilities' },
          { label: 'Facilities' },
        ]}
        surface="soft-green"
      />

      {/* Section 1: 6 Photographic Learning Spaces (3x2 grid, white) */}
      <Section id="spaces" bg="white" ariaLabelledBy="campus-spaces-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">CAMPUS OVERVIEW</p>
            <h2 id="campus-spaces-heading" className="dps-h2 mt-2 text-[#174B78]">
              Learning Spaces Across DELFORD
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              Six interconnected learning environments supporting inquiry, literacy,
              creative expression, wellness, and community care.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_LIFE_ITEMS.map((space) => {
              const media = SCHOOL_MEDIA[space.mediaKey];
              return (
                <Card key={space.id} size="lg" hoverable className="overflow-hidden">
                  <MediaFrame
                    src={media.src}
                    alt={media.alt}
                    fallbackTitle={space.title}
                    width={1200}
                    height={750}
                    className="aspect-[16/10] w-full border-b border-[#174B78]/10"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                      {space.category}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                      {space.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {space.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Section 2: Student Care, Safety & Transport (cream outer with full-width soft-green card) */}
      <Section id="sports-safety" bg="cream" ariaLabelledBy="care-safety-heading">
        <Container>
          <div className="rounded-3xl border border-[#2E8B57]/20 bg-[#EDF5EA] p-7 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="dps-eyebrow text-[#2E8B57]">STUDENT CARE &amp; SAFETY</p>
                <h2 id="care-safety-heading" className="dps-h2 mt-2 text-[#174B78]">
                  Student Care, Safety &amp; Transport
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-[#4B5563]">
                  Campus routines prioritise student safety, clean surroundings, and clear
                  communication with families from arrival through dispersal.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#12263A]">
                  {CARE_SAFETY_BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E8B57]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <OfficeConfirmNote
                  detail="Specific school bus routes, pickup points, and campus visiting hours:"
                  className="mt-6 bg-white"
                />
              </div>

              <div className="rounded-2xl border border-[#174B78]/10 bg-white p-6 lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                  Explore Further
                </p>
                <ul className="mt-4 space-y-3 text-sm font-semibold text-[#174B78]">
                  <li>
                    <Link
                      to="/activities"
                      className="flex items-center justify-between py-1 hover:text-[#2E8B57]"
                    >
                      <span>Co-Curricular Activities</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                  <li className="border-t border-[#174B78]/10 pt-3">
                    <Link
                      to="/gallery"
                      className="flex items-center justify-between py-1 hover:text-[#2E8B57]"
                    >
                      <span>Campus Photo Gallery</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                  <li className="border-t border-[#174B78]/10 pt-3">
                    <Link
                      to="/admissions"
                      className="flex items-center justify-between py-1 hover:text-[#2E8B57]"
                    >
                      <span>Admissions Guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>

                <div className="mt-6 pt-2">
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => openEnquiry()}
                  >
                    <span>Schedule a Visit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCtaBand bg="white" onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
