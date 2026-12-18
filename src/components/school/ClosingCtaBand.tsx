import { ArrowRight, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/school';
import { Container } from '../layout/Container';
import { Section, type SectionBg } from '../layout/Section';
import { Button } from '../ui/Button';

interface ClosingCtaBandProps {
  onOpenEnquiry: () => void;
  bg?: SectionBg;
  title?: string;
  description?: string;
}

export function ClosingCtaBand({
  onOpenEnquiry,
  bg = 'cream',
  title = 'Ready to Explore Admissions at DELFORD?',
  description = `Connect with our school office in ${SCHOOL_INFO.location} to schedule a campus visit or submit an admission enquiry for Pre-KG to Class 12.`,
}: ClosingCtaBandProps) {
  return (
    <Section bg={bg}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#174B78]/10 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="dps-eyebrow text-[#2E8B57]">ADMISSIONS &amp; CAMPUS VISITS</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button variant="primary" size="lg" onClick={onOpenEnquiry}>
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg" href={SCHOOL_INFO.phoneHref}>
              <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
              <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
