export default function DashboardLoading() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6" aria-busy="true" aria-live="polite">
      <span className="sr-only">Memuat ringkasan progres</span>

      <div className="space-y-2">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-4 w-80 animate-pulse rounded bg-slate-100" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
            <div className="mt-3 h-8 w-16 animate-pulse rounded bg-slate-200" />
            <div className="mt-2 h-3 w-32 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="h-64 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="h-3 w-40 animate-pulse rounded bg-slate-100" />
          <div className="mt-6 flex h-32 items-end gap-2">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="flex-1 animate-pulse rounded-t-md bg-slate-100"
                style={{ height: `${30 + ((index * 37) % 60)}%` }}
              />
            ))}
          </div>
        </div>
        <div className="h-64 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div className="h-3 w-32 animate-pulse rounded bg-slate-100" />
          <div className="mt-4 space-y-2">
            <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-slate-100" />
          </div>
          <div className="mt-5 h-11 w-40 animate-pulse rounded-xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
