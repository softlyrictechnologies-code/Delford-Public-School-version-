import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '../../components/forms/ContactForm';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { PageBanner } from '../../components/PageBanner';
import { OfficeConfirmNote } from '../../components/school/OfficeConfirmNote';
import { Card } from '../../components/ui/Card';
import { SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';

export function ContactPage() {
  usePageSeo({
    title: 'Contact Us | DELFORD Public School, Pattukkottai',
    description:
      'Contact DELFORD Public School in Pattukkottai, Tamil Nadu. Telephone: 04373-226557, Email: DelfordSchool@gmail.com. Schedule a campus visit or send an enquiry.',
    path: '/contact',
  });

  return (
    <>
      <PageBanner
        eyebrow="VISIT DPS · CONTACT US"
        title="Contact DELFORD Public School"
        description={`Reach our school office in ${SCHOOL_INFO.location} by phone, email, or online request to plan a campus visit or ask about admissions.`}
        breadcrumbs={[{ label: 'Contact Us' }]}
        surface="cream"
      />

      {/* Verified Contact Card + Contact & Visit Form (white) */}
      <Section bg="white" ariaLabelledBy="contact-form-heading">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 5 cols: Verified Contact Card */}
            <div className="space-y-6 lg:col-span-5">
              <Card size="lg" className="bg-[#FFF9EF] p-7">
                <p className="dps-eyebrow text-[#2E8B57]">SCHOOL OFFICE</p>
                <h2 className="mt-2 text-xl font-bold text-[#174B78]">
                  {SCHOOL_INFO.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#6B7280]">
                  {SCHOOL_INFO.tagline}
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#4B5563]">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174B78]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#174B78]">
                        {SCHOOL_INFO.location}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">
                        Street address: please confirm with the school office.
                      </p>
                    </div>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="flex items-center gap-3 font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                      <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.emailHref}
                      className="flex items-center gap-3 break-all font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <Globe className="h-4 w-4 text-[#174B78]" aria-hidden="true" />
                      <span>{SCHOOL_INFO.websiteDisplay}</span>
                    </a>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#174B78]/10 pt-5 text-xs font-semibold">
                  <a
                    href={SCHOOL_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[#174B78]/15 bg-white px-3.5 py-2 text-[#174B78] hover:bg-[#EAF3F8]"
                  >
                    Instagram
                  </a>
                  <a
                    href={SCHOOL_INFO.youtubeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[#174B78]/15 bg-white px-3.5 py-2 text-[#174B78] hover:bg-[#EAF3F8]"
                  >
                    YouTube
                  </a>
                </div>
              </Card>

              <OfficeConfirmNote detail="Exact campus street address, gate directions, and working hours:" />
            </div>

            {/* Right 7 cols: Validated Contact & Visit Form */}
            <div className="lg:col-span-7">
              <Card size="lg" className="p-7 sm:p-9">
                <p className="dps-eyebrow text-[#2E8B57]">SEND A MESSAGE</p>
                <h2 id="contact-form-heading" className="dps-h2 mt-2 text-[#174B78]">
                  Contact &amp; Visit Request Form
                </h2>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Request a guided campus tour or ask our school office about admissions
                  and schedules.
                </p>

                <ContactForm />
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Campus Visit Guidance & Map Placeholder (cream) */}
      <Section bg="cream" ariaLabelledBy="campus-visit-guidance-heading">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="dps-eyebrow text-[#B96B45]">CAMPUS VISIT GUIDANCE</p>
              <h2 id="campus-visit-guidance-heading" className="dps-h2 mt-2 text-[#174B78]">
                Planning a Visit to DELFORD
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-[#4B5563]">
                Parents wishing to see classrooms, the science discovery laboratory, and the
                library are encouraged to call ahead or submit a preferred visit date
                above so an educator can welcome your family personally.
              </p>
              <OfficeConfirmNote
                detail="Visiting hours and campus entry directions:"
                className="mt-5 bg-white"
              />
            </div>

            <div className="lg:col-span-6">
              <Card size="lg" className="justify-center bg-[#EAF3F8] p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#174B78] shadow-sm">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#174B78]">
                  Campus Location Map (Pattukkottai)
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
                  An interactive campus map pin will be published here once the school
                  office confirms the official street address.
                </p>
                <p className="mt-4 text-xs font-semibold text-[#174B78] tabular-nums">
                  Office Telephone: {SCHOOL_INFO.phoneDisplay}
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
