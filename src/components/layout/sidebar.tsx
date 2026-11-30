"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Bookmark,
  FileQuestion,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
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

export function Sidebar({
  items,
  userName,
}: {
  items: NavItem[];
  userName: string;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] md:flex",
        collapsed ? "w-[75px]" : "w-64",
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-100 px-4">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#047857] font-arabic text-lg font-bold text-white"
        >
          م
        </span>
        {!collapsed && (
          <span className="min-w-0">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900">
              Mu&apos;rab
            </span>
            <span className="block truncate text-[11px] font-medium text-slate-500">murab.id</span>
          </span>
        )}
      </div>

      <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto p-2.5">
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = ICONS[item.icon];
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (item.comingSoon) {
              return (
                <li key={item.href}>
                  <div
                    className={cn(
                      "flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-slate-500",
                      collapsed && "justify-center px-0",
                    )}
                    title={collapsed ? `${item.label} (segera)` : undefined}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate text-sm font-medium">{item.label}</span>
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                          Segera
                        </span>
                      </>
                    )}
                  </div>
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-[#047857]/10 text-[#047857]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                  )}
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-1 border-t border-slate-100 p-2.5">
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2",
            collapsed && "justify-center px-0",
          )}
        >
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-900 text-xs font-bold text-white"
          >
            {userName.slice(0, 1).toUpperCase()}
          </span>
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-slate-800">{userName}</span>
              <span className="block truncate text-[11px] text-slate-500">Pelajar Aktif</span>
            </span>
          )}
        </div>

        <form action={keluarDanRedirect}>
          <button
            type="submit"
            className={cn(
              "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900",
              collapsed && "justify-center px-0",
            )}
            title={collapsed ? "Keluar" : undefined}
          >
            <LogOut aria-hidden="true" className="size-5 shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Lebarkan sidebar" : "Ciutkan sidebar"}
          className={cn(
            "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? (
            <PanelLeftOpen aria-hidden="true" className="size-5 shrink-0" />
          ) : (
            <PanelLeftClose aria-hidden="true" className="size-5 shrink-0" />
          )}
          {!collapsed && <span>Ciutkan</span>}
        </button>
      </div>
    </aside>
  );
}
