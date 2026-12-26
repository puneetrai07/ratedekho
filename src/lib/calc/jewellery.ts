import { round2, round3 } from './money';

export type MakingType = 'percent' | 'perGram' | 'flat';

export interface JewelleryInput {
  grossWeight: number;
  /** Stones, beads, enamel and other non-gold weight, in grams. */
  nonGoldWeight: number;
  ratePerGram: number;
  makingType: MakingType;
  /** Percent, rupees per gram, or rupees, depending on makingType. */
  makingValue: number;
  /** Other taxable charges: stones, hallmarking, etc. */
  otherCharges: number;
  includeGst: boolean;
  gstPercent: number;
}

export interface JewelleryResult {
  grossWeight: number;
  netWeight: number;
  goldValue: number;
  makingCharges: number;
  otherCharges: number;
  subtotal: number;
  gst: number;
  total: number;
}

export function makingChargeAmount(type: MakingType, value: number, netWeight: number, goldValue: number): number {
  switch (type) {
    case 'percent':
      return round2((goldValue * value) / 100);
    case 'perGram':
      return round2(netWeight * value);
    case 'flat':
      return round2(value);
  }
}

export function calculateJewellery(input: JewelleryInput): JewelleryResult {
  const { grossWeight, nonGoldWeight, ratePerGram, makingType, makingValue, otherCharges, includeGst, gstPercent } = input;
  const numbers = [grossWeight, nonGoldWeight, ratePerGram, makingValue, otherCharges, gstPercent];
  if (numbers.some((n) => !Number.isFinite(n) || n < 0)) {
    throw new RangeError('All values must be numbers of zero or more.');
  }
  if (nonGoldWeight > grossWeight) {
    throw new RangeError('Non-gold weight cannot be more than gross weight.');
  }

  const netWeight = round3(grossWeight - nonGoldWeight);
  const goldValue = round2(netWeight * ratePerGram);
  const makingCharges = makingChargeAmount(makingType, makingValue, netWeight, goldValue);
  const other = round2(otherCharges);
  const subtotal = round2(goldValue + makingCharges + other);
  const gst = includeGst ? round2((subtotal * gstPercent) / 100) : 0;

  return {
    grossWeight: round3(grossWeight),
    netWeight,
    goldValue,
    makingCharges,
    otherCharges: other,
    subtotal,
    gst,
    total: round2(subtotal + gst),
  };
}
