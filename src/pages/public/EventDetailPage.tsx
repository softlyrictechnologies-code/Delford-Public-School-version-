import { useEffect, useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, Clock, MapPin, Share2 } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { Container } from '../../components/layout/Container';
import { Section } from '../../components/layout/Section';
import { ClosingCtaBand } from '../../components/school/ClosingCtaBand';
import { resolveEventStatus } from '../../components/school/EventCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { SCHOOL_INFO } from '../../data/school';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';
import {
  contentFeedService,
  type SchoolEvent,
} from '../../services/contentFeedService';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();
  const [loading, setLoading] = useState(true);
  const [eventItem, setEventItem] = useState<SchoolEvent | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    contentFeedService
      .getEventBySlug(slug ?? '')
      .then((match) => {
        if (!active) return;
        setEventItem(match);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  usePageSeo({
    title: eventItem
      ? `${eventItem.title} – Events – ${SCHOOL_INFO.name}`
      : `School Event – ${SCHOOL_INFO.name}`,
    description:
      eventItem?.shortDescription ??
      `School event details at ${SCHOOL_INFO.name}, ${SCHOOL_INFO.location}.`,
    path: slug ? `/events/${slug}` : '/events',
  });

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const statusLabel = eventItem ? resolveEventStatus(eventItem) : null;

  return (
    <>
      <PageBanner
        eyebrow="CAMPUS CALENDAR"
        title={eventItem ? eventItem.title : 'School Event Details'}
        description={
          eventItem
            ? eventItem.shortDescription
            : `Published details for school community events at ${SCHOOL_INFO.name}.`
        }
        breadcrumbs={[
          { label: 'Events', to: '/events' },
          { label: eventItem ? eventItem.title : 'Event Details' },
        ]}
        surface="white"
      />

      <Section bg="white">
        <Container>
          {loading ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="h-96 rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] lg:col-span-8" />
              <div className="h-64 rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] lg:col-span-4" />
            </div>
          ) : eventItem ? (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <article className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white lg:col-span-8">
                {eventItem.coverImageUrl && (
                  <MediaFrame
                    src={eventItem.coverImageUrl}
                    alt={eventItem.title}
                    fallbackTitle={eventItem.title}
                    width={1280}
                    height={720}
                    className="aspect-video w-full border-b border-[#174B78]/10"
                  />
                )}

                <div className="p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                    <span className="text-[#2E8B57]">{eventItem.category}</span>
                    {statusLabel && (
                      <>
                        <span aria-hidden="true" className="text-[#9CA3AF]">
                          ·
                        </span>
                        <span
                          className={
                            statusLabel === 'Upcoming'
                              ? 'text-[#B96B45]'
                              : 'text-[#4B5563]'
                          }
                        >
                          {statusLabel}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="mt-5 text-[15.5px] leading-[1.8] text-[#374151]">
                    {eventItem.fullDescription || eventItem.shortDescription}
                  </p>

                  <div className="mt-8 border-t border-[#174B78]/10 pt-6">
                    <Link
                      to="/events"
                      className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to All Events</span>
                    </Link>
                  </div>
                </div>
              </article>

              <aside className="rounded-3xl border border-[#174B78]/10 bg-[#FAFBFD] p-6 sm:p-7 lg:sticky lg:top-28 lg:col-span-4">
                <p className="dps-eyebrow text-[#2E8B57]">EVENT DETAILS</p>
                <dl className="mt-4 space-y-3.5 border-b border-[#174B78]/10 pb-5 text-sm text-[#374151]">
                  <div className="flex items-start gap-2.5 tabular-nums">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174B78]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                        Date
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#12263A]">
                        {eventItem.eventDate}
                      </dd>
                    </div>
                  </div>

                  {eventItem.eventTime && (
                    <div className="flex items-start gap-2.5 tabular-nums">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#174B78]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                          Time
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#12263A]">
                          {eventItem.eventTime}
                        </dd>
                      </div>
                    </div>
                  )}

                  {eventItem.venue && (
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E8B57]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
                          Venue
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#12263A]">
                          {eventItem.venue}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#174B78]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#174B78] transition-colors hover:border-[#174B78] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                        <span>Link copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" aria-hidden="true" />
                        <span>Share Event Link</span>
                      </>
                    )}
                  </button>

                  <Link
                    to="/events"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#174B78] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10375A]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>All Events</span>
                  </Link>
                </div>
              </aside>
            </div>
          ) : (
            <EmptyState
              icon={<Calendar className="h-5 w-5" aria-hidden="true" />}
              title="Event record not currently published"
              description="The requested event record is either archived or awaiting publication by the school office. Return to the Events directory to browse all active listings."
              ctaLabel="Back to All Events"
              ctaTo="/events"
            />
          )}
        </Container>
      </Section>

      <ClosingCtaBand onOpenEnquiry={() => openEnquiry()} />
    </>
  );
}
