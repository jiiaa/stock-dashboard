import { SYMBOLS } from "@/lib/config";
import { getQuotes } from "@/lib/yahoo";
import DashboardGrid from "./_components/DashboardGrid";
import RefreshButton from "./_components/RefreshButton";

export default async function Home() {
  const quotes = await getQuotes(SYMBOLS);

  return (
    <main className="flex-1 p-6 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Stock Dashboard</h1>
        <RefreshButton />
      </div>
      <DashboardGrid quotes={quotes} />
    </main>
  );
}
