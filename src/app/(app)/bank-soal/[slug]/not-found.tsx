import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
        <h1 className="text-lg font-bold text-slate-900">Bank soal tidak ditemukan</h1>
        <p className="mt-1 text-sm text-slate-600">
          Tautan mungkin salah atau kitab sudah dipindahkan.
        </p>
        <Link
          href="/bank-soal"
          className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[#047857] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#036b4a]"
        >
          Lihat daftar bank soal
        </Link>
      </div>
    </div>
  );
}
