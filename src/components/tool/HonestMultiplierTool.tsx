import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import '../../styles/tool-multiplier.css';
import { FormatUnderConstructionCard } from './FormatUnderConstructionCard';
import {
  MultiplierInputsCard,
  type QuickPresetItem,
} from './MultiplierInputsCard';
import { MultiplierOutputCard } from './MultiplierOutputCard';
import { SportGrailHeader } from './SportGrailHeader';
import {
  HONEST_MULTIPLIER_CONFIG,
  evaluateHonestMultiplier,
  formatMultiplierShareText,
  getDefaultMultiplierInput,
  normalizeMultiplierInput,
  parseMultiplierQueryParams,
  selectCareerYear,
  serializeMultiplierQueryParams,
  toggleCardAttribute,
  toggleCollectorMode,
  toggleRawCondition,
  type CardAttributeId,
  type CareerYearId,
  type HonestMultiplierInput,
  type PlayerTierId,
  type ProspectMultiplierId,
  type RawConditionId,
  type SportId,
} from '../../lib/honestMultiplierEngine';

interface QuickPresetConfig extends QuickPresetItem {
  patch: Pick<
    HonestMultiplierInput,
    'rawCondition' | 'playerTier' | 'prospectMultiplier' | 'careerYear' | 'attributes'
  >;
}

const PRESET_LABELS_BY_SPORT: Record<SportId, [string, string, string]> = {
  basketball: ['GOAT Rookie Rare/Hot', 'Star Vet Base', '3-and-D Prospect'],
  baseball: ['GOAT Bowman 1st Rare/Hot', 'Star Vet Base', 'Pitcher Prospect'],
  football: ['GOAT Rookie Rare/Hot', 'Star Vet Base', 'Defensive / Trench'],
  tcg: ['Meta Icon 1st Ed', 'Playable Standard Base', 'Reprint Risk Spec'],
};

function getQuickPresetsForSport(sport: SportId): readonly QuickPresetConfig[] {
  const [firstLabel, secondLabel, thirdLabel] =
    PRESET_LABELS_BY_SPORT[sport] ?? PRESET_LABELS_BY_SPORT.basketball;
  return [
    {
      id: 'goat_rookie_rare_hot',
      label: firstLabel,
      patch: {
        rawCondition: null,
        playerTier: 'goat',
        prospectMultiplier: 'top20_eye_test',
        careerYear: 'rookie',
        attributes: ['rare_hot_insert_set'],
      },
    },
    {
      id: 'star_vet_base',
      label: secondLabel,
      patch: {
        rawCondition: null,
        playerTier: 'star',
        prospectMultiplier: 'top20_eye_test',
        careerYear: 'vet',
        attributes: ['base'],
      },
    },
    {
      id: 'role_prospect',
      label: thirdLabel,
      patch: {
        rawCondition: null,
        playerTier: 'prospect',
        prospectMultiplier: 'role_risk',
        careerYear: 'rookie',
        attributes: ['insert'],
      },
    },
  ];
}

function readInitialInputFromUrl(): HonestMultiplierInput {
  if (typeof window === 'undefined') {
    return getDefaultMultiplierInput();
  }
  try {
    const search = new URLSearchParams(window.location.search);
    return parseMultiplierQueryParams({
      sport: search.get('sport'),
      cond: search.get('cond'),
      player: search.get('player'),
      prospect: search.get('prospect'),
      year: search.get('year'),
      attrs: search.get('attrs'),
      set: search.get('set'),
      collector: search.get('collector'),
    });
  } catch {
    return getDefaultMultiplierInput();
  }
}

function buildShareableUrl(input: HonestMultiplierInput): string {
  const pairs = serializeMultiplierQueryParams(input);
  const query = pairs
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  if (typeof window === 'undefined') {
    return `?${query}`;
  }
  return `${window.location.origin}${window.location.pathname}?${query}`;
}

