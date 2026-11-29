"use client";

import { useActionState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { masukAction } from "@/actions/auth";
import type { ActionResult } from "@/types/action-result";

const initialState: ActionResult<null> | null = null;

export function MasukForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/dashboard";
  const [state, formAction, pending] = useActionState(masukAction, initialState);

  useEffect(() => {
    if (state?.success) {
      router.replace(redirectTo);
      router.refresh();
    }
  }, [state, router, redirectTo]);

  return (
    <form action={formAction} className="space-y-4" noValidate>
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
        {state?.success === false && state.fieldErrors?.email ? (
          <p className="text-xs font-medium text-rose-600">{state.fieldErrors.email[0]}</p>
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
          autoComplete="current-password"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          placeholder="Minimal 8 karakter"
        />
        {state?.success === false && state.fieldErrors?.password ? (
          <p className="text-xs font-medium text-rose-600">{state.fieldErrors.password[0]}</p>
        ) : null}
      </div>

      {state?.success === false && !state.fieldErrors ? (
        <p className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[#00a86b] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#00945e] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Memproses..." : "Masuk"}
      </button>

      <p className="text-center text-xs text-slate-500">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-semibold text-emerald-700 hover:underline">
          Daftar di sini
        </Link>
      </p>
    </form>
  );
}
