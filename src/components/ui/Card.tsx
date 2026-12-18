import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  size?: 'lg' | 'sm';
  hoverable?: boolean;
  className?: string;
}

/**
 * Standard equal-height surface card with hairline border and single-level soft navy shadow.
 */
export function Card({
  children,
  size = 'lg',
  hoverable = false,
  className = '',
}: CardProps) {
  const radius = size === 'lg' ? 'rounded-3xl' : 'rounded-2xl';
  const hoverStyles = hoverable
    ? 'transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_28px_64px_-26px_rgba(23,75,120,0.28)]'
    : '';

  return (
    <div
      className={`flex h-full flex-col border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)] ${radius} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
