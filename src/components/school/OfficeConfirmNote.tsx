import { Info } from 'lucide-react';

interface OfficeConfirmNoteProps {
  detail?: string;
  className?: string;
}

/**
 * Reusable office-confirmation notice shown wherever an unverified school detail
 * (street address, fee, age cut-off, board/curriculum, or subject stream) is referenced.
 */
export function OfficeConfirmNote({ detail, className = '' }: OfficeConfirmNoteProps) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-2xl border border-[#174B78]/12 bg-[#FFF9EF] px-4 py-3 text-xs leading-relaxed text-[#4B5563] ${className}`}
    >
      <Info
        className="mt-0.5 h-4 w-4 shrink-0 text-[#B96B45]"
        aria-hidden="true"
      />
      <p>
        {detail ? <span>{detail} </span> : null}
        <span className="font-semibold text-[#174B78]">
          Please confirm with the DELFORD school office.
        </span>
      </p>
    </div>
  );
}
