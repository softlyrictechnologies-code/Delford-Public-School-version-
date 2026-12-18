import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { EnquiryModal } from '../components/EnquiryModal';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export interface PublicLayoutOutletContext {
  openEnquiry: (defaultClass?: string) => void;
}

export function PublicLayout() {
  const { pathname, hash } = useLocation();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDefaultClass, setEnquiryDefaultClass] = useState<string | undefined>(
    undefined
  );
  const mainRef = useRef<HTMLElement | null>(null);

  // Scroll to top on route change (or target hash), and restore focus to <main> for accessibility
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  const handleOpenEnquiry = (defaultClass?: string) => {
    setEnquiryDefaultClass(defaultClass);
    setEnquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFBFD] text-[#4B5563]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#174B78] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header onOpenEnquiry={handleOpenEnquiry} />

      <main ref={mainRef} id="main-content" tabIndex={-1} className="flex-1">
        <Outlet
          context={{ openEnquiry: handleOpenEnquiry } satisfies PublicLayoutOutletContext}
        />
      </main>

      <Footer onOpenEnquiry={() => handleOpenEnquiry()} />

      <EnquiryModal
        isOpen={enquiryOpen}
        defaultClass={enquiryDefaultClass}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
