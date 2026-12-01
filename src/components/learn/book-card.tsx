import Link from "next/link";
import { BookOpen, CheckCircle2, ChevronRight } from "lucide-react";
import type { BookListItem } from "@/lib/learn";
import { BANK_PASS_SCORE } from "@/lib/bank-constants";

const LEVEL_META: Record<string, { badge: string; bab: string; tone: string }> = {
  Dasar: { badge: "TINGKAT 1 • DASAR", bab: "BAB 1", tone: "NAHWU DASAR" },
  Menengah: { badge: "TINGKAT 2 • LANJUTAN", bab: "BAB 2", tone: "NAHWU LANJUTAN" },
};

function getStatus(book: BookListItem) {
  const total = book.lessonCount;
  const done = book.completedLessonCount;
  if (total > 0 && done >= total) return "selesai" as const;
  if (done > 0 || book.answeredCount > 0) return "belajar" as const;
  return "belum" as const;
}

export function BookCard({
  book,
  href,
  pillLabel,
  unitLabel = "Pelajaran",
  badgeLabel,
  progressLabel = "Progress Selesai",
  emptyLabel = "Belum ada bab",
}: {
  book: BookListItem & { bestScore?: number | null };
  href?: string;
  pillLabel?: string;
  unitLabel?: string;
  badgeLabel?: string;
  progressLabel?: string;
  emptyLabel?: string;
}) {
  const meta = LEVEL_META[book.level] ?? {
    badge: book.level.toUpperCase(),
    bab: "KITAB",
    tone: "NAHWU",
  };
  const status = getStatus(book);
  const progress =
    book.lessonCount > 0
      ? Math.min(100, Math.round((book.completedLessonCount / book.lessonCount) * 100))
      : 0;
  const hasChapters = book.chapterCount > 0;
  const isTajil = book.slug === "tajil-an-nada";
  const coverTitle = isTajil ? "Ta'jilun Nada" : book.title;
  const coverAuthor = isTajil ? book.title : book.author;

  const content = (
    <>
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0b6b53] to-[#085542] px-5 pb-5 pt-4 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.07] to-transparent"
        />
        <div className="relative flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-black/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/95 ring-1 ring-white/10">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-200/90" />
            {meta.badge}
          </span>
          <span className="rounded-full bg-black/20 px-3 py-1 text-[11px] font-bold tracking-wide text-white ring-1 ring-white/10">
            {badgeLabel ?? meta.bab}
          </span>
        </div>

        <p className="relative mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-100/75">
          {meta.tone}
        </p>

        <div className="relative mt-2 flex items-end justify-between gap-4">
          <h2 className="max-w-[14rem] text-[2rem] font-extrabold uppercase leading-[0.95] tracking-tight text-white">
            {coverTitle}
          </h2>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-3xl leading-none text-white/95"
          >
            {book.titleAr}
          </p>
        </div>

        <div className="relative mt-4 flex items-end justify-between gap-3">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/95 ring-1 ring-white/15">
            {pillLabel ?? `${book.lessonCount} Sub Bab Pembelajaran`}
          </span>
          <p className="text-right text-[11px] font-medium text-emerald-100/70">
            {coverAuthor}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span className="shrink-0 text-xl font-bold leading-none text-[#047857]">
              {meta.bab.replace("BAB ", "")}
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight text-[#047857]">
                {book.title}
              </h3>
            </div>
          </div>
          {status === "selesai" ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#047857]">
              <CheckCircle2 aria-hidden="true" className="size-4" />
              Selesai
            </span>
          ) : status === "belajar" ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-amber-600">
              <span aria-hidden="true" className="size-2 rounded-full bg-amber-500" />
              Sedang Belajar
            </span>
          ) : (
            <span className="shrink-0 text-sm font-semibold text-slate-500">
              Belum dimulai
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {book.description}
        </p>

        <div className="mt-5 flex-1">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium text-slate-700">{progressLabel}</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {book.lessonCount > 0 ? (
                status === "selesai" ? (
                  <span className="text-[#047857]">100%</span>
                ) : (
                  <>
                    {book.completedLessonCount} / {book.lessonCount}{" "}
                    <span className="text-slate-500">({progress}%)</span>
                  </>
                )
              ) : (
                <span className="text-slate-500">{emptyLabel}</span>
              )}
            </span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label={`Progress ${book.title}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-[#047857] transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {typeof book.bestScore === "number" ? (
            <p className="mt-2 text-xs font-medium text-slate-500">
              Skor terbaik:{" "}
              <span className="font-semibold tabular-nums text-slate-700">
                {book.bestScore}/{book.lessonCount}
              </span>
              {book.bestScore >= BANK_PASS_SCORE ? (
                <span className="ml-1.5 font-semibold text-[#047857]">· Lulus</span>
              ) : null}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm text-slate-500">
          <span className="inline-flex items-center gap-2">
            {status === "selesai" ? (
              <CheckCircle2 aria-hidden="true" className="size-4 text-[#047857]" />
            ) : (
              <BookOpen aria-hidden="true" className="size-4 text-slate-400" />
            )}
            <span className="tabular-nums">
              {book.completedLessonCount} / {book.lessonCount} {unitLabel}
            </span>
          </span>
          {hasChapters || href ? (
            <ChevronRight
              aria-hidden="true"
              className="size-5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
            />
          ) : (
            <span className="text-xs font-medium text-slate-400">Segera hadir</span>
          )}
        </div>
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,box-shadow,border-color] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857]/40 focus-visible:ring-offset-2 motion-safe:hover:-translate-y-1.5 motion-safe:hover:border-[#047857]/60 motion-safe:hover:shadow-[0_18px_40px_rgba(4,120,87,0.22),0_0_0_1px_rgba(4,120,87,0.35)]";

  const targetHref = href ?? `/pembelajaran/${book.slug}`;

  if (hasChapters || href) {
    return (
      <Link href={targetHref} className={className}>
        {content}
      </Link>
    );
  }

  return <article className={className}>{content}</article>;
}
