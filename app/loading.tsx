export default function Loading() {
  return (
    <main className="flex-1 p-6 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="h-8 w-40 bg-zinc-700 rounded animate-pulse" />
        <div className="h-9 w-24 bg-zinc-700 rounded-lg animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rounded-2xl bg-zinc-800 p-5 flex flex-col gap-3">
            <div className="flex justify-between">
              <div className="h-5 w-24 bg-zinc-700 rounded animate-pulse" />
              <div className="h-4 w-28 bg-zinc-700 rounded animate-pulse" />
            </div>
            <div className="h-9 w-36 bg-zinc-700 rounded animate-pulse" />
            <div className="flex justify-between">
              <div className="h-4 w-24 bg-zinc-700 rounded animate-pulse" />
              <div className="h-4 w-24 bg-zinc-700 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
