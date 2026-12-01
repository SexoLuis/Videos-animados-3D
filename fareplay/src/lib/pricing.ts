import { PRICING } from '../config/pricing';

export interface FareQuote {
  /** What the driver receives (before tip). */
  driverFare: number;
  /** FAREPLAY flat platform fee. */
  platformFee: number;
  /** Taxes / regulatory fees (not modeled yet; 0 in demo). */
  taxesAndFees: number;
  /** Tip — 100% to the driver. */
  tip: number;
  /** Everything the rider pays. */
  total: number;
}

export function cents(n: number) {
  return Math.round(n * 100) / 100;
}

export function quoteFare(distanceMi: number, durationMin: number, tip = 0): FareQuote {
  if (!(distanceMi >= 0) || !(durationMin >= 0)) throw new Error('Invalid trip metrics');
  if (!(tip >= 0)) throw new Error('Invalid tip');
  // Exact integer math in thousandths of a dollar (matches the server's numeric math).
  const c = (n: number) => Math.round(n * 100);
  const tenths = Math.round(distanceMi * 10);
  const mills = c(PRICING.baseFare) * 10 + c(PRICING.perMile) * tenths + c(PRICING.perMinute) * Math.round(durationMin) * 10;
  const driverFare = Math.max(c(PRICING.minimumDriverFare), Math.round(mills / 10)) / 100;
  return withTip({ driverFare, platformFee: PRICING.platformFee, taxesAndFees: PRICING.taxesAndFees, tip: 0, total: 0 }, tip);
}

/** Returns a new quote with the tip set and the total recomputed. */
export function withTip(q: FareQuote, tip: number): FareQuote {
  const t = cents(Math.max(0, tip));
  return { ...q, tip: t, total: cents(q.driverFare + q.platformFee + q.taxesAndFees + t) };
}

/** What the driver takes home from a ride: full fare + 100% of tip. */
export function driverPayout(q: FareQuote) {
  return cents(q.driverFare + q.tip);
}
