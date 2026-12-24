import config from './dealCheckConfig.json';

export type DealMode = 'slab' | 'raw';
export type EraKey = keyof typeof config.eras;
export type GraderKey = keyof typeof config.graders;
export type CardTypeKey = keyof typeof config.cardTypes;
export type VerdictKey = keyof typeof config.verdicts;

export interface DealCheckInput {
  mode: DealMode;
  era: EraKey;
  grader: GraderKey;
  cardType: CardTypeKey;
  askPrice: number;
  soldComp: number;
  includeShipping: boolean;
  shippingUsd?: number;
  gradingFeeUsd?: number;
}

export interface DealCheckResult {
  valid: boolean;
  mode: DealMode;
  effectiveComp: number;
  shippingApplied: number;
  gradingFeeApplied: number;
  totalAcquisitionCost: number;
  breakEvenResaleTarget: number;
  netProfitAtComp: number;
  spreadUsd: number;
  spreadPct: number;
  verdictKey: VerdictKey;
  verdictLabel: string;
  verdictTone: string;
  epnQuery: string;
  epnUrl: string;
}

export const DEAL_CHECK_CONFIG = config;

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function isEraKey(value: string | null | undefined): value is EraKey {
  return value === 'vintage' || value === '90s' || value === 'modern';
}

export function isGraderKey(value: string | null | undefined): value is GraderKey {
  return value === 'psa' || value === 'sgc' || value === 'bgs';
}

export function isCardTypeKey(value: string | null | undefined): value is CardTypeKey {
  return value === 'base' || value === 'parallel' || value === 'insert' || value === 'rookie';
}

export function getDefaultGradingFee(grader: GraderKey): number {
  return config.graders[grader].defaultGradingFeeUsd;
}

export function buildEpnSearchQuery(
  era: EraKey,
  grader: GraderKey,
  cardType: CardTypeKey,
): string {
  const eraTerm = era === 'vintage' ? 'vintage' : era === '90s' ? '1990s' : 'modern';
  const graderTerm = config.graders[grader].label;
  const typeTerm = config.cardTypes[cardType].label.toLowerCase();
  return `${eraTerm} ${graderTerm} ${typeTerm} sports card`.trim();
}

export function evaluateDealCheck(input: DealCheckInput): DealCheckResult {
  const eraCfg = config.eras[input.era];
  const graderCfg = config.graders[input.grader];
  const typeCfg = config.cardTypes[input.cardType];

  const epnQuery = buildEpnSearchQuery(input.era, input.grader, input.cardType);
  const epnUrl = `#epn-placeholder-deal-comps?q=${encodeURIComponent(epnQuery)}`;

  const askValid = Number.isFinite(input.askPrice) && input.askPrice > 0;
  const compValid = Number.isFinite(input.soldComp) && input.soldComp > 0;

  if (!askValid || !compValid) {
    return {
      valid: false,
      mode: input.mode,
      effectiveComp: 0,
      shippingApplied: 0,
      gradingFeeApplied: 0,
      totalAcquisitionCost: 0,
      breakEvenResaleTarget: 0,
      netProfitAtComp: 0,
      spreadUsd: 0,
      spreadPct: 0,
      verdictKey: 'pass',
      verdictLabel: 'Enter Valid Prices',
      verdictTone: 'pass',
      epnQuery,
      epnUrl,
    };
  }

  const effectiveComp = round2(
    input.soldComp * eraCfg.multiplier * graderCfg.multiplier * typeCfg.multiplier,
  );

  const shippingApplied = input.includeShipping
    ? Math.max(0, input.shippingUsd ?? config.defaultShippingUsd)
    : 0;

  const gradingFeeApplied =
    input.mode === 'raw'
      ? Math.max(0, input.gradingFeeUsd ?? graderCfg.defaultGradingFeeUsd)
      : 0;

  const totalAcquisitionCost = round2(
    input.askPrice + shippingApplied + gradingFeeApplied,
  );

  const netKeepRate = 1 - config.sellingFeePct;
  const breakEvenResaleTarget = round2(totalAcquisitionCost / netKeepRate);
  const netProfitAtComp = round2(effectiveComp * netKeepRate - totalAcquisitionCost);
  const spreadUsd = round2(effectiveComp - totalAcquisitionCost);
  const spreadPct = effectiveComp > 0 ? round1((spreadUsd / effectiveComp) * 100) : 0;

  let verdictKey: VerdictKey = 'pass';
  if (spreadPct >= config.verdicts.strong_buy.minSpreadPct) {
    verdictKey = 'strong_buy';
  } else if (spreadPct >= config.verdicts.fair_value.minSpreadPct) {
    verdictKey = 'fair_value';
  }

  const verdictCfg = config.verdicts[verdictKey];

  return {
    valid: true,
    mode: input.mode,
    effectiveComp,
    shippingApplied,
    gradingFeeApplied,
    totalAcquisitionCost,
    breakEvenResaleTarget,
    netProfitAtComp,
    spreadUsd,
    spreadPct,
    verdictKey,
    verdictLabel: verdictCfg.label,
    verdictTone: verdictCfg.tone,
    epnQuery,
    epnUrl,
  };
}

