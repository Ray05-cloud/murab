import Link from "next/link";
import { redirect } from "next/navigation";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { BookProgressList } from "@/components/dashboard/book-progress-list";
import { NextStepCard } from "@/components/dashboard/next-step-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { getDashboardData } from "@/lib/dashboard";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Beranda · Mu'rab",
};

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/masuk");
  }

  const data = await getDashboardData(session.user.id);
  const accuracy = data.answered > 0 ? Math.round((data.correct / data.answered) * 100) : 0;
  const hasProgress = data.answered > 0;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Assalamualaikum, {session.user.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {hasProgress
              ? "Ini ringkasan perjalanan nahwumu sejauh ini."
              : "Belum ada jawaban tercatat. Kerjakan satu latihan untuk mulai mengisi ringkasan ini."}
          </p>
        </div>
        <Link
          href="/pembelajaran"
          className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Pilih kitab
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Soal dijawab"
          value={data.answered}
          hint={
            data.totalQuestions > 0
              ? `dari ${data.totalQuestions} soal yang tersedia`
              : "Bank soal masih kosong"
          }
        />
        <StatCard
          label="Jawaban benar"
          value={data.correct}
          tone="brand"
          hint={hasProgress ? `Akurasi ${accuracy}%` : "Akurasi belum terukur"}
        />
        <StatCard
          label="Kitab tersedia"
          value={data.bookCount}
          tone="neutral"
          hint="Kitab yang bisa dipelajari saat ini"
        />
        <StatCard
          label="Kitab dimulai"
          value={data.bookProgress.filter((book) => book.done > 0).length}
          tone="amber"
          hint="Kitab dengan minimal satu soal dijawab"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ActivityChart points={data.activity} />
        </div>
        <div className="lg:col-span-5">
          <NextStepCard hasProgress={hasProgress} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <BookProgressList books={data.bookProgress} />
        </div>
        <div className="lg:col-span-5">
          <section
            aria-labelledby="belum-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 id="belum-heading" className="text-sm font-bold text-slate-900">
              Yang belum diselesaikan
            </h2>
            {data.bookProgress.filter((book) => book.total > 0 && book.done < book.total).length >
            0 ? (
              <ul className="mt-4 space-y-3">
                {data.bookProgress
                  .filter((book) => book.total > 0 && book.done < book.total)
                  .slice(0, 4)
                  .map((book) => (
                    <li
                      key={book.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2.5"
                    >
                      <span className="min-w-0 truncate text-sm font-medium text-slate-700">
                        {book.title}
                      </span>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-[#b45309]">
                        sisa {book.total - book.done}
                      </span>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-xl border border-dashed border-slate-200 px-3 py-6 text-center text-xs leading-relaxed text-slate-500">
                Tidak ada sisa soal pada kitab yang tersedia. Kalau semua sudah selesai, ulangi
                latihan untuk menjaga hafalan kaidah.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
