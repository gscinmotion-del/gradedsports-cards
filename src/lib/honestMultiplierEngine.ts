/**
 * GradedSports.Cards — Tool 1: GSC Honest Investment Multiplier™ Engine
 *
 * KMP-Ready Architecture Contract:
 * - Zero DOM, browser, React, or platform-specific APIs.
 * - Pure, stateless, deterministic calculations & state transitions portable 1:1 to Kotlin Multiplatform.
 */

import rawConfig from './honestMultiplierConfig.json';

export type SportId = 'basketball' | 'baseball' | 'football' | 'tcg';
export type RawConditionId = 'raw_small_issues' | 'raw_damaged';
export type PlayerTierId = 'goat' | 'hof' | 'star' | 'prospect' | 'common';
export type ProspectMultiplierId = 'generational' | 'top20_eye_test' | 'role_risk';
export type CareerYearId = 'rookie' | 'second_year' | 'vet';
export type CardAttributeId =
  | 'chase_case_hit'
  | 'rpa'
  | 'autograph'
  | 'parallel_1_10'
  | 'parallel_11_25'
  | 'parallel_26_100'
  | 'jersey_match'
  | 'rare_hot_insert_set'
  | 'jersey_card'
  | 'insert'
  | 'color_parallel'
  | 'base';
export type ConvictionTierId =
  | 'below_bar'
  | 'grading_zone'
  | 'blue_chip'
  | 'serious_collector'
  | 'grade_now'
  | 'certified_grail';

export interface SportOption {
  id: SportId;
  label: string;
  active: boolean;
  statusLabel?: string;
}

export interface MultiplierOption<T extends string> {
  id: T;
  label: string;
  shortLabel: string;
  multiplier: number;
  displayMultiplier: string;
}

export interface CardAttributeOption extends MultiplierOption<CardAttributeId> {
  group: 'special' | 'rpa' | 'hit' | 'parallel' | 'bonus' | 'insert' | 'base';
}

export interface ConvictionTierConfig {
  id: ConvictionTierId;
  minMultiplier: number;
  rangeLabel: string;
  shortLabel: string;
  label: string;
  copy: string;
}

export interface LabelOverride {
  label: string;
  shortLabel: string;
}

export interface FormatSectionLabels {
  rawCondition: string;
  playerTier: string;
  prospectMultiplier: string;
  careerYear: string;
  cardAttributes: string;
  parallelBoxTitle: string;
  parallelBoxHint: string;
  jerseyMatchExample: string;
  parallelCategory: string;
  bonusCategory: string;
  rpaIncludedLabel: string;
  rpaLockTag: string;
}

export interface FormatProfileOverride {
  sectionLabels: FormatSectionLabels;
  rawConditions?: Partial<Record<RawConditionId, LabelOverride>>;
  playerTiers?: Partial<Record<PlayerTierId, LabelOverride>>;
  prospectMultipliers?: Partial<Record<ProspectMultiplierId, LabelOverride>>;
  careerYears?: Partial<Record<CareerYearId, LabelOverride>>;
  cardAttributes?: Partial<Record<CardAttributeId, LabelOverride>>;
  lockouts?: {
    rpaLockoutNote?: string;
    rpaAutoSwitchNote?: string;
  };
  warnings?: {
    roleRiskTitle?: string;
    roleRiskCopy?: string;
  };
}

export interface ResolvedFormatCatalog {
  sport: SportId;
  sectionLabels: FormatSectionLabels;
  rawConditions: Record<RawConditionId, MultiplierOption<RawConditionId>>;
  playerTiers: Record<PlayerTierId, MultiplierOption<PlayerTierId>>;
  prospectMultipliers: Record<
    ProspectMultiplierId,
    MultiplierOption<ProspectMultiplierId>
  >;
  careerYears: Record<CareerYearId, MultiplierOption<CareerYearId>>;
  cardAttributes: Record<CardAttributeId, CardAttributeOption>;
  rpaLockoutNote: string;
  rpaAutoSwitchNote: string;
  roleRiskTitle: string;
  roleRiskCopy: string;
}

