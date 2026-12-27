interface IconProps {
  className?: string;
}

/** GOAT (25x): bold mini crown / laurel badge */
export function GoatCrownIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 12.2L4 5.4l3 2.5L9 3.6l2 4.3 3-2.5 1 6.8H3z" fill="currentColor" fillOpacity="0.16" />
      <path d="M4.2 14.5c1.5.7 3.1 1 4.8 1s3.3-.3 4.8-1" />
      <circle cx="9" cy="2.6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** HOF (10x): mini plaque / trophy cup */
export function HofTrophyIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.5 3.2h7v4a3.5 3.5 0 01-7 0v-4z" fill="currentColor" fillOpacity="0.16" />
      <path d="M5.5 4.6H3.4a1.6 1.6 0 001.6 3.2h.7" />
      <path d="M12.5 4.6h2.1a1.6 1.6 0 01-1.6 3.2h-.7" />
      <path d="M9 10.7v3.1M6.2 14.6h5.6" />
    </svg>
  );
}

/** Star (5x): crisp 5-point shooting star */
export function StarShootIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10.8 2.8l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4 1.3-2.7z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path d="M2.2 14.8l3.5-3.5M4.5 15.2l2.1-2.1" />
    </svg>
  );
}

/** Prospect (1x): rising spark / upward chevron */
export function ProspectChevronIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 10.6L9 6.1l4.5 4.5" />
      <path d="M5.5 14.2L9 10.7l3.5 3.5" opacity="0.7" />
      <circle cx="9" cy="3.1" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Chase / Case Hit (50x): electric lightning bolt / starburst */
export function ChaseBoltIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10.2 2.2L4.2 9.8h4.5l-1 6L13.8 8.2H9.3l.9-6z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M14.2 3.2l.8-.8M3.2 14.8l.8-.8" />
    </svg>
  );
}

/** RPA (50x): sleek patch-plus-pen combo badge */
export function RpaPatchPenIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.2" y="3.2" width="10.2" height="11.6" rx="2" fill="currentColor" fillOpacity="0.14" />
      <path d="M4.8 9L7.3 6.5 9.8 9 7.3 11.5 4.8 9z" />
      <path d="M11.6 13.4l4-4-1.6-1.6-4 4-.5 2.1 2.1-.5z" fill="currentColor" fillOpacity="0.24" />
    </svg>
  );
}

/** Autograph (10x): fountain pen nib / signature flourish */
export function AutoNibIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12.6 2.4l3 3-7.4 7.4-4 1.2 1.2-4 7.2-7.6z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path d="M2.6 15.2c2.2-1 4.1 1 6.4 0 1.4-.6 2.8-.6 5.2-.1" />
    </svg>
  );
}

/** Jersey / Patch Card (5x): mini basketball jersey silhouette */
export function JerseyPatchIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 2.8h2.2a1.8 1.8 0 003.6 0H13l1.2 3.8-1.6.9v7.7H5.4V7.5l-1.6-.9L5 2.8z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path d="M7.4 10h3.2" />
    </svg>
  );
}

/** Rare/Hot insert set (5x): diamond / gem frame */
export function IconicGemIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5.2 3.4h7.6l2.8 4.1L9 15.2 2.4 7.5l2.8-4.1z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path d="M2.6 7.5h12.8M6.6 7.5L9 15.2l2.4-7.7M6.6 7.5l1.1-4.1M11.4 7.5l-1.1-4.1" />
    </svg>
  );
}

/** Color Parallel (2x): prism / rainbow sheen triangle */
export function ColorPrismIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8.5 3L2.6 14h11.8L8.5 3z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path d="M11.5 8.5l4.2-1.4" stroke="#38bdf8" strokeWidth="1.5" />
      <path d="M12.2 10.2l4 0" stroke="#34d399" strokeWidth="1.5" />
      <path d="M12.8 11.9l3.4 1.3" stroke="#fbbf24" strokeWidth="1.5" />
    </svg>
  );
}

