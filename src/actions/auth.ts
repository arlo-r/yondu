"use server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";

export async function signInWithEmailAction(prev: unknown, loginData: FormData) {
  const client = await createClient();
  const next = loginData.get("next")?.toString();
  const email = loginData.get("email")?.toString();
  const password = loginData.get("password")?.toString();
  const t = await getTranslations("Common.auth");

  if (!email || !password) {
    return { error: t('filldata') };
  }
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    return { error: error.message };
  }
  if (!error) {
    const redirectTo = next || "/";
    return redirect(redirectTo);
  }
  return { success: true, data };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
