import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SCHOOL_MEDIA } from '../data/media';
import { LEARNING_LIFE_ITEMS } from '../data/school';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { MediaFrame } from './MediaFrame';

export function LearningLifeSection() {
  return (
    <Section id="learning-and-life" bg="cream" ariaLabelledBy="learning-life-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="dps-eyebrow text-[#B96B45]">LEARNING &amp; CAMPUS LIFE</p>
          <h2 id="learning-life-heading" className="dps-h2 mt-2 text-[#174B78]">
            Spaces Where Curiosity Comes Alive
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
            Sunlit classrooms, science discovery labs, quiet library corners, arts,
            music, and outdoor campus lawns come together in everyday school life.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_LIFE_ITEMS.map((item) => {
            const media = SCHOOL_MEDIA[item.mediaKey];
            return (
              <Link
                key={item.id}
                to={item.to}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)] transition-all duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <MediaFrame
                    src={media.src}
                    alt={media.alt}
                    fallbackTitle={item.title}
                    width={1200}
                    height={750}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Soft Navy Contrast Overlay + Bottom Label */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2C49]/85 via-[#0D2C49]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8B64A]">
                      {item.category}
                    </p>
                    <h3 className="mt-1 flex items-center justify-between gap-2 text-lg font-bold text-white">
                      <span>{item.title}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#E8B64A] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </h3>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/facilities"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
          >
            <span>Explore Campus &amp; Facilities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
