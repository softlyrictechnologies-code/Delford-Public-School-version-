import { useEffect, useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Mail,
  Newspaper,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { SCHOOL_MEDIA } from '../../data/media';
import { LEARNING_LIFE_ITEMS, SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';
import {
  contentFeedService,
  type Achievement,
  type GalleryAlbum,
  type NewsItem,
  type ResultSummary,
} from '../../services/contentFeedService';

/* -------------------------------------------------------------------------- */
/* 1. ACTIVITIES & ACTIVITY DETAIL                                            */
/* -------------------------------------------------------------------------- */

export function ActivitiesPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Student Activities – DELFORD Public School, Pattukkottai',
    description:
      'Explore co-curricular activities across smart classrooms, science labs, library, arts, music, sports, yoga, and community life at DELFORD Public School.',
    path: '/activities',
  });

  return (
    <>
      <PageBanner
        eyebrow="LEARNING BEYOND THE CLASSROOM"
        title="Co-Curricular & Student Life Activities"
        description="Explore → Participate → Own → Contribute. Every student is encouraged to build curiosity, teamwork, creativity, and steady confidence beyond textbooks."
        breadcrumbs={[
          { label: 'The DPS Experience', to: '/academics' },
          { label: 'Activities' },
        ]}
        surface="cream"
      />

      <Section bg="white">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_LIFE_ITEMS.map((item) => {
              const media = SCHOOL_MEDIA[item.mediaKey];
              return (
                <Card key={item.id} size="sm" hoverable className="overflow-hidden">
                  <MediaFrame
                    src={media.src}
                    alt={media.alt}
                    fallbackTitle={item.title}
                    width={1280}
                    height={720}
                    className="aspect-video w-full border-b border-[#174B78]/10"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                      {item.category}
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-[#174B78]">
                      {item.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                    <div className="mt-5 border-t border-[#174B78]/10 pt-4">
                      <Link
                        to={`/activities/${item.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                      >
                        <span>Explore Activity</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

export function ActivityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  const currentIndex = LEARNING_LIFE_ITEMS.findIndex((item) => item.slug === slug);
  const activity = currentIndex >= 0 ? LEARNING_LIFE_ITEMS[currentIndex] : null;
  const prevActivity =
    currentIndex > 0 ? LEARNING_LIFE_ITEMS[currentIndex - 1] : null;
  const nextActivity =
    currentIndex >= 0 && currentIndex < LEARNING_LIFE_ITEMS.length - 1
      ? LEARNING_LIFE_ITEMS[currentIndex + 1]
      : null;

  usePageSeo({
    title: activity
      ? `${activity.title} – Activities – ${SCHOOL_INFO.name}`
      : `Activity Not Found – ${SCHOOL_INFO.name}`,
    description:
      activity?.description ??
      `Student activity and co-curricular experiences at ${SCHOOL_INFO.name}, ${SCHOOL_INFO.location}.`,
    path: slug ? `/activities/${slug}` : '/activities',
  });

  if (!activity) {
    return (
      <>
        <PageBanner
          eyebrow="STUDENT ACTIVITIES"
          title="Activity Not Found"
          description="The requested student activity page could not be found."
          breadcrumbs={[
            { label: 'Activities', to: '/activities' },
            { label: 'Not Found' },
          ]}
          surface="cream"
        />
        <Section bg="white">
          <Container>
            <EmptyState
              icon={<Camera className="h-5 w-5" aria-hidden="true" />}
              title="This activity page is not listed"
              description="Browse our full directory of co-curricular and student life activities at DELFORD Public School."
              ctaLabel="View All Activities"
              ctaTo="/activities"
            />
          </Container>
        </Section>
      </>
    );
  }

  const media = SCHOOL_MEDIA[activity.mediaKey];

  return (
    <>
      <PageBanner
        eyebrow={activity.category}
        title={activity.title}
        description={activity.description}
        breadcrumbs={[
          { label: 'Activities', to: '/activities' },
          { label: activity.title },
        ]}
        surface="cream"
      />

      <Section bg="white">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaFrame
                src={media.src}
                alt={media.alt}
                fallbackTitle={activity.title}
                width={1280}
                height={854}
                className="aspect-[16/10] w-full rounded-3xl border border-[#174B78]/10 shadow-sm"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="dps-eyebrow text-[#2E8B57]">EXPERIENCE HIGHLIGHTS</p>
              <h2 className="dps-h2 mt-2 text-[#174B78]">
                How Children Grow Here
              </h2>
              <ul className="mt-6 space-y-3.5">
                {activity.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[#374151]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2E8B57]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/gallery"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] hover:border-[#174B78]"
                >
                  <span>Browse Campus Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/activities"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#2E8B57] hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Activities</span>
                </Link>
              </div>
            </div>
          </div>

          {(prevActivity || nextActivity) && (
            <nav
              aria-label="Adjacent activities"
              className="mt-14 flex flex-col justify-between gap-4 border-t border-[#174B78]/10 pt-8 sm:flex-row sm:items-center"
            >
              {prevActivity ? (
                <Link
                  to={`/activities/${prevActivity.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous: {prevActivity.title}</span>
                </Link>
              ) : (
                <span />
              )}

              {nextActivity && (
                <Link
                  to={`/activities/${nextActivity.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>Next: {nextActivity.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </nav>
          )}
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. GALLERY & KEYBOARD-NAVIGABLE LIGHTBOX                                   */
/* -------------------------------------------------------------------------- */

const CAMPUS_GALLERY_PHOTOS = [
  {
    id: 'teachers-students',
    category: 'Classrooms',
    title: 'Guided Classroom Table Learning',
    caption: 'Attentive teacher guidance around sunlit wooden classroom tables.',
    ...SCHOOL_MEDIA.teachersStudents,
  },
  {
    id: 'campus-community',
    category: 'Campus & Sports',
    title: 'Morning Verandah & Courtyard',
    caption: 'Students and faculty sharing calm morning transitions along the shaded verandah.',
    ...SCHOOL_MEDIA.campusCommunity,
  },
  {
    id: 'sunlit-classroom',
    category: 'Classrooms',
    title: 'Sunlit Academic Classroom',
    caption: 'Bright, airy classrooms filled with natural light and greenery.',
    ...SCHOOL_MEDIA.heroClassroom,
  },
  {
    id: 'science-lab',
    category: 'Labs & Library',
    title: 'Science & Discovery Laboratory',
    caption: 'Hands-on botanical observation and microscope inquiry sessions.',
    ...SCHOOL_MEDIA.scienceDiscovery,
  },
  {
    id: 'library-corner',
    category: 'Labs & Library',
    title: 'School Library & Reading Space',
    caption: 'Quiet wooden reading space encouraging bilingual English and Tamil literacy.',
    ...SCHOOL_MEDIA.schoolLibrary,
  },
  {
    id: 'smart-classroom',
    category: 'Classrooms',
    title: 'Interactive Smart Classroom',
    caption: 'Visual learning technology supporting concept-first lessons.',
    ...SCHOOL_MEDIA.smartClassroom,
  },
  {
    id: 'arts-studio',
    category: 'Arts & Music',
    title: 'Arts, Craft & Music Studio',
    caption: 'Studio spaces for painting, acoustic music, rhythm, and creative expression.',
    ...SCHOOL_MEDIA.artsStudio,
  },
  {
    id: 'campus-lawn',
    category: 'Campus & Sports',
    title: 'Green Campus Lawn & Track',
    caption: 'Open outdoor grounds supporting morning wellness, athletics, and games.',
    ...SCHOOL_MEDIA.admissionsCampus,
  },
];

const GALLERY_CATEGORIES = [
  'All',
  'Classrooms',
  'Labs & Library',
  'Arts & Music',
  'Campus & Sports',
] as const;

export function GalleryPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Campus Gallery – DELFORD Public School, Pattukkottai',
    description:
      'Browse campus, classroom, science laboratory, library, arts studio, and outdoor sports photography from DELFORD Public School in Pattukkottai.',
    path: slug ? `/gallery/${slug}` : '/gallery',
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [requestedAlbum, setRequestedAlbum] = useState<GalleryAlbum | null>(null);

  useEffect(() => {
    let active = true;
    contentFeedService.getGalleryAlbums().then((data) => {
      if (!active) return;
      setAlbums(data);
    });
    if (slug) {
      contentFeedService.getGalleryAlbumBySlug(slug).then((album) => {
        if (!active) return;
        setRequestedAlbum(album);
      });
    } else {
      setRequestedAlbum(null);
    }
    return () => {
      active = false;
    };
  }, [slug]);

  const visiblePhotos =
    selectedCategory === 'All'
      ? CAMPUS_GALLERY_PHOTOS
      : CAMPUS_GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  return (
    <>
      <PageBanner
        eyebrow="CAMPUS GALLERY"
        title={requestedAlbum ? requestedAlbum.title : 'Life & Spaces at DELFORD Public School'}
        description="Authentic campus photography across our classrooms, science laboratory, library, arts studio, and outdoor campus lawns."
        breadcrumbs={[
          { label: 'Our Campus', to: '/facilities' },
          { label: 'Gallery' },
        ]}
        surface="light-blue"
      />

      {slug && !requestedAlbum ? (
        <Section bg="white">
          <Container>
            <EmptyState
              icon={<Camera className="h-5 w-5" aria-hidden="true" />}
              title="Event album not currently published"
              description="This event photo album is awaiting publication by school administrators. Browse our campus photography below."
              ctaLabel="Back to Gallery"
              ctaTo="/gallery"
            />
          </Container>
        </Section>
      ) : null}

      <Section bg="white">
        <Container>
          <div className="flex flex-wrap items-center gap-2 border-b border-[#174B78]/10 pb-6">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                aria-pressed={selectedCategory === category}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'border-[#174B78] bg-[#174B78] text-white'
                    : 'border-[#174B78]/20 bg-white text-[#174B78] hover:border-[#174B78]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white text-left transition-all hover:-translate-y-0.5 hover:border-[#174B78]/25 hover:shadow-[0_18px_40px_-24px_rgba(23,75,120,0.22)] cursor-pointer"
              >
                <MediaFrame
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  width={960}
                  height={720}
                  className="aspect-[4/3] w-full border-b border-[#174B78]/10"
                />
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    {photo.category}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#174B78] group-hover:text-[#10375A]">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Published Event Albums Band */}
          <div className="mt-14 border-t border-[#174B78]/10 pt-10">
            <h2 className="dps-h2 text-[#174B78]">Published Event Albums</h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              School celebration and activity photo albums approved for public gallery display.
            </p>
            <div className="mt-6">
              {albums.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {albums.map((album) => (
                    <Card key={album.id} size="sm" hoverable className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                        {album.category}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                        {album.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
                        {album.eventDate} · {album.photoCount} photos
                      </p>
                    </Card>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<Camera className="h-5 w-5" aria-hidden="true" />}
                  title="No event photo albums published yet"
                  description="Approved student celebration and annual event photo albums published by school administrators will appear here."
                  ctaLabel="View School Events"
                  ctaTo="/events"
                />
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* Keyboard-Navigable Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2C49]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#174B78]/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                  {activePhoto.category} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {visiblePhotos.length}
                  </span>
                </p>
                <p className="truncate text-sm font-bold text-[#174B78]">
                  {activePhoto.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#174B78]/15 text-[#174B78] hover:bg-[#FAFBFD] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0D2C49]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#4B5563]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) %
                        visiblePhotos.length
                    )
                  }
                  aria-label="Previous image"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#174B78]/20 px-3.5 py-2 text-xs font-semibold text-[#174B78] hover:bg-[#FAFBFD] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                  }
                  aria-label="Next image"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#174B78]/20 px-3.5 py-2 text-xs font-semibold text-[#174B78] hover:bg-[#FAFBFD] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. PRIVACY & VERIFICATION NOTICE                                           */
/* -------------------------------------------------------------------------- */

function PrivacyVerificationNotice() {
  return (
    <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#174B78]/10 bg-[#EDF5EA] px-5 py-4 text-sm text-[#12263A]">
      <ShieldCheck
        className="mt-0.5 h-5 w-5 shrink-0 text-[#2E8B57]"
        aria-hidden="true"
      />
      <p>
        Student names and results are published only with school and parent approval.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. NEWS, ACHIEVEMENTS, RESULTS                                             */
/* -------------------------------------------------------------------------- */

export function NewsPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [news, setNews] = useState<NewsItem[]>([]);

  usePageSeo({
    title: 'News & Announcements – DELFORD Public School, Pattukkottai',
    description:
      'Official circulars, announcements, and school notices published by DELFORD Public School in Pattukkottai.',
    path: '/news',
  });

  useEffect(() => {
    let active = true;
    contentFeedService.getNews().then((items) => {
      if (active) setNews(items);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="OFFICIAL UPDATES"
        title="News & Announcements"
        description="Official notices, parent circulars, academic calendar updates, and school announcements published directly by the DELFORD school office."
        breadcrumbs={[{ label: 'News & Announcements' }]}
        surface="white"
      />

      <Section bg="white">
        <Container>
          {news.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {news.map((item) => (
                <Card key={item.id} size="sm" className="p-6">
                  <p className="text-xs font-medium text-[#6B7280] tabular-nums">
                    {item.publishedDate}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-[#174B78]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.shortDescription}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Newspaper className="h-5 w-5" aria-hidden="true" />}
              title="No published school notices yet"
              description="Official circulars, holiday notices, and parent updates will appear here automatically once published by the school administration. For immediate information, please contact the school office."
              ctaLabel="Contact Office"
              ctaTo="/contact"
            />
          )}

          <PrivacyVerificationNotice />
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

export function AchievementsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  usePageSeo({
    title: 'Achievements – DELFORD Public School, Pattukkottai',
    description:
      'Verified academic, sports, and cultural achievements published by DELFORD Public School with student privacy protections.',
    path: slug ? `/achievements/${slug}` : '/achievements',
  });

  useEffect(() => {
    let active = true;
    contentFeedService.getAchievements().then((items) => {
      if (active) setAchievements(items);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="STUDENT HONOURS"
        title="School & Student Achievements"
        description="Verified academic, sports, and cultural honours approved for publication by the DELFORD Public School administration."
        breadcrumbs={[{ label: 'Achievements' }]}
        surface="soft-green"
      />

      <Section bg="white">
        <Container>
          {achievements.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {achievements.map((item) => (
                <Card key={item.id} size="sm" className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    {item.category} · {item.achievementLevel}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-[#174B78]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Award className="h-5 w-5" aria-hidden="true" />}
              title="Verified Achievements Publish Here"
              description="Only officially verified achievements with approved student privacy permissions are published here—never fabricated awards or honours."
              ctaLabel="View Events"
              ctaTo="/events"
            />
          )}

          <PrivacyVerificationNotice />
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

export function ResultsPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [results, setResults] = useState<ResultSummary[]>([]);

  usePageSeo({
    title: 'Academic Results – DELFORD Public School, Pattukkottai',
    description:
      'Officially approved institutional academic and competition summaries published by DELFORD Public School in Pattukkottai.',
    path: '/results',
  });

  useEffect(() => {
    let active = true;
    contentFeedService.getResults().then((items) => {
      if (active) setResults(items);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="ACADEMIC PERFORMANCE"
        title="Approved Results & Institutional Summaries"
        description="Officially approved institutional summaries published with strict respect for student privacy."
        breadcrumbs={[{ label: 'Results' }]}
        surface="cream"
      />

      <Section bg="white">
        <Container>
          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {results.map((item) => (
                <Card key={item.id} size="sm" className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57] tabular-nums">
                    {item.academicYear} · {item.stage}
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-[#174B78]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.summary}
                  </p>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<FileText className="h-5 w-5" aria-hidden="true" />}
              title="Approved Summaries Published by School Office"
              description="DELFORD Public School publishes only officially verified institutional examination summaries and protects individual student academic records."
              ctaLabel="Contact School Office"
              ctaTo="/contact"
            />
          )}

          <PrivacyVerificationNotice />
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. CAREERS                                                                 */
/* -------------------------------------------------------------------------- */

const EDUCATOR_VALUES = [
  {
    num: '01',
    title: 'Conceptual Clarity',
    desc: 'Subject mastery paired with patience to explain ideas until every learner understands.',
  },
  {
    num: '02',
    title: 'Warm Communication',
    desc: 'Respectful, attentive partnership with children and families in English and Tamil.',
  },
  {
    num: '03',
    title: 'TEACH → LEAD → GROW',
    desc: 'Commitment to building independent thinkers rather than rote memorizers.',
  },
  {
    num: '04',
    title: 'Collegial Growth',
    desc: 'Readiness to collaborate, observe, reflect, and grow alongside fellow educators.',
  },
];

export function CareersPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'Careers – DELFORD Public School, Pattukkottai',
    description:
      'Explore teaching and school administration opportunities at DELFORD Public School in Pattukkottai, Tamil Nadu.',
    path: '/careers',
  });

  return (
    <>
      <PageBanner
        eyebrow="OUR PEOPLE · CAREERS"
        title="Careers at DELFORD Public School"
        description={`Join a thoughtful school community in ${SCHOOL_INFO.location} dedicated to nurturing confident learners and everyday role models.`}
        breadcrumbs={[
          { label: 'About Us', to: '/about' },
          { label: 'People', to: '/people' },
          { label: 'Careers' },
        ]}
        surface="cream"
      />

      <Section bg="white">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Teaching Card */}
            <Card size="lg" className="p-7 sm:p-9">
              <p className="dps-eyebrow text-[#2E8B57]">FACULTY APPLICATIONS</p>
              <h2 className="mt-2 text-xl font-bold text-[#174B78]">
                Teaching Positions (Pre-KG to Class 12)
              </h2>
              <p className="mt-3 text-sm leading-[1.75] text-[#4B5563]">
                Educators who value conceptual clarity, warm student mentorship, fluent
                English or Tamil communication, and joyful learning are welcome to share
                their application directly with the school office.
              </p>

              <div className="mt-5 rounded-2xl bg-[#FAFBFD] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#174B78]">
                  What to Include
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#4B5563]">
                  <li>• Updated resume with academic qualifications</li>
                  <li>• Preferred stage (Early Learning, Primary, Middle, High, or +2)</li>
                  <li>• Subject specialization &amp; teaching experience summary</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#174B78]/10 pt-5 text-sm font-semibold text-[#174B78]">
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                  <span>{SCHOOL_INFO.email}</span>
                </a>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </Card>

            {/* School Office Card */}
            <Card size="lg" className="p-7 sm:p-9">
              <p className="dps-eyebrow text-[#B96B45]">CAMPUS OPERATIONS</p>
              <h2 className="mt-2 text-xl font-bold text-[#174B78]">
                School Office &amp; Student Support Roles
              </h2>
              <p className="mt-3 text-sm leading-[1.75] text-[#4B5563]">
                Careful, parent-friendly coordination keeps daily school life smooth for
                families. We welcome inquiries from organized administrative, library, and
                campus support professionals in Pattukkottai.
              </p>

              <div className="mt-5 rounded-2xl bg-[#FAFBFD] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#174B78]">
                  What to Include
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#4B5563]">
                  <li>• Current CV and relevant office or campus experience</li>
                  <li>• Languages spoken (English / Tamil)</li>
                  <li>• Direct contact phone number and availability</li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#174B78]/10 pt-5 text-sm font-semibold text-[#174B78]">
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex min-h-[40px] items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                  <span>{SCHOOL_INFO.email}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[40px] items-center gap-1.5 hover:text-[#2E8B57]"
                >
                  <span>Visit Contact Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 4-up Educator Values */}
      <Section bg="green-soft" ariaLabelledBy="educator-values-heading">
        <Container>
          <div className="max-w-2xl">
            <p className="dps-eyebrow text-[#2E8B57]">CULTURE OF MENTORSHIP</p>
            <h2
              id="educator-values-heading"
              className="dps-h2 mt-2 text-[#174B78]"
            >
              What We Value in Educators
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EDUCATOR_VALUES.map((val) => (
              <Card key={val.num} size="sm" className="p-6">
                <span className="text-xl font-extrabold text-[#B96B45]/50 tabular-nums">
                  {val.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#174B78]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {val.desc}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
