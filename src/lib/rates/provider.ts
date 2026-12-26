import raw from '../../data/rates.json';
import type { RateDataset, RateProvider } from './types';
import { validateDataset } from './validate';

/** Phase 1: manually verified rates kept in src/data/rates.json. */
export const localJsonProvider: RateProvider = {
  async getRates(): Promise<RateDataset> {
    return validateDataset(raw);
  },
};

/** To use an authorised API later, write another RateProvider and assign it here. */
export const rateProvider: RateProvider = localJsonProvider;
