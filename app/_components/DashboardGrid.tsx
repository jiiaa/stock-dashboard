import type { StockQuote } from "@/lib/types";
import StockCard from "./StockCard";
import { quote } from "yahoo-finance2/modules";

export default function DashboardGrid({ quotes }: { quotes: StockQuote[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {quotes.map((quote) => (
        <StockCard key={quote.symbol} quote={quote} />
      ))}
    </div>
  );
}
