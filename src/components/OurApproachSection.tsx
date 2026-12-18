import { ArrowRight } from 'lucide-react';
import { APPROACH_PILLARS } from '../data/school';
import { Container } from './layout/Container';
import { Section } from './layout/Section';

export function OurApproachSection() {
  return (
    <Section id="our-approach" bg="white" ariaLabelledBy="our-approach-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="dps-eyebrow text-[#2E8B57]">OUR APPROACH</p>
          <h2 id="our-approach-heading" className="dps-h2 mt-2 text-[#174B78]">
            Learn · Lead · Grow
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
            Our daily educational cycle moves from attentive teaching to student ownership
            and lasting personal maturity.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-4">
          {APPROACH_PILLARS.map((pillar, index) => {
            const isLead = Boolean(pillar.featured);
            return (
              <div key={pillar.id} className="contents">
                <article
                  className={`flex h-full flex-col rounded-3xl p-7 transition-all duration-200 ${
                    isLead
                      ? 'border border-[#E07A28]/35 shadow-[0_24px_60px_-24px_rgba(224,122,40,0.28)] lg:scale-[1.03]'
                      : 'border border-[#174B78]/10 shadow-[0_24px_60px_-28px_rgba(23,75,120,0.18)]'
                  }`}
                  style={{ backgroundColor: pillar.softBgHex }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="text-xl font-extrabold tracking-wide"
                      style={{ color: pillar.accentHex }}
                    >
                      {pillar.label}
                    </span>
                    <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#12263A]">
                    {pillar.summary}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-[#4B5563]">
                    {pillar.description}
                  </p>
                </article>

                {index < APPROACH_PILLARS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center text-[#174B78]/40"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