export interface HonestMultiplierConfig {
  version: string;
  toolMeta: {
    id: string;
    kicker: string;
    name: string;
    nextToolLabel: string;
    nextToolPreview: string;
  };
  sports: SportOption[];
  defaults: {
    sport: SportId;
    rawCondition: RawConditionId | null;
    playerTier: PlayerTierId;
    prospectMultiplier: ProspectMultiplierId;
    careerYear: CareerYearId;
    attributes: CardAttributeId[];
    collectorMode: boolean;
  };
  rawConditions: Record<RawConditionId, MultiplierOption<RawConditionId>>;
  playerTiers: Record<PlayerTierId, MultiplierOption<PlayerTierId>>;
  prospectMultipliers: Record<
    ProspectMultiplierId,
    MultiplierOption<ProspectMultiplierId>
  >;
  careerYears: Record<CareerYearId, MultiplierOption<CareerYearId>>;
  cardAttributes: Record<CardAttributeId, CardAttributeOption>;
  lockouts: {
    rpaLocksCareerYear: CareerYearId;
    rpaLocksAttributes: CardAttributeId[];
    mutuallyExclusiveParallels: CardAttributeId[];
    rpaLockoutNote: string;
    rpaAutoSwitchNote: string;
  };
  warnings: {
    roleRiskTitle: string;
    roleRiskCopy: string;
  };
  formatProfiles: Record<SportId, FormatProfileOverride>;
  tiers: Record<ConvictionTierId, ConvictionTierConfig>;
  collectorOverride: {
    buttonLabel: string;
    activeHint: string;
    bannerText: string;
  };
}

export const HONEST_MULTIPLIER_CONFIG: HonestMultiplierConfig =
  rawConfig as HonestMultiplierConfig;

export const RAW_CONDITION_ORDER: readonly RawConditionId[] = [
  'raw_small_issues',
  'raw_damaged',
];

export const PLAYER_TIER_ORDER: readonly PlayerTierId[] = [
  'goat',
  'hof',
  'star',
  'prospect',
  'common',
];

export const PROSPECT_MULTIPLIER_ORDER: readonly ProspectMultiplierId[] = [
  'generational',
  'top20_eye_test',
  'role_risk',
];

export const CAREER_YEAR_ORDER: readonly CareerYearId[] = [
  'rookie',
  'second_year',
  'vet',
];

export const PARALLEL_OPTION_ORDER: readonly CardAttributeId[] = [
  'parallel_1_10',
  'parallel_11_25',
  'parallel_26_100',
];

export const PRIMARY_ATTRIBUTE_ORDER: readonly CardAttributeId[] = [
  'chase_case_hit',
  'rpa',
  'autograph',
  'jersey_card',
  'rare_hot_insert_set',
  'insert',
  'color_parallel',
  'base',
];

export const CARD_ATTRIBUTE_ORDER: readonly CardAttributeId[] = [
  'chase_case_hit',
  'rpa',
  'autograph',
  'parallel_1_10',
  'parallel_11_25',
  'parallel_26_100',
  'jersey_match',
  'rare_hot_insert_set',
  'jersey_card',
  'insert',
  'color_parallel',
  'base',
];

export const SCORE_TIER_ORDER: readonly ConvictionTierId[] = [
  'below_bar',
  'grading_zone',
  'blue_chip',
  'serious_collector',
  'grade_now',
  'certified_grail',
];

export interface HonestMultiplierInput {
  sport: SportId;
  /** Null when clean / no condition penalty selected (1x neutral). */
  rawCondition: RawConditionId | null;
  playerTier: PlayerTierId;
  prospectMultiplier: ProspectMultiplierId;
  /** Null when RPA is selected (RPA locks out Rookie and sets career year factor to 1). */
  careerYear: CareerYearId | null;
  attributes: CardAttributeId[];
  /** When true, Collector Override is active (disables investment tool UI while preserving selections). */
  collectorMode: boolean;
  /** True when RPA was automatically engaged by selecting Rookie + Jersey/Patch + Autograph together. */
  rpaAutoSwitched?: boolean;
}

export interface MultiplierStep {
  key: string;
  optionId: string;
  categoryLabel: string;
  shortLabel: string;
  fullLabel: string;
  multiplier: number;
  formattedMultiplier: string;
}

