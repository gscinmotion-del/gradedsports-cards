import {
  HONEST_MULTIPLIER_CONFIG,
  type SportId,
} from '../../lib/honestMultiplierEngine';

interface SportGrailHeaderProps {
  sport: SportId;
  disabled?: boolean;
  onSelectSport: (sport: SportId) => void;
}

function FormatTabIcon({
  sport,
  active,
}: {
  sport: SportId;
  active: boolean;
}) {
  const tone = active ? 'text-[#141619]' : 'text-[#c9a24b]';
  switch (sport) {
    case 'basketball':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 ${tone}`}
        >
          <circle cx="9" cy="9" r="6.5" />
          <path d="M2.7 9h12.6M9 2.5v13" />
          <path d="M4.6 4.4c1.6 1.5 2.4 3 2.4 4.6s-.8 3.1-2.4 4.6" />
          <path d="M13.4 4.4c-1.6 1.5-2.4 3-2.4 4.6s.8 3.1 2.4 4.6" />
        </svg>
      );
    case 'baseball':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 ${tone}`}
        >
          <circle cx="9" cy="9" r="6.5" />
          <path d="M5.2 4.1c1.3 1.5 1.9 3.1 1.9 4.9s-.6 3.4-1.9 4.9" />
          <path d="M12.8 4.1c-1.3 1.5-1.9 3.1-1.9 4.9s.6 3.4 1.9 4.9" />
        </svg>
      );
    case 'football':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 ${tone}`}
        >
          <path d="M14.6 3.4c-3.9-.6-7.7.8-10 3.2-2.4 2.3-3.8 6.1-3.2 10 3.9.6 7.7-.8 10-3.2 2.4-2.3 3.8-6.1 3.2-10z" />
          <path d="M6.8 11.2l4.4-4.4M7.7 8.1l2.2 2.2M9.2 6.6l2.2 2.2" />
        </svg>
      );
    case 'tcg':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 ${tone}`}
        >
          <rect x="4" y="2.6" width="10" height="12.8" rx="1.8" />
          <path d="M9 5.8l.9 2.1 2.1.9-2.1.9L9 11.8l-.9-2.1-2.1-.9 2.1-.9L9 5.8z" fill="currentColor" fillOpacity="0.2" />
        </svg>
      );
  }
}

export function SportGrailHeader({
  sport,
  disabled = false,
  onSelectSport,
}: SportGrailHeaderProps) {
  return (
    <nav
      inert={disabled}
      aria-disabled={disabled}
      aria-label="Card format selector"
      className={`w-full rounded-2xl bg-[#1c1f24] border border-white/[0.08] p-1.5 transition-[opacity,filter] duration-200 ${
        disabled ? 'opacity-35 grayscale pointer-events-none select-none' : ''
      }`}
    >
      <div
        role="tablist"
        aria-label="Hobby format"
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
      >
        {HONEST_MULTIPLIER_CONFIG.sports.map((item) => {
          const isSelected = sport === item.id;
          const isSoon = !item.active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectSport(item.id)}
              className={`relative min-h-[44px] px-2.5 sm:px-3.5 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                isSelected
                  ? 'bg-[#c9a24b] border-[#c9a24b] text-[#141619] shadow-[0_2px_10px_rgba(201,162,75,0.22)]'
                  : isSoon
                    ? 'bg-[#141619]/65 border-white/[0.06] text-[#9ca3af] hover:border-white/[0.18] hover:text-[#e5e7eb]'
                    : 'bg-[#141619]/75 border-white/[0.06] text-[#cbd5e1] hover:border-white/[0.18] hover:text-[#f3f4f6]'
              }`}
            >
              <FormatTabIcon sport={item.id} active={isSelected} />
              <span>{item.label}</span>
              {isSoon && (
                <span
                  className={`font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-md leading-none ${
                    isSelected
                      ? 'bg-[#141619]/15 text-[#141619]/85'
                      : 'bg-white/[0.06] text-[#8b93a1]'
                  }`}
                >
                  {item.statusLabel ?? 'Soon'}
                </span>
              )}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] w-7 rounded-full bg-[#be0000]/80"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
