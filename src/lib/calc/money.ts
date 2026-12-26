/** Round to 2 decimals (paise), avoiding floating point surprises such as 1.005. */
export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Round grams to 3 decimals (milligrams). */
export function round3(value: number): number {
  return Math.round((value + Number.EPSILON) * 1000) / 1000;
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatINR = (value: number): string => inr.format(value);
export const formatGrams = (value: number): string =>
  `${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 3 }).format(value)} g`;

/**
 * Parse text typed by a user. Accepts commas ("1,25,000").
 * Returns null for empty input and NaN for anything that is not a plain number.
 */
export function parseNumber(text: string): number | null {
  const cleaned = text.replace(/[,\s₹]/g, '');
  if (cleaned === '') return null;
  return /^-?(\d+(\.\d*)?|\.\d+)$/.test(cleaned) ? Number(cleaned) : NaN;
}

export interface FieldRule {
  label: string;
  required?: boolean;
  /** Value must be greater than zero (otherwise zero is allowed). */
  positive?: boolean;
  max?: number;
}

/** Returns an error message, or null when the value is acceptable. */
export function validateNumber(value: number | null, rule: FieldRule): string | null {
  if (value === null) return rule.required ? `Enter the ${rule.label}.` : null;
  if (!Number.isFinite(value)) return `The ${rule.label} must be a number.`;
  if (value < 0) return `The ${rule.label} cannot be negative.`;
  if (rule.positive && value === 0) return `The ${rule.label} must be more than zero.`;
  if (rule.max !== undefined && value > rule.max) {
    return `The ${rule.label} cannot be more than ${rule.max.toLocaleString('en-IN')}.`;
  }
  return null;
}

/** Upper limits that catch typing mistakes. */
export const LIMITS = { grams: 100_000, ratePerGram: 1_000_000, rupees: 1_000_000_000, percent: 100 };
