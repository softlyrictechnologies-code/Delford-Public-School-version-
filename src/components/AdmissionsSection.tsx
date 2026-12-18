import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { SCHOOL_MEDIA } from '../data/media';
import { SCHOOL_INFO } from '../data/school';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { MediaFrame } from './MediaFrame';
import { Button } from './ui/Button';

interface AdmissionsSectionProps {
  onOpenEnquiry: () => void;
}

export function AdmissionsSection({ onOpenEnquiry }: AdmissionsSectionProps) {
  return (
    <Section id="admissions" bg="cream" ariaLabelledBy="admissions-heading">
      <Container>
        <div className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="lg:col-span-5">
              <MediaFrame
                src={SCHOOL_MEDIA.admissionsCampus.src}
                alt={SCHOOL_MEDIA.admissionsCampus.alt}
                fallbackTitle="DELFORD Public School, Pattukkottai"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="dps-eyebrow text-[#2E8B57]">
                ADMISSIONS · {SCHOOL_INFO.educationLevels}
              </p>

              <h2
                id="admissions-heading"
                className="dps-h2 mt-2 text-[#174B78]"
              >
                Begin Your Child&apos;s Journey at DELFORD Public School
              </h2>

              <p className="mt-4 text-base leading-[1.7] text-[#4B5563]">
                We warmly invite families in {SCHOOL_INFO.location} to visit our campus,
                meet our teachers, explore our five learning stages, and submit an
                admission enquiry.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button variant="primary" size="lg" onClick={onOpenEnquiry}>
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button variant="outline" size="lg" to="/admissions">
                  Admissions Guide
                </Button>

                <Button variant="outline" size="lg" to="/contact">
                  <MapPin className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span>Visit Campus</span>
                </Button>

                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
