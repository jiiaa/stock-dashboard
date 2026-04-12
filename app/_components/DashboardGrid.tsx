import type { HoldingRow, StockQuote } from "@/lib/types";
import StockCard from "./StockCard";
import HoldingCard from "./HoldingCard";

export default function DashboardGrid({
  quotes,
  holdings,
}: {
  quotes: StockQuote[];
  holdings: HoldingRow[];
}) {
  return (
    <div className="flex flex-col gap-10">
      {/* Stock price cards */}
      <section>
        <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-4">
          Prices
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quotes.map((quote) => (
            <StockCard key={quote.symbol} quote={quote} />
          ))}
        </div>
      </section>

      {/* Holdings cards */}
      <section>
        <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-4">
          Holdings
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {holdings.map((holding) => (
            <HoldingCard key={holding.symbol} holding={holding} />
          ))}
        </div>
      </section>
    </div>
  );
}
