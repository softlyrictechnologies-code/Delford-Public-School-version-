import { Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { PageBanner } from '../../components/PageBanner';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const LAST_UPDATED = 'December 2026';

const PRIVACY_SECTIONS = [
  { id: 'enquiry-info', label: '1. Information Shared Through Enquiries' },
  { id: 'family-confidentiality', label: '2. Confidentiality of Student & Family Records' },
  { id: 'data-security', label: '3. Data Security & Access Control' },
  { id: 'office-contact', label: '4. Contact the School Office' },
];

const TERMS_SECTIONS = [
  { id: 'informational-purpose', label: '1. Informational Purpose' },
  { id: 'online-enquiries', label: '2. Online Admission Enquiries' },
  { id: 'intellectual-property', label: '3. Intellectual Property' },
  { id: 'office-clarification', label: '4. Clarifications & Updates' },
];

export function PrivacyPolicyPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Privacy Policy – DELFORD Public School, Pattukkottai',
    description:
      'Learn how DELFORD Public School in Pattukkottai protects parent enquiry records, student privacy, and website visitor information.',
    path: '/privacy-policy',
  });

  return (
    <>
      <PageBanner
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description={`How ${SCHOOL_INFO.name} (${SCHOOL_INFO.location}) collects, protects, and uses information shared through ${SCHOOL_INFO.websiteDisplay}.`}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        surface="cream"
      />

      <Section bg="white">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <aside className="rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] p-6 lg:sticky lg:top-28 lg:col-span-4">
              <p className="dps-eyebrow text-[#2E8B57]">ON THIS PAGE</p>
              <p className="mt-1.5 text-xs font-medium text-[#6B7280] tabular-nums">
                Last updated: {LAST_UPDATED}
              </p>
              <nav aria-label="Privacy policy sections" className="mt-4 space-y-2">
                {PRIVACY_SECTIONS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-2.5 py-2 text-sm font-medium text-[#174B78] transition-colors hover:bg-white hover:text-[#2E8B57]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="max-w-[760px] space-y-9 text-[15.5px] leading-[1.8] text-[#4B5563] lg:col-span-8">
              <section id="enquiry-info" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  1. Information Shared Through Enquiries
                </h2>
                <p className="mt-3">
                  When parents or guardians submit an admission enquiry or contact form
                  on {SCHOOL_INFO.websiteDisplay}, we collect only the details provided
                  (such as parent name, student name, phone number, email address,
                  applying class, and enquiry message) so the school office can respond
                  accurately.
                </p>
              </section>

              <section id="family-confidentiality" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  2. Confidentiality of Student &amp; Family Records
                </h2>
                <p className="mt-3">
                  Admission enquiries, contact enquiries, and student personal details
                  are kept strictly private and are never displayed publicly on the
                  website. Student names and photographs in Achievements or Gallery
                  albums are published only with school and parent authorization.
                </p>
              </section>

              <section id="data-security" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  3. Data Security &amp; Access Control
                </h2>
                <p className="mt-3">
                  Website records are stored using strict access controls so only
                  authorized school administrators can view or manage enquiry records and
                  draft content. We do not sell or trade parent contact information to
                  third parties.
                </p>
              </section>

              <section id="office-contact" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  4. Contact the School Office
                </h2>
                <p className="mt-3">
                  To request updates or removal of an enquiry record, please contact the{' '}
                  {SCHOOL_INFO.name} office directly:
                </p>
                <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-[#174B78]">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#2E8B57]"
                  >
                    <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                    <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#2E8B57]"
                  >
                    <Mail className="h-4 w-4 text-[#B96B45]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </div>
              </section>

              <div className="border-t border-[#174B78]/10 pt-6">
                <Link
                  to="/"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

export function TermsPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Terms & Conditions – DELFORD Public School, Pattukkottai',
    description:
      'Website usage terms and institutional disclosures for DELFORD Public School, Pattukkottai, Tamil Nadu.',
    path: '/terms-and-conditions',
  });

  return (
    <>
      <PageBanner
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        description={`Institutional guidelines governing use of ${SCHOOL_INFO.websiteDisplay} and online enquiry submissions.`}
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
        surface="cream"
      />

      <Section bg="white">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <aside className="rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] p-6 lg:sticky lg:top-28 lg:col-span-4">
              <p className="dps-eyebrow text-[#2E8B57]">ON THIS PAGE</p>
              <p className="mt-1.5 text-xs font-medium text-[#6B7280] tabular-nums">
                Last updated: {LAST_UPDATED}
              </p>
              <nav aria-label="Terms and conditions sections" className="mt-4 space-y-2">
                {TERMS_SECTIONS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-2.5 py-2 text-sm font-medium text-[#174B78] transition-colors hover:bg-white hover:text-[#2E8B57]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="max-w-[760px] space-y-9 text-[15.5px] leading-[1.8] text-[#4B5563] lg:col-span-8">
              <section id="informational-purpose" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  1. Informational Purpose
                </h2>
                <p className="mt-3">
                  This website provides institutional, academic, campus, and admission
                  information for {SCHOOL_INFO.name}, {SCHOOL_INFO.location}. Details
                  regarding academic calendars, class-wise schedules, and school-office
                  procedures are maintained by the school administration.
                </p>
              </section>

              <section id="online-enquiries" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  2. Online Admission Enquiries
                </h2>
                <p className="mt-3">
                  Submitting an online admission enquiry initiates communication with
                  our admissions desk and does not constitute confirmed seat allotment.
                  Final eligibility, document verification, and admission confirmation
                  are completed directly at the school office.
                </p>
              </section>

              <section id="intellectual-property" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  3. Intellectual Property
                </h2>
                <p className="mt-3">
                  The DELFORD Public School name, official emblem, tagline (&ldquo;
                  {SCHOOL_INFO.tagline}&rdquo;), school photography, and published
                  circulars belong to {SCHOOL_INFO.name} and may not be reproduced
                  without permission.
                </p>
              </section>

              <section id="office-clarification" className="scroll-mt-32">
                <h2 className="text-xl font-bold text-[#174B78]">
                  4. Clarifications &amp; Updates
                </h2>
                <p className="mt-3">
                  Families seeking official confirmation of campus address, admission
                  timelines, fee schedules, or board subject streams are encouraged to
                  contact the school office directly at{' '}
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="font-semibold text-[#174B78] hover:underline tabular-nums"
                  >
                    {SCHOOL_INFO.phoneDisplay}
                  </a>{' '}
                  or{' '}
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="font-semibold text-[#174B78] hover:underline"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                  .
                </p>
              </section>

              <div className="border-t border-[#174B78]/10 pt-6">
                <Link
                  to="/"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
