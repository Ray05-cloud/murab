"use server";

import { auth } from "@/lib/auth";
import { daftarSchema, masukSchema } from "@/lib/validations";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ActionResult } from "@/types/action-result";

export async function masukAction(
  _prev: ActionResult<null> | null,
  formData: FormData,
): Promise<ActionResult<null>> {
  const parsed = masukSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Periksa kembali data yang kamu isi.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    await auth.api.signInEmail({
      body: { email: parsed.data.email, password: parsed.data.password },
    });
    return { success: true, data: null };
  } catch {
    return { success: false, error: "Email atau password salah." };
  }
}

export async function daftarAction(
  _prev: ActionResult<null> | null,
  formData: FormData,
): Promise<ActionResult<null>> {
  const parsed = daftarSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Periksa kembali data yang kamu isi.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    await auth.api.signUpEmail({
      body: {
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
      },
    });
    return { success: true, data: null };
  } catch {
    return { success: false, error: "Gagal mendaftar. Email mungkin sudah dipakai." };
  }
}

export async function keluarAction(): Promise<ActionResult<null>> {
  try {
    await auth.api.signOut({ headers: await headers() });
    return { success: true, data: null };
  } catch {
    return { success: false, error: "Gagal keluar. Coba lagi." };
  }
}

export async function keluarDanRedirect(): Promise<void> {
  await auth.api.signOut({ headers: await headers() });
  redirect("/masuk");
}
