import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function HomePage() {
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-5 inline-flex size-16 items-center justify-center rounded-3xl bg-[#047857] font-arabic text-3xl font-bold text-white shadow-sm">
          م
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Mu&apos;rab</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
          Belajar nahwu dan i&apos;rab lewat latihan bertingkat, pembahasan kaidah per kata, dan bank soal yang makin lupa makin dilatih.
        </p>

        <div className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <Link
            href="/masuk"
            className="block w-full rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#036b4a]"
          >
            Masuk
          </Link>
          <Link
            href="/daftar"
            className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            Daftar akun baru
          </Link>
        </div>
      </div>
    </main>
  );
}
