import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { LatihanForm } from "@/components/learn/latihan-form";
import { getLessonDetail } from "@/lib/learn-lesson";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kitab: string; subbab: string }>;
}) {
  const { kitab, subbab } = await params;
  const lesson = await getLessonDetail(kitab, subbab);
  return { title: lesson ? `${lesson.chapterTitle} · Mu'rab` : "Sub bab tidak ditemukan · Mu'rab" };
}

export default async function SubBabPage({
  params,
}: {
  params: Promise<{ kitab: string; subbab: string }>;
}) {
  const { kitab, subbab } = await params;
  const lesson = await getLessonDetail(kitab, subbab);

  if (!lesson) notFound();

  const materialLines = lesson.content
    ? lesson.content.split("\n").map((line) => line.trim()).filter(Boolean)
    : [];

  return (
    <div className="mx-auto w-full max-w-4xl">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/pembelajaran" className="transition-colors hover:text-[#047857]">
          Bab Nahwu
        </Link>
        <ChevronRight aria-hidden="true" className="size-4" />
        <Link
          href={`/pembelajaran/${kitab}`}
          className="min-w-0 max-w-40 truncate transition-colors hover:text-[#047857]"
        >
          {lesson.bookTitle}
        </Link>
        <ChevronRight aria-hidden="true" className="size-4" />
        <span className="min-w-0 truncate text-slate-700">{lesson.chapterTitle}</span>
      </nav>

      <header className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wide text-[#047857]">
          Sub bab {lesson.position} · {lesson.status}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          {lesson.chapterTitle}
        </h1>
        <p dir="rtl" lang="ar" className="mt-1 font-arabic text-lg text-slate-600">
          {lesson.title}
        </p>
      </header>

      {materialLines.length > 0 ? (
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Materi Kaidah</h2>
          <div className="mt-3 space-y-3">
            {materialLines.map((line, index) => (
              <p
                key={index}
                dir="rtl"
                lang="ar"
                className="font-arabic text-base leading-loose text-slate-800"
              >
                {line}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {lesson.questions.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <h2 className="text-base font-bold text-slate-900">Belum ada soal pada sub bab ini</h2>
          <p className="mt-1 text-sm text-slate-600">
            Latihan untuk sub bab ini sedang disiapkan. Coba sub bab lain dulu.
          </p>
          <Link
            href={`/pembelajaran/${kitab}`}
            className="mt-5 inline-flex min-h-11 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-[#047857]/40"
          >
            Kembali ke daftar sub bab
          </Link>
        </section>
      ) : (
        <LatihanForm
          kitab={kitab}
          lessonId={lesson.lessonId}
          questions={lesson.questions}
        />
      )}
    </div>
  );
}
