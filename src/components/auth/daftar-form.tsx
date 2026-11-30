"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { daftarAction } from "@/actions/auth";
import type { ActionResult } from "@/types/action-result";

const initialState: ActionResult<null> | null = null;

export function DaftarForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(daftarAction, initialState);

  useEffect(() => {
    if (state?.success) {
      router.replace("/dashboard");
      router.refresh();
    }
  }, [state, router]);

  const fieldErrors = state?.success === false ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-semibold text-slate-700">
          Nama
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          placeholder="Nama lengkap"
        />
        {fieldErrors?.name ? (
          <p className="text-xs font-medium text-rose-600">{fieldErrors.name[0]}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-semibold text-slate-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          placeholder="nama@email.com"
        />
        {fieldErrors?.email ? (
          <p className="text-xs font-medium text-rose-600">{fieldErrors.email[0]}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-semibold text-slate-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          placeholder="Minimal 8 karakter"
        />
        {fieldErrors?.password ? (
          <p className="text-xs font-medium text-rose-600">{fieldErrors.password[0]}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="confirmPassword" className="text-sm font-semibold text-slate-700">
          Ulangi password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          placeholder="Ulangi password"
        />
        {fieldErrors?.confirmPassword ? (
          <p className="text-xs font-medium text-rose-600">{fieldErrors.confirmPassword[0]}</p>
        ) : null}
      </div>

      {state?.success === false && !fieldErrors ? (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#036b4a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Memproses..." : "Daftar"}
      </button>

      <p className="text-center text-xs text-slate-500">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-semibold text-emerald-700 hover:underline">
          Masuk di sini
        </Link>
      </p>
    </form>
  );
}
