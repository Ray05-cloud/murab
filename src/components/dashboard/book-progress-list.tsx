import Link from "next/link";
import { BookOpen } from "lucide-react";
import type { BookProgress } from "@/lib/dashboard";

export function BookProgressList({ books }: { books: BookProgress[] }) {
  if (books.length === 0) {
    return (
      <section
        aria-labelledby="jalur-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 id="jalur-heading" className="text-sm font-bold text-slate-900">
          Progres jalur nahwu
        </h2>
        <div className="mt-6 flex flex-col items-center gap-3 py-6 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-slate-100">
            <BookOpen aria-hidden="true" className="size-6 text-slate-500" />
          </span>
          <p className="max-w-xs text-sm text-slate-500">
            Belum ada kitab yang terdaftar. Kitab akan muncul di sini setelah konten ditambahkan.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="jalur-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="jalur-heading" className="text-sm font-bold text-slate-900">
          Progres jalur nahwu
        </h2>
        <Link
          href="/pembelajaran"
          className="text-xs font-semibold text-[#047857] hover:underline"
        >
          Lihat semua
        </Link>
      </div>

      <ul className="mt-4 space-y-4">
        {books.map((book) => {
          const percent = book.total > 0 ? Math.round((book.done / book.total) * 100) : 0;

          return (
            <li key={book.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="min-w-0 truncate text-sm font-semibold text-slate-800">
                  {book.title}
                </p>
                <p className="shrink-0 text-xs font-semibold tabular-nums text-slate-500">
                  {book.done}/{book.total || 0}
                </p>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Progres ${book.title}`}
                >
                  <div
                    className="h-full rounded-full bg-[#00a86b]"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-9 shrink-0 text-right text-[11px] font-semibold tabular-nums text-slate-500">
                  {percent}%
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
