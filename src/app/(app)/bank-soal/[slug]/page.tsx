import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { BankExamForm } from "@/components/learn/bank-exam-form";
import { getBankExam } from "@/lib/bank-soal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = await getBankExam(slug);
  return {
    title: exam ? `Bank Soal ${exam.bookTitle} · Mu'rab` : "Bank soal tidak ditemukan · Mu'rab",
  };
}

export default async function BankSoalSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = await getBankExam(slug);

  if (!exam) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/bank-soal" className="transition-colors hover:text-[#047857]">
          Bank Soal
        </Link>
        <ChevronRight aria-hidden="true" className="size-4" />
        <span className="min-w-0 truncate text-slate-700">{exam.bookTitle}</span>
      </nav>

      <header className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wide text-[#047857]">Ujian Mandiri</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{exam.bookTitle}</h1>
        <p dir="rtl" lang="ar" className="mt-1 font-arabic text-lg text-slate-600">
          {exam.bookTitleAr}
        </p>
        <p className="mt-2 text-sm text-slate-600">
          {exam.questions.length} soal pilihan ganda. Jawab semua soal, lalu kumpulkan untuk melihat skor.
        </p>
      </header>

      {exam.questions.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <h2 className="text-base font-bold text-slate-900">Belum ada soal ujian untuk kitab ini</h2>
          <p className="mt-1 text-sm text-slate-600">
            Soal bank untuk kitab ini sedang disiapkan. Coba cek kembali nanti.
          </p>
          <Link
            href="/bank-soal"
            className="mt-5 inline-flex min-h-11 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-[#047857]/40"
          >
            Kembali ke Bank Soal
          </Link>
        </section>
      ) : (
        <BankExamForm bookId={exam.bookId} questions={exam.questions} />
      )}
    </div>
  );
}
