import type { ActivityPoint } from "@/lib/dashboard";

export function ActivityChart({ points }: { points: ActivityPoint[] }) {
  const max = Math.max(1, ...points.map((point) => point.answered));
  const totalAnswered = points.reduce((sum, point) => sum + point.answered, 0);

  return (
    <section
      aria-labelledby="aktivitas-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="aktivitas-heading" className="text-sm font-bold text-slate-900">
            Aktivitas 7 hari terakhir
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {totalAnswered > 0
              ? `${totalAnswered} jawaban tercatat pekan ini`
              : "Belum ada jawaban tercatat pekan ini"}
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2.5 rounded-sm bg-[#047857]" />
            Dijawab
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2.5 rounded-sm bg-[#f59e0b]" />
            Benar
          </span>
        </div>
      </div>

      <div className="mt-5 flex h-40 items-end gap-2">
        {points.map((point) => {
          const answeredHeight = (point.answered / max) * 100;
          const correctHeight = (point.correct / max) * 100;
          const isEmpty = point.answered === 0;

          return (
            <div key={point.date} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
              <div className="flex h-32 w-full items-end justify-center gap-1">
                <div
                  className="w-1/2 rounded-t-md bg-[#047857] transition-[height]"
                  style={{ height: `${isEmpty ? 2 : Math.max(answeredHeight, 4)}%` }}
                  title={`${point.label}: ${point.answered} dijawab`}
                />
                <div
                  className="w-1/2 rounded-t-md bg-[#f59e0b] transition-[height]"
                  style={{ height: `${isEmpty ? 2 : Math.max(correctHeight, 4)}%` }}
                  title={`${point.label}: ${point.correct} benar`}
                />
              </div>
              <span className="truncate text-[11px] font-medium text-slate-500">{point.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