async function copyTextResilient(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for restricted contexts.
    }
  }
  if (typeof document === 'undefined') {
    return false;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', 'true');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

export function HonestMultiplierTool() {
  const [input, setInput] = useState<HonestMultiplierInput>(() =>
    readInitialInputFromUrl(),
  );
  const [copied, setCopied] = useState<boolean>(false);
  const [showNextToolNote, setShowNextToolNote] = useState<boolean>(false);
  const copiedTimerRef = useRef<number | null>(null);

  const result = useMemo(() => evaluateHonestMultiplier(input), [input]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      const pairs = serializeMultiplierQueryParams(input);
      const query = pairs
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join('&');
      const nextUrl = `${window.location.pathname}?${query}`;
      const currentUrl = `${window.location.pathname}${window.location.search}`;
      if (nextUrl !== currentUrl) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // Ignore History API restrictions.
    }
  }, [input]);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleSelectSport = (sport: SportId) => {
    setInput((prev) => ({ ...prev, sport }));
  };

  const handleRawConditionChange = (rawCondition: RawConditionId) => {
    setInput((prev) => toggleRawCondition(prev, rawCondition));
  };

  const handlePlayerTierChange = (playerTier: PlayerTierId) => {
    setInput((prev) => ({ ...prev, playerTier }));
  };

  const handleProspectMultiplierChange = (prospectMultiplier: ProspectMultiplierId) => {
    setInput((prev) => ({ ...prev, prospectMultiplier }));
  };

  const handleCareerYearChange = (year: CareerYearId) => {
    setInput((prev) => selectCareerYear(prev, year));
  };

  const handleToggleAttribute = (attr: CardAttributeId) => {
    setInput((prev) => toggleCardAttribute(prev, attr));
  };

  const handleToggleCollectorMode = () => {
    setInput((prev) => toggleCollectorMode(prev));
  };

  const quickPresets = useMemo(
    () => getQuickPresetsForSport(input.sport),
    [input.sport],
  );

  const activePresetId = useMemo(() => {
    const match = quickPresets.find((preset) => {
      const p = preset.patch;
      if (
        input.rawCondition !== p.rawCondition ||
        input.playerTier !== p.playerTier ||
        input.careerYear !== p.careerYear ||
        input.attributes.length !== p.attributes.length
      ) {
        return false;
      }
      if (
        p.playerTier === 'prospect' &&
        input.prospectMultiplier !== p.prospectMultiplier
      ) {
        return false;
      }
      return p.attributes.every((attr, idx) => input.attributes[idx] === attr);
    });
    return match ? match.id : null;
  }, [input, quickPresets]);

  const handleApplyPreset = (presetId: string) => {
    const preset = quickPresets.find((item) => item.id === presetId);
    if (!preset) {
      return;
    }
    setInput((prev) =>
      normalizeMultiplierInput({
        ...prev,
        ...preset.patch,
        attributes: [...preset.patch.attributes],
        rpaAutoSwitched: false,
      }),
    );
  };

  const handleReset = () => {
    setInput((prev) => ({
      ...getDefaultMultiplierInput(),
      sport: prev.sport,
    }));
    setCopied(false);
  };

  const handleCopyResult = async () => {
    const shareUrl = buildShareableUrl(input);
    const summaryText = formatMultiplierShareText(result, shareUrl);
    await copyTextResilient(summaryText);
    setCopied(true);
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
    copiedTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  const disabledReset = input.sport === 'basketball' && result.collectorMode;

  return (
    <div className="gsc-tool-root w-full overflow-x-clip">
      <div className="w-full max-w-6xl mx-auto pb-8">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/[0.08]">
          <div className="min-w-0">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.08em] text-[#e5e7eb] border-b border-[#be0000] pb-0.5">
              {HONEST_MULTIPLIER_CONFIG.toolMeta.kicker}
            </span>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight text-[#f3f4f6] truncate">
              {HONEST_MULTIPLIER_CONFIG.toolMeta.name}
            </h1>
          </div>

          <button
            type="button"
            disabled={disabledReset}
            aria-disabled={disabledReset}
            onClick={handleReset}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs font-medium shrink-0 whitespace-nowrap border border-white/[0.08] transition-[color,background-color,transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b] ${
              disabledReset
                ? 'text-[#6b7280] opacity-35 pointer-events-none select-none'
                : 'text-[#9ca3af] hover:text-[#f3f4f6] hover:bg-[#1c1f24] active:scale-[0.98]'
            }`}
            aria-label="Reset deal inputs to defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="mt-4 sm:mt-5 flex flex-col gap-5 w-full">
          <SportGrailHeader
            sport={input.sport}
            disabled={disabledReset}
            onSelectSport={handleSelectSport}
          />

          {input.sport === 'basketball' ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start w-full max-w-6xl mx-auto">
              <div className="md:col-span-7 min-w-0">
                <MultiplierInputsCard
                  rawCondition={input.rawCondition}
                  playerTier={input.playerTier}
                  prospectMultiplier={input.prospectMultiplier}
                  careerYear={input.careerYear}
                  attributes={input.attributes}
                  collectorMode={result.collectorMode}
                  presets={quickPresets}
                  activePresetId={activePresetId}
                  result={result}
                  onApplyPreset={handleApplyPreset}
                  onRawConditionChange={handleRawConditionChange}
                  onPlayerTierChange={handlePlayerTierChange}
                  onProspectMultiplierChange={handleProspectMultiplierChange}
                  onCareerYearChange={handleCareerYearChange}
                  onToggleAttribute={handleToggleAttribute}
                  onToggleCollectorMode={handleToggleCollectorMode}
                />
              </div>

              <div className="md:col-span-5 md:sticky md:top-6 min-w-0">
                <MultiplierOutputCard
                  result={result}
                  copied={copied}
                  onCopyResult={handleCopyResult}
                  onReset={handleReset}
                />
              </div>
            </div>
          ) : (
            <FormatUnderConstructionCard
              sport={input.sport}
              onBackToBasketball={() => handleSelectSport('basketball')}
            />
          )}

          {/* Quiet Footer Teaser Button for Tool 2 */}
          <div
            inert={disabledReset}
            aria-disabled={disabledReset}
            className={`pt-1 flex flex-col items-center gap-2 transition-[opacity,filter] duration-200 ${
              disabledReset
                ? 'opacity-35 grayscale pointer-events-none select-none'
                : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setShowNextToolNote((prev) => !prev)}
              aria-expanded={showNextToolNote}
              className="w-full min-h-[48px] px-4 rounded-xl bg-[#1c1f24] border border-white/[0.08] hover:border-[#c9a24b]/45 text-xs sm:text-sm font-medium text-[#d1d5db] hover:text-[#f3f4f6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a24b]"
            >
              {HONEST_MULTIPLIER_CONFIG.toolMeta.nextToolLabel}
            </button>
            {showNextToolNote && (
              <p className="text-xs text-[#9ca3af] text-center px-2 leading-relaxed">
                {HONEST_MULTIPLIER_CONFIG.toolMeta.nextToolPreview}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
