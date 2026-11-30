import { Bookmark } from "lucide-react";
import { SoonPanel } from "@/components/layout/soon-panel";

export const metadata = {
  title: "Tersimpan · Mu'rab",
};

export default function TersimpanPage() {
  return (
    <SoonPanel
      icon={Bookmark}
      title="Belum ada kaidah yang disimpan"
      body="Kaidah dan pembahasan yang kamu tandai akan terkumpul di sini. Fitur simpan baru aktif setelah halaman latihan tersedia."
      nextHref="/pembelajaran"
      nextLabel="Lihat daftar kitab"
    />
  );
}
