import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centered 1200px layout container with responsive horizontal padding:
 * 20px (mobile) / 32px (md) / 40px (lg).
 */
export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-10 ${className}`}
    >
      {children}
    </div>
  );
}