export interface HonestMultiplierResult {
  sport: SportId;
  collectorMode: boolean;
  collectorBannerText: string | null;
  isProspect: boolean;
  isRpaSelected: boolean;
  isRpaAutoSwitched: boolean;
  isRookieLockedByRpa: boolean;
  lockedAttributeIds: CardAttributeId[];
  rpaLockoutNote: string | null;
  rpaIncludedLabel: string;
  careerYearCategoryLabel: string;
  rawConditionMultiplier: number;
  playerTierMultiplier: number;
  prospectMultiplier: number;
  careerYearMultiplier: number;
  attributesProduct: number;
  honestMultiplier: number;
  formattedTotal: string;
  steps: MultiplierStep[];
  breakdownText: string;
  roleRiskWarningActive: boolean;
  roleRiskWarningTitle: string | null;
  roleRiskWarningCopy: string | null;
  convictionTierId: ConvictionTierId;
  convictionShortLabel: string;
  convictionLabel: string;
  convictionCopy: string;
}

export interface RawMultiplierQueryParams {
  sport?: string | null;
  cond?: string | null;
  player?: string | null;
  prospect?: string | null;
  year?: string | null;
  attrs?: string | null;
  set?: string | null;
  collector?: string | null;
}

const VALID_ATTRIBUTES = new Set<string>(CARD_ATTRIBUTE_ORDER);

function roundScore(value: number): number {
  return Math.round((value + Number.EPSILON) * 10000) / 10000;
}

function sortCanonicalAttributes(attrs: Iterable<CardAttributeId>): CardAttributeId[] {
  const unique = new Set<CardAttributeId>(attrs);
  return CARD_ATTRIBUTE_ORDER.filter((id) => unique.has(id));
}

function mergeOptionMap<K extends string, V extends MultiplierOption<K>>(
  base: Record<K, V>,
  overrides?: Partial<Record<K, LabelOverride>>
): Record<K, V> {
  if (!overrides) {
    return base;
  }
  const merged = { ...base };
  (Object.keys(overrides) as K[]).forEach((key) => {
    const patch = overrides[key];
    if (patch && merged[key]) {
      merged[key] = {
        ...merged[key],
        label: patch.label,
        shortLabel: patch.shortLabel,
      };
    }
  });
  return merged;
}

/**
 * Resolves format-specific labels, section headings, lockout notes, and warnings
 * while preserving 100% identical multiplier math across Basketball, Baseball, Football, and TCG.
 */
export function resolveFormatCatalog(
  sport: SportId,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): ResolvedFormatCatalog {
  const profile =
    config.formatProfiles[sport] ?? config.formatProfiles.basketball;
  return {
    sport,
    sectionLabels: profile.sectionLabels,
    rawConditions: mergeOptionMap(config.rawConditions, profile.rawConditions),
    playerTiers: mergeOptionMap(config.playerTiers, profile.playerTiers),
    prospectMultipliers: mergeOptionMap(
      config.prospectMultipliers,
      profile.prospectMultipliers
    ),
    careerYears: mergeOptionMap(config.careerYears, profile.careerYears),
    cardAttributes: mergeOptionMap(config.cardAttributes, profile.cardAttributes),
    rpaLockoutNote: profile.lockouts?.rpaLockoutNote ?? config.lockouts.rpaLockoutNote,
    rpaAutoSwitchNote:
      profile.lockouts?.rpaAutoSwitchNote ?? config.lockouts.rpaAutoSwitchNote,
    roleRiskTitle: profile.warnings?.roleRiskTitle ?? config.warnings.roleRiskTitle,
    roleRiskCopy: profile.warnings?.roleRiskCopy ?? config.warnings.roleRiskCopy,
  };
}

/**
 * Formats multiplier values cleanly with × symbol (e.g., 10 -> "10×", 7.5 -> "7.5×", 0.25 -> "0.25×", 500 -> "500×").
 */
