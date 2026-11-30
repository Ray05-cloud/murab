import { BookOpen } from "lucide-react";
import { SoonPanel } from "@/components/layout/soon-panel";

export const metadata = {
  title: "Bab Nahwu · Mu'rab",
};

export default function PembelajaranPage() {
  return (
    <SoonPanel
      icon={BookOpen}
      title="Daftar kitab sedang disiapkan"
      body="Halaman ini akan memuat daftar kitab, sub bab, dan latihan per sub bab. Kontennya belum diisi, jadi belum ada yang bisa dibuka."
      nextHref="/dashboard"
      nextLabel="Kembali ke beranda"
    />
  );
}
