import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { AnchorBar, type AnchorBarItem } from '../../components/layout/AnchorBar';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { OfficeConfirmNote } from '../../components/school/OfficeConfirmNote';
import { Accordion } from '../../components/ui/Accordion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ADMISSIONS_FAQS } from '../../data/faqs';
import { SCHOOL_MEDIA } from '../../data/media';
import { SCHOOL_INFO } from '../../data/school';
import { EDUCATION_STAGES } from '../../data/stages';
import { usePageSeo } from '../../hooks/usePageSeo';

const ADMISSIONS_ANCHORS: AnchorBarItem[] = [
  { id: 'why-dps', label: 'Why DPS' },
  { id: 'eligibility', label: 'Stages & Eligibility' },
  { id: 'process', label: 'Admissions Process' },
  { id: 'faqs', label: 'Fees & FAQs' },
  { id: 'apply', label: 'Enquire / Apply' },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Enquire',
    description:
      'Submit the online admission enquiry form or call our Pattukkottai school office to share your child’s grade interest.',
  },
  {
    step: '02',
    title: 'Visit & Interact',
    description:
      'Tour classrooms and learning spaces with your family and meet our educators to discuss your child’s learning stage.',
  },
  {
    step: '03',
    title: 'Submit Documents',
    description:
      'Provide age proof, photographs, and transfer or academic records requested by the admissions desk.',
  },
  {
    step: '04',
    title: 'Confirmation',
    description:
      'Once verification and office formalities are completed, enrolment for the academic year is confirmed.',
  },
];

const WHY_DPS_REASONS = [
  {
    title: 'Whole-Child Focus',
    text: 'We develop children, not just students—balancing conceptual mastery with character and emotional safety.',
  },
  {
    title: 'Fluent English & Strong Tamil',
    text: 'Daily listening, reading, speaking, and writing routines build expressive confidence across both languages.',
  },
  {
    title: 'Attentive Teacher Mentorship',
    text: 'Educators observe each learner closely and partner transparently with families.',
  },
  {
    title: 'Pre-KG to Class 12 Continuity',
    text: 'Five linked developmental stages ensure steady transitions from early play through Higher Secondary readiness.',
  },
];

