import type { RateRecord } from './types';

/** Checks one record from the JSON file and returns a list of problems. */
export function validateRecord(record: unknown, index: number, list = 'records'): string[] {
  const where = `${list}[${index}]`;
  if (typeof record !== 'object' || record === null) return [`${where} is not an object`];
  const r = record as Record<string, unknown>;
  const problems: string[] = [];
  const fail = (message: string) => problems.push(`${where}: ${message}`);
  const positive = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v > 0;
  const text = (v: unknown) => typeof v === 'string' && v.trim() !== '';

  if (r.metal !== 'gold' && r.metal !== 'silver') fail('metal must be "gold" or "silver"');
  if (r.metal === 'gold' && !['24K', '22K', '18K'].includes(r.purity as string)) fail('gold purity must be 24K, 22K or 18K');
  if (!text(r.purity)) fail('purity is required');
  if (r.unit !== 'gram' && r.unit !== 'kilogram') fail('unit must be "gram" or "kilogram"');
  if (r.metal === 'gold' && r.unit !== 'gram') fail('gold unit must be "gram"');
  if (r.city !== null && !text(r.city)) fail('city must be a name or null');
  if (!positive(r.price)) fail('price must be a number above zero');
  if (r.previousPrice !== null && !positive(r.previousPrice)) fail('previousPrice must be a number above zero, or null');
  if (typeof r.includesGst !== 'boolean') fail('includesGst must be true or false');
  if (r.type !== 'indicative' && r.type !== 'official-benchmark') fail('type must be "indicative" or "official-benchmark"');
  if (!text(r.sourceName)) fail('sourceName is required');
  if (!text(r.sourceUrl) || !/^https?:\/\//.test(r.sourceUrl as string)) fail('sourceUrl must start with http:// or https://');
  if (!text(r.effectiveDate) || !/^\d{4}-\d{2}-\d{2}$/.test(r.effectiveDate as string) || Number.isNaN(Date.parse(r.effectiveDate as string))) {
    fail('effectiveDate must be YYYY-MM-DD');
  }
  if (!text(r.lastUpdated) || !/T.*(Z|[+-]\d{2}:\d{2})$/.test(r.lastUpdated as string) || Number.isNaN(Date.parse(r.lastUpdated as string))) {
    fail('lastUpdated must look like 2026-01-31T11:30:00+05:30');
  }
  return problems;
}

export function validateDataset(data: unknown): { records: RateRecord[]; history: RateRecord[] } {
  const d = data as { records?: unknown; history?: unknown };
  if (!d || !Array.isArray(d.records) || !Array.isArray(d.history)) {
    throw new Error('rates.json must contain "records" and "history" lists.');
  }
  const problems = [
    ...d.records.flatMap((r, i) => validateRecord(r, i)),
    ...d.history.flatMap((r, i) => validateRecord(r, i, 'history')),
  ];
  const seen = new Set<string>();
  if (problems.length === 0) {
    for (const r of d.records as RateRecord[]) {
      const key = [r.metal, r.purity, r.unit, r.city ?? ''].join('|');
      if (seen.has(key)) problems.push(`records: more than one entry for ${key}. Move the old one to "history".`);
      seen.add(key);
    }
  }
  if (problems.length) throw new Error(`Invalid rate data in src/data/rates.json:\n- ${problems.join('\n- ')}`);
  return { records: d.records as RateRecord[], history: d.history as RateRecord[] };
}
