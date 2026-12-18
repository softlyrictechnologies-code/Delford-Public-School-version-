import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EDUCATION_STAGES, type EducationStage } from '../data/stages';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { StageArtwork } from './StageArtwork';
import { Card } from './ui/Card';

interface DpsExperienceSectionProps {
  onSelectStage: (stage: EducationStage) => void;
}

export function DpsExperienceSection({ onSelectStage }: DpsExperienceSectionProps) {
  return (
    <Section id="dps-experience" bg="white" ariaLabelledBy="dps-experience-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="dps-eyebrow text-[#2E8B57]">THE DPS EXPERIENCE</p>
          <h2 id="dps-experience-heading" className="dps-h2 mt-2 text-[#174B78]">
            A Seamless Learning Journey from Pre-KG to Class 12
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
            Every developmental stage builds purposefully on the previous one, pairing
            strong academic clarity with whole-child growth.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {EDUCATION_STAGES.map((stage, index) => {
            const isFeatured = index < 2;
            const colSpanClass = isFeatured ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <Card
                key={stage.id}
                size="lg"
                hoverable
                className={`overflow-hidden ${colSpanClass}`}
              >
                <div
                  className={`w-full overflow-hidden border-b border-[#174B78]/10 ${
                    isFeatured ? 'aspect-[16/8]' : 'aspect-[16/9]'
                  }`}
                >
                  <StageArtwork stageId={stage.id} title={stage.title} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2E8B57] tabular-nums">
                    <span>Stage {stage.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B96B45]">{stage.classInfo}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                    {stage.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#174B78]/10 pt-5 mt-6">
                    <button
                      type="button"
                      onClick={() => onSelectStage(stage)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] cursor-pointer"
                    >
                      <span>Stage Overview</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <Link
                      to={`/academics#${stage.slug}`}
                      className="text-xs font-semibold text-[#6B7280] hover:text-[#174B78]"
                    >
                      Curriculum
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
