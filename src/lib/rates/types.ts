export type Metal = 'gold' | 'silver';
export type GoldPurity = '24K' | '22K' | '18K';
export type RateUnit = 'gram' | 'kilogram';
export type RateType = 'indicative' | 'official-benchmark';

export interface RateRecord {
  metal: Metal;
  /** Required for gold. For silver use a fineness such as "999". */
  purity: string;
  unit: RateUnit;
  /** null = not specific to a city. */
  city: string | null;
  /** Rupees per unit. */
  price: number;
  previousPrice: number | null;
  includesGst: boolean;
  type: RateType;
  sourceName: string;
  sourceUrl: string;
  /** YYYY-MM-DD: the day the rate applies to. */
  effectiveDate: string;
  /** ISO 8601 with offset, e.g. 2026-01-31T11:30:00+05:30 */
  lastUpdated: string;
}

export interface RateDataset {
  records: RateRecord[];
  /** Earlier rates, used for the history chart. */
  history: RateRecord[];
}

/** Implement this interface to plug in an authorised data API later. */
export interface RateProvider {
  getRates(): Promise<RateDataset>;
}
