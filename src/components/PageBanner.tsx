import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Container } from './layout/Container';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  surface?: 'white' | 'cream' | 'soft-green' | 'light-blue';
}

const SURFACE_CLASS: Record<NonNullable<PageBannerProps['surface']>, string> = {
  white: 'bg-white',
  cream: 'bg-[#FFF9EF]',
  'soft-green': 'bg-[#EDF5EA]',
  'light-blue': 'bg-[#EAF3F8]',
};

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
  surface = 'cream',
}: PageBannerProps) {
  return (
    <section
      className={`relative flex min-h-[260px] items-center overflow-hidden border-b border-[#174B78]/10 py-14 md:min-h-[300px] md:py-16 ${SURFACE_CLASS[surface]}`}
    >
      {/* Subtle Tamil verandah-arch contour motif at ~7% opacity */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 220"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto text-[#174B78] opacity-[0.07]"
      >
        <path
          d="M420 220 V115 C420 62 462 24 515 24 C568 24 610 62 610 115 V220"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M585 220 V125 C585 80 622 46 668 46 C714 46 750 80 750 125 V220"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M445 220 V122 C445 84 476 54 515 54 C554 54 585 84 585 122 V220"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>

      <Container className="relative">
        <div className="max-w-[720px]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B7280]"
          >
            <Link to="/" className="hover:text-[#174B78]">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#174B78]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[#174B78]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <p className="dps-eyebrow mt-5 text-[#2E8B57]">{eyebrow}</p>

          <h1 className="dps-h1 mt-2 text-[#174B78]">{title}</h1>

          <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
