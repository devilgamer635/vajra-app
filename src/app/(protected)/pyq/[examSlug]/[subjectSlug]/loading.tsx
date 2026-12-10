export default function Loading() {
  return (
    <div className="space-y-6 pb-8 animate-pulse">
      <div className="space-y-2">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="h-8 w-72 rounded-xl bg-white/10" />
        <div className="h-4 w-96 max-w-full rounded bg-white/5" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="h-36 rounded-2xl border border-white/10 bg-white/[0.03]" />
        <div className="h-36 rounded-2xl border border-white/10 bg-white/[0.03]" />
        <div className="h-36 rounded-2xl border border-white/10 bg-white/[0.03]" />
      </div>
    </div>
  );
}
