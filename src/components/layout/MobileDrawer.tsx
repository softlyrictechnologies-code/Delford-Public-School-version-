import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/nav';
import { SCHOOL_INFO } from '../../data/school';
import { Button } from '../ui/Button';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry: () => void;
  isRouteActive: (path: string) => boolean;
}

export function MobileDrawer({
  isOpen,
  onClose,
  onOpenEnquiry,
  isRouteActive,
}: MobileDrawerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 top-20 z-40 flex h-[calc(100vh-80px)] flex-col bg-white lg:hidden"
    >
      <div className="flex items-center justify-between border-b border-[#174B78]/10 px-5 py-3">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
          Navigation
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#174B78]/15 text-[#174B78] hover:bg-[#FFF9EF] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex-1 overflow-y-auto px-5 py-4 space-y-1.5"
      >
        {PRIMARY_NAV_ITEMS.map((item) => {
          const hasChildren = Boolean(item.children && item.children.length > 0);
          const active =
            (item.to ? isRouteActive(item.to) : false) ||
            Boolean(item.children?.some((c) => isRouteActive(c.to)));

          if (!hasChildren) {
            return (
              <Link
                key={item.id}
                to={item.to ?? '/'}
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium ${
                  active
                    ? 'bg-[#FFF9EF] font-semibold text-[#174B78]'
                    : 'text-[#4B5563] hover:bg-[#FAFBFD] hover:text-[#174B78]'
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          }

          const expanded = expandedId === item.id;
          return (
            <div key={item.id} className="rounded-xl">
              <button
                type="button"
                onClick={() =>
                  setExpandedId((prev) => (prev === item.id ? null : item.id))
                }
                aria-expanded={expanded}
                className={`flex min-h-[46px] w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-[15px] font-medium cursor-pointer ${
                  active
                    ? 'bg-[#FFF9EF] font-semibold text-[#174B78]'
                    : 'text-[#4B5563] hover:bg-[#FAFBFD] hover:text-[#174B78]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    expanded ? 'rotate-180 text-[#2E8B57]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {expanded && item.children && (
                <div className="mt-1 space-y-1 pl-4">
                  {item.children.map((child) => {
                    const childActive = isRouteActive(child.to);
                    return (
                      <Link
                        key={child.id}
                        to={child.to}
                        onClick={onClose}
                        className={`flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm ${
                          childActive
                            ? 'bg-[#EDF5EA] font-semibold text-[#174B78]'
                            : 'text-[#4B5563] hover:bg-[#FFF9EF] hover:text-[#174B78]'
                        }`}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Sticky Bottom Call + Enquire Now Bar */}
      <div className="grid grid-cols-2 gap-3 border-t border-[#174B78]/10 bg-[#FAFBFD] px-5 py-4">
        <a
          href={SCHOOL_INFO.phoneHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#174B78]"
        >
          <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <Button
          variant="primary"
          onClick={() => {
            onClose();
            onOpenEnquiry();
          }}
          className="w-full"
        >
          Enquire Now
        </Button>
      </div>
    </div>
  );
}
