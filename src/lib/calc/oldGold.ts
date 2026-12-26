import { round2 } from './money';

export interface OldGoldInput {
  netWeight: number;
  ratePerGram: number;
  /** Fineness (per 1000) of the old gold. */
  fineness: number;
  /** 'same': the rate is already for this purity. '24K': scale a 24K rate by fineness. */
  rateBasis: 'same' | '24K';
  deductionPercent: number;
  otherDeductions: number;
}

export interface OldGoldResult {
  effectiveRate: number;
  grossValue: number;
  percentDeduction: number;
  otherDeductions: number;
  totalDeductions: number;
  estimatedValue: number;
  /** True when the entered deductions are larger than the gold value. */
  deductionsExceedValue: boolean;
}

export function calculateOldGold(input: OldGoldInput): OldGoldResult {
  const { netWeight, ratePerGram, fineness, rateBasis, deductionPercent, otherDeductions } = input;
  const numbers = [netWeight, ratePerGram, fineness, deductionPercent, otherDeductions];
  if (numbers.some((n) => !Number.isFinite(n) || n < 0)) {
    throw new RangeError('All values must be numbers of zero or more.');
  }
  if (fineness > 1000 || deductionPercent > 100) {
    throw new RangeError('Fineness must be at most 1000 and deduction at most 100%.');
  }

  const effectiveRate = rateBasis === '24K' ? (ratePerGram * fineness) / 999 : ratePerGram;
  const grossValue = round2(netWeight * effectiveRate);
  const percentDeduction = round2((grossValue * deductionPercent) / 100);
  const other = round2(otherDeductions);
  const totalDeductions = round2(percentDeduction + other);

  return {
    effectiveRate: round2(effectiveRate),
    grossValue,
    percentDeduction,
    otherDeductions: other,
    totalDeductions,
    estimatedValue: Math.max(0, round2(grossValue - totalDeductions)),
    deductionsExceedValue: totalDeductions > grossValue,
  };
}
