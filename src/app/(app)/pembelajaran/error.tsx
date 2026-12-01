"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
        <h1 className="text-lg font-bold text-slate-900">Gagal memuat data. Coba lagi</h1>
        <p className="mt-1 text-sm text-slate-600">
          Daftar kitab belum bisa ditampilkan. Periksa koneksimu, lalu ulangi.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex min-h-11 cursor-pointer items-center rounded-xl bg-[#047857] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#036b4a]"
        >
          Coba lagi
        </button>
        <Link
          href="/dashboard"
          className="ml-2 inline-flex min-h-11 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}