export function formatMultiplier(value: number): string {
  if (!Number.isFinite(value) || value < 0) {
    return '0×';
  }
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  if (Math.abs(rounded - Math.round(rounded)) < 0.001) {
    const intStr = String(Math.round(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${intStr}×`;
  }
  const trimmed = rounded.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  const [intPart, decPart] = trimmed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decPart !== undefined ? `${withCommas}.${decPart}×` : `${withCommas}×`;
}

export function getDefaultMultiplierInput(
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  return {
    sport: config.defaults.sport,
    rawCondition: config.defaults.rawCondition,
    playerTier: config.defaults.playerTier,
    prospectMultiplier: config.defaults.prospectMultiplier,
    careerYear: config.defaults.careerYear,
    attributes: [...config.defaults.attributes],
    collectorMode: config.defaults.collectorMode,
    rpaAutoSwitched: false,
  };
}

/**
 * Enforces all lockout and mutual-exclusion invariants on any input object:
 * - Two-way RPA override:
 *   - Direction A: Selecting RPA locks out Rookie, jersey_card, autograph, and base.
 *   - Direction B: Selecting Rookie + jersey_card + autograph together auto-switches to RPA (50x).
 * - Numbered parallel options (#1-10, #11-25, #26-100) are mutually exclusive.
 * - Base auto-clears if any other attribute (including parallel or jersey_match) is selected.
 */
export function normalizeMultiplierInput(
  input: HonestMultiplierInput,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  const parallelIds = new Set(config.lockouts.mutuallyExclusiveParallels);
  const rpaLockedAttrs = new Set(config.lockouts.rpaLocksAttributes);

  let nextAttrs = sortCanonicalAttributes(input.attributes);
  let nextCareerYear = input.careerYear;
  let nextRpaAutoSwitched = Boolean(input.rpaAutoSwitched);

  if (nextAttrs.length === 0) {
    nextAttrs = ['base'];
  }

  // If any non-base attribute is present, auto-clear base
  if (nextAttrs.length > 1 && nextAttrs.includes('base')) {
    nextAttrs = nextAttrs.filter((id) => id !== 'base');
  }

  // Enforce mutually exclusive numbered parallel options (keep highest tier if multiple passed)
  let seenParallel = false;
  nextAttrs = nextAttrs.filter((id) => {
    if (!parallelIds.has(id)) {
      return true;
    }
    if (seenParallel) {
      return false;
    }
    seenParallel = true;
    return true;
  });

  // Direction B: Rookie + Jersey/Patch + Autograph -> auto-switch to RPA (50x)
  const hasAllRpaComponents =
    nextCareerYear === config.lockouts.rpaLocksCareerYear &&
    config.lockouts.rpaLocksAttributes.every((id) => nextAttrs.includes(id));

  if (hasAllRpaComponents && !nextAttrs.includes('rpa')) {
    nextAttrs = sortCanonicalAttributes([
      ...nextAttrs.filter((id) => !rpaLockedAttrs.has(id) && id !== 'base'),
      'rpa',
    ]);
    nextCareerYear = null;
    nextRpaAutoSwitched = true;
  }

  // Direction A: RPA locks out career year (Rookie disabled), jersey_card, and autograph
  if (nextAttrs.includes('rpa')) {
    nextAttrs = nextAttrs.filter((id) => !rpaLockedAttrs.has(id));
    nextCareerYear = null;
  } else {
    nextRpaAutoSwitched = false;
    if (nextCareerYear === null) {
      nextCareerYear = config.defaults.careerYear;
    }
  }

  return {
    ...input,
    careerYear: nextCareerYear,
    attributes: nextAttrs,
    rpaAutoSwitched: nextRpaAutoSwitched,
  };
}

/**
 * Pure state transition when user toggles Collector Override mode.
 * Preserves all prior card selections intact when toggling ON or OFF.
 */
export function toggleCollectorMode(
  input: HonestMultiplierInput,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  return normalizeMultiplierInput(
    {
      ...input,
      collectorMode: !input.collectorMode,
    },
    config
  );
}

/**
 * Pure state transition when user toggles an optional Raw Condition penalty.
 * Tapping the active condition clears it back to null (1x neutral).
 */
export function toggleRawCondition(
  input: HonestMultiplierInput,
  cond: RawConditionId,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  return normalizeMultiplierInput(
    {
      ...input,
      rawCondition: input.rawCondition === cond ? null : cond,
    },
    config
  );
}

/**
 * Pure state transition when user selects a Career Year button.
 */
export function selectCareerYear(
  input: HonestMultiplierInput,
  nextYear: CareerYearId,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  const isRpaSelected = input.attributes.includes('rpa');
  if (isRpaSelected && nextYear === config.lockouts.rpaLocksCareerYear) {
    return input;
  }

  if (isRpaSelected && nextYear !== config.lockouts.rpaLocksCareerYear) {
    const withoutRpa = input.attributes.filter((id) => id !== 'rpa');
    return normalizeMultiplierInput(
      {
        ...input,
        careerYear: nextYear,
        attributes: withoutRpa.length > 0 ? withoutRpa : ['base'],
      },
      config
    );
  }

  return normalizeMultiplierInput(
    {
      ...input,
      careerYear: nextYear,
    },
    config
  );
}

/**
 * Pure state transition when user toggles a Card Attribute pill.
 * Handles Base auto-clear, mutually exclusive numbered parallel options, Jersey Match, and RPA lockout.
 */
export function toggleCardAttribute(
  input: HonestMultiplierInput,
  attrId: CardAttributeId,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  const isRpaActive = input.attributes.includes('rpa');
  const rpaLockedSet = new Set(config.lockouts.rpaLocksAttributes);
  const parallelSet = new Set(config.lockouts.mutuallyExclusiveParallels);

  if (isRpaActive && rpaLockedSet.has(attrId)) {
    return input;
  }

  const isSelected = input.attributes.includes(attrId);

  if (attrId === 'base') {
    return normalizeMultiplierInput(
      {
        ...input,
        careerYear: input.careerYear ?? config.defaults.careerYear,
        attributes: ['base'],
        rpaAutoSwitched: false,
      },
      config
    );
  }

  let nextAttrs = [...input.attributes];
  let nextCareerYear = input.careerYear;
  let nextRpaAutoSwitched = Boolean(input.rpaAutoSwitched);

  if (isSelected) {
    nextAttrs = nextAttrs.filter((id) => id !== attrId);
    if (attrId === 'rpa') {
      nextRpaAutoSwitched = false;
      if (nextCareerYear === null) {
        nextCareerYear = config.defaults.careerYear;
      }
    }
    if (nextAttrs.length === 0) {
      nextAttrs = ['base'];
    }
  } else {
    nextAttrs = nextAttrs.filter((id) => id !== 'base');

    if (parallelSet.has(attrId)) {
      nextAttrs = nextAttrs.filter((id) => !parallelSet.has(id));
    }

    if (attrId === 'rpa') {
      nextAttrs = nextAttrs.filter((id) => !rpaLockedSet.has(id));
      nextCareerYear = null;
      nextRpaAutoSwitched = false;
    }

    nextAttrs.push(attrId);
  }

  return normalizeMultiplierInput(
    {
      ...input,
      careerYear: nextCareerYear,
      attributes: nextAttrs,
      rpaAutoSwitched: nextRpaAutoSwitched,
    },
    config
  );
}

/**
 * Core pure calculation:
 * totalScore = rawCondition * playerTier * (isProspect ? prospectMultiplier : 1) * careerYear (1 if RPA) * product(selected Card Attributes)
 */
export function evaluateHonestMultiplier(
  rawInput: HonestMultiplierInput,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierResult {
  const input = normalizeMultiplierInput(rawInput, config);
  const catalog = resolveFormatCatalog(input.sport, config);

  const conditionCfg = input.rawCondition
    ? catalog.rawConditions[input.rawCondition]
    : null;
  const tierCfg = catalog.playerTiers[input.playerTier];
  const prospectCfg = catalog.prospectMultipliers[input.prospectMultiplier];

  const isProspect = input.playerTier === 'prospect';
  const isRpaSelected = input.attributes.includes('rpa');
  const isRpaAutoSwitched = isRpaSelected && Boolean(input.rpaAutoSwitched);
  const isRookieLockedByRpa = isRpaSelected;
  const lockedAttributeIds = isRpaSelected
    ? [...config.lockouts.rpaLocksAttributes]
    : [];

  const rawConditionMultiplier = conditionCfg ? conditionCfg.multiplier : 1;
  const playerTierMultiplier = tierCfg.multiplier;
  const prospectMultiplier = isProspect ? prospectCfg.multiplier : 1;

  const activeCareerYearCfg =
    !isRpaSelected && input.careerYear ? catalog.careerYears[input.careerYear] : null;
  const careerYearMultiplier = activeCareerYearCfg ? activeCareerYearCfg.multiplier : 1;

  const attributeSteps: MultiplierStep[] = input.attributes.map((attrId) => {
    const cfg = catalog.cardAttributes[attrId];
    return {
      key: `attr_${attrId}`,
      optionId: attrId,
      categoryLabel:
        cfg.group === 'parallel'
          ? catalog.sectionLabels.parallelCategory
          : cfg.group === 'bonus'
            ? catalog.sectionLabels.bonusCategory
            : catalog.sectionLabels.cardAttributes.replace(/s$/, ''),
      shortLabel: cfg.shortLabel,
      fullLabel: cfg.label,
      multiplier: cfg.multiplier,
      formattedMultiplier: formatMultiplier(cfg.multiplier),
    };
  });

  const attributesProduct = attributeSteps.reduce(
    (acc, step) => acc * step.multiplier,
    1
  );

  const honestMultiplier = roundScore(
    rawConditionMultiplier *
      playerTierMultiplier *
      (isProspect ? prospectMultiplier : 1) *
      careerYearMultiplier *
      attributesProduct
  );

  const formattedTotal = formatMultiplier(honestMultiplier);

  const steps: MultiplierStep[] = [
    ...(conditionCfg && rawConditionMultiplier !== 1
      ? [
          {
            key: 'rawCondition',
            optionId: conditionCfg.id,
            categoryLabel: catalog.sectionLabels.rawCondition,
            shortLabel: conditionCfg.shortLabel,
            fullLabel: conditionCfg.label,
            multiplier: rawConditionMultiplier,
            formattedMultiplier: formatMultiplier(rawConditionMultiplier),
          },
        ]
      : []),
    {
      key: 'playerTier',
      optionId: tierCfg.id,
      categoryLabel: catalog.sectionLabels.playerTier,
      shortLabel: tierCfg.shortLabel,
      fullLabel: tierCfg.label,
      multiplier: playerTierMultiplier,
      formattedMultiplier: formatMultiplier(playerTierMultiplier),
    },
    ...(isProspect
      ? [
          {
            key: 'prospect',
            optionId: prospectCfg.id,
            categoryLabel: catalog.sectionLabels.prospectMultiplier,
            shortLabel: prospectCfg.shortLabel,
            fullLabel: prospectCfg.label,
            multiplier: prospectMultiplier,
            formattedMultiplier: formatMultiplier(prospectMultiplier),
          },
        ]
      : []),
    ...(activeCareerYearCfg
      ? [
          {
            key: 'careerYear',
            optionId: activeCareerYearCfg.id,
            categoryLabel: catalog.sectionLabels.careerYear,
            shortLabel: activeCareerYearCfg.shortLabel,
            fullLabel: activeCareerYearCfg.label,
            multiplier: careerYearMultiplier,
            formattedMultiplier: formatMultiplier(careerYearMultiplier),
          },
        ]
      : []),
    ...attributeSteps,
  ];

  const breakdownText = `${steps
    .map((s) => `${s.formattedMultiplier} (${s.shortLabel})`)
    .join(' × ')} = ${formattedTotal}`;

  const roleRiskWarningActive = isProspect && input.prospectMultiplier === 'role_risk';
  const roleRiskWarningTitle = roleRiskWarningActive
    ? catalog.roleRiskTitle
    : null;
  const roleRiskWarningCopy = roleRiskWarningActive
    ? catalog.roleRiskCopy
    : null;

  let convictionTierId: ConvictionTierId = 'below_bar';
  if (honestMultiplier >= config.tiers.certified_grail.minMultiplier) {
    convictionTierId = 'certified_grail';
  } else if (honestMultiplier >= config.tiers.grade_now.minMultiplier) {
    convictionTierId = 'grade_now';
  } else if (honestMultiplier >= config.tiers.serious_collector.minMultiplier) {
    convictionTierId = 'serious_collector';
  } else if (honestMultiplier >= config.tiers.blue_chip.minMultiplier) {
    convictionTierId = 'blue_chip';
  } else if (honestMultiplier >= config.tiers.grading_zone.minMultiplier) {
    convictionTierId = 'grading_zone';
  } else {
    convictionTierId = 'below_bar';
  }

  const conviction = config.tiers[convictionTierId];

  return {
    sport: input.sport,
    collectorMode: input.collectorMode,
    collectorBannerText: input.collectorMode
      ? config.collectorOverride.bannerText
      : null,
    isProspect,
    isRpaSelected,
    isRpaAutoSwitched,
    isRookieLockedByRpa,
    lockedAttributeIds,
    rpaLockoutNote: isRpaSelected
      ? isRpaAutoSwitched
        ? catalog.rpaAutoSwitchNote
        : catalog.rpaLockoutNote
      : null,
    rpaIncludedLabel: catalog.sectionLabels.rpaIncludedLabel,
    careerYearCategoryLabel: catalog.sectionLabels.careerYear,
    rawConditionMultiplier,
    playerTierMultiplier,
    prospectMultiplier,
    careerYearMultiplier,
    attributesProduct,
    honestMultiplier,
    formattedTotal,
    steps,
    breakdownText,
    roleRiskWarningActive,
    roleRiskWarningTitle,
    roleRiskWarningCopy,
    convictionTierId,
    convictionShortLabel: conviction.shortLabel,
    convictionLabel: conviction.label,
    convictionCopy: conviction.copy,
  };
}

/**
 * Pure URL parameter parser mapping cleanly to ?cond=&player=&prospect=&year=&attrs=
 */
export function parseMultiplierQueryParams(
  raw: RawMultiplierQueryParams,
  config: HonestMultiplierConfig = HONEST_MULTIPLIER_CONFIG
): HonestMultiplierInput {
  const d = config.defaults;

  const sport: SportId =
    raw.sport === 'basketball' ||
    raw.sport === 'baseball' ||
    raw.sport === 'football' ||
    raw.sport === 'tcg'
      ? raw.sport
      : d.sport;

  const normalizedCond =
    raw.cond === 'raw_issues' ? 'raw_small_issues' : raw.cond;

  const rawCondition: RawConditionId | null =
    normalizedCond === 'raw_small_issues' || normalizedCond === 'raw_damaged'
      ? normalizedCond
      : d.rawCondition;

  const playerTier: PlayerTierId =
    raw.player === 'goat' ||
    raw.player === 'hof' ||
    raw.player === 'star' ||
    raw.player === 'prospect' ||
    raw.player === 'common'
      ? raw.player
      : d.playerTier;

  const prospectMultiplier: ProspectMultiplierId =
    raw.prospect === 'generational' ||
    raw.prospect === 'top20_eye_test' ||
    raw.prospect === 'role_risk'
      ? raw.prospect
      : d.prospectMultiplier;

  const careerYear: CareerYearId | null =
    raw.year === 'rookie' || raw.year === 'second_year' || raw.year === 'vet'
      ? raw.year
      : raw.year === ''
        ? null
        : d.careerYear;

  const rawAttrList = raw.attrs ?? raw.set ?? null;
  let attributes: CardAttributeId[] = [...d.attributes];
  if (rawAttrList && rawAttrList.trim().length > 0) {
    const parsed = rawAttrList
      .split(',')
      .map((item) => item.trim())
      .map((item) => (item === 'parallel_11_19' ? 'parallel_11_25' : item))
      .map((item) => (item === 'iconic_insert' ? 'rare_hot_insert_set' : item))
      .filter((item): item is CardAttributeId => VALID_ATTRIBUTES.has(item));
    if (parsed.length > 0) {
      attributes = parsed;
    }
  }

  const collectorMode =
    raw.collector === '1' || raw.collector === 'true';

  return normalizeMultiplierInput(
    {
      sport,
      rawCondition,
      playerTier,
      prospectMultiplier,
      careerYear,
      attributes,
      collectorMode,
    },
    config
  );
}

/**
 * Pure URL parameter serializer (?sport=&cond=&player=&prospect=&year=&attrs=&collector=1)
 */
export function serializeMultiplierQueryParams(
  input: HonestMultiplierInput
): Array<[string, string]> {
  const normalized = normalizeMultiplierInput(input);
  const pairs: Array<[string, string]> = [
    ['sport', normalized.sport],
    ['cond', normalized.rawCondition ?? ''],
    ['player', normalized.playerTier],
    ['prospect', normalized.playerTier === 'prospect' ? normalized.prospectMultiplier : ''],
    ['year', normalized.careerYear ?? ''],
    ['attrs', normalized.attributes.join(',')],
  ];
  if (normalized.collectorMode) {
    pairs.push(['collector', '1']);
  }
  return pairs;
}

/**
 * Formats a concise mobile-friendly share text + link.
 */
export function formatMultiplierShareText(
  result: HonestMultiplierResult,
  shareUrl: string
): string {
  if (result.collectorMode && result.collectorBannerText) {
    return [
      `GSC.C Collector Override: ${result.collectorBannerText}`,
      shareUrl,
    ].join('\n');
  }
  const verdict = result.convictionCopy
    ? `${result.convictionLabel} ${result.convictionCopy}`
    : result.convictionLabel;
  const lines = [
    `GSC.C Honest Investment Multiplier™: ${result.formattedTotal} — ${verdict}`,
    result.breakdownText,
    shareUrl,
  ];
  return lines.join('\n');
}
