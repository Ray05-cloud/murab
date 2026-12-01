import Link from "next/link";
import { Lock, Search } from "lucide-react";
import type { ChapterListItem } from "@/lib/learn-detail";

const STATUS = {
  selesai: { label: "Selesai", classes: "bg-[#047857]/10 text-[#047857]" },
  tersedia: { label: "Sedang Belajar", classes: "bg-amber-50 text-[#b45309]" },
  terkunci: { label: "Terkunci", classes: "bg-slate-100 text-slate-500" },
} as const;

export function ChapterList({
  kitab,
  chapters,
  query = "",
}: {
  kitab: string;
  chapters: ChapterListItem[];
  query?: string;
}) {
  if (chapters.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100">
          <Search aria-hidden="true" className="size-5 text-slate-500" />
        </span>
        <h2 className="mt-3 text-base font-bold text-slate-900">
          {query ? "Pelajaran tidak ditemukan" : "Belum ada sub bab pada kitab ini"}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {query
            ? "Coba kata kunci lain atau kosongkan kolom cari untuk melihat semua sub bab."
            : "Sub bab untuk kitab ini belum tersedia. Coba kitab lain dulu."}
        </p>
      </div>
    );
  }

  return (
    <ol className="space-y-3">
      {chapters.map((chapter) => {
        const status = STATUS[chapter.status as keyof typeof STATUS] ?? STATUS.terkunci;
        const locked = chapter.status === "terkunci";

        return (
          <li key={chapter.chapterId}>
            <article
              className={`flex flex-col gap-3 rounded-2xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
                locked ? "border-slate-200" : "border-slate-200 hover:border-[#047857]/40 transition-colors"
              }`}
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-sm font-semibold tabular-nums text-slate-600">
                  {chapter.position}
                </span>
                <div className="min-w-0">
                  <p dir="rtl" lang="ar" className="font-arabic text-lg leading-snug text-slate-900">
                    {chapter.title}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${status.classes}`}>
                      {status.label}
                    </span>
                    <span className="text-xs tabular-nums text-slate-500">
                      {chapter.answeredCount} dari {chapter.questionCount} soal
                    </span>
                  </div>
                </div>
              </div>

              {locked ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Selesaikan bab sebelumnya untuk membuka"
                  className="inline-flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-400 sm:shrink-0"
                >
                  <Lock aria-hidden="true" className="size-4" />
                  Terkunci
                </button>
              ) : (
                <Link
                  href={`/pembelajaran/${kitab}/${chapter.chapterId}`}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#047857] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#036b4a]"
                >
                  Buka latihan
                </Link>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
