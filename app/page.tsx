import Link from "next/link";
import { getQuotes } from "@/lib/yahoo";
import DashboardGrid from "./_components/DashboardGrid";
import Footer from "@/app/_components/Footer";
import Header from "@/app/_components/Header";

export default async function Home() {
  const holdings = [
    {
      symbol: "NDA-FI.HE",
      averagePrice: 8.95,
      amount: 1600,
      account: "aot",
    },
    {
      symbol: "NOKIA.HE",
      averagePrice: 4.35,
      amount: 500,
      account: "aot",
    },
    {
      symbol: "FSKRS.HE",
      averagePrice: 12.48,
      amount: 2500,
      account: "aot",
    },
  ];
  const symbols = ["NDA-FI.HE", "NOKIA.HE", "FSKRS.HE", "MSFT", "GM", "GOOGL"];
  const quotes = await getQuotes(symbols);
  quotes.sort((a, b) => a.symbol.localeCompare(b.symbol));

  return (
    <div className="relative isolate flex-1 overflow-hidden bg-zinc-950">
  
      <Header />

      <main className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-10">
        <section className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-lime-200">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              Your personal market view
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
              Invest with
              <br />
              <span className="text-lime-300">the full picture.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              A calmer way to follow the market and keep your portfolio in view.
              See the numbers that matter, all in one place.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-3 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-bold text-zinc-950 transition hover:bg-lime-200"
              >
                Go to your dashboard <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#market-preview"
                className="px-2 py-3 text-sm font-medium text-zinc-300 transition hover:text-white"
              >
                Explore the preview <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-4xl bg-lime-300/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/90 p-7 shadow-2xl shadow-black/30 sm:p-9">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">A better view of</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-white">your investments.</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/4 p-3 text-lime-300">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    <path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15.5 7H19v3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className="my-8 h-px bg-white/10" />
              <div className="space-y-5">
                {[
                  ["Market data", "Quotes at a glance"],
                  ["Your holdings", "Positions in context"],
                  ["One dashboard", "Less noise, more clarity"],
                ].map(([title, detail], index) => (
                  <div key={title} className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs font-semibold text-lime-300">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-0.5 text-sm text-zinc-500">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-lime-300/15 bg-lime-300/[0.06] px-4 py-3 text-xs leading-5 text-zinc-300">
                Designed to make your market overview feel simple.
              </div>
            </div>
          </div>
        </section>

        <section
          id="market-preview"
          className="scroll-mt-8 rounded-[1.75rem] border border-white/10 bg-zinc-900/70 p-5 sm:p-8 lg:p-10"
        >
          <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">
                Market snapshot
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                A preview of your portfolio
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Sample holdings paired with current quote data.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-lime-300 transition hover:text-lime-200"
            >
              View live dashboard <span aria-hidden="true">→</span>
            </Link>
          </div>
          <DashboardGrid quotes={quotes} holdings={holdings} symbols={symbols} />
        </section>
      </main>

      <Footer />

    </div>
  );
}