export const DEFAULT_DEAL_INPUT: DealCheckInput = {
  mode: 'slab',
  era: 'modern',
  grader: 'psa',
  cardType: 'rookie',
  askPrice: 85,
  soldComp: 100,
  includeShipping: true,
  shippingUsd: config.defaultShippingUsd,
  gradingFeeUsd: config.graders.psa.defaultGradingFeeUsd,
};

export function parseDealCheckParams(search: string): DealCheckInput {
  const params = new URLSearchParams(search);
  const modeRaw = params.get('mode');
  const mode: DealMode = modeRaw === 'raw' ? 'raw' : 'slab';

  const eraRaw = params.get('era');
  const era: EraKey = isEraKey(eraRaw) ? eraRaw : DEFAULT_DEAL_INPUT.era;

  const graderRaw = params.get('grader');
  const grader: GraderKey = isGraderKey(graderRaw) ? graderRaw : DEFAULT_DEAL_INPUT.grader;

  const typeRaw = params.get('type');
  const cardType: CardTypeKey = isCardTypeKey(typeRaw) ? typeRaw : DEFAULT_DEAL_INPUT.cardType;

  const askNum = Number(params.get('ask'));
  const askPrice = Number.isFinite(askNum) && askNum > 0 ? askNum : DEFAULT_DEAL_INPUT.askPrice;

  const compNum = Number(params.get('comp'));
  const soldComp = Number.isFinite(compNum) && compNum > 0 ? compNum : DEFAULT_DEAL_INPUT.soldComp;

  const shipRaw = params.get('ship');
  const includeShipping = shipRaw === null ? DEFAULT_DEAL_INPUT.includeShipping : shipRaw === '1' || shipRaw === 'true';

  const feeNum = Number(params.get('fee'));
  const gradingFeeUsd =
    Number.isFinite(feeNum) && feeNum >= 0
      ? feeNum
      : getDefaultGradingFee(grader);

  return {
    mode,
    era,
    grader,
    cardType,
    askPrice,
    soldComp,
    includeShipping,
    shippingUsd: config.defaultShippingUsd,
    gradingFeeUsd,
  };
}

export function serializeDealCheckParams(input: DealCheckInput): string {
  const params = new URLSearchParams();
  params.set('mode', input.mode);
  params.set('era', input.era);
  params.set('grader', input.grader);
  params.set('type', input.cardType);
  params.set('ask', String(Math.round(input.askPrice)));
  params.set('comp', String(Math.round(input.soldComp)));
  params.set('ship', input.includeShipping ? '1' : '0');
  if (input.mode === 'raw' && input.gradingFeeUsd !== undefined) {
    params.set('fee', String(Math.round(input.gradingFeeUsd)));
  }
  return `?${params.toString()}`;
}

export function formatVerdictShareText(
  input: DealCheckInput,
  result: DealCheckResult,
  shareUrl: string,
): string {
  const eraLabel = config.eras[input.era].label;
  const graderLabel = config.graders[input.grader].label;
  const typeLabel = config.cardTypes[input.cardType].label;
  const modeLabel = input.mode === 'raw' ? 'Raw-to-Grade' : 'Buy Slab';
  const sign = result.spreadUsd >= 0 ? '+' : '-';
  return [
    `GradedSports.Cards Deal Check (${modeLabel})`,
    `${eraLabel} • ${graderLabel} ${typeLabel}`,
    `Verdict: ${result.verdictLabel} (${sign}$${Math.abs(result.spreadUsd).toFixed(0)} / ${result.spreadPct.toFixed(1)}% vs $${result.effectiveComp.toFixed(0)} eff. comp)`,
    `Break-Even Resale: $${result.breakEvenResaleTarget.toFixed(0)}`,
    shareUrl,
  ].join('\n');
}
