import type { HoldingRow } from "@/lib/types";

const priceFormat = new Intl.NumberFormat("fi-FI", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

export default function HoldingCard({ holding }: { holding: HoldingRow }) {
  return (
    <div className="rounded-2xl bg-zinc-900 border border-zinc-700 p-4 flex flex-col gap-3">
      <div className="text-sm font-semibold text-zinc-300 tracking-wide">
        {holding.symbol}
      </div>

      <div className="flex justify-between text-xs">
        <span className="text-zinc-500">Avg price</span>
        <span className="text-zinc-200 font-medium">
          {priceFormat.format(holding.averagePrice)}
        </span>
      </div>

      {holding.amount !== null && (
        <div className="flex justify-between text-xs">
          <span className="text-zinc-500">Amount</span>
          <span className="text-zinc-200 font-medium">{holding.amount}</span>
        </div>
      )}
    </div>
  );
}
