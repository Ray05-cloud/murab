export const NAV_ITEMS = [
  { href: "/dashboard", label: "Beranda", icon: "dashboard" },
  { href: "/pembelajaran", label: "Bab Nahwu", icon: "learn" },
  { href: "/bank-soal", label: "Bank Soal", icon: "exam" },
  { href: "/tersimpan", label: "Tersimpan", icon: "saved" },
] as const;

export const NAV_SOON = [
  { href: "/kamus", label: "Kamus Mufradat", icon: "learn" },
  { href: "/sanad", label: "Pencapaian & Sanad", icon: "saved" },
  { href: "/paket", label: "Paket Pembelajaran", icon: "exam" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