/** Insert (2x): angled card flare */
export function InsertFlareIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="4.2"
        y="3.6"
        width="8.4"
        height="11.2"
        rx="1.6"
        transform="rotate(-8 8.4 9.2)"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path d="M14.2 3.2v2.6M12.9 4.5h2.6" />
    </svg>
  );
}

/** Parallel # Matches Jersey # (3x): jersey # tag badge */
export function JerseyTagIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 5.2A2.2 2.2 0 015.2 3h4.2l5.8 5.8a1.6 1.6 0 010 2.3l-4.1 4.1a1.6 1.6 0 01-2.3 0L3 9.4V5.2z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path d="M7.6 8.2l2.6 2.6M10.2 8.2l-2.6 2.6" strokeWidth="1.4" />
      <circle cx="5.8" cy="5.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Numbered parallel print run mini serial badge */
export function SerialNumberIcon({ className = 'w-3.5 h-3.5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.6 2.8l-1.2 10.4M11.6 2.8l-1.2 10.4M2.8 6h10.4M2.4 10h10.4" />
    </svg>
  );
}

/** 3-and-D / Defensive / Center warning: crisp hairline warning triangle */
export function WarningTriangleIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8.1 3.1L2.2 13.6a1 1 0 00.9 1.5h11.8a1 1 0 00.9-1.5L9.9 3.1a1 1 0 00-1.8 0z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path d="M9 7v3.6" />
      <circle cx="9" cy="12.7" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface FactorBadgeIconProps {
  optionId: string;
  active?: boolean;
  locked?: boolean;
  className?: string;
}

/**
 * Shared badge icon resolver used on BOTH the left multiplier pills
 * and the mirrored active badge chips directly beneath the right-hand gauge.
 */
export function FactorBadgeIcon({
  optionId,
  active = false,
  locked = false,
  className = 'w-3.5 h-3.5 shrink-0',
}: FactorBadgeIconProps) {
  const resolveTone = (idleTone: string) => {
    if (locked) {
      return 'text-[#6b7280]';
    }
    if (active) {
      return 'text-[#141619]';
    }
    return idleTone;
  };

  switch (optionId) {
    case 'goat':
      return <GoatCrownIcon className={`${className} ${resolveTone('text-[#e6c775]')}`} />;
    case 'hof':
      return <HofTrophyIcon className={`${className} ${resolveTone('text-[#fbbf24]')}`} />;
    case 'star':
      return <StarShootIcon className={`${className} ${resolveTone('text-[#38bdf8]')}`} />;
    case 'prospect':
      return <ProspectChevronIcon className={`${className} ${resolveTone('text-[#34d399]')}`} />;
    case 'chase_case_hit':
      return <ChaseBoltIcon className={`${className} ${resolveTone('text-[#fbbf24]')}`} />;
    case 'rpa':
      return <RpaPatchPenIcon className={`${className} ${resolveTone('text-[#34d399]')}`} />;
    case 'autograph':
      return <AutoNibIcon className={`${className} ${resolveTone('text-[#38bdf8]')}`} />;
    case 'jersey_card':
      return <JerseyPatchIcon className={`${className} ${resolveTone('text-[#fbbf24]')}`} />;
    case 'rare_hot_insert_set':
      return <IconicGemIcon className={`${className} ${resolveTone('text-[#38bdf8]')}`} />;
    case 'color_parallel':
      return <ColorPrismIcon className={`${className} ${resolveTone('text-[#e6c775]')}`} />;
    case 'insert':
      return <InsertFlareIcon className={`${className} ${resolveTone('text-[#34d399]')}`} />;
    case 'jersey_match':
      return <JerseyTagIcon className={`${className} ${resolveTone('text-[#e6c775]')}`} />;
    case 'parallel_1_10':
    case 'parallel_11_25':
    case 'parallel_26_100':
      return <SerialNumberIcon className={`${className} ${resolveTone('text-[#e6c775]')}`} />;
    case 'role_risk':
    case 'raw_small_issues':
    case 'raw_damaged':
      return <WarningTriangleIcon className={`${className} ${resolveTone('text-[#f87171]')}`} />;
    default:
      return null;
  }
}
