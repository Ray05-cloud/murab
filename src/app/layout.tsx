import type { Metadata } from "next";
import "./globals.css";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import { cn } from "@/lib/utils";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "Mu'rab — Platform Belajar Nahwu & I'rab",
  description: "Bank latihan bertingkat, pembahasan kaidah per kata, bookmark referensi, dan progres belajar nahwu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={cn(plusJakartaSans.variable, amiri.variable)}>
      <body>{children}</body>
    </html>
  );
}
