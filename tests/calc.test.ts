import { describe, expect, it } from 'vitest';
import { calculateJewellery, type JewelleryInput } from '../src/lib/calc/jewellery';
import { calculateOldGold, type OldGoldInput } from '../src/lib/calc/oldGold';
import { compareQuotes } from '../src/lib/calc/compare';
import { formatINR, parseNumber, round2, validateNumber } from '../src/lib/calc/money';

// Numbers below are arbitrary test values, not market prices.
const base: JewelleryInput = {
  grossWeight: 10, nonGoldWeight: 0, ratePerGram: 5000,
  makingType: 'percent', makingValue: 10, otherCharges: 0, includeGst: true, gstPercent: 3,
};

describe('jewellery price', () => {
  it('applies percentage making and 3% GST on the whole value', () => {
    expect(calculateJewellery(base)).toMatchObject({
      netWeight: 10, goldValue: 50000, makingCharges: 5000, subtotal: 55000, gst: 1650, total: 56650,
    });
  });
  it('matches the CBIC FAQ style example (28,000 gold + 2,000 making)', () => {
    const r = calculateJewellery({ ...base, ratePerGram: 2800, makingType: 'flat', makingValue: 2000 });
    expect(r.gst).toBe(900);
    expect(r.total).toBe(30900);
  });
  it('deducts non-gold weight before gold value and per-gram making', () => {
    const r = calculateJewellery({ ...base, nonGoldWeight: 1.5, makingType: 'perGram', makingValue: 400 });
    expect(r.netWeight).toBe(8.5);
    expect(r.goldValue).toBe(42500);
    expect(r.makingCharges).toBe(3400);
  });
  it('includes other charges in the taxable value', () => {
    const r = calculateJewellery({ ...base, otherCharges: 1000 });
    expect(r.subtotal).toBe(56000);
    expect(r.gst).toBe(1680);
  });
  it('can leave GST out', () => {
    const r = calculateJewellery({ ...base, includeGst: false });
    expect(r.gst).toBe(0);
    expect(r.total).toBe(55000);
  });
  it('keeps the displayed parts adding up to the total', () => {
    const r = calculateJewellery({ ...base, grossWeight: 7.333, ratePerGram: 6123.45, makingValue: 13.7, otherCharges: 0.01 });
    expect(round2(r.goldValue + r.makingCharges + r.otherCharges + r.gst)).toBe(r.total);
  });
  it('rejects impossible input', () => {
    expect(() => calculateJewellery({ ...base, nonGoldWeight: 11 })).toThrow(RangeError);
    expect(() => calculateJewellery({ ...base, ratePerGram: -1 })).toThrow(RangeError);
    expect(() => calculateJewellery({ ...base, grossWeight: NaN })).toThrow(RangeError);
  });
});

const old: OldGoldInput = {
  netWeight: 20, ratePerGram: 5000, fineness: 916, rateBasis: 'same', deductionPercent: 0, otherDeductions: 0,
};

describe('old gold value', () => {
  it('uses the rate as entered when it is for the same purity', () => {
    expect(calculateOldGold(old).estimatedValue).toBe(100000);
  });
  it('scales a 24K rate by fineness', () => {
    const r = calculateOldGold({ ...old, ratePerGram: 9990, rateBasis: '24K' });
    expect(r.effectiveRate).toBe(9160);
    expect(r.grossValue).toBe(183200);
  });
  it('subtracts percentage and fixed deductions', () => {
    const r = calculateOldGold({ ...old, deductionPercent: 2.5, otherDeductions: 500 });
    expect(r.totalDeductions).toBe(3000);
    expect(r.estimatedValue).toBe(97000);
  });
  it('never returns a negative value', () => {
    const r = calculateOldGold({ ...old, otherDeductions: 200000 });
    expect(r.estimatedValue).toBe(0);
    expect(r.deductionsExceedValue).toBe(true);
  });
  it('rejects a deduction above 100%', () => {
    expect(() => calculateOldGold({ ...old, deductionPercent: 101 })).toThrow(RangeError);
  });
});

describe('quote comparison', () => {
  const q = (name: string, extra: Partial<JewelleryInput> = {}) => ({ ...base, ...extra, name, purity: '22K' });
  it('finds the lowest total and the differences', () => {
    const c = compareQuotes([q('A'), q('B', { makingValue: 8 }), q('C', { makingValue: 15 })]);
    expect(c.quotes.map((x) => x.isLowest)).toEqual([false, true, false]);
    expect(c.quotes.map((x) => x.differenceFromLowest)).toEqual([1030, 0, 3605]);
    expect(c.quotes[1]!.costPerNetGram).toBe(5562);
    expect(c.mismatches).toEqual([]);
  });
  it('warns when quotes are not like-for-like', () => {
    const c = compareQuotes([q('A'), { ...q('B', { grossWeight: 9 }), purity: '18K' }]);
    expect(c.mismatches.length).toBe(3);
  });
});

describe('input handling', () => {
  it('parses Indian comma formatting and rejects text', () => {
    expect(parseNumber('1,25,000.50')).toBe(125000.5);
    expect(parseNumber('  ')).toBeNull();
    expect(parseNumber('12abc')).toBeNaN();
    expect(parseNumber('1e5')).toBeNaN();
  });
  it('explains what is wrong', () => {
    expect(validateNumber(null, { label: 'weight', required: true })).toBe('Enter the weight.');
    expect(validateNumber(-2, { label: 'weight' })).toContain('negative');
    expect(validateNumber(0, { label: 'weight', positive: true })).toContain('more than zero');
    expect(validateNumber(101, { label: 'deduction', max: 100 })).toContain('more than 100');
    expect(validateNumber(null, { label: 'other charges' })).toBeNull();
  });
  it('formats rupees the Indian way', () => {
    expect(formatINR(1234567.5)).toBe('₹12,34,567.50');
  });
});
