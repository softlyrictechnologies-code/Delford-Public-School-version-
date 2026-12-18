import { Link } from 'react-router-dom';
import { useScrollSpy } from '../../hooks/useScrollSpy';

export interface AnchorBarItem {
  id: string;
  label: string;
  to?: string;
}

interface AnchorBarProps {
  items: AnchorBarItem[];
  ariaLabel: string;
}

/**
 * Sticky secondary navigation positioned below the 80px site header.
 * Highlights the active section automatically using useScrollSpy.
 */
export function AnchorBar({ items, ariaLabel }: AnchorBarProps) {
  const spyIds = items.filter((item) => !item.to).map((item) => item.id);
  const activeId = useScrollSpy(spyIds);

  return (
    <nav
      aria-label={ariaLabel}
      className="sticky top-20 z-30 border-b border-[#174B78]/10 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center gap-2 overflow-x-auto px-5 py-2.5 md:px-8 lg:px-10">
        {items.map((item) => {
          if (item.to) {
            return (
              <Link
                key={item.id}
                to={item.to}
                className="inline-flex min-h-[40px] items-center rounded-lg px-3 py-1.5 text-sm font-semibold text-[#174B78] transition-colors hover:bg-[#FFF9EF] hover:text-[#2E8B57] whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            );
          }

          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? 'location' : undefined}
              className={`inline-flex min-h-[40px] items-center rounded-lg px-3 py-1.5 text-sm transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#EAF3F8] font-semibold text-[#174B78]'
                  : 'font-medium text-[#4B5563] hover:bg-[#FAFBFD] hover:text-[#174B78]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
