import { SCHOOL_INFO } from '../data/school';

interface DelfordLogoProps {
  variant?: 'default' | 'inverse';
  showSubLabel?: boolean;
  className?: string;
}

/**
 * DELFORD Public School Official Logo Component.
 * Always renders the official 1:1 emblem at /brand/delford-logo.png without stretching.
 */
export function DelfordLogo({
  variant = 'default',
  showSubLabel = false,
  className = '',
}: DelfordLogoProps) {
  const isInverse = variant === 'inverse';

  return (
    <span className={`inline-flex min-w-0 items-center gap-2 sm:gap-3 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${
          isInverse
            ? 'h-14 w-14 rounded-2xl bg-white p-1.5 shadow-sm'
            : 'h-10 w-10 rounded-xl bg-white p-0.5 sm:h-12 sm:w-12'
        }`}
      >
        <img
          src={SCHOOL_INFO.officialLogoSrc}
          alt="DELFORD Public School official logo"
          width={48}
          height={48}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`truncate font-bold tracking-tight ${
            isInverse
              ? 'text-[18px] text-white'
              : 'text-[15px] text-[#174B78] sm:text-[18px]'
          }`}
        >
          DELFORD
          {!showSubLabel && (
            <span
              className={`ml-1 font-semibold tracking-normal sm:ml-1.5 ${
                isInverse
                  ? 'text-[14px] text-white/85'
                  : 'text-[12px] text-[#2E8B57] sm:text-[14px]'
              }`}
            >
              Public School
            </span>
          )}
        </span>
        {showSubLabel && (
          <span
            className={`mt-1 text-[11px] font-semibold tracking-wider uppercase ${
              isInverse ? 'text-[#E8B64A]' : 'text-[#2E8B57]'
            }`}
          >
            Public School
          </span>
        )}
      </span>
    </span>
  );
}
