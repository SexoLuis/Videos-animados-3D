// Ensures the server (SQL) and the app (TS) compute identical quotes.
// Run via: bash supabase/tests/run.sh  (skipped when SQL_QUOTES_FILE is not set)
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { estimateRoute } from './geo';
import { DEMO_PLACES, findPlace } from './places';
import { quoteFare } from './pricing';

const file = process.env.SQL_QUOTES_FILE;

describe.skipIf(!file)('pricing parity SQL vs TS', () => {
  it('matches for every pair of places', () => {
    const rows = JSON.parse(readFileSync(file!, 'utf8')) as {
      from: string; to: string;
      q: { distanceMi: number; durationMin: number; quote: { driverFare: number; total: number } };
    }[];
    expect(rows.length).toBe(DEMO_PLACES.length * (DEMO_PLACES.length - 1));
    for (const r of rows) {
      const route = estimateRoute(findPlace(r.from)!, findPlace(r.to)!);
      const q = quoteFare(route.distanceMi, route.durationMin);
      expect([r.from, r.to, route.distanceMi, route.durationMin, q.driverFare, q.total]).toEqual([
        r.from, r.to, r.q.distanceMi, r.q.durationMin, r.q.quote.driverFare, r.q.quote.total,
      ]);
    }
  });
});
