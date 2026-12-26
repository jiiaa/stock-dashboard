import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { getHoldings } from "@/lib/onedrive";
import { getQuotes } from "@/lib/yahoo";
import { SYMBOLS } from "@/lib/config";
import DashboardGrid from "./_components/DashboardGrid";
// import RefreshButton from "./_components/RefreshButton";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/api/auth/signin?callbackUrl=/");
  }

  const holdings = await getHoldings();
  const symbols = holdings.map((h) => h.symbol);
  const uniqueSymbols = Array.from (new Set([...SYMBOLS, ...symbols]));
  const quotes = await getQuotes(uniqueSymbols);
  quotes.sort((a, b) => a.symbol.localeCompare(b.symbol));

  return (
    <main className="flex-1 p-6 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Stock Dashboard</h1>
        {/* Server Actions require a server runtime and are unavailable on GitHub Pages. */}
        {/* <RefreshButton /> */}
      </div>
      <DashboardGrid quotes={quotes} holdings={holdings} symbols={SYMBOLS} />
    </main>
  );
}
