import { ArrowLeft } from 'lucide-react';
import { type SportId } from '../../lib/honestMultiplierEngine';

interface FormatUnderConstructionCardProps {
  sport: Exclude<SportId, 'basketball'>;
  onBackToBasketball: () => void;
}

const FORMAT_NAMES: Record<Exclude<SportId, 'basketball'>, string> = {
  baseball: 'Baseball',
  football: 'Football',
  tcg: 'TCG',
};

function CardSlabConstructionIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="w-16 h-16 shrink-0"
    >
      {/* Outer graded card slab */}
      <rect
        x="11"
        y="6"
        width="36"
        height="52"
        rx="5"
        fill="#141619"
        stroke="#c9a24b"
        strokeOpacity="0.55"
        strokeWidth="1.6"
      />
      {/* Top slab label bar */}
      <rect
        x="15.5"
        y="10.5"
        width="27"
        height="8.5"
        rx="2"
        fill="#24282f"
        stroke="white"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
      <line
        x1="19"
        y1="14.75"
        x2="31"
        y2="14.75"
        stroke="#be0000"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="38" cy="14.75" r="1.5" fill="#c9a24b" />

      {/* Inner card recess */}
      <rect
        x="15.5"
        y="22"
        width="27"
        height="31.5"
        rx="2.5"
        fill="#1c1f24"
        stroke="white"
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      {/* Subtle blueprint grid lines inside card recess */}
      <path
        d="M19 29h20M19 35h14M19 41h11"
        stroke="#8b93a1"
        strokeOpacity="0.3"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Precision wrench badge overlapping bottom-right corner */}
      <circle
        cx="46"
        cy="45"
        r="12"
        fill="#1c1f24"
        stroke="#c9a24b"
        strokeWidth="1.6"
      />
      <path
        d="M50.8 40.2a4.3 4.3 0 00-5.7 5.2l-3.9 3.9a1.4 1.4 0 002 2l3.9-3.9a4.3 4.3 0 005.2-5.7l-2.1 2.1-1.6-1.6 2.2-2z"
        fill="#c9a24b"
        fillOpacity="0.2"
        stroke="#e6c775"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FormatUnderConstructionCard({
  sport,
  onBackToBasketball,
}: FormatUnderConstructionCardProps) {
  const formatName = FORMAT_NAMES[sport];

  return (
    <section
      aria-label={`${formatName} Cards Tool Under Construction`}
      className="relative overflow-hidden w-full max-w-6xl mx-auto rounded-2xl bg-[#1c1f24] border border-white/[0.08] px-6 py-12 sm:px-10 sm:py-16 min-h-[420px] flex flex-col items-center justify-center text-center"
    >
      {/* Subtle 2px top accent hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#be0000] via-[#c9a24b] to-[#be0000]/60"
      />

      <div className="max-w-lg flex flex-col items-center gap-4">
        <CardSlabConstructionIcon />

        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[#e5e7eb]">
          <span aria-hidden="true" className="h-[2px] w-4 bg-[#be0000] shrink-0" />
          <span className="font-mono uppercase tracking-[0.12em] text-[#c9a24b]">
            Under Construction
          </span>
          <span aria-hidden="true" className="h-[2px] w-4 bg-[#be0000] shrink-0" />
        </div>

        <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f3f4f6]">
          {formatName} Cards Tool â€” Under Construction
        </h2>

        <p className="text-sm sm:text-base text-[#9ca3af] leading-relaxed">
          The Basketball multiplier is live now. We&apos;re fine-tuning the{' '}
          <span className="text-[#e5e7eb] font-medium">{formatName}</span>{' '}
          multipliers so they launch honest and accurate.
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBackToBasketball}
            className="min-h-[48px] px-5 rounded-xl bg-[#c9a24b] hover:bg-[#d8b45f] text-[#141619] text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3f4f6]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Basketball Cards</span>
          </button>
        </div>
      </div>
    </section>
  );
}
