import { describe, expect, it } from 'vitest';
import rates from '../src/data/rates.json';
import example from '../src/data/rates.example.json';
import { validateDataset } from '../src/lib/rates/validate';
import { findRate, isStale, priceMovement } from '../src/lib/rates/select';

describe('rate data', () => {
  it('accepts the shipped data file and the example', () => {
    expect(() => validateDataset(rates)).not.toThrow();
    expect(() => validateDataset(example)).not.toThrow();
  });
  it('rejects bad records and duplicates', () => {
    const good = example.records[0]!;
    expect(() => validateDataset({ records: [{ ...good, price: -5 }], history: [] })).toThrow(/price/);
    expect(() => validateDataset({ records: [{ ...good, sourceName: '' }], history: [] })).toThrow(/sourceName/);
    expect(() => validateDataset({ records: [good, good], history: [] })).toThrow(/more than one/);
  });
  it('does not treat a city rate as a national rate', () => {
    const { records } = validateDataset({ records: [{ ...example.records[0], city: 'Mumbai' }], history: [] });
    expect(findRate(records, 'gold', '22K')).toBeUndefined();
    expect(findRate(records, 'gold', '22K', 'gram', 'Mumbai')).toBeDefined();
  });
  it('calculates movement and staleness', () => {
    expect(priceMovement(102, 100)).toEqual({ change: 2, percent: 2, direction: 'up' });
    expect(priceMovement(99, 100)?.direction).toBe('down');
    expect(priceMovement(100, null)).toBeNull();
    const now = new Date('2026-01-03T00:00:00Z');
    expect(isStale('2026-01-01T00:00:00Z', 36, now)).toBe(true);
    expect(isStale('2026-01-02T12:00:00Z', 36, now)).toBe(false);
  });
});
