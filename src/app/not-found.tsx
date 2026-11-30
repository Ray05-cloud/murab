import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f8fafc] px-4 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-[#047857]/10">
        <BookOpen aria-hidden="true" className="size-7 text-[#047857]" />
      </span>
      <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
        Halaman tidak ditemukan
      </h1>
      <p className="max-w-sm text-sm leading-relaxed text-slate-500">
        Alamat ini belum ada di Mu&apos;rab. Kembali ke beranda untuk melanjutkan belajar.
      </p>
      <Link
        href="/dashboard"
        className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-[#047857] px-4 text-sm font-bold text-white transition-colors hover:bg-[#036b4a]"
      >
        Ke beranda
      </Link>
    </div>
  );
}
