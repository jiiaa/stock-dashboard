import type { HoldingRow, StockQuote } from "@/lib/types";
import StockCard from "./StockCard";

export default function DashboardGrid({
  quotes,
  holdings,
  symbols,
}: {
  quotes: StockQuote[];
  holdings: HoldingRow[];
  symbols: string[];
}) {
  return (
    <div>
      <h3 className="text-lg font-semibold mt-6 mb-2">Watchlist</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {symbols.map((symbol) => {
          const quote = quotes.find((q) => q.symbol === symbol);
          return quote ? <StockCard key={symbol} quote={quote} /> : null;
        })}
      </div>
      <h3 className="text-lg font-semibold mt-6 mb-2">OST</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {holdings.filter((h) => h.account == 'ost')
          .map((holding) => {
            return (
              <StockCard
                key={holding.symbol}
                quote={quotes.find((q) => q.symbol == holding.symbol) ?? null}
                holding={holding}
              />
            )
        })}
      </div>
      <h3 className="text-lg font-semibold mt-6 mb-2">AOT</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {holdings.filter((h) => h.account == 'aot')
          .map((holding) => {
            return (
              <StockCard
                key={holding.symbol}
                quote={quotes.find((q) => q.symbol == holding.symbol) ?? null}
                holding={holding}
              />
            )
        })}
      </div>
      <h3 className="text-lg font-semibold mt-6 mb-2">OST Business</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {holdings.filter((h) => h.account == 'ostb')
          .map((holding) => {
            return (
              <StockCard
                key={holding.symbol}
                quote={quotes.find((q) => q.symbol == holding.symbol) ?? null}
                holding={holding}
              />
            )
        })}
      </div>
    </div>
  );
}
