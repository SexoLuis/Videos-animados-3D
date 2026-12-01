/**
 * FAREPLAY pricing configuration — the ONE place where fare rules live.
 *
 * Business model (founder-approved, do not change without approval):
 *   - FAREPLAY charges a flat $1.00 platform fee per completed ride.
 *   - The driver keeps the full ride fare shown to them, plus 100% of tips.
 *   - The rider sees the full total before confirming. No hidden fees.
 *
 * The per-mile / per-minute rates below are PLACEHOLDERS for the demo and
 * are pending founder decision before any real launch.
 */
export const PRICING = {
  currency: 'USD',
  /** Flat FAREPLAY platform fee per completed ride. */
  platformFee: 1.0,
  /** Driver fare components (100% of these go to the driver). */
  baseFare: 2.0,
  perMile: 1.05,
  perMinute: 0.2,
  minimumDriverFare: 5.0,
  /** Taxes / regulatory fees: not modeled yet — must be defined before launch. */
  taxesAndFees: 0,
  /** Tip presets offered after a ride (100% to driver). */
  tipPresets: [0, 2, 3, 5],
} as const;

/** Rough road model used only while no routing provider is connected. */
export const DEMO_ROUTING = {
  /** Straight-line distance × factor ≈ road distance. */
  roadFactor: 1.3,
  /** Average city speed in mph. */
  avgSpeedMph: 24,
  /** Fixed minutes added for lights, turns, pickup. */
  overheadMinutes: 2,
} as const;
