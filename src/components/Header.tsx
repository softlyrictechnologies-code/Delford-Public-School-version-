import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../data/nav';
import { DelfordLogo } from './DelfordLogo';
import { MobileDrawer } from './layout/MobileDrawer';
import { Button } from './ui/Button';

interface HeaderProps {
  onOpenEnquiry: (defaultClass?: string) => void;
}

export function Header({ onOpenEnquiry }: HeaderProps) {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCloseDropdown = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleOpenDropdown = (id: string) => {
    cancelCloseTimer();
    setOpenDropdown(id);
  };

  const isRouteActive = (targetPath: string) => {
    const cleanPath = targetPath.split('#')[0] || '/';
    if (cleanPath === '/') return pathname === '/';
    return pathname === cleanPath || pathname.startsWith(`${cleanPath}/`);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full border-b border-[#174B78]/10 bg-white/90 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_12px_32px_-16px_rgba(23,75,120,0.18)]' : ''
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-5 md:px-8 lg:px-10">
          {/* Left: Official Logo */}
          <Link
            to="/"
            aria-label="DELFORD Public School – Homepage"
            className="inline-flex min-w-0 items-center rounded-xl py-1 lg:shrink-0"
          >
            <DelfordLogo />
          </Link>

          {/* Center: Navigation Items */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const active =
                (item.to ? isRouteActive(item.to) : false) ||
                Boolean(item.children?.some((child) => isRouteActive(child.to)));

              if (!hasChildren) {
                return (
                  <Link
                    key={item.id}
                    to={item.to ?? '/'}
                    aria-current={active ? 'page' : undefined}
                    className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'font-semibold text-[#174B78] underline decoration-[#E8B64A] decoration-2 underline-offset-8'
                        : 'text-[#4B5563] hover:text-[#174B78]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => handleOpenDropdown(item.id)}
                  onMouseLeave={scheduleCloseDropdown}
                  onFocusCapture={() => handleOpenDropdown(item.id)}
                  onBlurCapture={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      scheduleCloseDropdown();
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                    }
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active || isOpen
                        ? 'font-semibold text-[#174B78]'
                        : 'text-[#4B5563] hover:text-[#174B78]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#2E8B57]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && item.children && (
                    <div
                      role="menu"
                      aria-label={`${item.label} menu`}
                      className="absolute left-0 top-full w-72 pt-2"
                    >
                      <div className="rounded-2xl border border-[#174B78]/12 bg-white p-2 shadow-xl shadow-[#174B78]/12">
                        {item.children.map((child) => {
                          const childActive = isRouteActive(child.to);
                          return (
                            <Link
                              key={child.id}
                              to={child.to}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                                childActive
                                  ? 'bg-[#EDF5EA] text-[#174B78]'
                                  : 'text-[#12263A] hover:bg-[#FFF9EF]'
                              }`}
                            >
                              <span className="block text-sm font-semibold text-[#174B78]">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-[#6B7280]">
                                {child.description}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Primary Enquire Now CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-3">
            <Button
              variant="primary"
              onClick={() => onOpenEnquiry()}
              className="hidden sm:inline-flex"
            >
              Enquire Now
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#174B78]/25 bg-[#FAFBFD] text-[#174B78] shadow-xs transition-colors hover:bg-[#FFF9EF] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenEnquiry={() => onOpenEnquiry()}
        isRouteActive={isRouteActive}
      />
    </>
  );
}
