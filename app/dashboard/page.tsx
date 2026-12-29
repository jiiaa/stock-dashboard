import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/lib/auth";
import { getHoldings } from "@/lib/onedrive";
import { getQuotes } from "@/lib/yahoo";
import { SYMBOLS } from "@/lib/config";
import DashboardGrid from "@/app/_components/DashboardGrid";
import Footer from "@/app/_components/Footer";
import Header from "@/app/_components/Header";
// import RefreshButton from "@/app/_components/RefreshButton";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/api/auth/signin?callbackUrl=/dashboard");
  }
  console.log("session:", session);
  const holdings = await getHoldings();
  const symbols = holdings.map((h) => h.symbol);
  const uniqueSymbols = Array.from (new Set([...SYMBOLS, ...symbols]));
  const quotes = await getQuotes(uniqueSymbols);
  quotes.sort((a, b) => a.symbol.localeCompare(b.symbol));

  return (
    <div className="relative isolate flex-1 overflow-hidden bg-zinc-950">
      <Header />
  
      <main className="flex-1 p-6 max-w-5xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">RIDE THE STOCK</h1>
          {/* Server Actions require a server runtime and are unavailable on GitHub Pages. */}
          {/* <RefreshButton /> */}
        </div>
        <DashboardGrid quotes={quotes} holdings={holdings} symbols={SYMBOLS} />
      </main>
  
      <Footer />
    </div>
  );
}
