import { Suspense, lazy } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from './components/layout/Container';
import { FEATURES } from './config/features';
import { usePageSeo } from './hooks/usePageSeo';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/public/HomePage';

const AboutPage = lazy(() =>
  import('./pages/public/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const AcademicsPage = lazy(() =>
  import('./pages/public/AcademicsPage').then((m) => ({ default: m.AcademicsPage }))
);
const OurPeoplePage = lazy(() =>
  import('./pages/public/OurPeoplePage').then((m) => ({ default: m.OurPeoplePage }))
);
const CampusPage = lazy(() =>
  import('./pages/public/CampusPage').then((m) => ({ default: m.CampusPage }))
);
const AdmissionsPage = lazy(() =>
  import('./pages/public/AdmissionsPage').then((m) => ({ default: m.AdmissionsPage }))
);
const EventsPage = lazy(() =>
  import('./pages/public/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const EventDetailPage = lazy(() =>
  import('./pages/public/EventDetailPage').then((m) => ({ default: m.EventDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/public/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ActivitiesPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({ default: m.ActivitiesPage }))
);
const ActivityDetailPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({
    default: m.ActivityDetailPage,
  }))
);
const GalleryPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({ default: m.GalleryPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({
    default: m.AchievementsPage,
  }))
);
const NewsPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({ default: m.NewsPage }))
);
const ResultsPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({ default: m.ResultsPage }))
);
const CareersPage = lazy(() =>
  import('./pages/public/SupportingPages').then((m) => ({ default: m.CareersPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/public/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/public/LegalPages').then((m) => ({ default: m.TermsPage }))
);

declare const __ADMIN_FEATURE_ENABLED__: boolean;

// Only code-split and bundle AdminPortalShell when "/admin" is explicitly enabled.
const AdminPortalShell =
  __ADMIN_FEATURE_ENABLED__ && FEATURES['/admin']
    ? lazy(() =>
        import('./pages/admin/AdminPortalShell').then((m) => ({
          default: m.AdminPortalShell,
        }))
      )
    : null;

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-[#174B78]/20 border-t-[#174B78]"
          aria-hidden="true"
        />
        <p className="text-xs font-medium text-[#6B7280]">Loading page…</p>
      </div>
    </div>
  );
}

function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found – DELFORD Public School, Pattukkottai',
    description:
      'The page you requested could not be found on the DELFORD Public School website.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="relative overflow-hidden bg-[#FFF9EF] py-20 md:py-28">
      <Container className="relative text-center">
        <div className="mx-auto max-w-xl">
          <svg
            aria-hidden="true"
            viewBox="0 0 180 96"
            className="mx-auto h-20 w-auto text-[#174B78]/25"
          >
            <path
              d="M20 92 V46 C20 22 42 6 68 6 C94 6 116 22 116 46 V92"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M64 92 V50 C64 28 84 12 108 12 C132 12 152 28 152 50 V92"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>

          <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-[#B96B45] tabular-nums">
            404 · Page Not Found
          </p>
          <h1 className="dps-h1 mt-2 text-[#174B78]">
            We Couldn&rsquo;t Find That Page
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            The page you requested may have moved or is not available on the DELFORD
            Public School website.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#174B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10375A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/admissions"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-5 py-3 text-sm font-semibold text-[#174B78] transition-colors hover:border-[#174B78]"
            >
              <span>Admissions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-5 py-3 text-sm font-semibold text-[#174B78] transition-colors hover:border-[#174B78]"
            >
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          {/* Dedicated Isolated Admin Portal Layout (enabled only when FEATURES['/admin'] is true) */}
          {AdminPortalShell && (
            <Route path="/admin/*" element={<AdminPortalShell />} />
          )}

          {/* Shared Public Website Layout */}
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/people" element={<OurPeoplePage />} />
            <Route path="/facilities" element={<CampusPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/activities/:slug" element={<ActivityDetailPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/achievements/:slug" element={<AchievementsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/gallery/:slug" element={<GalleryPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
