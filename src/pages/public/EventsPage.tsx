import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import { ArrowRight, Calendar, Newspaper, Search } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { EventCard, resolveEventStatus } from '../../components/school/EventCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Pagination } from '../../components/ui/Pagination';
import { SCHOOL_MEDIA } from '../../data/media';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';
import {
  fetchEventsPageData,
  type SchoolEvent,
  type NewsItem,
} from '../../services/contentFeedService';

type EventStatusFilter = 'all' | 'upcoming' | 'past';

const EVENT_CATEGORIES = [
  'Academic',
  'Cultural',
  'Sports',
  'Student Activities',
  'School Celebrations',
  'Parent Engagement',
  'Community',
] as const;

const PAGE_SIZE = 9;

interface ExperienceBlock {
  id: string;
  title: string;
  progression: string;
  to: string;
  imageSrc: string;
  imageAlt: string;
}

const DPS_EXPERIENCE_BLOCKS: ExperienceBlock[] = [
  {
    id: 'holistic-development',
    title: 'HOLISTIC DEVELOPMENT',
    progression: 'Character → Curiosity → Creativity → Confidence.',
    to: '/about',
    imageSrc: SCHOOL_MEDIA.promiseDesk.src,
    imageAlt: SCHOOL_MEDIA.promiseDesk.alt,
  },
  {
    id: 'academic-future-ready',
    title: 'ACADEMIC & FUTURE-READY LEARNING',
    progression: 'Discover → Question → Create → Apply.',
    to: '/academics',
    imageSrc: SCHOOL_MEDIA.smartClassroom.src,
    imageAlt: SCHOOL_MEDIA.smartClassroom.alt,
  },
  {
    id: 'effective-communication',
    title: 'EFFECTIVE COMMUNICATION',
    progression: 'Listen → Speak → Express → Connect.',
    to: '/academics',
    imageSrc: SCHOOL_MEDIA.schoolLibrary.src,
    imageAlt: SCHOOL_MEDIA.schoolLibrary.alt,
  },
  {
    id: 'learning-beyond-classroom',
    title: 'LEARNING BEYOND THE CLASSROOM',
    progression: 'Explore → Participate → Own → Contribute.',
    to: '/activities',
    imageSrc: SCHOOL_MEDIA.admissionsCampus.src,
    imageAlt: SCHOOL_MEDIA.admissionsCampus.alt,
  },
];

function parseStatusParam(value: string | null): EventStatusFilter {
  if (value === 'upcoming' || value === 'past') return value;
  return 'all';
}

