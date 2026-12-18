import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
  width?: number;
  height?: number;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle = 'DELFORD Public School',
  width = 1200,
  height = 750,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF9EF] via-[#EAF3F8] to-[#EDF5EA] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#174B78] shadow-sm">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-[#174B78]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-[#4B5563]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4F1EA] ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
