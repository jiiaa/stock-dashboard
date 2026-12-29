"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  console.log("pathname:", pathname);
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
      <Link href="/" className="flex items-center gap-3" aria-label="RIDE THE STOCK home">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-zinc-950">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
            <path
              d="M4 17.5 9 12l3.5 3.5L20 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M14.5 7H20v5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="text-sm font-bold uppercase tracking-[0.18em] text-white">
          RIDE THE <span className="text-lime-300">STOCK</span>
        </span>
      </Link>
      { pathname == "/dashboard" ?
        <div></div>
        : <Link
        href="/dashboard"
        className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-lime-300/60 hover:bg-white/5"
      >
        Open dashboard <span aria-hidden="true">↗</span>
      </Link>
      }
    </header>
  )
}