import {
  AlertTriangle,
  Award,
  Check,
  Copy,
  RotateCcw,
  Scale,
} from 'lucide-react';
import { type HonestMultiplierResult } from '../../lib/honestMultiplierEngine';
import { FactorBadgeIcon, GoatCrownIcon } from './CardMicroIcons';
import { PiecewiseScoreGauge } from './PiecewiseScoreGauge';

interface MultiplierOutputCardProps {
  result: HonestMultiplierResult;
  copied: boolean;
  onCopyResult: () => void;
  onReset: () => void;
}

export function MultiplierOutputCard({
  result,
  copied,
  onCopyResult,
  onReset,
}: MultiplierOutputCardProps) {
  const isGrail = result.honestMultiplier >= 20000;
  const isPreBreak =
    result.honestMultiplier >= 10000 && result.honestMultiplier < 20000;
  const hasFoilSheen = isPreBreak || isGrail;

  const tierStyles = (() => {
    switch (result.convictionTierId) {
      case 'certified_grail':
        return {
          topBar: 'bg-gradient-to-r from-[#c9a24b] via-[#fef08a] to-[#c9a24b]',
          badge: 'bg-[#facc15]/16 border-[#fef08a]/65 text-[#fef08a]',
          scoreColor: 'text-[#fef08a]',
          Icon: Award,
        };
      case 'grade_now':
        return {
          topBar: 'bg-gradient-to-r from-[#c9a24b] via-[#f6d97e] to-[#c9a24b]',
          badge: 'bg-[#c9a24b]/18 border-[#f6d97e]/55 text-[#f6d97e]',
          scoreColor: 'text-[#f6d97e]',
          Icon: Award,
        };
      case 'serious_collector':
        return {
          topBar: 'bg-[#34d399]',
          badge: 'bg-[#34d399]/16 border-[#34d399]/50 text-[#6ee7b7]',
          scoreColor: 'text-[#6ee7b7]',
          Icon: Award,
        };
      case 'blue_chip':
        return {
          topBar: 'bg-[#2f9e66]',
          badge: 'bg-[#2f9e66]/14 border-[#2f9e66]/45 text-[#6ee7b7]',
          scoreColor: 'text-[#6ee7b7]',
          Icon: Award,
        };
      case 'grading_zone':
        return {
          topBar: 'bg-[#c9a24b]',
          badge: 'bg-[#c9a24b]/14 border-[#c9a24b]/45 text-[#e6c775]',
          scoreColor: 'text-[#c9a24b]',
          Icon: Scale,
        };
      default:
        return {
          topBar: 'bg-[#be0000]',
          badge: 'bg-[#be0000]/16 border-[#be0000]/65 text-[#fca5a5]',
          scoreColor: 'text-[#fca5a5]',
          Icon: AlertTriangle,
        };
    }
  })();

  const TierIcon = tierStyles.Icon;

  const cardGlowClass = isGrail
    ? 'border-[#fef08a]/70 shadow-[0_0_34px_rgba(250,204,21,0.22)] gsc-foil-sheen'
    : isPreBreak
      ? 'border-[#c9a24b]/65 shadow-[0_0_26px_rgba(201,162,75,0.16)] gsc-foil-sheen'
      : 'border-white/[0.08]';

  return (
    <section
      inert={result.collectorMode}
      aria-disabled={result.collectorMode}
      aria-label="Honest Investment Multiplier result"
      className={`relative overflow-hidden bg-[#1c1f24] border rounded-2xl p-4 sm:p-5 flex flex-col gap-4 transition-[opacity,filter,border-color,box-shadow] duration-200 ${cardGlowClass} ${
        result.collectorMode ? 'opacity-35 grayscale pointer-events-none select-none' : ''
      }`}
    >
      {/* Subtle 2px top accent hairline */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-[2px] transition-colors duration-150 ${tierStyles.topBar}`}
      />

      {/* Primary Focal Multiplier Readout */}
      <div className="relative z-10 flex flex-col gap-3 pt-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#9ca3af]">
            GSC Honest Investment Multiplierâ„¢
          </span>
          <span className="font-mono text-[11px] text-[#8b93a1] tabular-nums">
            {result.steps.length} active factors
          </span>
        </div>

        {/* 20,000+ Certified GRAIL CARD! Banner */}
        {isGrail && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl bg-gradient-to-r from-[#c9a24b] via-[#fef08a] to-[#c9a24b] px-3.5 py-2 flex items-center justify-center gap-2 text-[#141619] shadow-[0_0_18px_rgba(254,240,138,0.3)]"
          >
            <GoatCrownIcon className="w-4 h-4 shrink-0 text-[#141619]" />
            <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold tracking-wide">
              Certified GRAIL CARD!
            </span>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <div
            className={`font-mono text-4xl sm:text-5xl font-bold tracking-tight tabular-nums leading-none transition-colors duration-150 ${tierStyles.scoreColor} ${
              hasFoilSheen ? 'drop-shadow-[0_0_14px_rgba(250,204,21,0.28)]' : ''
            }`}
          >
            {result.formattedTotal}
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${tierStyles.badge}`}
          >
            <TierIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{result.convictionShortLabel}</span>
          </div>
        </div>

        {/* Dynamic 40/20/20/20 Piecewise Score Gauge */}
        <PiecewiseScoreGauge score={result.honestMultiplier} />

        {/* Mirrored Active Badges Formula Strip directly under the Gauge */}
        <div className="rounded-xl bg-[#24282f] border border-white/[0.08] p-3 min-h-[68px] flex flex-col justify-center gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#8b93a1]">
            Active Card Badges
          </span>
          <div
            className="flex flex-wrap items-center gap-1.5"
            aria-label={result.breakdownText}
          >
            {result.steps.map((step, idx) => (
              <div key={step.key} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#6b7280] select-none"
                  >
                    Ã—
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#141619] border border-white/[0.1] text-[11px] leading-none">
                  <FactorBadgeIcon
                    optionId={step.optionId}
                    className="w-3.5 h-3.5 shrink-0"
                  />
                  <span className="text-[#e5e7eb] font-medium">{step.shortLabel}</span>
                  <span className="font-mono font-bold text-[#c9a24b] tabular-nums">
                    {step.formattedMultiplier}
                  </span>
                </span>
              </div>
            ))}
            <span
              aria-hidden="true"
              className="font-mono text-xs text-[#6b7280] select-none"
            >
              =
            </span>
            <span
              className={`inline-flex items-center px-2 py-1 rounded-md bg-[#141619] border border-white/[0.14] font-mono text-xs font-bold tabular-nums leading-none ${tierStyles.scoreColor}`}
            >
              {result.formattedTotal}
            </span>
          </div>
        </div>

        {/* Fixed min-height eliminates vertical layout shift across all 6 milestone tiers */}
        <p className="text-sm text-[#d1d5db] leading-snug min-h-[2.75rem]">
          <strong className="font-semibold text-[#f3f4f6]">
            {result.convictionLabel}
          </strong>
          {result.convictionCopy ? ` ${result.convictionCopy}` : null}
        </p>
      </div>

      {/* Active Factor Ledger */}
      <dl className="relative z-10 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {result.steps.map((step) => (
          <div
            key={step.key}
            className="flex items-center justify-between gap-3 py-2.5 text-xs"
          >
            <dt className="text-[#9ca3af] shrink-0">{step.categoryLabel}</dt>
            <dd className="flex items-center gap-2 min-w-0">
              <FactorBadgeIcon
                optionId={step.optionId}
                className="w-3.5 h-3.5 shrink-0"
              />
              <span className="text-[#e5e7eb] truncate">{step.shortLabel}</span>
              <span className="font-mono font-semibold text-[#c9a24b] tabular-nums shrink-0">
                {step.formattedMultiplier}
              </span>
            </dd>
          </div>
        ))}
        {result.isRpaSelected && (
          <div className="flex items-center justify-between gap-3 py-2.5 text-xs opacity-65">
            <dt className="text-[#8b93a1] shrink-0">{result.careerYearCategoryLabel}</dt>
            <dd className="flex items-center gap-2">
              <span className="text-[#8b93a1]">{result.rpaIncludedLabel}</span>
              <span className="font-mono text-[#8b93a1] tabular-nums">1Ã—</span>
            </dd>
          </div>
        )}
      </dl>

      {/* Primary Action Row: Copy Result & Link + One-Tap Reset */}
      <div className="relative z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={onCopyResult}
          className="flex-1 min-w-0 min-h-[50px] px-3 lg:px-4 rounded-xl bg-[#c9a24b] hover:bg-[#d8b45f] text-[#141619] text-xs lg:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.99] transition-[background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3f4f6]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copied Result &amp; Link</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy Result &amp; Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          aria-label="Reset multipliers to defaults"
          className="shrink-0 min-h-[50px] px-3 lg:px-4 rounded-xl bg-[#24282f] hover:bg-[#2c313a] border border-white/[0.1] hover:border-white/[0.2] text-[#e5e7eb] text-xs lg:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.98] transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </section>
  );
}
