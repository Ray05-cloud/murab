"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function DashboardError({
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
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#f59e0b]/15">
          <AlertTriangle aria-hidden="true" className="size-6 text-[#b45309]" />
        </span>
        <h1 className="text-base font-bold text-slate-900">Gagal memuat data</h1>
        <p className="max-w-sm text-sm leading-relaxed text-slate-500">
          Ringkasan progres tidak bisa diambil dari server. Coba muat ulang halaman ini.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-1 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#047857] px-4 text-sm font-bold text-white transition-colors hover:bg-[#036b4a]"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Coba lagi
        </button>
      </div>
    </div>
  );
}
