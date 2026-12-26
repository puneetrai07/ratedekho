import { calculateJewellery, type JewelleryInput, type JewelleryResult } from './jewellery';
import { round2 } from './money';

export interface Quote extends JewelleryInput {
  name: string;
  purity: string;
}

export interface ComparedQuote {
  name: string;
  purity: string;
  result: JewelleryResult;
  /** How much more than the lowest estimate (0 for the lowest). */
  differenceFromLowest: number;
  isLowest: boolean;
  costPerNetGram: number;
}

export interface Comparison {
  quotes: ComparedQuote[];
  /** Reasons the quotes may not be like-for-like. */
  mismatches: string[];
}

export function compareQuotes(quotes: Quote[]): Comparison {
  const calculated = quotes.map((quote) => ({ quote, result: calculateJewellery(quote) }));
  const lowest = Math.min(...calculated.map((c) => c.result.total));
  const differs = <T>(pick: (c: (typeof calculated)[number]) => T) => new Set(calculated.map(pick)).size > 1;

  const mismatches: string[] = [];
  if (differs((c) => c.quote.purity)) mismatches.push('Gold purity is different between quotations.');
  if (differs((c) => c.result.grossWeight)) mismatches.push('Gross weight is different between quotations.');
  if (differs((c) => c.result.netWeight)) mismatches.push('Net gold weight is different between quotations.');
  if (differs((c) => c.quote.includeGst)) mismatches.push('GST is included in some quotations and not in others.');

  return {
    mismatches,
    quotes: calculated.map(({ quote, result }) => ({
      name: quote.name,
      purity: quote.purity,
      result,
      differenceFromLowest: round2(result.total - lowest),
      isLowest: calculated.length > 1 && result.total === lowest,
      costPerNetGram: result.netWeight > 0 ? round2(result.total / result.netWeight) : 0,
    })),
  };
}
