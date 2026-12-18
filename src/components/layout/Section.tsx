import type { ReactNode } from 'react';

export type SectionBg = 'white' | 'cream' | 'green-soft' | 'sky-soft';

interface SectionProps {
  id?: string;
  bg?: SectionBg;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
}

const BG_MAP: Record<SectionBg, string> = {
  white: 'bg-white',
  cream: 'bg-[#FFF9EF]',
  'green-soft': 'bg-[#EDF5EA]',
  'sky-soft': 'bg-[#EAF3F8]',
};

/**
 * Standard vertical rhythm wrapper with alternating section backgrounds
 * and scroll-margin-top compensation for sticky Header + AnchorBar.
 */
export function Section({
  id,
  bg = 'white',
  ariaLabelledBy,
  className = '',
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`py-16 md:py-20 lg:py-24 scroll-mt-[140px] ${BG_MAP[bg]} ${className}`}
    >
      {children}
    </section>
  );
}
