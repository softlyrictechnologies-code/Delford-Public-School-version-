import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import type { SchoolEvent } from '../../services/contentFeedService';
import { MediaFrame } from '../MediaFrame';
import { Card } from '../ui/Card';

interface EventCardProps {
  event: SchoolEvent;
}

export function resolveEventStatus(event: SchoolEvent): 'Upcoming' | 'Completed' {
  if (event.status === 'upcoming') return 'Upcoming';
  if (event.status === 'completed') return 'Completed';
  const parsed = Date.parse(event.eventDate);
  if (!Number.isNaN(parsed)) {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    return parsed >= todayStart.getTime() ? 'Upcoming' : 'Completed';
  }
  return 'Upcoming';
}

export function EventCard({ event }: EventCardProps) {
  const statusLabel = resolveEventStatus(event);

  return (
    <Card size="sm" hoverable className="overflow-hidden">
      <MediaFrame
        src={event.coverImageUrl ?? ''}
        alt={event.title}
        fallbackTitle={event.title}
        width={1280}
        height={720}
        className="aspect-video w-full border-b border-[#174B78]/10"
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#6B7280]">
          <span className="uppercase tracking-wider text-[#2E8B57]">
            {event.category}
          </span>
          <span aria-hidden="true">·</span>
          <span
            className={
              statusLabel === 'Upcoming'
                ? 'font-semibold text-[#B96B45]'
                : 'text-[#4B5563]'
            }
          >
            {statusLabel}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#174B78]">
          {event.title}
        </h3>

        <dl className="mt-3 space-y-1.5 text-xs text-[#4B5563]">
          <div className="flex items-center gap-2 tabular-nums">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#174B78]" aria-hidden="true" />
            <dt className="sr-only">Date</dt>
            <dd>{event.eventDate}</dd>
          </div>
          {event.eventTime && (
            <div className="flex items-center gap-2 tabular-nums">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#174B78]" aria-hidden="true" />
              <dt className="sr-only">Time</dt>
              <dd>{event.eventTime}</dd>
            </div>
          )}
          {event.venue && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2E8B57]" aria-hidden="true" />
              <dt className="sr-only">Venue</dt>
              <dd>{event.venue}</dd>
            </div>
          )}
        </dl>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
          {event.shortDescription}
        </p>

        <div className="mt-5 border-t border-[#174B78]/10 pt-4">
          <Link
            to={`/events/${event.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
