import { unstable_cache } from "next/cache";
import YahooFinance from "yahoo-finance2";
import type { StockQuote } from "./types";

const yahooFinance = new YahooFinance();

// Minimal shape of the fields we read from yahoo-finance2's Quote response.
// A full type cast is needed because the library's `this: ModuleThis` overload
// constraint causes TypeScript to infer `never` for the return type.
interface YFQuote {
  symbol: string;
  shortName?: string | null;
  longName?: string | null;
  currency?: string | null;
  regularMarketTime?: string | null;
  regularMarketPrice?: number | null;
  regularMarketDayLow?: number | null;
  regularMarketDayHigh?: number | null;
  regularMarketChange?: number | null;
  regularMarketChangePercent?: number | null;
  fiftyTwoWeekLow?: number | null;
  fiftyTwoWeekHigh?: number | null;
  marketState?: string | null;
}

async function fetchQuotes(symbols: string[]): Promise<StockQuote[]> {
  console.log("symbols:", symbols);
  const results = await Promise.allSettled(
    symbols.map((symbol) => yahooFinance.quote(symbol) as unknown as Promise<YFQuote>)
  );
  const quotes: StockQuote[] = [];
  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    if (result.status === "rejected") {
      console.error(`Failed to fetch quote for ${symbols[i]}:`, result.reason);
      continue;
    }
    const q = result.value;
    console.log('q.symbol:', q.symbol);
    quotes.push({
      symbol: q.symbol,
      name: q.shortName ?? q.longName ?? q.symbol,
      marketTime: q.regularMarketTime ?? "",
      currency: q.currency ?? "",
      price: q.regularMarketPrice ?? 0,
      dayLow: q.regularMarketDayLow ?? 0,
      dayHigh: q.regularMarketDayHigh ?? 0,
      change: q.regularMarketChange ?? 0,
      changePercent: q.regularMarketChangePercent ?? 0,
      fiftyTwoWeekLow: q.fiftyTwoWeekLow ?? 0,
      fiftyTwoWeekHigh: q.fiftyTwoWeekHigh ?? 0,
      marketState: q.marketState ?? "",
    });
  }
  return quotes;
}

export const getQuotes = unstable_cache(fetchQuotes, ["quotes"], {
  revalidate: 300, // 5 minutes
  tags: ["quotes"],
});