export function AdmissionsPage() {
  usePageSeo({
    title: 'Admissions (Pre-KG to Class 12) | DELFORD Public School, Pattukkottai',
    description:
      'Explore DELFORD Public School admissions in Pattukkottai: Why DPS, five learning stages eligibility, admissions process, FAQs, campus visits, and online enquiry.',
    path: '/admissions',
  });

  return (
    <>
      <PageBanner
        eyebrow="ADMISSIONS · PRE-KG TO CLASS 12"
        title="Admissions at DELFORD Public School"
        description={`A clear, supportive admissions pathway for families in ${SCHOOL_INFO.location}—from Early Learning through Higher Secondary.`}
        breadcrumbs={[{ label: 'Admissions' }]}
        surface="cream"
      />

      <AnchorBar items={ADMISSIONS_ANCHORS} ariaLabel="Admissions sections" />

      {/* Section 1: Why DPS (white) */}
      <Section id="why-dps" bg="white" ariaLabelledBy="why-dps-heading">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="dps-eyebrow text-[#2E8B57]">WHY DPS</p>
              <h2 id="why-dps-heading" className="dps-h2 mt-2 text-[#174B78]">
                {SCHOOL_INFO.coreMessage}
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-[#4B5563]">
                Families in Pattukkottai choose DELFORD for calm classrooms, attentive
                educators, bilingual communication, and everyday values that develop
                confident young role models.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {WHY_DPS_REASONS.map((reason) => (
                  <div
                    key={reason.title}
                    className="rounded-2xl border border-[#174B78]/10 bg-[#FAFBFD] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#174B78]">{reason.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      {reason.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button variant="primary" href="#apply">
                  <span>Start Admission Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="outline" to="/contact">
                  <MapPin className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span>Visit Campus</span>
                </Button>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
                <MediaFrame
                  src={SCHOOL_MEDIA.admissionsCampus.src}
                  alt={SCHOOL_MEDIA.admissionsCampus.alt}
                  fallbackTitle="DELFORD Campus"
                  width={1200}
                  height={750}
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 2: Stages & Eligibility (cream) */}
      <Section id="eligibility" bg="cream" ariaLabelledBy="eligibility-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#B96B45]">STAGES &amp; ELIGIBILITY</p>
            <h2 id="eligibility-heading" className="dps-h2 mt-2 text-[#174B78]">
              Entry Across Five Developmental Stages
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
              Overview of our five stages from Early Learning through Higher Secondary.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
            <div className="divide-y divide-[#174B78]/10">
              {EDUCATION_STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="grid grid-cols-1 items-center gap-4 p-6 md:grid-cols-12"
                >
                  <div className="md:col-span-4">
                    <p className="text-xs font-bold text-[#2E8B57] tabular-nums">
                      Stage {stage.index}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#174B78]">
                      {stage.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#B96B45] tabular-nums">
                      {stage.classInfo}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4B5563] md:col-span-6">
                    {stage.description}
                  </p>

                  <div className="md:col-span-2 md:text-right">
                    <Link
                      to={`/academics#${stage.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <span>Stage Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <OfficeConfirmNote
            detail="Exact age cut-off dates, Class 1–5 placement guidelines, curriculum board details, and available Higher Secondary streams are confirmed directly."
            className="mt-6"
          />
        </Container>
      </Section>

      {/* Section 3: Admissions Process (white, horizontal 4-step stepper) */}
      <Section id="process" bg="white" ariaLabelledBy="process-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">ADMISSIONS PROCESS</p>
            <h2 id="process-heading" className="dps-h2 mt-2 text-[#174B78]">
              Four Clear Steps to Enrolment
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item) => (
              <li key={item.step} className="h-full">
                <Card size="sm" className="p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3F8] text-xs font-bold text-[#174B78] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#174B78]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </Card>
              </li>
            ))}
          </ol>

          <OfficeConfirmNote
            detail="Required admission forms, interaction schedules, and document verification specifics are provided directly during office hours."
            className="mt-6"
          />
        </Container>
      </Section>

      {/* Section 4: Fees & FAQs (green-soft) */}
      <Section id="faqs" bg="green-soft" ariaLabelledBy="faqs-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="dps-eyebrow text-[#2E8B57]">FEES &amp; FAQS</p>
              <h2 id="faqs-heading" className="dps-h2 mt-2 text-[#174B78]">
                Fee Details &amp; Parent Questions
              </h2>
              <p className="mt-4 text-base font-semibold text-[#12263A]">
                Fee details are shared by the school office.
              </p>
              <p className="mt-2 text-sm leading-[1.7] text-[#4B5563]">
                Our Pattukkottai admissions desk provides exact, up-to-date grade-wise
                fee schedules directly so families have clear information.
              </p>

              <OfficeConfirmNote
                detail="Annual fee structure and transport options vary by grade and route."
                className="mt-5"
              />

              <div className="mt-6 rounded-2xl border border-[#174B78]/10 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                  Admissions Desk
                </p>
                <div className="mt-3 space-y-2.5 text-sm font-semibold text-[#174B78]">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="flex items-center gap-2 hover:text-[#2E8B57]"
                  >
                    <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                    <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="flex items-center gap-2 break-all hover:text-[#2E8B57]"
                  >
                    <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Accordion
                items={ADMISSIONS_FAQS.map((f) => ({
                  id: f.id,
                  question: f.q,
                  answer: f.a,
                }))}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 5: Inline Enquire / Apply beside Contact Card (white) */}
      <Section id="apply" bg="white" ariaLabelledBy="apply-heading">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] p-6 sm:p-9">
                <p className="dps-eyebrow text-[#2E8B57]">ENQUIRE &amp; APPLY</p>
                <h2 id="apply-heading" className="dps-h2 mt-2 text-[#174B78]">
                  Online Admission Enquiry
                </h2>
                <p className="mt-2 mb-6 text-sm leading-relaxed text-[#4B5563]">
                  Share your details and our school office will reach out to guide you
                  through campus visits and admission steps.
                </p>

                <EnquiryForm doneLabel="Submit Another Enquiry" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card size="lg" className="bg-[#FFF9EF] p-7 sm:p-9">
                <p className="dps-eyebrow text-[#B96B45]">DIRECT OFFICE CONTACT</p>
                <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                  Prefer Speaking with Us Directly?
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#4B5563]">
                  Parents are welcome to call or visit the {SCHOOL_INFO.name} office in{' '}
                  {SCHOOL_INFO.location} for immediate guidance on class placement, board
                  options, and visit timings.
                </p>

                <ul className="mt-6 space-y-3 text-sm font-semibold text-[#174B78]">
                  <li>
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="inline-flex items-center gap-2.5 hover:text-[#2E8B57]"
                    >
                      <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                      <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.emailHref}
                      className="inline-flex items-center gap-2.5 break-all hover:text-[#2E8B57]"
                    >
                      <Mail className="h-4 w-4 text-[#B96B45]" aria-hidden="true" />
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5 font-medium text-[#4B5563]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174B78]"
                      aria-hidden="true"
                    />
                    <span>{SCHOOL_INFO.location}</span>
                  </li>
                </ul>

                <OfficeConfirmNote
                  detail="Exact campus street address and visiting hours:"
                  className="mt-6 bg-white"
                />
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
