"use client";

import { useTransition } from "react";
import { refreshQuotes } from "@/app/_actions/refreshQuotes";

export default function RefreshButton() {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => refreshQuotes())}
      disabled={isPending}
      className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors"
    >
      {isPending ? "Refreshing…" : "Refresh"}
    </button>
  );
}
