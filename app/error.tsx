"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex-1 p-6 max-w-5xl mx-auto w-full flex flex-col items-center justify-center gap-4">
      <p className="text-zinc-400 text-lg">
        Failed to load stock data. Yahoo Finance may be temporarily unavailable.
      </p>
      <p className="text-zinc-600 text-sm font-mono">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white rounded-lg text-sm transition-colors"
      >
        Try again
      </button>
    </main>
  );
}