function parsePageParam(value: string | null): number {
  const parsed = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function EventsPage() {
  usePageSeo({
    title: 'Events – DELFORD Public School, Pattukkottai',
    description:
      'Discover the events, activities and experiences that bring the DELFORD school community together in Pattukkottai, Tamil Nadu.',
    path: '/events',
  });

  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [searchParams, setSearchParams] = useSearchParams();

  const statusFilter = parseStatusParam(searchParams.get('status'));
  const categoryFilter = searchParams.get('category') || 'all';
  const urlSearch = searchParams.get('q') || '';
  const currentPage = parsePageParam(searchParams.get('page'));

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  // Sync local search input when URL changes via Clear all or browser navigation
  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  // Debounce (250ms) search input sync into URL query string
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === urlSearch) return;
    const timer = window.setTimeout(() => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (trimmed) {
            next.set('q', trimmed);
          } else {
            next.delete('q');
          }
          next.delete('page');
          return next;
        },
        { replace: true }
      );
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput, setSearchParams, urlSearch]);

  useEffect(() => {
    let active = true;
    fetchEventsPageData()
      .then((data) => {
        if (!active) return;
        setEvents(data.events);
        setNewsItems(data.news);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateFilterParam = (key: 'status' | 'category' | 'page', value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value || value === 'all' || (key === 'page' && value === '1')) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        if (key !== 'page') {
          next.delete('page');
        }
        return next;
      },
      { replace: true }
    );
  };

  const filteredEvents = useMemo(() => {
    const query = urlSearch.trim().toLowerCase();

    return events.filter((event) => {
      const resolvedStatus = resolveEventStatus(event);
      if (statusFilter === 'upcoming' && resolvedStatus !== 'Upcoming') return false;
      if (statusFilter === 'past' && resolvedStatus !== 'Completed') return false;

      if (
        categoryFilter !== 'all' &&
        !event.category.toLowerCase().includes(categoryFilter.toLowerCase())
      ) {
        return false;
      }

      if (query) {
        const searchable = [
          event.title,
          event.category,
          event.shortDescription,
          event.venue ?? '',
          event.eventDate,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) return false;
      }

      return true;
    });
  }, [categoryFilter, events, statusFilter, urlSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEvents = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredEvents.slice(start, start + PAGE_SIZE);
  }, [filteredEvents, safePage]);

  const hasActiveFilters =
    statusFilter !== 'all' ||
    categoryFilter !== 'all' ||
    searchInput.trim().length > 0;

  const handleClearAll = () => {
    setSearchInput('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  return (
    <>
      <PageBanner
        eyebrow="CAMPUS CALENDAR"
        title="Events"
        description="Discover the events, activities and experiences that bring the DELFORD school community together."
        breadcrumbs={[{ label: 'Events' }]}
        surface="white"
      />

      {/* Sticky Filter Bar below header */}
      <div
        role="region"
        aria-label="Filter school events"
        className="sticky top-20 z-20 border-b border-[#174B78]/10 bg-white/95 backdrop-blur-md"
      >
        <Container className="py-4">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Segmented Status Buttons + Clear All */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Event timing filter"
                className="inline-flex flex-wrap items-center rounded-xl border border-[#174B78]/15 bg-[#FAFBFD] p-1"
              >
                {(
                  [
                    { value: 'all', label: 'All Events' },
                    { value: 'upcoming', label: 'Upcoming Events' },
                    { value: 'past', label: 'Past Events' },
                  ] as const
                ).map((option) => {
                  const active = statusFilter === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateFilterParam('status', option.value)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[40px] items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                        active
                          ? 'bg-[#174B78] text-white'
                          : 'text-[#174B78] hover:bg-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl px-3 py-2 text-sm font-semibold text-[#B96B45] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Debounced Search + Category Dropdown */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search Events"
                  aria-label="Search Events"
                  className="min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white pl-10 pr-3.5 text-sm text-[#12263A] placeholder:text-[#6B7280] focus:border-[#174B78] focus:outline-none"
                />
              </div>

              <div className="w-full sm:w-52">
                <select
                  value={categoryFilter}
                  onChange={(e) => updateFilterParam('category', e.target.value)}
                  aria-label="Filter events by category"
                  className="min-h-[44px] w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 text-sm text-[#12263A] focus:border-[#174B78] focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {EVENT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Events Directory Grid */}
      <Section bg="white" ariaLabelledBy="events-directory-heading">
        <Container>
          <h2 id="events-directory-heading" className="sr-only">
            Published School Events
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-80 rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD]"
                />
              ))}
            </div>
          ) : paginatedEvents.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>

              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={(page) => updateFilterParam('page', String(page))}
              />
            </>
          ) : events.length === 0 ? (
            <EmptyState
              icon={<Calendar className="h-5 w-5" aria-hidden="true" />}
              title="No school events published yet"
              description="Upcoming and past school events published by DELFORD Public School administrators will appear here automatically with dates, venues, and photographs."
              ctaLabel="Contact School Office"
              ctaTo="/contact"
            />
          ) : (
            <EmptyState
              icon={<Search className="h-5 w-5" aria-hidden="true" />}
              title="No matching events found"
              description="No school events matched your selected filter or search criteria. Clear your filters to view all published events."
              ctaLabel="Clear all filters"
              onCtaClick={handleClearAll}
            />
          )}
        </Container>
      </Section>

      {/* THE DPS EXPERIENCE: LEARNING BEYOND THE CLASSROOM */}
      <Section bg="cream" ariaLabelledBy="dps-experience-band-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">THE DPS EXPERIENCE</p>
            <h2
              id="dps-experience-band-heading"
              className="dps-h2 mt-2 text-[#174B78]"
            >
              LEARNING BEYOND THE CLASSROOM
            </h2>
            <p className="mt-3 text-base leading-[1.7] text-[#4B5563]">
              Discover how experiences, participation and shared activities contribute to
              the development of every child.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {DPS_EXPERIENCE_BLOCKS.map((block) => (
              <Link
                key={block.id}
                to={block.to}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white transition-all hover:-translate-y-0.5 hover:border-[#174B78]/25 hover:shadow-[0_18px_40px_-24px_rgba(23,75,120,0.22)]"
              >
                <MediaFrame
                  src={block.imageSrc}
                  alt={block.imageAlt}
                  fallbackTitle={block.title}
                  width={1280}
                  height={720}
                  className="aspect-video w-full border-b border-[#174B78]/10"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-sm font-bold tracking-wide text-[#174B78]">
                    {block.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {block.progression}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    <span>Explore</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* FROM DELFORD: NEWS & SCHOOL UPDATES */}
      <Section bg="white" ariaLabelledBy="from-delford-news-heading">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="dps-eyebrow text-[#2E8B57]">FROM DELFORD</p>
              <h2
                id="from-delford-news-heading"
                className="dps-h2 mt-2 text-[#174B78]"
              >
                NEWS &amp; SCHOOL UPDATES
              </h2>
            </div>

            <Link
              to="/news"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap shrink-0"
            >
              <span>View All News</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            {loading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="h-64 rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD]"
                  />
                ))}
              </div>
            ) : newsItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {newsItems.slice(0, 3).map((story) => (
                  <article
                    key={story.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white"
                  >
                    {story.coverImageUrl && (
                      <MediaFrame
                        src={story.coverImageUrl}
                        alt={story.title}
                        fallbackTitle={story.title}
                        width={1280}
                        height={720}
                        className="aspect-video w-full border-b border-[#174B78]/10"
                      />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                        {story.publishedDate}
                      </p>
                      <h3 className="mt-2 text-lg font-bold leading-snug text-[#174B78]">
                        {story.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                        {story.shortDescription}
                      </p>
                      <div className="mt-5 border-t border-[#174B78]/10 pt-4">
                        <Link
                          to="/news"
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174B78] hover:text-[#2E8B57]"
                        >
                          <span>READ MORE</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Newspaper className="h-5 w-5" aria-hidden="true" />}
                title="No published news updates yet"
                description="Official circulars, notices, and school updates published by DELFORD Public School will appear here automatically."
                ctaLabel="Visit News & Announcements"
                ctaTo="/news"
              />
            )}
          </div>
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
