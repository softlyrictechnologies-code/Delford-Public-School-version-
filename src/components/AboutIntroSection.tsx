import { ArrowRight } from 'lucide-react';
import { SCHOOL_MEDIA } from '../data/media';
import { SCHOOL_INFO } from '../data/school';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { MediaFrame } from './MediaFrame';
import { Button } from './ui/Button';

export function AboutIntroSection() {
  return (
    <Section id="about-intro" bg="white" ariaLabelledBy="about-intro-heading">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Framed 4:5 Portrait Photo with Offset Gold Outline */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 inset-0 translate-x-1 translate-y-1 rounded-3xl border-2 border-[#E8B64A]/65"
              />
              <div className="relative overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
                <MediaFrame
                  src={SCHOOL_MEDIA.teachersStudents.src}
                  alt={SCHOOL_MEDIA.teachersStudents.alt}
                  fallbackTitle={SCHOOL_INFO.name}
                  width={900}
                  height={1125}
                  className="aspect-[4/5] w-full"
                />
              </div>
            </div>
          </div>

          {/* Right: Verified Story & LEARN · LEAD · GROW Box */}
          <div className="lg:col-span-7">
            <p className="dps-eyebrow text-[#B96B45]">
              {SCHOOL_INFO.shortLocation}
            </p>

            <h2
              id="about-intro-heading"
              className="dps-h2 mt-2 text-[#174B78]"
            >
              Rooted in Pattukkottai, Focused on Every Child&apos;s Future
            </h2>

            <p className="dps-prose-measure mt-4 text-base leading-[1.7] text-[#4B5563]">
              {SCHOOL_INFO.name} (formerly {SCHOOL_INFO.previousName}) welcomes learners
              from Pre-KG through Class 12 into calm, attentive classrooms where
              conceptual clarity, fluent English and strong Tamil, and grounded character
              grow side by side every day.
            </p>

            <div className="mt-6 rounded-2xl border border-[#E8B64A]/40 bg-[#F8ECD8] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#174B78]">
                LEARN · LEAD · GROW
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#12263A]">
                Our educational rhythm moves from attentive teaching to student ownership
                and steady personal growth—developing children, not just students.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" to="/about">
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" size="lg" to="/contact">
                <span>Visit Campus</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
