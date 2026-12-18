import { useState, type ReactNode } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Calendar,
  Database,
  FileText,
  Image,
  LayoutDashboard,
  Lock,
  Mail,
  Menu,
  Newspaper,
  Settings,
  X,
} from 'lucide-react';
import { DelfordLogo } from '../../components/DelfordLogo';
import { SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';

interface AdminNavItem {
  to: string;
  label: string;
  description: string;
  icon: ReactNode;
  end?: boolean;
}

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    to: '/admin',
    end: true,
    label: 'Dashboard Overview',
    description: 'Overview metrics across published collections and enquiry queues.',
    icon: <LayoutDashboard className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/events',
    label: 'Events',
    description: 'Draft, publish, feature, and archive school calendar events.',
    icon: <Calendar className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/achievements',
    label: 'Achievements',
    description: 'Manage verified academic, sports, and cultural student awards.',
    icon: <Award className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/gallery',
    label: 'Gallery',
    description: 'Publish approved event albums and campus photography collections.',
    icon: <Image className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/updates',
    label: 'Activities, News & Announcements',
    description: 'Publish parent circulars, school notices, and activity updates.',
    icon: <Newspaper className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/enquiries',
    label: 'Enquiries',
    description: 'Review admission and general contact enquiries with status tracking.',
    icon: <Mail className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/pages',
    label: 'Careers, Results & Pages',
    description: 'Update approved institutional summaries, openings, and editable copy.',
    icon: <FileText className="h-4 w-4" aria-hidden="true" />,
  },
  {
    to: '/admin/settings',
    label: 'Media Library, Users & Settings',
    description: 'Configure authorized administrator accounts and site metadata.',
    icon: <Settings className="h-4 w-4" aria-hidden="true" />,
  },
];

const DASHBOARD_KPI_LABELS = [
  'Published Events',
  'Upcoming Events',
  'Verified Achievements',
  'Gallery Albums',
  'Published News',
  'New Enquiries',
  'Open Careers',
  'Authorized Admins',
];

function ConnectFirebaseNotice({
  moduleTitle,
  moduleDescription,
}: {
  moduleTitle: string;
  moduleDescription: string;
}) {
  return (
    <div className="rounded-3xl border border-[#174B78]/12 bg-white p-7 shadow-sm sm:p-9">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F8] text-[#174B78]">
          <Database className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B96B45]">
            FIREBASE CMS INTEGRATION REQUIRED
          </p>
          <h2 className="mt-1.5 text-xl font-bold text-[#174B78]">
            Connect Firebase to enable {moduleTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
            {moduleDescription} Provision Firebase Authentication, Cloud Firestore,
            and security rules so only verified DELFORD administrators can read or
            modify private records.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-[#FAFBFD] px-4 py-3 text-xs text-[#4B5563]">
            <Lock className="h-4 w-4 shrink-0 text-[#2E8B57]" aria-hidden="true" />
            <span>
              Zero client-side credentials or unauthenticated admin mutations are enabled.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardOverviewModule() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#174B78]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          Live collection metrics populate once Firebase Firestore is connected.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DASHBOARD_KPI_LABELS.map((label) => (
          <div
            key={label}
            className="rounded-2xl border border-[#174B78]/10 bg-white p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              {label}
            </p>
            <p className="mt-3 text-3xl font-bold text-[#174B78] tabular-nums">—</p>
          </div>
        ))}
      </div>

      <ConnectFirebaseNotice
        moduleTitle="Dashboard Overview"
        moduleDescription="Connect Firebase to enable real-time KPI counts, enquiry inbox alerts, and editorial publishing workflows."
      />
    </div>
  );
}

function AdminModuleView({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#174B78]">{title}</h1>
        <p className="mt-1 text-sm text-[#4B5563]">{description}</p>
      </div>

      <ConnectFirebaseNotice
        moduleTitle={title}
        moduleDescription={description}
      />
    </div>
  );
}

export function AdminPortalShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  usePageSeo({
    title: 'Admin Portal – DELFORD Public School, Pattukkottai',
    description:
      'Protected school administrator workspace for DELFORD Public School website content and enquiries.',
    path: '/admin',
    noindex: true,
  });

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Admin portal modules" className="space-y-1">
      {ADMIN_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-[#174B78] text-white'
                : 'text-[#374151] hover:bg-[#EAF3F8]/70 hover:text-[#174B78]'
            }`
          }
        >
          {item.icon}
          <span className="truncate">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#FAFBFD] text-[#4B5563]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col border-r border-[#174B78]/10 bg-white lg:flex">
        <div className="flex h-20 items-center border-b border-[#174B78]/10 px-6">
          <Link to="/" aria-label="Return to DELFORD Public School Website">
            <DelfordLogo showSubLabel />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-[#6B7280]">
            Admin Modules
          </p>
          {renderNavLinks()}
        </div>

        <div className="border-t border-[#174B78]/10 p-4">
          <Link
            to="/"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-4 py-2 text-sm font-semibold text-[#174B78] hover:bg-[#FAFBFD]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Public Website</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
        >
          <div
            className="fixed inset-0 bg-[#0D2C49]/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-[#174B78]/10 px-4">
              <DelfordLogo showSubLabel />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close admin menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#174B78] hover:bg-[#FAFBFD]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {renderNavLinks(() => setSidebarOpen(false))}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#174B78]/10 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#174B78]/15 text-[#174B78] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                {SCHOOL_INFO.name}
              </p>
              <p className="text-sm font-bold text-[#174B78]">
                Administration Workspace
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#174B78]/20 px-4 py-2 text-sm font-semibold text-[#174B78] hover:bg-[#FAFBFD]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Site</span>
          </Link>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-5 sm:p-8">
          <Routes>
            <Route index element={<DashboardOverviewModule />} />
            <Route
              path="events"
              element={
                <AdminModuleView
                  title="Events"
                  description="Draft, publish, feature, and archive school calendar events."
                />
              }
            />
            <Route
              path="achievements"
              element={
                <AdminModuleView
                  title="Achievements"
                  description="Manage verified academic, sports, and cultural student awards."
                />
              }
            />
            <Route
              path="gallery"
              element={
                <AdminModuleView
                  title="Gallery"
                  description="Publish approved event albums and campus photography collections."
                />
              }
            />
            <Route
              path="updates"
              element={
                <AdminModuleView
                  title="Activities, News & Announcements"
                  description="Publish parent circulars, school notices, and activity updates."
                />
              }
            />
            <Route
              path="enquiries"
              element={
                <AdminModuleView
                  title="Enquiries"
                  description="Review admission and general contact enquiries with status tracking."
                />
              }
            />
            <Route
              path="pages"
              element={
                <AdminModuleView
                  title="Careers, Results & Pages"
                  description="Update approved institutional summaries, openings, and editable copy."
                />
              }
            />
            <Route
              path="settings"
              element={
                <AdminModuleView
                  title="Media Library, Users & Settings"
                  description="Configure authorized administrator accounts and site metadata."
                />
              }
            />
            <Route path="*" element={<DashboardOverviewModule />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
