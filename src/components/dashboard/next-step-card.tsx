import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export function NextStepCard({ hasProgress }: { hasProgress: boolean }) {
  return (
    <section
      aria-labelledby="langkah-heading"
      className="rounded-2xl border border-[#00a86b]/25 bg-[#047857]/[0.06] p-5"
    >
      <h2 id="langkah-heading" className="text-sm font-bold text-[#064e3b]">
        {hasProgress ? "Lanjutkan latihan" : "Mulai dari sini"}
      </h2>
      <p className="mt-1.5 text-xs leading-relaxed text-[#065f46]">
        {hasProgress
          ? "Buka daftar kitab, pilih sub bab yang sedang berjalan, lalu selesaikan lima soal latihannya."
          : "Pilih satu kitab, baca sub bab pertamanya, lalu kerjakan latihan lima soal. Progresmu akan muncul di halaman ini."}
      </p>
      <Link
        href="/pembelajaran"
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#047857] px-4 text-sm font-bold text-white transition-colors hover:bg-[#036b4a]"
      >
        <BookOpen aria-hidden="true" className="size-4" />
        Buka daftar kitab
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
