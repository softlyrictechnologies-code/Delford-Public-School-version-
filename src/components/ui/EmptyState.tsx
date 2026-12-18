import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
  onCtaClick?: () => void;
  className?: string;
}

/**
 * Designed empty state used across all dynamic feeds and upcoming CMS lists.
 */
export function EmptyState({
  icon,
  title,
  description,
  ctaLabel,
  ctaTo,
  onCtaClick,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] p-7 sm:p-9 ${className}`}
    >
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F8] text-[#174B78]">
            {icon}
          </div>
          <div>
            <h3 className="text-base font-bold text-[#174B78]">{title}</h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
              {description}
            </p>
          </div>
        </div>

        {ctaLabel && ctaTo && (
          <Link
            to={ctaTo}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] transition-colors hover:bg-[#174B78] hover:text-white whitespace-nowrap shrink-0"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}

        {ctaLabel && !ctaTo && onCtaClick && (
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] transition-colors hover:bg-[#174B78] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{ctaLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
