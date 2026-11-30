"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";

type NavItem = {
  href: string;
  label: string;
  icon: "dashboard" | "learn" | "exam" | "saved";
  comingSoon?: boolean;
};

export function AppShell({
  items,
  userName,
  children,
}: {
  items: NavItem[];
  userName: string;
  children: React.ReactNode;
}) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar items={items} userName={userName} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header userName={userName} onOpenNav={() => setNavOpen(true)} />
        <main className="flex-1 px-4 py-6 md:px-6 md:py-8">{children}</main>
      </div>

      <MobileNav
        items={items}
        userName={userName}
        open={navOpen}
        onClose={() => setNavOpen(false)}
      />
    </div>
  );
}
