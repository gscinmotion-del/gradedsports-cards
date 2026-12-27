import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

interface PiecewiseScoreGaugeProps {
  score: number;
}

interface SparkSpec {
  id: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
  delayMs: number;
}

const GRAIL_SPARKS: readonly SparkSpec[] = [
  { id: 1, dx: -34, dy: -28, size: 5, color: '#fef08a', delayMs: 0 },
  { id: 2, dx: -18, dy: -38, size: 4, color: '#ffffff', delayMs: 40 },
  { id: 3, dx: -4, dy: -42, size: 5.5, color: '#facc15', delayMs: 20 },
  { id: 4, dx: 12, dy: -34, size: 4, color: '#ffffff', delayMs: 70 },
  { id: 5, dx: 18, dy: -16, size: 4.5, color: '#fef08a', delayMs: 30 },
  { id: 6, dx: -40, dy: -8, size: 3.5, color: '#c9a24b', delayMs: 80 },
  { id: 7, dx: -26, dy: 24, size: 4.5, color: '#facc15', delayMs: 50 },
  { id: 8, dx: -8, dy: 30, size: 5, color: '#ffffff', delayMs: 15 },
  { id: 9, dx: 10, dy: 22, size: 4, color: '#fef08a', delayMs: 60 },
  { id: 10, dx: 16, dy: 4, size: 3.5, color: '#ffffff', delayMs: 45 },
  { id: 11, dx: -14, dy: -22, size: 3.5, color: '#fde047', delayMs: 90 },
  { id: 12, dx: -22, dy: 12, size: 3, color: '#ffffff', delayMs: 100 },
];

const TICKS: readonly { label: string; pct: number; align: 'left' | 'center' | 'right' }[] = [
  { label: '0', pct: 0, align: 'left' },
  { label: '150', pct: 20, align: 'center' },
  { label: '300', pct: 40, align: 'center' },
  { label: '1K', pct: 60, align: 'center' },
  { label: '3K', pct: 80, align: 'center' },
  { label: '20K+', pct: 100, align: 'right' },
];

/**
 * Exact 40 / 20 / 20 / 20 piecewise scale:
 * - 0% â€“ 20%:   0 â€“ 150       (0â€“149 subtle slab red)
 * - 20% â€“ 40%:  150 â€“ 300     (150â€“299 muted gold)
 * - 40% â€“ 60%:  300 â€“ 1,000   (emerald/gold transition)
 * - 60% â€“ 80%:  1,000 â€“ 3,000 (bright emerald/gold)
 * - 80% â€“ 100%: 3,000 â€“ 20,000 (intense gold glow, breaks at 20,000+)
 */
export function computePiecewiseGaugePercent(score: number): number {
  if (!Number.isFinite(score) || score <= 0) {
    return 0;
  }
  if (score <= 150) {
    return (score / 150) * 20;
  }
  if (score <= 300) {
    return 20 + ((score - 150) / 150) * 20;
  }
  if (score <= 1000) {
    return 40 + ((score - 300) / 700) * 20;
  }
  if (score <= 3000) {
    return 60 + ((score - 1000) / 2000) * 20;
  }
  if (score <= 20000) {
    return 80 + ((score - 3000) / 17000) * 20;
  }
  return 100;
}

