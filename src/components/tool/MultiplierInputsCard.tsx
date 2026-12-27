import { useCallback, useRef, useState } from 'react';
import { Check, Lock } from 'lucide-react';
import {
  CAREER_YEAR_ORDER,
  HONEST_MULTIPLIER_CONFIG,
  PARALLEL_OPTION_ORDER,
  PLAYER_TIER_ORDER,
  PRIMARY_ATTRIBUTE_ORDER,
  PROSPECT_MULTIPLIER_ORDER,
  RAW_CONDITION_ORDER,
  formatMultiplier,
  resolveFormatCatalog,
  type CardAttributeId,
  type CareerYearId,
  type HonestMultiplierResult,
  type PlayerTierId,
  type ProspectMultiplierId,
  type RawConditionId,
} from '../../lib/honestMultiplierEngine';
import { FactorBadgeIcon, WarningTriangleIcon } from './CardMicroIcons';
import {
  CollectorConfettiBurst,
  type ConfettiOrigin,
} from './CollectorConfettiBurst';
import { CollectorGraffitiBanner } from './CollectorGraffitiBanner';

export interface QuickPresetItem {
  id: string;
  label: string;
}

interface MultiplierInputsCardProps {
  rawCondition: RawConditionId | null;
  playerTier: PlayerTierId;
  prospectMultiplier: ProspectMultiplierId;
  careerYear: CareerYearId | null;
  attributes: CardAttributeId[];
  collectorMode: boolean;
  presets: readonly QuickPresetItem[];
  activePresetId: string | null;
  result: HonestMultiplierResult;
  onApplyPreset: (presetId: string) => void;
  onRawConditionChange: (cond: RawConditionId) => void;
  onPlayerTierChange: (tier: PlayerTierId) => void;
  onProspectMultiplierChange: (prospect: ProspectMultiplierId) => void;
  onCareerYearChange: (year: CareerYearId) => void;
  onToggleAttribute: (attr: CardAttributeId) => void;
  onToggleCollectorMode: () => void;
}

