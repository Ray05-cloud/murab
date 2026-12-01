"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function ChapterSearch({
  kitab,
  initialQuery,
}: {
  kitab: string;
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  useEffect(() => {
    const trimmed = query.trim();
    const timer = setTimeout(() => {
      router.replace(
        trimmed ? `/pembelajaran/${kitab}?q=${encodeURIComponent(trimmed)}` : `/pembelajaran/${kitab}`,
        { scroll: false },
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [query, kitab, router]);

  return (
    <div role="search" className="relative">
      <label htmlFor="cari-subbab" className="sr-only">Cari sub bab</label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
      <input
        id="cari-subbab"
        name="q"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari sub bab..."
        autoComplete="off"
        className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#047857] focus:outline-none focus:ring-2 focus:ring-[#047857]/20"
      />
    </div>
  );
}
