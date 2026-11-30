import { redirect } from "next/navigation";
import { MasukForm } from "@/components/auth/masuk-form";
import { getSession } from "@/lib/session";

export const instant = false;

export default async function MasukPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const session = await getSession();
  if (session) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const target =
    params.redirect && params.redirect.startsWith("/") ? params.redirect : "/dashboard";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex size-14 items-center justify-center rounded-2xl bg-[#047857] font-arabic text-2xl font-bold text-white">
            م
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Mu&apos;rab</h1>
          <p className="mt-1 text-sm text-slate-500">Belajar nahwu dan i&apos;rab, satu langkah setiap hari.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="mb-6 text-lg font-bold text-slate-900">Masuk ke akun kamu</h2>
          <MasukForm redirectTo={target} />
        </div>
      </div>
    </main>
  );
}
