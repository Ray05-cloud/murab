"use client";

import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header({
  userName,
  onOpenNav,
}: {
  userName: string;
  onOpenNav: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-100 bg-white/95 px-4 backdrop-blur-sm md:px-6">
      <button
        type="button"
        onClick={onOpenNav}
        aria-label="Buka navigasi"
        className="grid size-11 cursor-pointer place-items-center rounded-xl text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 md:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <span className="flex items-center gap-2 md:hidden">
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-lg bg-[#047857] font-arabic text-base font-bold text-white"
        >
          م
        </span>
        <span className="text-sm font-extrabold tracking-tight text-slate-900">Mu&apos;rab</span>
      </span>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden rounded-full bg-[#047857]/10 px-3 py-1 text-[11px] font-semibold text-[#047857] sm:inline">
          Pelajar Aktif
        </span>
        <span className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2.5">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-slate-900 text-xs font-bold text-white"
          >
            {userName.slice(0, 1).toUpperCase()}
          </span>
          <span className={cn("max-w-[9rem] truncate text-xs font-semibold text-slate-700")}>
            {userName}
          </span>
        </span>
      </div>
    </header>
  );
}
