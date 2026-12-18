import { ArrowRight, Check, Mail, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SchoolPerson } from '../data/people';
import { MediaFrame } from './MediaFrame';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

interface PersonDetailModalProps {
  person: SchoolPerson | null;
  onClose: () => void;
}

export function PersonDetailModal({ person, onClose }: PersonDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(person)}
      onClose={onClose}
      ariaLabelledBy="person-modal-title"
      maxWidthClass="max-w-2xl"
    >
      {person && (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close leadership profile"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#174B78]/15 bg-white text-[#174B78] shadow-sm transition-colors hover:bg-[#FFF9EF] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Header Band: Portrait + Primary Identity */}
          <div className="grid grid-cols-1 items-stretch border-b border-[#174B78]/10 bg-[#FFF9EF] sm:grid-cols-12">
            <div className="sm:col-span-5">
              {person.portraitSrc ? (
                <MediaFrame
                  src={person.portraitSrc}
                  alt={person.portraitAlt}
                  fallbackTitle={person.name}
                  width={600}
                  height={800}
                  imgClassName={person.portraitImgClassName}
                  className="aspect-[4/3] h-full w-full sm:aspect-[3/4]"
                />
              ) : (
                <div
                  className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FAFBFD] via-[#EAF3F8] to-[#EDF5EA] p-8 text-center sm:aspect-[3/4]"
                  aria-label={person.portraitAlt}
                >
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#174B78]/15 bg-white text-2xl font-bold tracking-tight shadow-sm"
                    style={{ color: person.accentColor }}
                  >
                    {person.initials}
                  </div>
                  <p className="mt-4 text-xs font-medium text-[#4B5563]">
                    {person.department}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-8 sm:pr-14">
              <p className="dps-eyebrow text-[#2E8B57]">{person.department}</p>
              <h2
                id="person-modal-title"
                className="mt-2 text-2xl font-bold leading-tight text-[#174B78]"
              >
                {person.name}
              </h2>
              <p className="mt-1.5 text-base font-semibold text-[#12263A]">
                {person.role}
              </p>

              <div className="mt-4 space-y-1.5 border-t border-[#174B78]/10 pt-4 text-xs text-[#4B5563]">
                <p>
                  <span className="font-semibold text-[#174B78]">Stages:</span>{' '}
                  {person.stagesCovered}
                </p>
                <p>
                  <span className="font-semibold text-[#174B78]">Experience:</span>{' '}
                  <span className="tabular-nums">{person.experienceSummary}</span>
                </p>
                <p>
                  <span className="font-semibold text-[#174B78]">Qualification:</span>{' '}
                  {person.educationSummary}
                </p>
              </div>
            </div>
          </div>

          {/* Body: About the Person, Message, Areas of Stewardship */}
          <div className="p-6 sm:p-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2E8B57]">
                About the Person
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-[1.75] text-[#4B5563]">
                {person.fullBio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Pull Quote with hairline top & bottom dividers */}
            <blockquote className="my-6 border-y border-[#174B78]/12 py-5">
              <p className="text-base font-medium italic leading-relaxed text-[#174B78]">
                &ldquo;{person.messageQuote}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-semibold text-[#6B7280]">
                — {person.name}, {person.role}
              </footer>
            </blockquote>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174B78]">
                Areas of Stewardship
              </h3>
              <ul className="mt-3 space-y-2.5">
                {person.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-[#EDF5EA] text-[#2E8B57]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#174B78]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/contact"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] transition-colors hover:text-[#2E8B57]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Request an Office Appointment</span>
              </Link>

              <div className="flex items-center justify-end gap-3">
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
                <Link
                  to="/admissions"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10375A] whitespace-nowrap shrink-0"
                >
                  <span>Explore Admissions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
