import { describe, expect, it } from 'vitest';
import { PRICING } from '../config/pricing';
import { driverPayout, quoteFare, withTip } from './pricing';

describe('pricing', () => {
  it('charges exactly the flat $1 platform fee', () => {
    const q = quoteFare(5, 15);
    expect(q.platformFee).toBe(1);
    expect(PRICING.platformFee).toBe(1);
  });

  it('total = driver fare + $1 + taxes + tip (no hidden fees)', () => {
    const q = withTip(quoteFare(4.2, 13), 3);
    expect(q.total).toBeCloseTo(q.driverFare + q.platformFee + q.taxesAndFees + q.tip, 10);
  });

  it('applies the minimum driver fare', () => {
    expect(quoteFare(0.1, 1).driverFare).toBe(PRICING.minimumDriverFare);
  });

  it('computes driver fare from base, miles and minutes', () => {
    expect(quoteFare(10, 30).driverFare).toBe(2 + 10.5 + 6);
  });

  it('driver keeps full fare plus 100% of tip', () => {
    const q = withTip(quoteFare(10, 30), 5);
    expect(driverPayout(q)).toBe(q.driverFare + 5);
  });

  it('rejects invalid input', () => {
    expect(() => quoteFare(-1, 5)).toThrow();
    expect(() => quoteFare(NaN, 5)).toThrow();
  });
});
