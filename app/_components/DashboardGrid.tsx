import type { HoldingRow, StockQuote } from "@/lib/types";
import StockCard from "./StockCard";

export default function DashboardGrid({
  quotes,
  holdings,
}: {
  quotes: StockQuote[];
  holdings: HoldingRow[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {quotes.map((quote) => (
        <StockCard
          key={quote.symbol}
          quote={quote}
          holding={holdings.find((h) => h.symbol === quote.symbol) ?? null}
        />
      ))}
    </div>
  );
}
