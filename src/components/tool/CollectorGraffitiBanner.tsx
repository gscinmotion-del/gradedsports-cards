interface CollectorGraffitiBannerProps {
  bannerText: string;
}

export function CollectorGraffitiBanner({
  bannerText,
}: CollectorGraffitiBannerProps) {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-label="Collector Mode active"
      className="relative overflow-hidden rounded-2xl bg-[#181b20] border-2 border-[#ff2e88] shadow-[0_0_0_1px_rgba(0,229,255,0.35),0_12px_32px_rgba(0,0,0,0.55)] p-4 sm:p-5"
    >
      {/* Subtle street-art aerosol glow behind the graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 w-44 h-44 rounded-full bg-[#ff2e88]/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-8 w-48 h-48 rounded-full bg-[#00e5ff]/20 blur-2xl"
      />

      <div className="relative flex flex-col items-center text-center gap-3">
        {/* Inline SVG Fake Spray-Paint / Graffiti Graphic */}
        <svg
          viewBox="0 0 460 116"
          className="w-full max-w-[400px] h-auto select-none"
          role="img"
          aria-label="Spray-paint graffiti tag reading Collector Mode"
        >
          <defs>
            <linearGradient id="gscTagGrad" x1="0%" y1="0%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#ff2e88" />
              <stop offset="48%" stopColor="#ffbe0b" />
              <stop offset="100%" stopColor="#00e5ff" />
            </linearGradient>
            <linearGradient id="gscSplashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2e88" stopOpacity="0.32" />
              <stop offset="50%" stopColor="#b8ff2c" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.32" />
            </linearGradient>
          </defs>

          {/* Back spray-paint slash / swoosh */}
          <path
            d="M 28 74 C 95 26, 200 18, 304 28 C 362 34, 412 46, 436 32 C 424 62, 378 86, 306 88 C 206 90, 108 102, 22 86 Z"
            fill="url(#gscSplashGrad)"
          />

          {/* Acid-lime spray splatter dots */}
          <circle cx="42" cy="34" r="5" fill="#b8ff2c" opacity="0.9" />
          <circle cx="56" cy="24" r="2.6" fill="#ff2e88" opacity="0.95" />
          <circle cx="30" cy="48" r="2.2" fill="#00e5ff" opacity="0.85" />
          <circle cx="418" cy="78" r="5.5" fill="#ffbe0b" opacity="0.92" />
          <circle cx="434" cy="66" r="2.8" fill="#ff2e88" opacity="0.9" />
          <circle cx="404" cy="92" r="2.5" fill="#b8ff2c" opacity="0.9" />
          <circle cx="242" cy="14" r="2.5" fill="#00e5ff" opacity="0.8" />
          <circle cx="164" cy="100" r="3" fill="#ff2e88" opacity="0.8" />

          {/* Starburst street-art sticker accent (left) */}
          <polygon
            points="44,68 48,77 58,76 51,83 54,93 45,87 37,93 39,83 32,77 41,77"
            fill="#ffbe0b"
            stroke="#141619"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Starburst street-art sticker accent (right) */}
          <polygon
            points="414,22 418,30 427,30 420,36 423,44 415,39 408,44 410,36 403,30 412,30"
            fill="#00e5ff"
            stroke="#141619"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Paint drips hanging below the tag */}
          <path
            d="M 102 74 L 102 98 C 102 103 108 103 108 98 L 108 74 Z"
            fill="#ff2e88"
            stroke="#141619"
            strokeWidth="2"
          />
          <path
            d="M 218 76 L 218 105 C 218 110 225 110 225 105 L 225 76 Z"
            fill="#ffbe0b"
            stroke="#141619"
            strokeWidth="2"
          />
          <path
            d="M 342 72 L 342 96 C 342 101 348 101 348 96 L 348 72 Z"
            fill="#00e5ff"
            stroke="#141619"
            strokeWidth="2"
          />
          <path
            d="M 294 74 L 294 89 C 294 93 299 93 299 89 L 299 74 Z"
            fill="#b8ff2c"
            stroke="#141619"
            strokeWidth="1.8"
          />

          {/* Tilted Graffiti Tag: Hard Ink Drop-Shadow + Vibrant Gradient Fill */}
          <g transform="rotate(-2.5 230 58)">
            <text
              x="234"
              y="72"
              textAnchor="middle"
              fontFamily="'Barlow', sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="44"
              letterSpacing="1.5"
              fill="#0b0d10"
              stroke="#0b0d10"
              strokeWidth="10"
              strokeLinejoin="round"
            >
              COLLECTOR MODE
            </text>
            <text
              x="230"
              y="68"
              textAnchor="middle"
              fontFamily="'Barlow', sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="44"
              letterSpacing="1.5"
              fill="url(#gscTagGrad)"
              stroke="#141619"
              strokeWidth="3"
              paintOrder="stroke fill"
              strokeLinejoin="round"
            >
              COLLECTOR MODE
            </text>
            {/* Dynamic hand-tagged underline swoosh */}
            <path
              d="M 68 80 Q 225 68 394 78"
              fill="none"
              stroke="#b8ff2c"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Exact Banner Copy */}
        <p className="font-[family-name:var(--font-display)] text-base sm:text-xl font-bold tracking-tight text-[#f9fafb] leading-snug max-w-xl">
          {bannerText}
        </p>

        <span className="text-[11px] font-medium text-[#b8ff2c]">
          Investment calculator paused Â· Tap the collector button below to resume
        </span>
      </div>
    </section>
  );
}
