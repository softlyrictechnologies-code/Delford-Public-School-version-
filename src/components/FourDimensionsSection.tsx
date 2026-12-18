import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, HeartHandshake, MessageCircle } from 'lucide-react';
import { DPS_DIMENSIONS, type DpsDimension } from '../data/dimensions';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { Card } from './ui/Card';

function DimensionIcon({ name }: { name: DpsDimension['iconName'] }) {
  const props = { className: 'h-5 w-5', strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (name) {
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'message':
      return <MessageCircle {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}

export function FourDimensionsSection() {
  return (
    <Section id="four-dimensions" bg="green-soft" ariaLabelledBy="four-dimensions-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="dps-eyebrow text-[#2E8B57]">FOUR DPS DIMENSIONS</p>
          <h2 id="four-dimensions-heading" className="dps-h2 mt-2 text-[#174B78]">
            Balanced Growth in Mind, Voice &amp; Character
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
            Every school day integrates strong academics with character formation,
            clear English and Tamil expression, and learning beyond the classroom.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {DPS_DIMENSIONS.map((dimension) => (
            <Card key={dimension.id} size="lg" hoverable className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF5EA] text-[#174B78]"
                >
                  <DimensionIcon name={dimension.iconName} />
                </div>
                <span
                  aria-hidden="true"
                  className="text-3xl font-extrabold leading-none text-[#174B78]/15 tabular-nums"
                >
                  {dimension.number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold leading-snug text-[#174B78]">
                {dimension.title}
              </h3>

              {/* Progression Flow Chain */}
              <div
                className="mt-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#12263A]"
                aria-label={`Progression: ${dimension.progression}`}
              >
                {dimension.steps.map((step, idx) => (
                  <span key={step} className="inline-flex items-center gap-1.5">
                    <span className="rounded-lg bg-[#FAFBFD] px-2 py-0.5 border border-[#174B78]/10">
                      {step}
                    </span>
                    {idx < dimension.steps.length - 1 && (
                      <span aria-hidden="true" className="text-[#2E8B57]">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                {dimension.description}
              </p>

              <div className="mt-auto border-t border-[#174B78]/10 pt-4 mt-5">
                <Link
                  to={`/academics#${dimension.anchor}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>Explore Dimension</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