export function PiecewiseScoreGauge({ score }: PiecewiseScoreGaugeProps) {
  const percent = computePiecewiseGaugePercent(score);
  const isGrail = score >= 20000;
  const isPreBreak = score >= 10000 && score < 20000;

  const prevWasGrailRef = useRef<boolean>(false);
  const [burstKey, setBurstKey] = useState<number>(0);
  const [showBurst, setShowBurst] = useState<boolean>(false);

  useEffect(() => {
    if (isGrail && !prevWasGrailRef.current) {
      setBurstKey((prev) => prev + 1);
      setShowBurst(true);
      const timer = window.setTimeout(() => {
        setShowBurst(false);
      }, 1550);
      prevWasGrailRef.current = true;
      return () => window.clearTimeout(timer);
    }
    if (!isGrail) {
      prevWasGrailRef.current = false;
      setShowBurst(false);
    }
  }, [isGrail]);

  const pinAccent = (() => {
    if (score >= 3000) {
      return 'bg-[#fef08a] border-[#141619] shadow-[0_0_12px_rgba(254,240,138,0.85)]';
    }
    if (score >= 300) {
      return 'bg-[#34d399] border-[#141619] shadow-[0_0_10px_rgba(52,211,153,0.7)]';
    }
    if (score >= 150) {
      return 'bg-[#e6c775] border-[#141619] shadow-[0_0_10px_rgba(201,162,75,0.7)]';
    }
    return 'bg-[#f87171] border-[#141619] shadow-[0_0_10px_rgba(190,0,0,0.7)]';
  })();

  const rightClipPct = Math.max(0, 100 - percent);

  return (
    <div className="flex flex-col gap-2 pt-0.5" aria-label="Piecewise investment score gauge">
      {/* Gauge Bar Container */}
      <div className="relative flex items-center h-6">
        {/* Track Shell */}
        <div
          className={`relative w-full h-3.5 rounded-full bg-[#141619] border overflow-hidden transition-[border-color,box-shadow] duration-200 ${
            isGrail
              ? 'border-[#fef08a]/80 shadow-[0_0_16px_rgba(250,204,21,0.45)]'
              : isPreBreak
                ? 'border-[#c9a24b]/60 shadow-[0_0_12px_rgba(201,162,75,0.28)]'
                : 'border-white/[0.1]'
          }`}
        >
          {/* Dimmed Full-Scale Reference Gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              background:
                'linear-gradient(90deg, #be0000 0%, #be0000 19%, #c9a24b 21%, #c9a24b 39%, #2f9e66 42%, #34d399 60%, #d4af37 78%, #facc15 90%, #fef08a 100%)',
            }}
          />

          {/* Active Glowing Piecewise Fill (anchored gradient clipped smoothly to score percent) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-[clip-path] duration-300 ease-out"
            style={{
              clipPath: `inset(0 ${rightClipPct.toFixed(2)}% 0 0 round 9999px)`,
              background:
                'linear-gradient(90deg, #be0000 0%, #d92626 18.5%, #c9a24b 20.5%, #dfb95a 38.5%, #2f9e66 41.5%, #34d399 59%, #6ee7b7 66%, #eab308 80%, #facc15 91%, #fef9c3 100%)',
            }}
          />

          {/* Subtle Segment Dividers at 20%, 40%, 60%, 80% */}
          {[20, 40, 60, 80].map((mark) => (
            <span
              key={mark}
              aria-hidden="true"
              style={{ left: `${mark}%` }}
              className="absolute top-0 bottom-0 w-[1.5px] bg-[#141619]/85 z-10"
            />
          ))}
        </div>

        {/* Sliding Marker Pin (hidden only when replaced by Grail cracked cap) */}
        {!isGrail && (
          <div
            aria-hidden="true"
            style={{ left: `${percent.toFixed(2)}%` }}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 transition-[left] duration-300 ease-out"
          >
            <div className={`w-4 h-4 rounded-full border-2 ${pinAccent}`} />
          </div>
        )}

        {/* 20,000+ Cracked Right Cap SVG + Non-Blocking Gold/White Spark Burst */}
        {isGrail && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 z-30"
          >
            {/* Cracked SVG Bar End */}
            <svg
              viewBox="0 0 28 28"
              className="w-7 h-7 drop-shadow-[0_0_8px_rgba(254,240,138,0.95)]"
            >
              <polygon
                points="14,1 17,9 26,6 20,14 27,21 17,19 14,27 11,19 2,21 8,14 3,6 11,9"
                fill="#fef08a"
                stroke="#141619"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M9 11 L14 14 L18 9 M14 14 L12 20 M14 14 L20 17"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Brief ~1.5s Gold/White Spark Explosion */}
            {showBurst && (
              <div
                key={burstKey}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span
                  className="absolute w-10 h-10 rounded-full bg-[#fef08a]/60 blur-sm"
                  style={{ animation: 'gsc-grail-flash 0.65s ease-out forwards' }}
                />
                {GRAIL_SPARKS.map((spark) => (
                  <span
                    key={spark.id}
                    className="absolute rounded-full"
                    style={
                      {
                        width: `${spark.size}px`,
                        height: `${spark.size}px`,
                        backgroundColor: spark.color,
                        boxShadow: `0 0 6px ${spark.color}`,
                        '--spark-x': `${spark.dx}px`,
                        '--spark-y': `${spark.dy}px`,
                        animation: `gsc-grail-spark 1.35s cubic-bezier(0.16, 1, 0.3, 1) ${spark.delayMs}ms forwards`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Exact Tick Labels Underneath (0, 150, 300, 1K, 3K, 20K+) */}
      <div className="relative h-4 select-none">
        {TICKS.map((tick) => {
          const isReached = score >= (tick.pct === 0 ? 0 : tick.pct === 20 ? 150 : tick.pct === 40 ? 300 : tick.pct === 60 ? 1000 : tick.pct === 80 ? 3000 : 20000);
          const posStyle: CSSProperties =
            tick.align === 'left'
              ? { left: '0%' }
              : tick.align === 'right'
                ? { right: '0%' }
                : { left: `${tick.pct}%`, transform: 'translateX(-50%)' };

          return (
            <span
              key={tick.label}
              style={posStyle}
              className={`absolute top-0 font-mono text-[10px] tabular-nums leading-none transition-colors duration-200 ${
                tick.label === '20K+' && isGrail
                  ? 'text-[#fef08a] font-bold'
                  : isReached
                    ? 'text-[#d1d5db] font-semibold'
                    : 'text-[#6b7280]'
              }`}
            >
              {tick.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
