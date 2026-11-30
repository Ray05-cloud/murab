import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function SoonPanel({
  icon: Icon,
  title,
  body,
  nextHref,
  nextLabel,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  nextHref: string;
  nextLabel: string;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-slate-100">
          <Icon aria-hidden="true" className="size-6 text-slate-500" />
        </span>
        <h1 className="text-lg font-extrabold tracking-tight text-slate-900">{title}</h1>
        <p className="max-w-md text-sm leading-relaxed text-slate-500">{body}</p>
        <Link
          href={nextHref}
          className="mt-1 inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          {nextLabel}
        </Link>
      </div>
    </div>
  );
}
