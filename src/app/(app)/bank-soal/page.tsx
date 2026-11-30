import { FileQuestion } from "lucide-react";
import { SoonPanel } from "@/components/layout/soon-panel";

export const metadata = {
  title: "Bank Soal · Mu'rab",
};

export default function BankSoalPage() {
  return (
    <SoonPanel
      icon={FileQuestion}
      title="Bank soal belum tersedia"
      body="Ujian mandiri 100 soal per kitab akan muncul di sini setelah soal dan kitabnya diisi. Belum ada ujian yang bisa dikerjakan sekarang."
      nextHref="/dashboard"
      nextLabel="Kembali ke beranda"
    />
  );
}
