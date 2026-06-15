import type { HoldingRow, StockQuote } from "@/lib/types";

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("fi-FI", {
    style: "currency",
    currency: currency || "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

function formatPercent(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

function formatMarketTime(isoString: string): string {
  if (!isoString) return "";
  const date = new Date(isoString);
  return new Intl.DateTimeFormat("fi-FI", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default function StockCard({
  quote,
  holding,
}: {
  quote: StockQuote;
  holding?: HoldingRow | null;
}) {
  const isPositive = quote.change >= 0;
  const changeColor = isPositive ? "text-green-400" : "text-red-400";

  return (
    <div className="rounded-2xl bg-zinc-800 p-5 flex flex-col gap-4">
      {/* Header: ticker + name */}
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-lg font-semibold text-white tracking-wide">
          {quote.symbol}
        </span>
        <span className="text-sm text-zinc-400 truncate text-right">
          {quote.name}
        </span>
      </div>

      {/* Price layout: 52W (left) | Current (centre) | Day (right) */}
      <div className="flex items-stretch gap-3">
        {/* Left: 52W values, labels on the far left */}
        <div className="flex flex-col justify-between text-xs flex-1">
          <div>
            <span className="text-zinc-500 block">52W High</span>
            <span className="text-zinc-200 font-medium">
              {formatPrice(quote.fiftyTwoWeekHigh, quote.currency)}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block">52W Low</span>
            <span className="text-zinc-200 font-medium">
              {formatPrice(quote.fiftyTwoWeekLow, quote.currency)}
            </span>
          </div>
        </div>

        {/* Centre: current price + change */}
        <div className="flex flex-col items-center justify-center gap-1 px-3 border-x border-zinc-700">
          <span className="text-2xl font-bold text-white whitespace-nowrap">
            {formatPrice(quote.price, quote.currency)}
          </span>
          <span className={`text-sm font-medium ${changeColor}`}>
            {formatPercent(quote.changePercent)}
          </span>
        </div>

        {/* Right: Day values, labels on the far right */}
        <div className="flex flex-col justify-between text-xs flex-1 text-right">
          <div>
            <span className="text-zinc-500 block">High</span>
            <span className="text-zinc-200 font-medium">
              {formatPrice(quote.dayHigh, quote.currency)}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block">Low</span>
            <span className="text-zinc-200 font-medium">
              {formatPrice(quote.dayLow, quote.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Footer: market time + status */}
      <div className="flex justify-between items-center text-xs text-zinc-500">
        <span>{formatMarketTime(quote.marketTime)}</span>
        <span>{quote.marketState}</span>
      </div>

      {/* Holdings section */}
      {holding && (
        <div className="border-t border-zinc-700 pt-3 flex flex-col gap-2">
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">Avg price</span>
            <span className="text-zinc-200 font-medium">
              {formatPrice(holding.averagePrice, quote.currency)}
            </span>
          </div>
          {holding.amount !== null && (
            <>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Amount</span>
                <span className="text-zinc-200 font-medium">{holding.amount}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">Total value</span>
                <span className="text-zinc-200 font-medium">
                  {formatPrice(holding.amount * quote.price, quote.currency)}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">P&amp;L</span>
                <span
                  className={`font-medium ${
                    quote.price >= holding.averagePrice
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {formatPrice(
                    (quote.price - holding.averagePrice) * holding.amount,
                    quote.currency
                  )}
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
