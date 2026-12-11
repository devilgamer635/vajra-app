export default function HomeLoading() {
  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-12 pt-1 animate-pulse">
      {/* Hero Skeleton */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#0D1424]/90 p-5 space-y-3">
        <div className="h-4 w-32 rounded-full bg-slate-800" />
        <div className="h-7 w-56 rounded-lg bg-slate-800" />
        <div className="flex flex-wrap gap-2 pt-1">
          <div className="h-6 w-20 rounded-lg bg-slate-800/90" />
          <div className="h-6 w-16 rounded-lg bg-slate-800/90" />
          <div className="h-6 w-24 rounded-lg bg-slate-800/90" />
        </div>
      </div>

      {/* Compact Stats Skeleton */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-[74px] rounded-xl border border-slate-800/80 bg-[#0D1424]/80 p-3"
          />
        ))}
      </div>

      {/* Quick Nav Skeleton */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-[64px] rounded-xl border border-slate-800/80 bg-[#0D1424]/80 p-3"
          />
        ))}
      </div>
    </div>
  );
}