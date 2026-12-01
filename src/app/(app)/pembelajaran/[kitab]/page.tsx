import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ChapterList } from "@/components/learn/chapter-list";
import { ChapterSearch } from "@/components/learn/chapter-search";
import { getSession } from "@/lib/session";
import { getBookBySlug } from "@/lib/learn-detail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kitab: string }>;
}) {
  const { kitab } = await params;
  const book = await getBookBySlug(kitab, null);
  return { title: book ? `${book.title} · Mu'rab` : "Kitab tidak ditemukan · Mu'rab" };
}

export default async function KitabPage({
  params,
  searchParams,
}: {
  params: Promise<{ kitab: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ kitab }, query] = await Promise.all([params, searchParams]);
  const session = await getSession();
  const book = await getBookBySlug(kitab, session?.user.id ?? null);

  if (!book) notFound();

  const rawQuery = query.q?.trim() ?? "";
  const needle = rawQuery.toLocaleLowerCase("id-ID");
  const chapters = needle
    ? book.chapters.filter((chapter) =>
        chapter.title.toLocaleLowerCase("id-ID").includes(needle),
      )
    : book.chapters;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/pembelajaran" className="transition-colors hover:text-[#047857]">
          Bab Nahwu
        </Link>
        <ChevronRight aria-hidden="true" className="size-4" />
        <span className="truncate text-slate-700">{book.title}</span>
      </nav>

      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{book.title}</h1>
        <p dir="rtl" lang="ar" className="mt-1 font-arabic text-xl text-[#047857]">
          {book.titleAr}
        </p>
        <p className="mt-2 text-sm text-slate-600">
          {book.chapters.length} sub bab. Selesaikan latihan pada bab sebelumnya untuk membuka bab berikutnya.
        </p>
      </header>

      <div className="mb-5">
        <ChapterSearch kitab={kitab} initialQuery={rawQuery} />
      </div>

      <ChapterList kitab={kitab} chapters={chapters} query={rawQuery} />
    </div>
  );
}
