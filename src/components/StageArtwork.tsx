interface StageArtworkProps {
  stageId: string;
  title: string;
}

/**
 * Custom editorial inline SVG illustrations for each educational stage card
 * in the original warm DELFORD Pattukkottai palette.
 */
export function StageArtwork({ stageId, title }: StageArtworkProps) {
  switch (stageId) {
    case 'early-learning-centre':
      return (
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label={title}
          className="h-full w-full bg-[#FFF9EF]"
        >
          <rect width="360" height="190" fill="#FFF9EF" />
          <circle cx="290" cy="48" r="28" fill="#E8B64A" opacity="0.28" />
          <circle cx="72" cy="146" r="40" fill="#EDF5EA" />
          {/* Playful learning blocks */}
          <rect x="64" y="88" width="52" height="52" rx="12" fill="#E8B64A" />
          <rect x="124" y="66" width="56" height="74" rx="14" fill="#2E8B57" />
          <rect x="188" y="96" width="48" height="44" rx="12" fill="#B96B45" />
          <circle cx="272" cy="116" r="24" fill="#174B78" />
          <path d="M50 144 H310" stroke="#174B78" strokeOpacity="0.16" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'primary-school':
      return (
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label={title}
          className="h-full w-full bg-[#EAF3F8]"
        >
          <rect width="360" height="190" fill="#EAF3F8" />
          <circle cx="76" cy="54" r="30" fill="#FFFFFF" opacity="0.7" />
          {/* Open book & growth sprout */}
          <path
            d="M84 128 C116 112 148 112 180 128 C212 112 244 112 276 128 V70 C244 56 212 56 180 70 C148 56 116 56 84 70 Z"
            fill="#FFFFFF"
            stroke="#174B78"
            strokeWidth="3"
          />
          <line x1="180" y1="70" x2="180" y2="128" stroke="#174B78" strokeWidth="2.5" />
          <circle cx="132" cy="96" r="8" fill="#E8B64A" />
          <circle cx="228" cy="96" r="8" fill="#2E8B57" />
          <path d="M70 148 H290" stroke="#174B78" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'middle-school':
      return (
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label={title}
          className="h-full w-full bg-[#EDF5EA]"
        >
          <rect width="360" height="190" fill="#EDF5EA" />
          <circle cx="282" cy="56" r="32" fill="#2E8B57" opacity="0.16" />
          {/* Inquiry geometric compass & lab flask */}
          <polygon points="180,42 232,136 128,136" fill="#FFFFFF" stroke="#2E8B57" strokeWidth="3" />
          <circle cx="180" cy="98" r="18" fill="#174B78" />
          <rect x="86" y="102" width="32" height="34" rx="8" fill="#E8B64A" />
          <rect x="244" y="92" width="32" height="44" rx="8" fill="#B96B45" />
          <path d="M60 148 H300" stroke="#2E8B57" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'high-school':
      return (
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label={title}
          className="h-full w-full bg-[#FDF2EC]"
        >
          <rect width="360" height="190" fill="#FDF2EC" />
          {/* Ascending analytical columns */}
          <rect x="88" y="106" width="34" height="40" rx="8" fill="#E8B64A" />
          <rect x="136" y="84" width="34" height="62" rx="8" fill="#2E8B57" />
          <rect x="184" y="62" width="34" height="84" rx="8" fill="#174B78" />
          <rect x="232" y="46" width="34" height="100" rx="8" fill="#B96B45" />
          <path d="M66 154 H294" stroke="#174B78" strokeOpacity="0.18" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 360 190"
          role="img"
          aria-label={title}
          className="h-full w-full bg-[#EAF3F8]"
        >
          <rect width="360" height="190" fill="#EAF3F8" />
          <circle cx="180" cy="94" r="46" fill="#174B78" />
          <circle cx="180" cy="94" r="24" fill="#E8B64A" />
          <path d="M90 146 H270" stroke="#174B78" strokeOpacity="0.2" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}
