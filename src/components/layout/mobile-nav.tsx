"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Bookmark, FileQuestion, LayoutDashboard, LogOut, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { keluarDanRedirect } from "@/actions/auth";

type NavItem = {
  href: string;
  label: string;
  icon: "dashboard" | "learn" | "exam" | "saved";
  comingSoon?: boolean;
};

const ICONS = {
  dashboard: LayoutDashboard,
  learn: BookOpen,
  exam: FileQuestion,
  saved: Bookmark,
} as const;

export function MobileNav({
  items,
  userName,
  open,
  onClose,
}: {
  items: NavItem[];
  userName: string;
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <button
        type="button"
        aria-label="Tutup navigasi"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-slate-900/40"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigasi utama"
        className="absolute inset-y-0 left-0 flex w-[17rem] max-w-[85vw] flex-col bg-white shadow-xl"
      >
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-100 px-4">
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#047857] font-arabic text-lg font-bold text-white"
          >
            م
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900">
              Mu&apos;rab
            </span>
            <span className="block truncate text-[11px] font-medium text-slate-500">murab.id</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup navigasi"
            className="grid size-11 cursor-pointer place-items-center rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto p-2.5">
          <ul className="space-y-1">
            {items.map((item) => {
              const Icon = ICONS[item.icon];
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.comingSoon) {
                return (
                  <li key={item.href}>
                    <div className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-slate-500">
                      <Icon aria-hidden="true" className="size-5 shrink-0" />
                      <span className="flex-1 truncate text-sm font-medium">{item.label}</span>
                      <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        Segera
                      </span>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#047857]/10 text-[#047857]"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-slate-100 p-2.5">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-900 text-xs font-bold text-white"
            >
              {userName.slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-slate-800">{userName}</span>
              <span className="block truncate text-[11px] text-slate-500">Pelajar Aktif</span>
            </span>
          </div>
          <form action={keluarDanRedirect}>
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <LogOut aria-hidden="true" className="size-5 shrink-0" />
              <span>Keluar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
