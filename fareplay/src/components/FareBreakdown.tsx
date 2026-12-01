import { money } from '../lib/format';
import type { FareQuote } from '../lib/pricing';
import { Row } from './ui';

export function FareBreakdown({ quote, showTip = true }: { quote: FareQuote; showTip?: boolean }) {
  return (
    <div className="breakdown">
      <Row label="Driver fare" sub="100% goes to your driver" value={money(quote.driverFare)} />
      <Row label="FAREPLAY fee" sub="Flat $1 per ride. Always." value={money(quote.platformFee)} />
      <Row label="Taxes & fees" sub="Not calculated yet (demo)" value={money(quote.taxesAndFees)} />
      {showTip && <Row label="Tip" sub="100% goes to your driver" value={money(quote.tip)} />}
      <Row label="Total" value={money(quote.total)} strong />
    </div>
  );
}
