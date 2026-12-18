import { Link } from 'react-router-dom';
import { ArrowRight, Award, Calendar, Images } from 'lucide-react';
import type {
  Achievement,
  GalleryAlbum,
  SchoolEvent,
} from '../services/contentFeedService';
import { Container } from './layout/Container';
import { Section } from './layout/Section';
import { MediaFrame } from './MediaFrame';
import { EventCard } from './school/EventCard';
import { EmptyState } from './ui/EmptyState';

interface DynamicHomepageFeedsProps {
  loading: boolean;
  events: SchoolEvent[];
  achievements: Achievement[];
  albums: GalleryAlbum[];
}

export function DynamicHomepageFeeds({
  loading,
  events,
  achievements,
  albums,
}: DynamicHomepageFeedsProps) {
  return (
    <Section id="school-updates" bg="white" ariaLabelledBy="updates-feed-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="dps-eyebrow text-[#2E8B57]">SCHOOL UPDATES</p>
          <h2 id="updates-feed-heading" className="dps-h2 mt-2 text-[#174B78]">
            Events, Achievements &amp; Photo Gallery
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] text-base leading-[1.7] text-[#4B5563]">
            Verified updates, student honours, and campus albums published directly by
            the DELFORD school office.
          </p>
        </div>

        {/* 12-Col Bento Grid: Left 7 cols Events, Right 5 cols Stacked Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Events Feed (2x2 EventCard grid or EmptyState) */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col rounded-3xl border border-[#174B78]/10 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)] sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#174B78]/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    CAMPUS CALENDAR
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#174B78]">
                    School Events
                  </h3>
                </div>
                <Link
                  to="/events"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap"
                >
                  <span>All Events</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 flex-1">
                {loading ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[0, 1].map((idx) => (
                      <div
                        key={idx}
                        className="h-56 rounded-2xl border border-[#174B78]/10 bg-[#FAFBFD]"
                      />
                    ))}
                  </div>
                ) : events.length > 0 ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {events.slice(0, 4).map((eventItem) => (
                      <EventCard key={eventItem.id} event={eventItem} />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    icon={<Calendar className="h-6 w-6" aria-hidden="true" />}
                    title="No published events yet"
                    description="Upcoming and completed school events published by DELFORD administrators will appear here."
                    ctaLabel="View Events Page"
                    ctaTo="/events"
                    className="h-full"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Stacked Achievements & Gallery/Notices Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Achievements & Results Card (green-soft) */}
            <div className="flex flex-1 flex-col justify-between rounded-3xl border border-[#2E8B57]/15 bg-[#EDF5EA] p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                    STUDENT HONOURS
                  </p>
                  <Award className="h-5 w-5 text-[#2E8B57]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                  Achievements &amp; Results
                </h3>
                {achievements.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {achievements.slice(0, 3).map((item) => (
                      <li key={item.id} className="rounded-2xl bg-white p-4">
                        <p className="text-xs font-medium text-[#2E8B57]">
                          {item.achievementLevel} · {item.category}
                        </p>
                        <Link
                          to={`/achievements/${item.slug}`}
                          className="mt-1 block text-sm font-bold text-[#174B78] hover:underline"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    Verified academic, sports, and cultural honours approved for sharing
                    by school administration appear here with student privacy protection.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-5 pt-4">
                <Link
                  to="/achievements"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>View Achievements</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/results"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>Academic Results</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Photo Gallery & Notices Card (sky-soft) */}
            <div className="flex flex-1 flex-col justify-between rounded-3xl border border-[#174B78]/10 bg-[#EAF3F8] p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#174B78]">
                    CAMPUS MOMENTS
                  </p>
                  <Images className="h-5 w-5 text-[#174B78]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                  Photo Gallery &amp; Notices
                </h3>
                {albums.length > 0 ? (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {albums.slice(0, 2).map((album) => (
                      <Link
                        key={album.id}
                        to={`/gallery/${album.slug}`}
                        className="overflow-hidden rounded-2xl bg-white"
                      >
                        {album.coverImageUrl && (
                          <MediaFrame
                            src={album.coverImageUrl}
                            alt={album.title}
                            fallbackTitle={album.title}
                            className="aspect-video w-full"
                          />
                        )}
                        <p className="p-2.5 text-xs font-semibold text-[#174B78]">
                          {album.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    Browse curated campus photography across classrooms, laboratories,
                    arts studios, and outdoor lawns alongside official school notices.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-5 pt-4">
                <Link
                  to="/gallery"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>Open Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/news"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>News &amp; Notices</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