export function MultiplierInputsCard({
  rawCondition,
  playerTier,
  prospectMultiplier,
  careerYear,
  attributes,
  collectorMode,
  presets,
  activePresetId,
  result,
  onApplyPreset,
  onRawConditionChange,
  onPlayerTierChange,
  onProspectMultiplierChange,
  onCareerYearChange,
  onToggleAttribute,
  onToggleCollectorMode,
}: MultiplierInputsCardProps) {
  const catalog = resolveFormatCatalog(result.sport);
  const labels = catalog.sectionLabels;

  const conditionCfg = rawCondition
    ? catalog.rawConditions[rawCondition]
    : null;
  const tierCfg = catalog.playerTiers[playerTier];
  const prospectCfg = catalog.prospectMultipliers[prospectMultiplier];
  const activeYearCfg =
    !result.isRpaSelected && careerYear
      ? catalog.careerYears[careerYear]
      : null;

  const lockedAttrSet = new Set(result.lockedAttributeIds);
  const jerseyMatchCfg = catalog.cardAttributes.jersey_match;
  const isJerseyMatchActive = attributes.includes('jersey_match');

  const collectorButtonRef = useRef<HTMLButtonElement | null>(null);
  const [confettiBurst, setConfettiBurst] = useState<ConfettiOrigin | null>(null);

  const handleConfettiComplete = useCallback(() => {
    setConfettiBurst(null);
  }, []);

  const handleCollectorClick = () => {
    const willActivate = !collectorMode;
    if (willActivate && typeof window !== 'undefined') {
      const rect = collectorButtonRef.current?.getBoundingClientRect();
      setConfettiBurst({
        id: Date.now(),
        x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
        y: rect ? rect.top + rect.height * 0.35 : window.innerHeight * 0.78,
      });
    } else if (!willActivate) {
      setConfettiBurst(null);
    }
    onToggleCollectorMode();
  };

  return (
    <section
      aria-label="GSC Honest Investment Multiplier inputs"
      className="bg-[#1c1f24] border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex flex-col gap-5"
    >
      {/* All investment multipliers â€” grayed out & non-interactive while Collector Mode is ON */}
      <div
        inert={collectorMode}
        aria-disabled={collectorMode}
        className={`flex flex-col gap-5 transition-[opacity,filter] duration-200 ${
          collectorMode ? 'opacity-35 grayscale pointer-events-none select-none' : ''
        }`}
      >
      {/* Section Header */}
      <div className="flex flex-col gap-1 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-[#e5e7eb]">
          <span aria-hidden="true" className="h-[2px] w-4 bg-[#be0000] shrink-0" />
          <span>{HONEST_MULTIPLIER_CONFIG.toolMeta.kicker}</span>
        </div>
        <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight text-[#f3f4f6]">
          {HONEST_MULTIPLIER_CONFIG.toolMeta.name}
        </h2>
        <p className="text-xs text-[#9ca3af]">
          Score long-term hobby demand before you spend a dollar.
        </p>

        {/* 3 Quick-Test Preset Chips */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick-test card presets">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#8b93a1] mr-0.5">
            Try:
          </span>
          {presets.map((preset) => {
            const isPresetActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isPresetActive}
                onClick={() => onApplyPreset(preset.id)}
                className={`min-h-[32px] px-2.5 rounded-lg text-[11px] font-medium border transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                  isPresetActive
                    ? 'bg-[#c9a24b]/18 border-[#c9a24b]/65 text-[#e6c775]'
                    : 'bg-[#141619] border-white/[0.09] text-[#cbd5e1] hover:border-white/[0.2] hover:text-[#f3f4f6]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Raw Condition (Optional Single-Select Penalty, default none = 1x) */}
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xs font-semibold text-[#e5e7eb]">
              {labels.rawCondition}
            </span>
            <span className="text-[11px] text-[#8b93a1]">Optional penalty</span>
          </div>
          <span
            className={`font-mono text-xs tabular-nums shrink-0 ${
              conditionCfg ? 'text-[#fca5a5]' : 'text-[#c9a24b]'
            }`}
          >
            {conditionCfg ? conditionCfg.displayMultiplier : '1x'}
          </span>
        </div>
        <div
          className="grid grid-cols-2 gap-2"
          role="group"
          aria-label={labels.rawCondition}
        >
          {RAW_CONDITION_ORDER.map((id) => {
            const item = catalog.rawConditions[id];
            const active = rawCondition === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onRawConditionChange(id)}
                className={`min-h-[48px] px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                  active
                    ? 'bg-[#24282f] text-[#fca5a5] font-semibold border border-[#be0000]/80'
                    : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6]'
                }`}
              >
                <span className="text-left leading-snug">{item.label}</span>
                <span
                  className={`font-mono text-xs tabular-nums shrink-0 ${
                    active ? 'text-[#fca5a5]' : 'text-[#8b93a1]'
                  }`}
                >
                  {item.displayMultiplier}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Player / Subject Tier (Single-Select) */}
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-[#e5e7eb]">
            {labels.playerTier}
          </span>
          <span className="font-mono text-xs text-[#c9a24b] tabular-nums">
            {tierCfg.displayMultiplier}
          </span>
        </div>
        <div
          className="grid grid-cols-3 sm:grid-cols-5 gap-2"
          role="group"
          aria-label={labels.playerTier}
        >
          {PLAYER_TIER_ORDER.map((id) => {
            const item = catalog.playerTiers[id];
            const active = playerTier === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onPlayerTierChange(id)}
                className={`min-h-[52px] px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium flex flex-col items-center justify-center text-center leading-tight transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                  active
                    ? 'bg-[#c9a24b] text-[#141619] font-semibold border border-[#c9a24b]'
                    : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6]'
                }`}
              >
                <span className="inline-flex items-center justify-center gap-1 max-w-full">
                  <FactorBadgeIcon
                    optionId={id}
                    active={active}
                    className="w-3.5 h-3.5 shrink-0"
                  />
                  <span className="leading-tight">{item.label}</span>
                </span>
                <span
                  className={`font-mono text-[10px] tabular-nums mt-0.5 ${
                    active ? 'text-[#141619]/80' : 'text-[#8b93a1]'
                  }`}
                >
                  {item.displayMultiplier}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2b. Prospect Multiplier (shown only when Tier = Prospect / Spec) */}
      {playerTier === 'prospect' && (
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-[#e5e7eb]">
              {labels.prospectMultiplier}
            </span>
            <span
              className={`font-mono text-xs tabular-nums ${
                result.roleRiskWarningActive ? 'text-[#fca5a5]' : 'text-[#c9a24b]'
              }`}
            >
              {prospectCfg.displayMultiplier}
            </span>
          </div>

          <div
            className="flex flex-col gap-2"
            role="group"
            aria-label={labels.prospectMultiplier}
          >
            {PROSPECT_MULTIPLIER_ORDER.map((id) => {
              const item = catalog.prospectMultipliers[id];
              const active = prospectMultiplier === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onProspectMultiplierChange(id)}
                  className={`min-h-[46px] px-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between gap-3 transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                    active
                      ? 'bg-[#c9a24b] text-[#141619] font-semibold border border-[#c9a24b]'
                      : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-left leading-snug">
                    <FactorBadgeIcon
                      optionId={id}
                      active={active}
                      className="w-3.5 h-3.5 shrink-0"
                    />
                    <span>{item.label}</span>
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      active ? 'text-[#141619]/80' : 'text-[#8b93a1]'
                    }`}
                  >
                    {item.displayMultiplier}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Honest Role / Center Prospect Warning (#be0000 hairline border, charcoal fill) */}
          {result.roleRiskWarningActive && result.roleRiskWarningCopy && (
            <div
              role="alert"
              className="rounded-xl bg-[#141619] border border-[#be0000]/80 p-3.5 flex items-start gap-2.5"
            >
              <WarningTriangleIcon className="w-4 h-4 text-[#f87171] shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#fca5a5]">
                  {result.roleRiskWarningTitle}
                </span>
                <p className="text-xs text-[#d1d5db] leading-relaxed">
                  {result.roleRiskWarningCopy}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Career Year / Print Era (Single-Select) */}
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-[#e5e7eb]">
            {labels.careerYear}
          </span>
          <span className="font-mono text-xs text-[#c9a24b] tabular-nums">
            {result.isRpaSelected
              ? `1Ã— (${labels.rpaIncludedLabel})`
              : activeYearCfg?.displayMultiplier ?? '1Ã—'}
          </span>
        </div>

        <div
          className="grid grid-cols-3 gap-2"
          role="group"
          aria-label={labels.careerYear}
        >
          {CAREER_YEAR_ORDER.map((id) => {
            const item = catalog.careerYears[id];
            const isLocked = id === 'rookie' && result.isRookieLockedByRpa;
            const active = !isLocked && careerYear === id;

            return (
              <button
                key={id}
                type="button"
                disabled={isLocked}
                aria-disabled={isLocked}
                aria-pressed={active}
                onClick={() => onCareerYearChange(id)}
                className={`min-h-[48px] px-2 py-1.5 rounded-xl text-[11px] sm:text-sm font-medium flex flex-col items-center justify-center text-center leading-tight transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                  isLocked
                    ? 'bg-[#141619]/70 text-[#6b7280] border border-white/[0.06] cursor-not-allowed opacity-70'
                    : active
                      ? 'bg-[#c9a24b] text-[#141619] font-semibold border border-[#c9a24b] active:scale-[0.98]'
                      : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6] active:scale-[0.98]'
                }`}
              >
                <span className="flex items-center justify-center gap-1 leading-tight">
                  {isLocked && <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />}
                  <span>{item.label}</span>
                </span>
                <span
                  className={`font-mono text-[10px] tabular-nums mt-0.5 ${
                    isLocked
                      ? 'text-[#6b7280]'
                      : active
                        ? 'text-[#141619]/80'
                        : 'text-[#8b93a1]'
                  }`}
                >
                  {isLocked ? labels.rpaLockTag : item.displayMultiplier}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Card Attributes (Multi-Select) + Numbered Parallels & Jersey Match */}
      <div className="flex flex-col gap-3 pt-3 border-t border-white/[0.08]">
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="text-xs font-semibold text-[#e5e7eb]">
              {labels.cardAttributes}
            </span>
            <span className="text-[11px] text-[#8b93a1]">Select all that apply</span>
          </div>
          <span className="font-mono text-xs text-[#c9a24b] tabular-nums shrink-0">
            {formatMultiplier(result.attributesProduct)}
          </span>
        </div>

        {/* Primary Attributes Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          role="group"
          aria-label={labels.cardAttributes}
        >
          {PRIMARY_ATTRIBUTE_ORDER.map((id) => {
            if (id === 'color_parallel') {
              return null;
            }

            const renderAttrButton = (attrId: CardAttributeId, extraClass = '') => {
              const item = catalog.cardAttributes[attrId];
              const isLocked = lockedAttrSet.has(attrId);
              const active = !isLocked && attributes.includes(attrId);

              return (
                <button
                  key={attrId}
                  type="button"
                  disabled={isLocked}
                  aria-disabled={isLocked}
                  aria-pressed={active}
                  onClick={() => onToggleAttribute(attrId)}
                  className={`${extraClass} min-h-[46px] px-2.5 sm:px-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between gap-1.5 sm:gap-2 transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                    isLocked
                      ? 'bg-[#141619]/70 text-[#6b7280] border border-white/[0.06] cursor-not-allowed opacity-70'
                      : active
                        ? 'bg-[#c9a24b] text-[#141619] font-semibold border border-[#c9a24b] active:scale-[0.99]'
                        : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6] active:scale-[0.99]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0 text-left leading-snug">
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border ${
                        isLocked
                          ? 'border-white/[0.08] bg-transparent'
                          : active
                            ? 'border-[#141619]/40 bg-[#141619]/15 text-[#141619]'
                            : 'border-white/[0.18] bg-[#141619]/50'
                      }`}
                    >
                      {isLocked ? (
                        <Lock className="w-2.5 h-2.5 text-[#6b7280]" />
                      ) : active ? (
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      ) : null}
                    </span>
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <FactorBadgeIcon
                        optionId={attrId}
                        active={active}
                        locked={isLocked}
                        className="w-3.5 h-3.5 shrink-0"
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      isLocked
                        ? 'text-[#6b7280]'
                        : active
                          ? 'text-[#141619]/80'
                          : 'text-[#8b93a1]'
                    }`}
                  >
                    {isLocked ? labels.rpaLockTag : item.displayMultiplier}
                  </span>
                </button>
              );
            };

            if (id === 'insert') {
              return (
                <div
                  key="insert_color_pair"
                  className="grid grid-cols-2 gap-2 sm:col-span-2"
                >
                  {renderAttrButton('insert')}
                  {renderAttrButton('color_parallel')}
                </div>
              );
            }

            const isWide =
              id === 'chase_case_hit' ||
              id === 'rpa' ||
              id === 'rare_hot_insert_set' ||
              id === 'base';

            return renderAttrButton(id, isWide ? 'sm:col-span-2' : '');
          })}
        </div>

        {/* Tighter Bordered Dark Sub-Panel: NUMBERED PARALLEL / SERIAL TIER */}
        <div className="rounded-xl bg-[#141619]/75 border border-white/[0.1] p-3 sm:p-3.5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.07]">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-[2px] w-3 bg-[#be0000] shrink-0" />
              <span className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[#d1d5db]">
                {labels.parallelBoxTitle}
              </span>
            </div>
            <span className="text-[10px] text-[#8b93a1]">{labels.parallelBoxHint}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
            {/* Left Side: Single Aligned Column of Standard Mutually Exclusive Checkboxes */}
            <div
              className="flex flex-col gap-2"
              role="group"
              aria-label={labels.parallelBoxTitle}
            >
              {PARALLEL_OPTION_ORDER.map((id) => {
                const item = catalog.cardAttributes[id];
                const active = attributes.includes(id);

                return (
                  <button
                    key={id}
                    type="button"
                    role="checkbox"
                    aria-checked={active}
                    onClick={() => onToggleAttribute(id)}
                    className={`min-h-[44px] px-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                      active
                        ? 'bg-[#c9a24b] text-[#141619] font-semibold border border-[#c9a24b]'
                        : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6]'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border ${
                          active
                            ? 'border-[#141619]/40 bg-[#141619]/15 text-[#141619]'
                            : 'border-white/[0.18] bg-[#141619]/50'
                        }`}
                      >
                        {active ? <Check className="w-3 h-3 stroke-[2.5]" /> : null}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        active ? 'text-[#141619]/80' : 'text-[#8b93a1]'
                      }`}
                    >
                      {item.displayMultiplier}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Side: Jersey Number Match Bonus */}
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={isJerseyMatchActive}
                onClick={() => onToggleAttribute('jersey_match')}
                className={`min-h-[54px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between gap-2 text-left transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
                  isJerseyMatchActive
                    ? 'bg-[#c9a24b] text-[#141619] font-semibold border border-[#c9a24b]'
                    : 'bg-[#24282f] text-[#d1d5db] border border-white/[0.08] hover:border-white/[0.18] hover:text-[#f3f4f6]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0 leading-snug">
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border ${
                      isJerseyMatchActive
                        ? 'border-[#141619]/40 bg-[#141619]/15 text-[#141619]'
                        : 'border-white/[0.18] bg-[#141619]/50'
                    }`}
                  >
                    {isJerseyMatchActive ? (
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    ) : null}
                  </span>
                  <FactorBadgeIcon
                    optionId="jersey_match"
                    active={isJerseyMatchActive}
                    className="w-4 h-4 shrink-0"
                  />
                  <span>{jerseyMatchCfg.label}</span>
                </span>
                <span
                  className={`font-mono text-xs tabular-nums shrink-0 ${
                    isJerseyMatchActive ? 'text-[#141619]/80' : 'text-[#8b93a1]'
                  }`}
                >
                  {jerseyMatchCfg.displayMultiplier}
                </span>
              </button>

              <p className="text-[11px] text-[#8b93a1] leading-relaxed px-0.5 pt-0.5">
                {labels.jerseyMatchExample}
              </p>
            </div>
          </div>
        </div>

        {/* RPA lockout or auto-switch helper note when active */}
        {result.isRpaSelected && result.rpaLockoutNote && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl bg-[#141619] border px-3 py-2.5 flex items-center gap-2 text-xs transition-colors duration-150 ${
              result.isRpaAutoSwitched
                ? 'border-[#c9a24b]/80 text-[#f3f4f6]'
                : 'border-[#c9a24b]/40 text-[#d1d5db]'
            }`}
          >
            <Lock className="w-3.5 h-3.5 text-[#c9a24b] shrink-0" aria-hidden="true" />
            <span>{result.rpaLockoutNote}</span>
          </div>
        )}
      </div>
      </div>

      {/* Collector Override Zone (Always Bright & Clickable â€” Bottom Banner + Graffiti Checkbox Button) */}
      <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-3">
        {/* Inline SVG Graffiti Graphic + Banner right above the Collector button */}
        {collectorMode && result.collectorBannerText && (
          <CollectorGraffitiBanner bannerText={result.collectorBannerText} />
        )}

        <button
          ref={collectorButtonRef}
          type="button"
          role="checkbox"
          aria-checked={collectorMode}
          onClick={handleCollectorClick}
          className={`group relative w-full overflow-hidden rounded-xl border-2 border-[#141619] px-4 py-3.5 min-h-[56px] bg-gradient-to-r from-[#ff2e88] via-[#ffbe0b] to-[#00e5ff] text-[#141619] shadow-[4px_4px_0_#090b0e] transition-[transform,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1f24] ${
            collectorMode
              ? 'rotate-0 ring-2 ring-[#b8ff2c] shadow-[0_0_22px_rgba(255,46,136,0.45),4px_4px_0_#090b0e] active:scale-[0.98]'
              : '-rotate-[0.6deg] hover:rotate-0 hover:shadow-[5px_5px_0_#090b0e] active:scale-[0.98]'
          }`}
        >
          {/* Playful subtle spray-paint splatter dots inside button */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
          >
            <circle cx="24" cy="14" r="6" fill="#141619" />
            <circle cx="38" cy="48" r="3" fill="#ffffff" />
            <circle cx="292" cy="16" r="5" fill="#ffffff" />
            <circle cx="276" cy="46" r="3.5" fill="#141619" />
            <path
              d="M 10 50 Q 150 38 310 52"
              fill="none"
              stroke="#141619"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />
          </svg>

          <span className="relative flex items-center justify-between gap-3">
            <span className="flex items-center gap-2.5 min-w-0 text-left">
              {/* Unmistakable Checkbox / Checkmark Indicator */}
              <span
                aria-hidden="true"
                className={`w-5 h-5 rounded-[5px] flex items-center justify-center shrink-0 border-2 border-[#141619] transition-colors duration-150 ${
                  collectorMode
                    ? 'bg-[#141619] text-[#b8ff2c] shadow-[0_0_0_1px_rgba(184,255,44,0.45)]'
                    : 'bg-[#ffffff]/75 text-transparent'
                }`}
              >
                {collectorMode ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : null}
              </span>
              <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-black tracking-tight italic leading-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
                {HONEST_MULTIPLIER_CONFIG.collectorOverride.buttonLabel}
              </span>
            </span>

            {collectorMode && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#141619] text-[#b8ff2c] font-mono text-[10px] font-bold tracking-wide uppercase shrink-0">
                ON
              </span>
            )}
          </span>
        </button>

        <CollectorConfettiBurst
          burst={confettiBurst}
          onComplete={handleConfettiComplete}
        />
      </div>
    </section>
  );
}
