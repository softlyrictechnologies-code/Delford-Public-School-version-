import {
  BookOpen,
  Compass,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SCHOOL_MEDIA } from '../data/media';
import { PROMISE_VALUES, SCHOOL_INFO, type PromiseValue } from '../data/school';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { MediaFrame } from './MediaFrame';
import { Card } from './ui/Card';

function PromiseIcon({ name }: { name: PromiseValue['iconName'] }) {
  const props = { className: 'h-5 w-5', strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (name) {
    case 'book':
      return <BookOpen {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'message':
      return <MessageCircle {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

const ACCENT_STYLES: Record<
  PromiseValue['accent'],
  { iconBg: string; iconText: string }
> = {
  navy: {
    iconBg: 'bg-[#EAF3F8]',
    iconText: 'text-[#174B78]',
  },
  green: {
    iconBg: 'bg-[#EDF5EA]',
    iconText: 'text-[#2E8B57]',
  },
  gold: {
    iconBg: 'bg-[#F8ECD8]',
    iconText: 'text-[#C8962C]',
  },
  orange: {
    iconBg: 'bg-[#FFF3E8]',
    iconText: 'text-[#E07A28]',
  },
};

export function OurPromiseSection() {
  return (
    <Section id="our-promise" bg="cream" ariaLabelledBy="our-promise-heading">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 cols: Display Quote + Rounded Learning Desk Photo */}
          <div className="lg:col-span-5">
            <p className="dps-eyebrow text-[#B96B45]">OUR PROMISE</p>
            <h2
              id="our-promise-heading"
              className="dps-h2 mt-2 text-[#174B78]"
            >
              &ldquo;{SCHOOL_INFO.coreMessage}&rdquo;
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#4B5563]">
              At {SCHOOL_INFO.name} in {SCHOOL_INFO.location}, clear conceptual
              foundations go hand in hand with attentive mentorship, bilingual voice,
              and everyday kindness.
            </p>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white p-2 shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
              <MediaFrame
                src={SCHOOL_MEDIA.promiseDesk.src}
                alt={SCHOOL_MEDIA.promiseDesk.alt}
                fallbackTitle="DELFORD Learning Desk"
                width={1200}
                height={750}
                className="aspect-[16/10] w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Right 7 cols: 2x3 Equal-Height Icon Value Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {PROMISE_VALUES.map((item) => {
              const style = ACCENT_STYLES[item.accent];
              return (
                <Card key={item.id} size="sm" hoverable className="p-6">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${style.iconBg} ${style.iconText}`}
                  >
                    <PromiseIcon name={item.iconName} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#174B78]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
