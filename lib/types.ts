export interface HoldingRow {
  symbol: string;
  averagePrice: number;
  amount: number | null;
  business: string | null;
}

export interface StockQuote {
  symbol: string;
  name: string;
  marketTime: string;
  currency: string;
  price: number;
  dayLow: number;
  dayHigh: number;
  change: number;
  changePercent: number;
  fiftyTwoWeekLow: number;
  fiftyTwoWeekHigh: number;
  marketState: string;
}
