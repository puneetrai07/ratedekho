import { round2 } from '../calc/money';
import type { Metal, RateRecord, RateUnit } from './types';

export function findRate(
  records: RateRecord[],
  metal: Metal,
  purity?: string,
  unit: RateUnit = 'gram',
  city: string | null = null,
): RateRecord | undefined {
  return records.find(
    (r) => r.metal === metal && (!purity || r.purity === purity) && r.unit === unit && r.city === city,
  );
}

export function priceMovement(price: number, previous: number | null) {
  if (previous === null || previous <= 0) return null;
  const change = round2(price - previous);
  return {
    change,
    percent: round2((change / previous) * 100),
    direction: change > 0 ? ('up' as const) : change < 0 ? ('down' as const) : ('flat' as const),
  };
}

export function isStale(lastUpdated: string, staleAfterHours: number, now: Date = new Date()): boolean {
  return now.getTime() - new Date(lastUpdated).getTime() > staleAfterHours * 3_600_000;
}
