export function StatCard({
  label,
  value,
  unit,
  hint,
  tone = "neutral",
}: {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
  tone?: "neutral" | "brand" | "amber";
}) {
  const valueTone =
    tone === "brand" ? "text-[#047857]" : tone === "amber" ? "text-[#b45309]" : "text-slate-900";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className={`text-3xl font-extrabold tabular-nums tracking-tight ${valueTone}`}>
          {value}
        </span>
        {unit ? <span className="text-sm font-semibold text-slate-500">{unit}</span> : null}
      </p>
      {hint ? <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{hint}</p> : null}
    </div>
  );
}
